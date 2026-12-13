# Put it online, and keep it current

This site is plain HTML, CSS and JavaScript. There is **no build step**, so "deploying" just means putting these files on the internet — and every time you push a change, it re-publishes itself in under a minute. No npm, no framework to update.

Two good hosts, both free. Pick one, do it once, then you only ever do step "Push".

---

## Option A — GitHub Pages (recommended)

Free, HTTPS, no account juggling, and your repo is the source of truth.

### 1. Make the repo

Go to <https://github.com/new>, name it `portfolio`, keep it **Public** (Pages on free accounts needs public), don't add a README.

**Description** (paste into the repo's About field):

```
Student developer and 3D artist. My portfolio, where my character falls through the whole page. Plain HTML, CSS and JS.
```

**Topics** (About → gear icon → Topics):

```
portfolio  vanilla-javascript  svg-animation  css-animation  scroll-animation  personal-website
```

Then in a terminal, inside the `pratik-portfolio` folder:

```bash
git init -b main
git add .
git commit -F - <<'MSG'
feat: portfolio with a character that falls through the page

- SVG character rig posed in code, simulated yo-yo, sky that turns from
  morning to night as you scroll
- nav highlight that travels between the words through a goo filter
- Folio, Nobody Waited and Legacy in selected work
- all copy, links and colours in js/content.js; no build step
MSG
git remote add origin https://github.com/PratikPrasad1813/portfolio.git
git push -u origin main
```

`git commit -F -` reads the message from the heredoc, which gives you a subject line plus a body. **The `<<'MSG'` heredoc is bash only** — on Windows PowerShell use one of these instead.

**PowerShell, one line:**

```powershell
git commit -m "feat: portfolio with a character that falls through the page"
```

**PowerShell, with the body** — each `-m` becomes its own paragraph:

```powershell
git commit -m "feat: portfolio with a character that falls through the page" `
  -m "- SVG character rig posed in code, simulated yo-yo, sky that turns from morning to night as you scroll" `
  -m "- nav highlight that travels between the words through a goo filter" `
  -m "- Folio, Nobody Waited and Legacy in selected work" `
  -m "- all copy, links and colours in js/content.js; no build step"
```

(Those backticks at line ends are PowerShell's line continuation, not stray characters.)

**PowerShell, longer messages** — write it to a file and point git at it:

```powershell
@'
feat: portfolio with a character that falls through the page

- SVG character rig posed in code, simulated yo-yo, sky that turns from
  morning to night as you scroll
- nav highlight that travels between the words through a goo filter
- Folio, Nobody Waited and Legacy in selected work
- all copy, links and colours in js/content.js; no build step
'@ | Set-Content -Path msg.txt -Encoding utf8
git commit -F msg.txt
Remove-Item msg.txt
```

The `@'` must sit alone at the end of its line and the closing `'@` alone at the start of its line, or PowerShell won't recognise the here-string.

Then:

```powershell
git push -u origin main
```

A GitHub sign-in window will pop up the first time (Git Credential Manager) — sign in and it's remembered. `warning: LF will be replaced by CRLF` is Git telling you about Windows line endings; the site doesn't care, ignore it.

### 2. Turn Pages on

In the repo: **Settings → Pages** (left sidebar) →

- **Source:** `Deploy from a branch`
- **Branch:** `main` · **Folder:** `/ (root)`
- **Save**

Wait about a minute. Your site is at:

```
https://pratikprasad1813.github.io/portfolio/
```

> Want it without the `/portfolio/` on the end? Name the repo `PratikPrasad1813.github.io` instead — then the address is just `https://pratikprasad1813.github.io`.

Every push to `main` redeploys automatically, usually in 30–60 seconds. You can watch it happen under the **Actions** tab.

### 3. Optional — your own domain

Buy a domain (Namecheap, Cloudflare, ~₹800/yr), then in **Settings → Pages → Custom domain** type it and save. At your registrar add:

- `A` records for the bare domain → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` record for `www` → `pratikprasad1813.github.io`

Tick **Enforce HTTPS** once it verifies. Don't rename the repo afterwards or you'll break it.

---

## Option B — Vercel (you already use it for Folio)

1. <https://vercel.com/new> → import the `portfolio` repo from GitHub.
2. Framework Preset: **Other**. Build Command: leave empty. Output Directory: leave empty (or `.` if it asks).
3. **Deploy**.

Live at `https://<project-name>.vercel.app`. Every push to `main` ships automatically, and pull requests get their own preview links — handy for trying a redesign without touching the live site.

---

## No Git at all (quickest possible)

If you just want a link today: open [netlify.com/drop](https://app.netlify.com/drop) and drag the `pratik-portfolio` folder onto the page. Instant URL, drag the folder again to update. Come back to Option A when you want it permanent — with films and projects landing every few weeks, Git is worth the ten minutes.

---

## The update loop

Everything you'll normally change lives in **two places**:

| You are adding… | Where the change goes |
| --- | --- |
| A film, app, or project | `js/content.js` → `work.projects` |
| A new image/still | drop the file in `assets/work/` |
| A timeline milestone | `js/content.js` → `experience.items` |
| New copy, links, colours | `js/content.js` |

**1. A new film — one line:**

```js
{ title: "My Next Short", kind: "Unreal Engine 5.5", note: "short film", youtube: "VIDEO_ID",
  text: "One line about what it is.", accent: "#7fd8c4" },
```

Paste the video id from the YouTube link (`watch?v=`**`VIDEO_ID`**). The card's link *and* its still are filled in for you. If the video's title sits at the edge of its thumbnail and the 4:3 crop eats it, add a hand-cropped still: `image: "assets/work/my-next-short.jpg"` overrides the auto one.

**2. A new app or tool:**

```js
{ title: "App Name", kind: "Web app, Next.js", note: "live", href: "https://your-app.vercel.app",
  text: "One line about what it does.", image: "assets/work/app-name.jpg", accent: "#a89ae9" },
```

Put a screenshot in `assets/work/` first (any shape is fine — it's cropped to 4:3, so keep the interesting part near the middle). No screenshot yet? Drop the `image` line and add `cover: "dashboard"` (or `"terminal"`, `"notes"`, `"reel"`) for a drawn placeholder.

**3. A new milestone:**

```js
{ when: "2027 – Present", title: "Something worth announcing", org: "Where",
  summary: "One or two sentences.", stack: ["Tool", "Tool"] },
```

**Rules of thumb**

- **Order matters.** Cards and timeline entries appear in the order they sit in the array. Newest first reads best — the first three cards are the top row.
- **Accent colour** is the little dot/arrow colour on each card. Reuse your palette: `#a89ae9` lilac, `#f3a850` gold, `#93a9c7` steel, `#7fd8c4` mint, `#ffcf3f` yellow.
- **Film names are case-sensitive on the web.** `assets/work/Legacy.JPG` works on your laptop and 404s on GitHub Pages. Keep everything lowercase.
- Keep screenshots under ~400 KB (export at 1600 px wide, JPEG quality 80). The two films and Folio currently total ~650 KB.

Then publish:

```bash
git add .
git commit -m 'content: add "My Next Short" to selected work'
git push
```

A prefix in front of each message keeps the history readable once you have fifty of them:

| Prefix | For |
| --- | --- |
| `content:` | a new film, app or timeline entry |
| `copy:` | changing wording, links or contact details |
| `style:` | the character's colours, layout, spacing |
| `fix:` | something broken on a phone, a 404 image, a bad link |
| `feat:` | a new piece of the site itself |
| `chore:` | the README, the licence, `docs/` screenshots |

So the next few look like: `content: add "Legacy" behind-the-scenes reel`, `copy: contact goes to email`, `style: hoodie back to orange`.

That's it — live in under a minute. If you don't see the change, hard-refresh (**Ctrl/Cmd + Shift + R**); browsers hang on to old JavaScript.

---

## Before you share the link

- [ ] **Email in the contact section.** In `js/content.js`, set `contact.email`. The big link becomes your address with a working copy button; while it's empty it points at YouTube.
- [ ] **Link preview.** In `index.html`, uncomment the `og:image` line and make it the full URL of your site followed by `/docs/hero.jpg`.
- [ ] **Check it on your phone.** The layout changes at 860 px, nav drops the Experience link, and cards go single-column.
- [ ] **The "This page" card is gone** — if you want a card for the portfolio itself later, screenshot it and add it to `work.projects` like any other project.

## Housekeeping

- `docs/*.jpg` are only for this README. The site never loads them, so they're safe to replace or delete.
- `LICENSE` has your copyright plus Ravi's original MIT notice underneath — keep both, the licence requires it.
- Nothing here needs updating over time like a framework would. A film added in 2029 costs the same two commands as one added today.
