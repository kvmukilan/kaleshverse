# KaleshVerse

Thirteen small browser games about everyday Indian chaos. Static site: plain HTML, CSS and JavaScript, no build step.

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000/ .

## Deploy

Served by GitHub Pages from the root of `main` at https://kvmukilan.github.io/kaleshverse/ . When moving to another address, update `site.shareUrl` in `js/config.js` and `og:url` / `og:image` in `index.html`.

## Layout

- `index.html`, `css/site.css`, `js/core.js`, `js/main.js`: hub and game shell
- `js/config.js`: site settings (`order`, `shareUrl`, `sponsors`, `short` names for hub tiles) and base tuning
- `og.jpg`: link preview image
- `js/games/<id>.js`: one file per game, registering `KV.games.<id>`
- `js/config/<id>.js`: tuning numbers for that game
- `css/games/<id>.css`: styles for that game, selectors prefixed `.<id>-`

## Add a game

Create the three files above, add their tags to `index.html` (config before `js/core.js`, game before `js/main.js`) and add the id to `site.order`.

## Shell contract (optional extras a game may use)

- `api.end({ ..., sub, stars, nextLabel })`: `sub` is a small line above the title ("Day 3 of 10"), `stars` (0-3) draws stars under it, `nextLabel` replaces "Play again" on the main button (it still just restarts the game, which reads its own saved progress).
- `KV.games.<id>.progress = () => 'Day 4 of 10 · 9 stars'`: shown on the hub card and the intro; return `''` when nothing is saved.
- `KV.games.<id>.stars = () => 9`: optional total for the hub star count. Without it the shell adds up the best `stars` it has seen per distinct `sub`.
- `KV.games.<id>.skipIntro = true`: returning players (saved progress or a finished round) skip the intro and land on the game's own first screen.
- The shell hides the stage while the intro or result sheet is open, and ignores `api.hud` / `api.end` calls from a round that has been left.
