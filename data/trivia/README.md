# Trivia question bank

One JSON file per topic: `data/trivia/<edition>/<topic>.json`. Check with `node tools/check-trivia.js`.

    {
      "edition": "gujarat", "topic": "food", "checked": "YYYY-MM-DD",
      "sources": { "s1": { "url": "https://...", "note": "what this page confirms" } },
      "questions": [{
        "id": "guj-food-001",
        "q": "Name a ...",
        "tag": "Farsan",
        "complete": true,
        "scope": "Exactly what counts, and what does not",
        "recheck": null,
        "answers": [
          { "a": "Khandvi", "alt": ["khandavi", "patudi"], "gu": "ખાંડવી", "t": 2, "src": ["s1"], "fact": "optional short line" }
        ],
        "reject": [{ "a": "Common wrong answer", "why": "short reason" }]
      }]
    }

- `tag`: topic name shown before the question; must not give an answer away.
- `complete`: true only when the accepted list is every correct answer (a closed list from an authoritative source).
- `recheck`: null for settled facts, else a date by which to look again. Write the question so its answers stay true ("has ever", "as of 2026").
- `t`: guessed rarity, 1 (most people say it) to 4 (very few would). A guess, not player data.
- `alt`: other names, abbreviations and romanisations. Case, spaces, punctuation and small typos are handled by the game.
- `gu` / `kn`: the name in Gujarati / Kannada script where a source shows it.
- `src`: the pages, actually opened, that confirm this answer to this question.
- `quiet`: true for names taken in bulk from OpenStreetMap by `tools/import-map.js`. They are accepted and scored but never shown as examples. That data is © OpenStreetMap contributors, under the ODbL.
