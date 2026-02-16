import '@logseq/libs';

const BACKEND_URL = 'http://localhost:3848/claude';

// Prevent duplicate calls
const runningCommands = new Set<string>();

async function withDebounce(key: string, fn: () => Promise<void>) {
  if (runningCommands.has(key)) {
    console.log('Command already running, skipping duplicate:', key);
    return;
  }

  runningCommands.add(key);
  try {
    await fn();
  } finally {
    runningCommands.delete(key);
  }
}

interface ClaudeContext {
  query?: string;
  blockContent?: string;
  recentContext?: string;
}

async function callBackend(command: string, context: ClaudeContext) {
  try {
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ command, context }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Backend error: ${error.message}`);
    }
    throw error;
  }
}

async function getFullContext(currentBlock: any): Promise<string> {
  let context = '';

  try {
    // 1. Current page info
    const page = await logseq.Editor.getPage(currentBlock.page.id);
    if (page) {
      context += `Sida: ${page.originalName || page.name}\n\n`;
    }

    // 2. Parent blocks (if nested)
    if (currentBlock.parent) {
      try {
        const parent = await logseq.Editor.getBlock(currentBlock.parent.id);
        if (parent && parent.content) {
          context += `Parent block: ${parent.content}\n\n`;
        }
      } catch (e) {
        // Parent might not exist
      }
    }

    // 3. Sibling blocks (surrounding context)
    try {
      const pageBlocks = await logseq.Editor.getPageBlocksTree(currentBlock.page.id);
      if (pageBlocks && pageBlocks.length > 0) {
        // Find current block index
        const findBlockIndex = (blocks: any[], uuid: string): number => {
          for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].uuid === uuid) return i;
            if (blocks[i].children) {
              const childIndex = findBlockIndex(blocks[i].children, uuid);
              if (childIndex !== -1) return i;
            }
          }
          return -1;
        };

        const currentIndex = findBlockIndex(pageBlocks, currentBlock.uuid);
        if (currentIndex !== -1) {
          // Get 3 blocks before and after
          const start = Math.max(0, currentIndex - 3);
          const end = Math.min(pageBlocks.length, currentIndex + 4);
          const surroundingBlocks = pageBlocks.slice(start, end);

          if (surroundingBlocks.length > 0) {
            context += 'Omgivande block:\n';
            surroundingBlocks.forEach((b: any, i: number) => {
              const marker = (start + i === currentIndex) ? '→ ' : '  ';
              context += `${marker}${b.content}\n`;
            });
            context += '\n';
          }
        }
      }
    } catch (e) {
      console.error('Failed to get surrounding blocks:', e);
    }

    // 4. Today's journal (full context)
    try {
      const today = new Date();
      const journalDay = await logseq.Editor.getPage(
        today.toISOString().split('T')[0]
      );

      if (journalDay) {
        const blocks = await logseq.Editor.getPageBlocksTree(journalDay.name);
        if (blocks && blocks.length > 0) {
          const flattenBlocks = (blocks: any[], depth = 0): string => {
            return blocks.map(b => {
              const indent = '  '.repeat(depth);
              let result = `${indent}- ${b.content}\n`;
              if (b.children && b.children.length > 0) {
                result += flattenBlocks(b.children, depth + 1);
              }
              return result;
            }).join('');
          };

          context += `Dagens journal (${journalDay.name}):\n`;
          context += flattenBlocks(blocks);
        }
      }
    } catch (e) {
      console.error('Failed to get journal context:', e);
    }

    return context;
  } catch (error) {
    console.error('Failed to get full context:', error);
    return '';
  }
}

async function insertResponse(blockUuid: string, content: string) {
  await logseq.Editor.insertBlock(blockUuid, content, {
    before: false,
    sibling: false,
  });
}

async function updateBlock(blockUuid: string, newContent: string) {
  await logseq.Editor.updateBlock(blockUuid, newContent);
}

async function replaceOrInsert(block: any, newContent: string, shouldReplace: boolean = false) {
  // Parse [LEVEL:X] markers
  const lines = newContent.split('\n').filter(l => l.trim());

  interface Line {
    level: number;
    content: string;
  }

  const parsed: Line[] = [];
  for (const line of lines) {
    const match = line.match(/^\[LEVEL:(\d+)\](.*)$/);
    if (match) {
      parsed.push({
        level: parseInt(match[1]),
        content: match[2].trim()
      });
    } else {
      // No marker, treat as level 1
      parsed.push({ level: 1, content: line.trim() });
    }
  }

  if (parsed.length === 0) return;

  if (parsed.length === 1) {
    if (shouldReplace) {
      await updateBlock(block.uuid, parsed[0].content);
    } else {
      await insertResponse(block.uuid, parsed[0].content);
    }
    return;
  }

  // Track last block UUID for each level
  const lastAtLevel: { [level: number]: string } = {};
  lastAtLevel[0] = block.uuid;

  if (shouldReplace) {
    // Replace original with first line
    await updateBlock(block.uuid, parsed[0].content);
    lastAtLevel[parsed[0].level] = block.uuid;

    // Create rest
    for (let i = 1; i < parsed.length; i++) {
      const curr = parsed[i];
      const prev = parsed[i - 1];

      let srcUuid: string;
      let asSibling: boolean;

      if (curr.level > prev.level) {
        // Child of previous block
        srcUuid = lastAtLevel[prev.level];
        asSibling = false;
      } else if (curr.level === prev.level) {
        // Sibling of previous block (same level)
        srcUuid = lastAtLevel[curr.level];
        asSibling = true;
      } else {
        // Level went up - sibling to last block at this level
        srcUuid = lastAtLevel[curr.level] || lastAtLevel[curr.level - 1];
        asSibling = true;
      }

      const inserted = await logseq.Editor.insertBlock(srcUuid, curr.content, {
        sibling: asSibling,
        before: false
      });

      if (inserted) {
        lastAtLevel[curr.level] = inserted.uuid;
      }
    }
  } else {
    // Insert as children
    for (let i = 0; i < parsed.length; i++) {
      const curr = parsed[i];

      let srcUuid: string;
      let asSibling: boolean;

      if (i === 0) {
        srcUuid = block.uuid;
        asSibling = false;
      } else {
        const prev = parsed[i - 1];
        if (curr.level > prev.level) {
          srcUuid = lastAtLevel[prev.level];
          asSibling = false;
        } else if (curr.level === prev.level) {
          srcUuid = lastAtLevel[curr.level];
          asSibling = true;
        } else {
          srcUuid = lastAtLevel[curr.level] || lastAtLevel[curr.level - 1];
          asSibling = true;
        }
      }

      const inserted = await logseq.Editor.insertBlock(srcUuid, curr.content, {
        sibling: asSibling,
        before: false
      });

      if (inserted) {
        lastAtLevel[curr.level] = inserted.uuid;
      }
    }
  }
}

async function extractImageFromBlock(blockContent: string): Promise<{ imageData?: any, pdfPath?: string, cleanText: string }> {
  // Check for PDF first
  const pdfRegex = /!\[.*?\]\((.*?\.pdf)\)|([^\s]+\.pdf)/i;
  const pdfMatch = blockContent.match(pdfRegex);

  if (pdfMatch) {
    const pdfPath = pdfMatch[1] || pdfMatch[2];

    try {
      const graphPath = await logseq.App.getCurrentGraph();
      if (!graphPath) {
        return { cleanText: blockContent };
      }

      // Construct full path
      let fullPath = pdfPath;
      if (pdfPath.startsWith('../assets/') || pdfPath.startsWith('assets/')) {
        fullPath = `${graphPath.path}/${pdfPath.replace('../', '')}`;
      }

      return {
        pdfPath: fullPath,
        cleanText: blockContent.replace(pdfRegex, '').trim()
      };
    } catch (error) {
      console.error('Failed to process PDF path:', error);
      return { cleanText: blockContent };
    }
  }

  // Check for image syntax: ![alt](path) or just a path to image file
  const imageRegex = /!\[.*?\]\((.*?)\)|([^\s]+\.(jpg|jpeg|png|gif|bmp|webp))/i;
  const match = blockContent.match(imageRegex);

  if (!match) {
    return { cleanText: blockContent };
  }

  const imagePath = match[1] || match[2];

  try {
    // For Logseq, images are typically in assets folder or absolute paths
    // We need to read the file and convert to base64
    const graphPath = await logseq.App.getCurrentGraph();
    if (!graphPath) {
      return { cleanText: blockContent };
    }

    // Construct full path
    let fullPath = imagePath;
    if (imagePath.startsWith('../assets/') || imagePath.startsWith('assets/')) {
      fullPath = `${graphPath.path}/${imagePath.replace('../', '')}`;
    }

    // Read file as base64
    const response = await fetch(`file://${fullPath}`);
    const blob = await response.blob();

    // Detect media type from file extension as blob.type can be unreliable
    const ext = imagePath.toLowerCase().match(/\.(jpg|jpeg|png|gif|webp)$/)?.[1];
    let mediaType = 'image/jpeg'; // default

    if (ext === 'png') mediaType = 'image/png';
    else if (ext === 'gif') mediaType = 'image/gif';
    else if (ext === 'webp') mediaType = 'image/webp';
    else if (ext === 'jpg' || ext === 'jpeg') mediaType = 'image/jpeg';

    const base64 = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Extract just the base64 data, not the data URL prefix
        const base64Data = result.includes(',') ? result.split(',')[1] : result;
        resolve(base64Data);
      };
      reader.readAsDataURL(blob);
    });

    return {
      imageData: { base64, mediaType },
      cleanText: blockContent.replace(imageRegex, '').trim()
    };
  } catch (error) {
    console.error('Failed to read image:', error);
    return { cleanText: blockContent };
  }
}

async function smartClaudeCommand() {
  const block = await logseq.Editor.getCurrentBlock();
  if (!block) {
    logseq.UI.showMsg('Inget block valt', 'warning');
    return;
  }

  const commandKey = `smart-${block.uuid}`;

  await withDebounce(commandKey, async () => {
    const text = block.content.trim();
    if (!text) {
      logseq.UI.showMsg('Blocket är tomt', 'warning');
      return;
    }

    try {
      logseq.UI.showMsg('🤖 Tänker...', 'info');

      // Check if block contains an image or PDF
      const { imageData, pdfPath, cleanText } = await extractImageFromBlock(text);

      if (pdfPath) {
        logseq.UI.showMsg('📄 Läser av PDF...', 'info');
      } else if (imageData) {
        logseq.UI.showMsg('📸 Läser av bild...', 'info');
      }

      const fullContext = await getFullContext(block);
      const result = await callBackend('smart', {
        blockContent: cleanText || text,
        query: cleanText || text,
        recentContext: fullContext,
        imageData: imageData,
        pdfPath: pdfPath
      });

      if (result.error) {
        logseq.UI.showMsg(`Fel: ${result.error}`, 'error');
        await insertResponse(block.uuid, `❌ ${result.error}`);
        return;
      }

      // Handle different response types
      if (result.success) {
        let responseText = '';
        let shouldReplace = false;

        // Search results - insert below
        if (result.results) {
          responseText = `🔍 Hittade ${result.results.length} resultat:\n`;
          result.results.forEach((r: any) => {
            responseText += `- [[${r.file}]] (rad ${r.line}): ${r.content}\n`;
          });
          shouldReplace = false;
        }
        // Enhanced text - REPLACE original
        else if (result.enhanced) {
          responseText = result.enhanced;
          shouldReplace = true;
        }
        // Formatted TODO - REPLACE original
        else if (result.formatted) {
          responseText = result.formatted;
          shouldReplace = true;
        }
        // Created calendar events - insert confirmation below
        else if (result.created) {
          responseText = `✅ Skapade ${result.created.length} händelser:\n`;
          result.created.forEach((e: any) => {
            responseText += `- ${e.summary} (${e.date} ${e.time})\n`;
          });
          shouldReplace = false;
        }
        // Calendar check - insert below
        else if (result.events) {
          responseText = `📅 Kalender:\n\n`;
          result.events.forEach((e: any) => {
            responseText += `- **${e.summary}**\n  ${e.start} - ${e.end}\n`;
          });
          shouldReplace = false;
        }
        // Regular Ask Claude response - insert below
        else if (result.response) {
          responseText = result.response;
          shouldReplace = false;
        }
        // Message - insert below
        else if (result.message) {
          responseText = result.message;
          shouldReplace = false;
        }

        if (responseText) {
          await replaceOrInsert(block, responseText, shouldReplace);
          logseq.UI.showMsg('✓ Klart', 'success');
        }
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Okänt fel';
      logseq.UI.showMsg(`Fel: ${errorMsg}`, 'error');
      await insertResponse(block.uuid, `❌ ${errorMsg}`);
    }
  });
}

function main() {
  console.log('🤖 Claude plugin loaded');

  // Single smart command that figures out what to do
  logseq.Editor.registerSlashCommand('claude', smartClaudeCommand);
}

logseq.ready(main).catch(console.error);
