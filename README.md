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
| `index.html` | The game: page, design and game code |
| `api/join.js` | A small server function that allows each game code on 3 devices only |
| `README.md` | This guide |

Keep this folder structure exactly:

```
mark-duel/
├── index.html
├── README.md
└── api/
    └── join.js
```

---

## How to host it on Vercel (free)

The game needs a tiny free database (Upstash for Redis) to count how many devices have used each code.

### 1. Put the files on Vercel
- **With GitHub (recommended):** upload the folder to a GitHub repository, then in Vercel choose **Add New → Project** and import that repository.
- **Without GitHub:** install the Vercel CLI and run `vercel --prod` inside the folder.

The `api` folder must be uploaded too, or the code check won't work.

### 2. Add the database
1. In your Vercel project, open the **Storage** tab.
2. Choose **Create Database → Upstash for Redis** and pick the **free** plan.
3. Connect it to your project. Vercel adds the settings `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you.

### 3. Add a secret (recommended)
1. Go to **Settings → Environment Variables**.
2. Add `MD_SECRET` with any long random text, for example `k29Xp8...` (at least 30 characters).
3. Don't share it. It keeps the questions secret.

### 4. Redeploy
Go to **Deployments**, open the latest one, and choose **Redeploy**, so the new settings take effect.

### 5. Check the setup
Open `https://<your-site>.vercel.app/api/join` in a browser. You should see:

```
{"function":"ok","database":"ok","secret":"ok"}
```

- **404 / page not found:** the `api` folder wasn't uploaded. Upload it and redeploy.
- **database: NOT CONNECTED:** do step 2, then redeploy.
- **database: ERROR:** the database settings are wrong. Reconnect the store in Storage and redeploy.

### 6. Test it
Open your link, enter a name and a new code, and tap **Start my 5 rounds**. If it starts, everything works. If you see *"The game server is not working"*, check steps 2 to 4.

---

## How to play

1. **Make a game code.** One player opens the link, taps **Make a new code for me**, and sends the code (for example `K7MPQ`) to the group.
2. **Everyone joins.** Each player opens the link and enters their **own name** and the **same game code**.
3. **Play 5 rounds.** Each player plays all 5 rounds on their own phone.
4. **Send your result code.** At the end, tap **Copy my code** and paste it in the group chat.
5. **See the winner.** When all 3 codes are in, anyone taps **Combine result codes**, pastes them, and taps **Show the winner**.

Your first try counts. Play only once.

### One code = 3 devices only
- Each game code can be opened on **3 devices at most**, one per team member.
- If a 4th device tries, it sees: *"This code is already used on 3 devices. Please make a new code and share it with your team members."*
- If that happens, someone may have used two phones. Make a **new code**, share it, and everyone plays again.
- One phone can only join a code under **one name**. It can't come back as a different person.
- Two devices can't use the same name on one code.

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
- **No previewing:** the questions come from the server only after a device joins the code. Seeing them uses up one of the 3 places, so a player can't look at the questions on a second phone first without the team noticing.
- **Clear rules:** the points decide the marks, not anyone's opinion.
- **Mixed skills:** no single skill decides the winner.
- **Can't be edited:** each result code has a check built in, so the game rejects a changed code.

---

## Where is the data stored?

**On the server (Upstash Redis, through Vercel):** only what the 3-device limit needs.
- the game code
- a random device ID for each phone (it says nothing about the person or phone)
- the name entered on that device

These records are deleted automatically after **30 days**. Scores are **not** stored on the server.

**On each phone:** the device ID and the player's result code, in the browser's local storage.

**In the result code:** the name, game code and scores. It goes only where the player pastes it, like the team chat.

**Combine result codes** works out the winner on the phone of whoever pastes the codes.

---

## Important notes

- **Everyone must use the same version.** If you update `index.html`, re-upload it and make sure all 3 players use the new link. Different versions give different questions.
- **Same game code, different names.** Two players with the same name are rejected when combining.
- **Limits of the check:** a device is recognised by an ID saved in its browser. If someone clears their browser data or uses private mode, that counts as a new device and uses one of the 3 places. The team then notices because a member is blocked, so make a new code.
- **Opened by mistake?** Even opening the code and tapping Start on a 4th device is blocked. Just make a new code.
- **Needs internet** to start the game, because the code is checked on the server.
- **Works on** any modern phone or laptop browser (Chrome, Safari, Edge, Firefox). It needs internet only to load the page and font.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| "These codes come from different games" | Someone typed a different game code. Check that all 3 match exactly. |
| "Code is missing, incomplete or has been changed" | Ask that player to tap **Copy my code** again and paste the full code. |
| "You already played this game" | This phone has already played this code. The saved result code is shown again. |
| "This code is already used on 3 devices" | Make a new code and share it with your team. Everyone plays again with the new code. |
| "Someone on another device already joined this code as …" | Use your own name. If that really is you on a new phone, make a new code with your team. |
| "Game server not found" | The `api` folder isn't uploaded. Upload it and redeploy. |
| "Game server has no database connected" | Do Vercel setup step 2, then redeploy. |
| "The game server could not reach its database" | Open `/api/join` on your site to see the problem (setup step 5). |
| "Could not check the code" | Check your internet and try again. |
| Copy button doesn't work | Press and hold the code box, then choose **Select all** and **Copy**. |
| Questions look different between players | Someone is using an old version. Everyone should use the same link. |
