# Business Labs website

![The first screen of the website](05_High_Fidelity_Design/Live_Scenes/Desktop/01%20Hero.jpg)

## What is this?

This is the new website design for **Business Labs**, a digital and technology agency in Hyderabad, India.

It is a **clickable prototype**, not the finished live website. You can open it, scroll it and click through every page, but the forms do not send anything.

## The idea

The Business Labs logo becomes a 3D keyboard key made of blue plastic and glass. The key leads you through the site:

1. **Problem.** Loose blocks float around. Work is scattered.
2. **Solution.** As you scroll, the blocks line up into a keyboard. Everything works as one.
3. **Services.** The key presses down, and each service rises out of it.
4. **AI.** Messy papers go through the key and come out in order.
5. **How we work.** The key is built in layers, one for each stage.
6. **Start.** Press the key to begin a project.

| Order | Services | AI |
|---|---|---|
| ![Blocks form a keyboard](05_High_Fidelity_Design/Live_Scenes/Desktop/05%20Order.jpg) | ![A service rises from the key](05_High_Fidelity_Design/Live_Scenes/Desktop/09%20Service%20-%20Commerce.jpg) | ![Papers pass through the key](05_High_Fidelity_Design/Live_Scenes/Desktop/12%20AI%20drafts.jpg) |

## See it

Download the project and open **`07_Prototype/index.html`** in Chrome, Safari or Edge. There is nothing to install.

Things to try:
- Press the key on the first screen.
- Open "Start a project" and watch the key gain a layer with each answer.
- Click "Review index" in the footer to see every page in one list.
- Click "Show review notes" in the footer to see what still needs real content.

## Pages

Home, Services (five service pages), Work, Case study, About, Insights, Article, Contact, Project enquiry and a 404 page. All are designed for desktop, tablet and mobile.

## What is in each folder

| Folder | What you will find |
|---|---|
| `00_Project_Documentation` | Decisions, and the reasons for them |
| `01_Research` | What we learned about the company |
| `02_Brand_Foundations` | Logo rules and tone of voice |
| `03_Design_System` | Colours, type, spacing and components |
| `04_Living_Logo` | How the 3D key looks, moves and behaves |
| `05_High_Fidelity_Design` | Pictures of every screen, and the Figma importer |
| `06_Components` | List of reusable parts |
| `07_Prototype` | The clickable website and its source code |
| `08_Assets` | Logo files, 3D images and 3D models |
| `09_Handoff` | Notes for developers |
| `10_Review_and_Feedback` | What to confirm, a feedback form, and Version 1 |

## For developers

The prototype uses plain JavaScript and CSS, with [Three.js](https://threejs.org) for the 3D. You need [Node.js](https://nodejs.org) to build it.

```bash
cd 07_Prototype/source
npm install
npm run build
```

This updates two things:

- `07_Prototype/index.html`: one file you can open or send to someone.
- `07_Prototype/site`: the fast version for the internet. This is the one Vercel uses.

### Put it online with Vercel

1. Push this project to GitHub.
2. On [vercel.com/new](https://vercel.com/new), sign in with GitHub and import `BusinessLabs`.
3. Press **Deploy**. Leave every setting as it is; `vercel.json` already has them.

After that, every push updates the website. It is hidden from Google for now. To let Google list it, remove `X-Robots-Tag` from `vercel.json` and the `noindex` line and `robots.txt` rule in `07_Prototype/source/build.mjs`, then build again. Do this only after the client names and quotes are approved.

### Speed

The page shows text and a picture first, then loads the 3D. On a slow connection or a low-power device it keeps the picture and offers a **Show in 3D** button.

### Where the code lives

| File in `source/src` | What it does |
|---|---|
| `data.js` | Services, projects and articles |
| `pages.js` | The page layouts and their text |
| `style.css` | The look of the site |
| `world.js` | The 3D objects |
| `story.js` | Connects scrolling to the 3D scenes |
| `app.js` | Menus, filters, forms and pop-ups |

Before building the real website, read `09_Handoff/frontend-handoff.md`.

If a visitor has reduced motion switched on, or the device cannot show 3D, the site shows the same pages with still images.

## Edit it in Figma

1. In the Figma desktop app, open a design file.
2. Go to **Plugins > Development > Import plugin from manifest**.
3. Choose `05_High_Fidelity_Design/Figma_Importer/manifest.json`.
4. Run "Business Labs importer" and press **Build the design**. Keep the window open until it finishes.

The importer only adds to your file. It never changes or deletes anything. It has been tested in a simulated Figma, but not yet in Figma itself.

## Not finished yet

- Real project images. The current ones are 3D stand-ins.
- Permission from the clients named on the site.
- Client quotes, team names and photos.
- Contact email and phone number.
- Five of the six articles.
- Approval of the light logo used on the dark AI scene.

The full list is in `10_Review_and_Feedback/business-verification.md` and `08_Assets/asset-and-placeholder-inventory.md`.

## Rights

The Business Labs name and logo belong to Business Labs. The fonts, [Red Hat Display and Red Hat Text](https://github.com/RedHatOfficial/RedHatFont), use the SIL Open Font License. The icons are from [Lucide](https://lucide.dev), under the ISC licence.
