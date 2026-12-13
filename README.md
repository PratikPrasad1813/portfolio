# Pratik Prasad — portfolio

My portfolio, where I get knocked out of my chair and fall through the whole page.

I'm Pratik, a class 10 student. I build software and 3D worlds — [Folio](https://folio-management-studio.vercel.app), short films in Unreal Engine and Blender — and I put all of it online as I make it.

Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.

It opens on a morning sky with my name in giant letters and me sitting in front of it, coffee in one hand and a yo-yo in the other. Scroll, and I leave the chair. I tumble past the About section, the projects and the timeline while the sky goes from morning to golden hour to night, and I land on my feet next to the contact link. The coffee survives. So does the yo-yo.

![The hero: a character sitting on an office chair in front of the word PRATIK](docs/hero.jpg)

| | |
| --- | --- |
| ![About section with the character falling past](docs/about.jpg) | ![Project cards pinned up like photos](docs/work.jpg) |
| ![Experience timeline with a paper plane on a dotted path](docs/experience.jpg) | ![Night sky contact section with the character landed](docs/contact.jpg) |

## What's on it

- **Folio** — a workspace for projects, tasks, ideas and a bring-your-own-key AI. Next.js 16, PostgreSQL, Drizzle ORM, encrypted Google Calendar sync. Live and open source.
- **Nobody Waited** and **Legacy** — short films written, lit and rendered in Unreal Engine 5.4 and Blender.

## What's in it

- **An opening sequence.** Behind film bars, an altitude readout climbs to 3,800 m while cloud rushes past. The name slams in one letter at a time, then I drop out of the sky into the chair and the letters jump from the impact. Scroll at any point to skip it.
- **A character that is animated, not a set of pictures.** He's drawn in SVG as jointed parts and posed in code, so his arms and legs flail in the wind, his hair stands on end, his eyes follow your cursor while he's seated, and he bends his knees when he lands. The cube on his chest is drawn, not a sticker.
- **A yo-yo on a real string.** It's simulated, so it drops and sleeps while he sits, trails overhead during the fall, and swings away if you nudge it with your cursor.
- **A sky that keeps time with the fall.** Morning, day, golden hour, then night with stars and a moon.
- **Clouds made in code.** Every cloud is generated from noise when the page loads. There are no cloud images.
- **An altimeter.** It counts down from 3,800 m to 0 as you scroll.
- **Letters you can push.** The name leans away from your cursor and drifts apart as you scroll past it.
- **A flight path.** A paper plane follows a dotted route through the timeline and lights up each stop as it passes.
- **A highlight that behaves like a liquid.** The pill in the nav is a weight on a spring chasing a continuous position between the words, not a class that gets switched. It sets off while the next section is still coming up, stretches as it goes, and a second blob lags behind it so an SVG goo filter melts the two together.
- **A tiny game in the footer.** A pixel version of me jumps over code brackets. Press space or tap. Your best score is saved in your browser.
- **Works on phones**, and calms down if your device asks for reduced motion.

## Run it

There is nothing to install and no build step.

```bash
git clone <this repo>
```

Then open the folder and double-click `index.html`. If you prefer a local server, run this inside the folder:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Put it online

See **[DEPLOY.md](DEPLOY.md)** for the one-time setup (GitHub Pages or Vercel, both free) and the two-command update loop. Short version: no build step, so pushing the files is the deploy.

## Change it

Every word on the page lives in [`js/content.js`](js/content.js): the name, the About text, projects, timeline, links and the character's colours. Change it, save, refresh.

- **Name and title:** `name` is the giant word in the hero, `docTitle` is the browser tab.
- **Projects:** each one has a title, a one-line description, a link and a 4:3 picture in `assets/work/`. Films can name a `youtube` id instead and get their link and still for free. No picture at all? Set `cover` to `"dashboard"`, `"terminal"`, `"notes"` or `"reel"` and a drawn placeholder is used instead.
- **Contact:** leave `email` empty and the big link uses `primary` instead. Add an email and it becomes your address with a copy button.
- **The character:** change `skin`, `hair`, `eyes`, `hoodie`, `pants` and `shoes` to look more like you.

## How it's built

Plain HTML, CSS and JavaScript. No framework, no libraries, no bundler.

| File | What it does |
| --- | --- |
| `index.html` | The page skeleton |
| `css/style.css` | Layout, type and the CSS-only animations |
| `js/content.js` | All the text, links and colours |
| `js/main.js` | The character rig, the yo-yo, scroll choreography, clouds, flight path, the nav highlight and the game |
| `assets/work/` | Project screenshots and film stills |

A few details, if you're reading the code:

- The character has five poses (sit, fall, brace, squat, cheer). Each joint is a small spring that chases the current pose, which is why the motion overshoots and settles instead of snapping.
- His route down the page is a smooth curve through a handful of waypoints. At the top he is glued to the chair and at the bottom to the ground, and the code blends between those and the free fall.
- The yo-yo is a weight on a string of changing length. It's simulated in screen space and then drawn back into the character's rotating body, so it hangs with gravity when he's upright and streams upward when he's falling.
- The nav highlight is not a class toggle. `navTarget()` turns the scroll position into a fractional index between the words — driven by how close the next section is to the top of the viewport — and `navFrame()` springs the pill towards it. The trailing blob follows the lead with a slower time constant, and the `#nav-goo` filter in `index.html` blurs and re-thresholds the alpha of the two so they merge into one moving shape.
- The sky is four fixed gradients that cross-fade with scroll position.
- Fonts are Archivo and JetBrains Mono, loaded from Google Fonts.

## Credits

This started as [Ravi Paribrajak's Character Portfolio](https://github.com/Ravi-paribrajak/Character_Portfolio), which is open source under the MIT licence. The falling character rig, the yo-yo, the sky, the clouds and the game are his work; I re-dressed them, rewrote the copy, recoloured the character, added the liquid nav highlight and swapped in my own projects.

Everything in `assets/work/` and every word in `js/content.js` is mine.

## Licence

MIT, held by me — see [LICENSE](LICENSE). Use it, change it, ship your own portfolio with it.

Because this is built on Ravi's MIT-licensed code, his original copyright notice is kept in the same file, as the licence requires. That notice covers his part of the code; the rest is mine.
