Sunday HQ

FILES
index.html   the page and all its styling (open this one)
theme.js     color themes and team logos
players.js   player names, teams, projections, breakouts
real26.js    the real 2026 season for Gameday mode
engine.js    draft logic, season sim, trades, waivers
sound.js     every sound effect
live.js      live matchup and play animations
wrapped.js   the end-of-season Wrapped show
awards.js    the 50 awards and saved leagues
friends.js   online leagues with friends (holds your database address)
gameday.js   live leagues: kickoff locks, live scores, automatic weeks
ring.js      the LED ring with real games and scores
app.js       everything you see and tap
manifest.json, sw.js, icon-*.png   make the site installable as an app
update.py    gets the newest real stats (GitHub runs it by itself)
data26.json, order26.json, pre26.json   data the updater uses
Keep everything in the same folder with these exact names.

PUT IT ONLINE WITH GITHUB PAGES (easiest on a computer)
1. Unzip this folder.
2. Make an account at github.com and create a new public repository.
3. Choose "Add file", then "Upload files", and drag in the files
   themselves, not the folder. Commit the changes.
4. Open the repository's Settings, then Pages.
5. Under "Build and deployment", pick "Deploy from a branch", choose
   the main branch and the / (root) folder, and save.
6. After a few minutes that page shows your site's address.

TO UPDATE IT LATER
Upload the new versions of the files with the same names.

AUTOMATIC UPDATES
GitHub runs update.py about every two hours. It needs one file in your
repository named .github/workflows/update.yml with this inside:

name: Update stats
on:
  schedule:
    - cron: "17 */2 * * *"
  workflow_dispatch:
permissions:
  contents: write
concurrency: stats
jobs:
  update:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - run: python3 update.py
      - run: |
          git config user.name "Sunday HQ updater"
          git config user.email "actions@github.com"
          git add data26.json order26.json real26.js
          git diff --cached --quiet && exit 0
          git commit -m "New stats"
          git pull --rebase
          git push

Live scores during games come from an unofficial ESPN feed that could
stop working. Final results never depend on it.

GOOD TO KNOW
- Anyone with the address can play, and everyone gets their own league.
- Leagues save in the browser they were started in. They do not follow
  you to another device, and leagues from the Claude version do not
  carry over.
- The player projections are estimates and Sim League results are simulated.
- Not affiliated with the NFL. Before charging money or running ads,
  look into the rules on using real player names.

CREDITS
2026 stats, schedule, rosters and injuries: nflverse (nflverse.com).
Rankings: FantasyPros expert consensus, by way of DynastyProcess.
Not affiliated with the NFL.

DATABASE RULES (Firebase Realtime Database, Rules tab)
{
  "rules": {
    "leagues": {
      "$code": {
        ".read": "$code.matches(/^[A-Z0-9]{12}$/)",
        "st": {
          ".write": "$code.matches(/^[A-Z0-9]{12}$/) && newData.exists()",
          ".validate": "newData.child('s').isString() && newData.child('s').val().length < 600000 && ((!data.exists() && newData.child('v').val() === 1) || (data.exists() && newData.child('v').val() === data.child('v').val() + 1))"
        }
      }
    }
  }
}
