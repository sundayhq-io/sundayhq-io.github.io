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
app.js       everything you see and tap
Keep all eleven in the same folder with these exact names.

PUT IT ONLINE WITH GITHUB PAGES (easiest on a computer)
1. Unzip this folder.
2. Make an account at github.com and create a new public repository.
3. Choose "Add file", then "Upload files", and drag in the eleven files
   themselves, not the folder. Commit the changes.
4. Open the repository's Settings, then Pages.
5. Under "Build and deployment", pick "Deploy from a branch", choose
   the main branch and the / (root) folder, and save.
6. After a few minutes that page shows your site's address.

TO UPDATE IT LATER
Upload the new versions of the files with the same names.

GOOD TO KNOW
- Anyone with the address can play, and everyone gets their own league.
- Leagues save in the browser they were started in. They do not follow
  you to another device, and leagues from the Claude version do not
  carry over.
- The player projections are estimates and all results are simulated.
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
