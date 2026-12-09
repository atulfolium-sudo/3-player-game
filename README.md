# Mark Duel

A small online game for 3 players that decides how to share marks fairly:

| Place | Marks |
|---|---|
| 1st | 1 mark |
| 2nd | 0.5 marks |
| 3rd | 0 marks |

Each player plays on their own phone, from anywhere. Everyone gets exactly the same questions, so the result depends on how you play, not on luck or opinion.

---

## What's included

| File | What it is |
|---|---|
| `index.html` | The whole game in one file: page, design and game code |
| `README.md` | This guide |

There is no server, no database and nothing to install.

---

## How to host it (free, about 2 minutes)

### Option 1: Netlify Drop (easiest)
1. Put `index.html` in a new, empty folder.
2. Go to **https://app.netlify.com/drop** and sign up free.
3. Drag the folder onto the page.
4. Copy the link Netlify gives you (for example `https://xyz-123.netlify.app`) and send it to your group.

To update the game later, open your site in Netlify, go to **Deploys**, and drag the folder in again.

### Option 2: GitHub Pages
1. Create a new public repository and upload `index.html`.
2. Go to **Settings → Pages**, choose the `main` branch, and save.
3. Your link will be `https://<your-username>.github.io/<repo-name>/`.

### Option 3: tiiny.host
Upload `index.html` at **https://tiiny.host** and share the link. Free links may expire after a few days.

---

## How to play

1. **Make a game code.** One player opens the link, taps **Make a new code for me**, and sends the code (for example `K7MPQ`) to the group.
2. **Everyone joins.** Each player opens the link and enters their **own name** and the **same game code**.
3. **Play 5 rounds.** Each player plays all 5 rounds on their own phone.
4. **Send your result code.** At the end, tap **Copy my code** and paste it in the group chat.
5. **See the winner.** When all 3 codes are in, anyone taps **Combine result codes**, pastes them, and taps **Show the winner**.

Your first try counts. Play only once.

---

## The 5 rounds

| # | Round | What you do | Best score |
|---|---|---|---|
| 1 | Lightning reflex | Tap the box as soon as it turns green. Tapping too early adds 1 second. | Fastest |
| 2 | Quick maths | Answer 5 easy sums. Each wrong answer adds 3 seconds. | Fastest |
| 3 | Memory digits | Remember a number that grows by one digit each time. | Longest number |
| 4 | Colour trap | Tap the colour of the ink, not the word. 6 words. Each mistake adds 1 second. | Fastest |
| 5 | Blind timer | Stop a clock at exactly 5.00 seconds. It hides after 2.5 seconds. | Closest to 5.00 s |

The rounds test speed, maths, memory, focus and judgement, so different players have a chance in different rounds.

---

## Scoring

- In each round, the best player gets **3 points**, second gets **2**, and third gets **1**.
- Equal scores get equal points.
- After 5 rounds, the highest total wins.
- **Ties:** the better blind-timer score wins. If that is also equal, the faster reflex wins.

---

## Why it's fair

- **Same questions for everyone:** the game code fixes the sums, digits, colours and reflex delay, so all players face identical challenges.
- **Clear rules:** the points decide the marks, not anyone's opinion.
- **Mixed skills:** no single skill decides the winner.
- **Can't be edited:** each result code has a check built in, so the game rejects a changed code.

---

## Where is the data stored?

Nowhere online.

- Scores stay in the player's own browser while they play.
- At the end, the name, game code and scores are packed into the **result code**. That code is the only copy of the result, and it goes wherever the player pastes it.
- Each phone saves its own result in the browser's local storage, so the same player can't replay the same game on that phone.
- **Combine result codes** works out the winner on the phone of whoever pastes the codes. Nothing is sent to any server.

The hosting site (Netlify, GitHub and so on) only stores `index.html`. It never sees scores.

---

## Important notes

- **Everyone must use the same version.** If you update `index.html`, re-upload it and make sure all 3 players use the new link. Different versions give different questions.
- **Same game code, different names.** Two players with the same name are rejected when combining.
- **Honesty rule:** someone could replay on a different phone or browser. Agree as a group that the first try counts.
- **Works on** any modern phone or laptop browser (Chrome, Safari, Edge, Firefox). It needs internet only to load the page and font.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| "These codes come from different games" | Someone typed a different game code. Check that all 3 match exactly. |
| "Code is missing, incomplete or has been changed" | Ask that player to tap **Copy my code** again and paste the full code. |
| "You already played this game" | That name has already played this code on this phone. The saved result code is shown again. |
| Copy button doesn't work | Press and hold the code box, then choose **Select all** and **Copy**. |
| Questions look different between players | Someone is using an old version. Everyone should use the same link. |
