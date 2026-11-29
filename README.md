# Abu Raihan — GitHub Pages Portfolio

A free, no-build personal website built from your CV.
**Edit one file (`data.js`) and the whole site updates.** No coding, no install, no framework.

Live sections: **Home · Education · Industry · Research · Projects · Grants · Award & ECA · Footprint · Contact**

---

## 🚀 Publish it in 5 minutes (easiest way — no Git needed)

### Step 1 — Create the repository
1. Go to [github.com](https://github.com) and sign in (create a free account if you don't have one).
2. Click **+ → New repository**.
3. **Repository name:** `abu-raihan.github.io`
   > ⚠️ Replace `abu-raihan` with **your exact GitHub username**. This special name makes your site live at `https://abu-raihan.github.io` — no extra settings.
4. Set it to **Public**, tick **Add a README file** (you can overwrite it later), click **Create repository**.

### Step 2 — Upload these files
1. In your new repository, click **Add file → Upload files**.
2. Drag **all the files from this folder** (`index.html`, `style.css`, `script.js`, `data.js`, `README.md`) **and the `assets/` folder** into the upload box.
   > Make sure `assets/` contains `Abu_Raihan_CV.pdf` and `profile.jpg` — the download button and photo need them.
3. Click **Commit changes**.

### Step 3 — Turn on GitHub Pages
1. Go to **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/(root)**. Click **Save**.
4. Wait 1–2 minutes, refresh the Pages page — it will show:
   > ✅ *Your site is live at https://abu-raihan.github.io*

### Step 4 — Check it
Open `https://YOUR-USERNAME.github.io` in your browser. If you see the old version, hard-refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac).

> **Want a different address?** Name the repo anything (e.g. `portfolio`) and your site will be at `https://YOUR-USERNAME.github.io/portfolio/` — everything still works.

---

## ✏️ How to customise — only edit `data.js`

Open `data.js` on GitHub (click the file → ✏️ pencil icon → edit → **Commit changes**) or edit it on your computer and re-upload it. The site updates in a minute.

| I want to… | Do this in `data.js` |
|---|---|
| Change name, title, about, phone, email | `profile:` at the top |
| **Add / change my photo** | Put your photo in `assets/` as `profile.jpg`, or change `photo:` to its name. If the file is missing, your initials show instead |
| **Change the CV download** | Replace `assets/Abu_Raihan_CV.pdf` with your new PDF (same name is easiest), or change `cvFile:` |
| **Add a social link** | Copy a line in `socials:`, change `label` + `url`. Set `url: ""` to hide one. LinkedIn / Google Scholar are already in |
| Add a job, degree, project, paper | Copy a whole `{ ... }` block in that list, paste it below, change the text |
| **Add a grant** | `grants:` is empty on purpose (your CV has none yet). Delete `[]` and paste the example from the comment above it |
| Add an award or ECA | Copy a line in `awards:` or `eca:` |
| Add a place to the map | Copy a block in `footprint:` — get lat/lng by right-clicking the place in Google Maps |
| **Add a brand-new section** | 1) Add `{ id: "blog", label: "Blog", enabled: true }` to `sections:`  2) Copy any `<section>` block in `index.html` (search `ADD NEW SECTIONS HERE`) and change its `id` + heading |
| Hide a section | Set `enabled: false` for it in `sections:` — no need to delete anything |
| Change colours | Edit `--green:` in `style.css` (only if you want to) |

**Golden rule:** only change text inside `"quotes"`. Keep the quotes and the commas after each `{ ... }` block.

---

## 📁 What's in this folder?

```
├── index.html              ← page structure (the 9 sections)
├── style.css               ← colours, layout, mobile + dark mode
├── script.js               ← reads data.js and builds the page, search, map, filters
├── data.js                 ← ⭐ EDIT THIS FILE ONLY — all your content lives here
├── README.md               ← this guide
└── assets/
    ├── Abu_Raihan_CV.pdf   ← your CV, linked by the Download CV buttons
    └── profile.jpg         ← your photo (currently a placeholder — replace it)
```

## ✨ Features already built in

- **Dynamic:** everything renders from `data.js` — menu, stats, skills, timeline, cards and map all update from that one file
- **Search:** type in Research / Projects to filter instantly; click a tag to filter projects
- **Footprint map:** interactive OpenStreetMap (Leaflet, free, no API key) with pins for Bergen, Dhaka, Patuakhali, Rangabali, Cox's Bazar, Barishal, Khulna
- **Dark mode:** 🌙 button top-right, remembered in the browser
- **Mobile-friendly:** menu collapses, cards stack, map resizes
- **CV download:** buttons on Home + Contact download `assets/Abu_Raihan_CV.pdf`
- **Grants empty state:** shows a helpful "add your first grant" card until you add one — the section never looks broken

## 🧪 Test it on your computer first (optional)

No install needed — just double-click `index.html`, or run:

```bash
cd github-page-abu-raihan
python3 -m http.server 8000
# then open http://localhost:8000
```

## ❓ Troubleshooting

| Problem | Fix |
|---|---|
| Site shows 404 | Repo name must be exactly `YOUR-USERNAME.github.io`, branch `main`, folder `/(root)`. Wait 2 min and hard-refresh |
| Photo doesn't show | File must be at `assets/profile.jpg` (exact spelling, lowercase) and `photo:` in `data.js` must match it |
| CV button downloads nothing | Check `assets/Abu_Raihan_CV.pdf` was uploaded — GitHub upload sometimes skips folders; upload the folder again |
| Old text still showing | GitHub Pages caches for ~1 min. Hard-refresh (`Ctrl+Shift+R`) and check you committed the edit |
| Map is blank | The map needs internet for tiles. The place list below it still works offline |

## 📄 Content source

All content is from `Curriculum_Vitae__CV__of_Abu_Raihan.pdf` (Nov 2026):
MSc (3.95/4.00) & BSc (3.735/4.00), PSTU · NERSC Bergen, JAGO NARI, GMGI Solutions, BRAC · 2 projects · 1 publication (2022) · IELTS 6.5 · Awards: Deans' Merit List, Education Board Scholarship, 2nd place poster — Global Climate Talk 2024.

> **Note:** LinkedIn / Google Scholar URLs in `data.js` are placeholders — replace them with your real profile links. The CV PDF lists them by name only, without URLs.
