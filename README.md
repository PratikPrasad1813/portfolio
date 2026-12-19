# Pratik Prasad — portfolio

My portfolio, where I get knocked out of my chair and fall through the whole page.

I'm Pratik, a class 10 student. I build software and 3D worlds — [Folio](https://folio-management-studio.vercel.app), [Chronicle of Bharat](https://chronicle-of-bharat.vercel.app), short films in Unreal Engine and Blender — and I put all of it online as I make it.

Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.

It opens on a morning sky with my name in giant letters and me sitting in front of it, coffee in one hand and a yo-yo in the other. Scroll, and I leave the chair. I tumble past the About section, the projects and the timeline while the sky goes from morning to golden hour to night, and I land on my feet next to the contact link. The coffee survives. So does the yo-yo.

## What's on it

- **Folio** — a workspace for projects, tasks, ideas and a bring-your-own-key AI. Next.js 16, PostgreSQL, Drizzle ORM, encrypted Google Calendar sync. Live and open source.
- **Chronicle of Bharat** — an interactive history of India across four chronicles (Ancient, Medieval, Colonial, and Post-Independence) with a Rajasthan deep study, 13 thematic modules, cross-era timeline, atlas, flashcards, revision notes, and quiz.
- **Nobody Waited** and **Legacy** — short films written, lit and rendered in Unreal Engine 5.4 and Blender.

## Run it

There is nothing to install and no build step.

Open the folder and double-click `index.html`. If you prefer a local server, run this inside the folder:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Change it

Every word on the page lives in [`js/content.js`](js/content.js): the name, the About text, projects, timeline, links and the character's colours. Change it, save, refresh.

## Credits

This started as [Ravi Paribrajak's Character Portfolio](https://github.com/Ravi-paribrajak/Character_Portfolio), which is open source under the MIT licence. The falling character rig, the yo-yo, the sky, the clouds and the game are his work; I re-dressed them, rewrote the copy, recoloured the character, added the liquid nav highlight and swapped in my own projects.

Everything in `assets/work/` and every word in `js/content.js` is mine.
