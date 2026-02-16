# Logseq Claude - Startguide

## Status: KLART ATT TESTA! ✅

Allt är fixat och rensat. En kommando (`/claude`), smart kontext, inga buggar.

---

## Starta backend (GÖR FÖRST)

**Öppna en ny terminal/PowerShell** och kör:

```bash
cd C:\Users\ximon\Kodprojekt\heyyou\server
npm run logseq-claude
```

**Låt terminalen vara öppen!** Backend måste köra för att pluginet ska fungera.

Du borde se:
```
🤖 Logseq Claude API running on http://localhost:3848
📝 Ready to serve Logseq plugin requests
```

---

## Ladda plugin i Logseq

1. **Starta om Logseq** (stäng helt, öppna igen)
   - Detta rensar alla gamla plugin-registreringar

2. **Settings** (⚙️) → **Plugins**

3. **Aktivera "Developer mode"**

4. **Load unpacked plugin**

5. **Välj mapp:** `C:\Users\ximon\Kodprojekt\logseq-claude-plugin`

6. **Pluginet borde dyka upp** som "Claude AI"

7. **Slå på togglen** om den inte är på

---

## Testa! 🚀

### Test 1: Förbättra text
```
möte rektor budget datorer diskutera
/claude
```
**Förväntat resultat:** Blocket ERSÄTTS med strukturerad anteckning

### Test 2: Skapa TODOs
```
Ring tandläkaren på tisdag och köp mjölk imorgon
/claude
```
**Förväntat resultat:** Blocket ERSÄTTS med formaterade TODOs med datum

### Test 3: Fråga (med kalenderkontext)
```
Vad har jag i kalendern imorgon?
/claude
```
**Förväntat resultat:** Nytt block UNDER med svar från Google Calendar

### Test 4: Sök i anteckningar
```
Sök efter variationsteori
/claude
```
**Förväntat resultat:** Nytt block UNDER med sökresultat

### Test 5: Skapa kalenderhändelse
```
Möte med Anna den 20 februari kl 14:00-15:00 diskutera projekt
/claude
```
**Förväntat resultat:** Händelse skapas i Google Calendar + bekräftelse

---

## Vad Claude nu förstår (full kontext!)

✅ **Sidans titel** - vet vilken sida du är på
✅ **Parent blocks** - om blocket är indenterat under annat
✅ **Omgivande block** - ser 3 block före och efter
✅ **Hela dagens journal** - inte bara 5 block
✅ **Google Calendar** - hämtas automatiskt när du frågar om möten
✅ **Att du är lärare** - förstår skolkontext
✅ **Att du har ADHD** - ger konkreta, tydliga svar
✅ **Att svara på svenska** - som en kompis, inte formellt

---

## Vad händer när du kör `/claude`?

Claude analyserar din text och listar ut vad du vill:

| Du skriver | Claude gör |
|------------|------------|
| "Sök/hitta..." | Söker i dina anteckningar |
| "Ring X på tisdag..." | Formaterar TODO med datum |
| "Möte kl 14:00..." | Skapar kalenderhändelse |
| "Förbättra/skriv om..." | Förbättrar texten |
| "Vad har jag imorgon?" | Kollar kalender + journal |
| Allt annat | Frågar Claude med full kontext |

---

## När det ERSÄTTER vs LÄGGER TILL

**ERSÄTTER blocket:**
- Förbättra/strukturera text
- Skapa TODOs

**Lägger till UNDER:**
- Svar på frågor
- Sökresultat
- Kalendervisning
- Bekräftelser

---

## Felsökning

### "Backend error: Failed to fetch"
→ Backend körs inte. Starta den i terminal (se ovan)

### "Your credit balance is too low"
→ Lägg till Anthropic API credits: https://console.anthropic.com/

### Pluginet syns inte
→ Kolla Developer Console (F12) för fel
→ Försäkra dig om att du valt rätt mapp

### Flera duplicerade svar
→ Starta om Logseq helt för att rensa gamla registreringar

---

## Backend måste köra!

**OBS:** Backend dör om du stänger terminalen. Om `/claude` slutar fungera:

1. Kolla terminalen - kör backend fortfarande?
2. Om nej: starta om med `npm run logseq-claude`

---

## Vad som är fixat sedan igår

✅ Bara ETT kommando (`/claude`) istället för 5 olika
✅ Smart intent-detection (listar ut vad du vill)
✅ Full kontext (sida, parent, siblings, journal, kalender)
✅ Bättre system-prompt (Claude förstår att den KAN editera)
✅ Inga "Unknown command"-fel
✅ Rensat alla gamla funktioner
✅ Claude slutar säga "jag kan inte redigera"

---

## Nästa steg (när det fungerar)

- [ ] Testa alla 5 scenarierna ovan
- [ ] Feedback: Vad fungerar bra? Vad suger?
- [ ] Eventuellt: Fler smarta intent-detections
- [ ] Eventuellt: Keyboard shortcuts istället för `/claude`

---

**Lycka till! Hör av dig om något är sönder. 🚀**

*- Claude (din AI-kompis som fixade detta)*
