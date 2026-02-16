# Logseq Claude Plugin

Claude AI integrerat direkt i Logseq - smart, kontextmedveten, på svenska.

## Quick Start

### 1. Starta backend
```bash
cd C:\Users\ximon\Kodprojekt\heyyou\server
npm run logseq-claude
```
Låt terminalen vara öppen!

### 2. Ladda plugin
1. Logseq → Settings → Plugins → Developer mode ON
2. "Load unpacked plugin" → Välj `C:\Users\ximon\Kodprojekt\logseq-claude-plugin`

### 3. Använd!
Skriv något → `/claude` → Klart!

## Användning

Ett enda kommando: `/claude`

Claude listar själv ut vad du vill:

```
möte rektor budget
/claude
→ Förbättrar och strukturerar texten
```

```
Ring tandis tisdag köp mjölk imorgon
/claude
→ Skapar TODOs med datum
```

```
Vad har jag imorgon?
/claude
→ Kollar Google Calendar + journal
```

```
Sök efter variationsteori
/claude
→ Söker i alla anteckningar
```

```
Möte med Anna 20 feb kl 14:00
/claude
→ Skapar kalenderhändelse
```

## Vad Claude ser (full kontext)

- ✅ Sidans titel
- ✅ Parent blocks (om indenterat)
- ✅ 3 block före/efter (omgivning)
- ✅ Hela dagens journal
- ✅ Google Calendar (automatiskt)
- ✅ Att du är lärare (åk 6)
- ✅ Att du har ADHD (konkreta svar)

## Arkitektur

```
Logseq Plugin (TypeScript)
  ↓ HTTP POST localhost:3848
Backend (Node.js)
  ├─ Smart intent detection
  ├─ Claude API (Anthropic)
  ├─ Google Calendar API
  └─ Logseq file search
```

## Filer

```
logseq-claude-plugin/
├── src/index.ts          # Plugin (267 rader)
├── dist/index.js         # Kompilerad (157kb)
├── index.html            # Entry point
├── package.json
└── START_HÄR.md          # 👈 LÄS DENNA!

heyyou/server/
├── core/logseq-claude-api.js      # HTTP server (52 rader)
└── plugins/logseq/handlers.js     # Command handlers (350 rader)
```

## Development

### Bygga om plugin
```bash
cd logseq-claude-plugin
npm run build
```

### Watch mode
```bash
npm run watch
```

### Reloada i Logseq
Settings → Plugins → Claude AI → ⟳ reload

## Dependencies

**Plugin:**
- `@logseq/libs` - Logseq API
- `esbuild` - Bundler

**Backend:**
- `express` - HTTP server
- `@anthropic-ai/sdk` - Claude API
- `googleapis` - Google Calendar

## Krav

- Node.js
- Anthropic API-nyckel (med credits)
- Google Calendar OAuth (redan konfigurerat i heyyou)

## Felsökning

**Backend error: Failed to fetch**
→ Backend körs inte. Starta: `npm run logseq-claude`

**Your credit balance is too low**
→ Lägg till credits: https://console.anthropic.com/

**Pluginet syns inte**
→ Developer mode på? Rätt mapp vald?

**Duplicerade svar**
→ Starta om Logseq helt

## Changelog

### v0.1.0 (2026-02-15)
- ✅ Ett kommando (`/claude`)
- ✅ Smart intent detection
- ✅ Full kontextmedvetenhet
- ✅ Google Calendar integration
- ✅ Svensk språksupport
- ✅ ADHD-anpassad (konkreta svar)
- ✅ Kan redigera block direkt

## License

MIT

## Author

Byggt för Simon av Claude 🤖
