# lovethomoregba.com

The project folder is the website: `index.html` sits at the top, next to the files you edit.

## What is what
| File / folder | What it is |
|---|---|
| `studio/` | **Private editing studio.** Runs only on your computer. It is never uploaded to GitHub (see `.gitignore`). |
| `content.json` | All content: site text, collections, photos, exhibitions, stories. |
| `images/` | Every photograph. |
| `build.js` | The design (colours, layout, fonts) and the code that creates the pages. |
| `index.html`, `portfolio.html`, `collection-*.html`, `stories.html` ... | The finished website. **Created automatically. Do not edit by hand.** |

## Daily use: the Studio
1. Open the folder in VS Code, open the terminal and type `npm run studio`. Your browser opens the Studio (http://localhost:4000).
2. Edit. **Collections**: add a collection, write its full description, then **Upload photos to this collection**. Add captions. Tick "Show on the home page background" on photos you want in the moving home background.
3. Press **Save** (Ctrl+S), then **Preview website** to look at it.
4. Press **Publish to GitHub**. It saves your changes to GitHub, and the live site updates in about a minute.
Stop the Studio with Ctrl+C in the terminal.
New photos and collections appear on the Portfolio page and in "Latest photographs" on the home page automatically.

The Studio lives only on your two computers. To give it to Loveth, send her the whole project folder (zip). Both of you then publish to the same GitHub repository; Publish downloads the other person's latest changes first.

## First-time setup
1. Install VS Code (code.visualstudio.com), Node.js LTS (nodejs.org) and Git (git-scm.com). Open this folder in VS Code.
2. Make a GitHub account with two-step login. In VS Code open Source Control and click **Publish to GitHub** (choose **Public**).
3. On github.com open the repository > **Settings > Pages > Source: Deploy from a branch > main > / (root) > Save**. The site is live in about a minute at `https://USERNAME.github.io/REPOSITORY/`.
4. Add the second person: repository > **Settings > Collaborators > Add people**. They install the same tools, then in VS Code use **Git: Clone** to get the project (and copy the `studio` folder into it).

## Connect lovethomoregba.com
1. Buy the domain. Turn on two-step login at the registrar.
2. GitHub > profile picture > **Settings > Pages > Add a domain**: enter `lovethomoregba.com`, then add the TXT record it shows at the registrar's DNS page.
3. At the registrar's DNS page add:
   - A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - AAAA records for `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - CNAME record for `www`: USERNAME.github.io
4. Repository > **Settings > Pages > Custom domain**: enter `lovethomoregba.com`, Save. When the check passes tick **Enforce HTTPS**.

## Where to edit, and with what
- **Studio** (best): `npm run studio` in VS Code's terminal. Forms for collections, descriptions, photos, exhibitions and stories, with Save, Preview and Publish buttons.
- **VS Code** only: edit `content.json` (text) and put photos in `images/`, then commit and sync in Source Control.
- Editing only on github.com will not rebuild the pages, so always use the Studio, or run `npm run build` before you publish.

## Good to know
- Home sections, theme and more are in `content.json` (Studio: Home sections, Site details). Themes: `verdigris` (default), `ember`, `dusk`, `paper`, `sage`.
- Wrap words in `*asterisks*` to colour them.
- Without the Studio: edit `content.json` in VS Code, run `npm run build`, then commit and sync from Source Control.

## Safety
- The live site is plain files with free HTTPS. Visitors cannot log in to or change anything.
- The Studio only listens on your own computer, and every request needs a one-time key created each time it starts.
- The GitHub repository is public: `content.json`, `build.js` and all photos can be seen and downloaded. Only add photos you are happy to publish (about 2400px wide is plenty). Never add passwords.
- Keep two-step login on GitHub and at the domain registrar.
