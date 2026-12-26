# KaleshVerse

Twenty one small browser games about everyday Indian chaos. Static site: plain HTML, CSS and JavaScript, no build step.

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

## Live online play

Gully Cricket can be played live by two people on their own phones. `server/` is a small Cloudflare Worker that pairs them and passes messages on; the batting side's phone runs the match. The feature stays hidden until `site.online.url` in `js/config.js` is set.

Deploy (free plan is enough): in Cloudflare open Workers & Pages, Create application, GitHub, pick this repository, and set the root directory to `server`. Then put the Worker's `https://....workers.dev` address in `site.online.url` and push. If the site moves to another domain, add it to `ALLOWED_ORIGINS` in `server/wrangler.jsonc`.

Run locally: `cd server && npm install && npm run dev`, serve the site on port 8000, and set `site.online.url` to `http://localhost:8787`.

## Two groups of games

`js/kal/` holds the eight "Dimaag wale" games (choose, allot, argue). Each file carries its own settings and is registered as `kal-<name>`, with styles in `css/kal.css`. They are listed in `site.kal` in `js/config.js` and load after the page is up. The "Haath wale" games stay in `js/games/`.

## Hatke Bol (daily trivia)

`js/kal/hatke.js` is the game, `js/kal/hatke-match.js` decides whether a typed answer counts, `css/kal-hatke.css` has the styles. The settings (start date, seconds, stakes, points) are at the top of `hatke.js`.

Questions live in `data/trivia/<edition>/`, each answer with its source; the format is in `data/trivia/README.md`. After changing them:

    node tools/check-trivia.js     # format, sources, clashing spellings
    node tools/test-match.js       # types every answer with and without mistakes
    node tools/build-trivia.js     # writes one file per day to data/trivia/play/

Days already in `data/trivia/schedule-<edition>.json` never change; new questions become new days at the end. To mix new questions into days nobody can have played yet, run the build with `--keep N`, where N is at least tomorrow's day number. Questions with a `recheck` date need another look by then.

A result may pass `practice: true` (does not touch the best score) and `shareText` (replaces the usual share sentence) to `api.end`.

Reading speed: `site.readPace` in `js/config.js` stretches the timers, rounds and gaps of the "Dimaag wale" games together, so scores and star targets stay fair. 1 is the original speed.
