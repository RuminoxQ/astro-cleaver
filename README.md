# Astro Cleaver

A space slicing game you play with your hands through a webcam, or with a mouse or touch.
High scores are shared between every screen at the event, and each one is deleted after 24 hours.

Created by **Kiu Kwan Tai**. © 2026 Kiu Kwan Tai. All rights reserved.

## 1. Set up Firebase (about 5 minutes)

1. Go to https://console.firebase.google.com and create a project. You can say no to Analytics.
2. Open **Realtime Database** and choose **Create Database**. Pick the location nearest the event (Singapore for Malaysia) and start in **locked mode**.
   Use Realtime Database, not Firestore. They are different products.
3. Open the **Rules** tab, delete what is there, paste everything from `database.rules.json`, and choose **Publish**.
4. Open the **Data** tab and copy the address at the top. It ends in `firebasedatabase.app` or `firebaseio.com`.
5. Open `config.js` and paste the address between the quotes.

The address is not a password, so it is fine for it to be public. The rules decide what people can do.

## 2. Put it on GitHub Pages

1. Create a **public** repository and upload everything in this folder, including the hidden `.github` folder.
2. Open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. Wait a minute or two. The game is at `https://YOUR-NAME.github.io/REPOSITORY/`.

The camera only works on an `https` address. GitHub Pages gives you one.

## 3. Turn on the hourly clean-up

1. Open the **Actions** tab. If GitHub asks, enable workflows.
2. Choose **Clear scores older than 24 hours**, then **Run workflow** once to check it works.

It then runs by itself about once an hour. GitHub turns scheduled jobs off after 60 days without changes to the repository, so run it once by hand before each event.

## How the 24 hours works

- The game never shows a score older than 24 hours.
- It is deleted from Firebase the next time someone opens the game, or by the hourly clean-up. That is usually within an hour or two of expiring.
- The rules only let people add a score or delete one that is over 24 hours old. Nobody can change a score or wipe the board.

To clear the board early, open the Data tab in Firebase and delete `scores`.

## Before the event

- Open the game on the event computer, play one round and save a name. Check it shows up on a second device.
- If High scores says "No connection", check the address in `config.js` and that the rules were published.
- If the internet drops, scores are kept on that device and sent when it comes back.
- Stand the player facing a light, not with a window behind them.

## Running it at the event

- Press **Turn on camera** once at the start of the day. It stays on between players.
- After a round, the player swipes to play again, or chooses **Next player**. That runs the setup again for the new person.
- If nobody is there, the game counts down and gets ready for the next player by itself.
- To switch the camera off, use a mouse: **Settings**, then **Turn off**. Hands cannot press it.

## Good to know

- Scores are sent by the player's browser, so a skilled person could send a fake one. The rules block impossible values, not every fake. For prizes, have staff watch the winning round.
- Names are public. The game blocks rude words, and hides any that get into the database another way.
- To change how hard the game is, search `index.html` for `const LEVELS`.

## Copyright

© 2026 Kiu Kwan Tai. All rights reserved. This repository is public so the game can be played, not so it can be reused. See `LICENSE`.

Hand and body tracking is by Google (MediaPipe, Apache 2.0). The Kanit and Rubik fonts are under the SIL Open Font License. See `THIRD-PARTY.txt`.
