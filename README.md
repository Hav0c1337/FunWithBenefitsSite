[README-START-HERE.md](https://github.com/user-attachments/files/37040548/README-START-HERE.md)
# FunWithBenefits | Wix-ready five-page website

## Package contents
- `index.html` (Home), `about.html`, `events.html`, `resources.html`, `contact.html`
- `.nojekyll` (GitHub Pages compatibility)
- This guide.

These five HTML files are copies of the five supplied pages, with `index 1.html` renamed to `index.html` so the Home links work. Each page already includes its styling and images, with no external image folders to configure. The five pages are linked to each other.

## Fastest reliable Wix deployment (recommended)
**Important:** Wix's standard editor does not convert an HTML folder into native Wix pages. The simplest route that preserves the design is to host the five pages over HTTPS and embed their URLs in Wix.

### Part 1: Host the five pages (GitHub Pages)
1. Create a public repository in GitHub (or use a repository you own).
2. Upload **all five HTML files** and `.nojekyll` to the root of the repository. Do not upload `index 1.html` under that name.
3. Commit the files.
4. In repository **Settings > Pages**, choose **Deploy from a branch** and select `main` and `/ (root)`; save.
5. After deployment, copy the exact HTTPS address displayed by GitHub Pages. For example, if the address shown is `https://USERNAME.github.io/REPO/`, the page addresses are:
   - Home: `https://USERNAME.github.io/REPO/`
   - About: `https://USERNAME.github.io/REPO/about.html`
   - Events: `https://USERNAME.github.io/REPO/events.html`
   - Resources: `https://USERNAME.github.io/REPO/resources.html`
   - Contact: `https://USERNAME.github.io/REPO/contact.html`
6. Open each address in a browser. Click all navigation links. Confirm the embedded images load.

### Part 2: Embed in Wix (minimal setup)
1. Open Wix Editor and create one blank Wix page, e.g. `FunWithBenefits`.
2. Choose **Add Elements > Embed Code > Popular Embeds > Embed a site**.
3. Select the embed, click **Enter Website Address**, paste the **Home** GitHub Pages URL, and Apply.
4. Stretch the embed to full available page width and increase its height enough to avoid clipped content. Try 2400 px initially, then adjust. Visitors can navigate between all five HTML pages **inside that one iframe**. This is the quickest setup.
5. Check Wix's mobile editor. Increase the iframe height and adjust width for phones. If the mobile view is unsuitable, hide the desktop embed and add a separate mobile embed pointing to the same URL.
6. Publish Wix, then test on the published site, not just the editor.

### Optional: five Wix pages
For separate Wix menu items, create five Wix pages (Home, About, Events, Resources, Contact), and place one **Embed a site** element on each, pointing to the corresponding GitHub Pages URL above. Note: the HTML's own navigation will still navigate *inside the iframe*, not switch Wix pages. To avoid duplicated navigation, a future native Wix rebuild should move the navigation to Wix itself.

### Wix Studio / Studio Two
- Wix Studio: **Add Elements > Embed & Social > Embed Site**; paste the HTTPS URL.
- Studio Two: **Add Elements > Elements > Embed > Embed a site**; configure its link and accessible name.

## Important before public launch
- **This is a static front-end package, not a complete membership system.** Some Sign In / Apply controls are marked as not connected, and the Contact page's Send Message button is disabled. Do not claim those features work until they are connected to Wix Members, Wix Forms, or other backends.
- Events content is static; it is not synchronized with Wix Events.
- The site navigation inside an iframe will not update the outer Wix URL. This limits native Wix SEO, direct links, and Wix page analytics. For the best long-term Wix integration, rebuild the pages using Wix native sections and apps.
- The page content is delivered from GitHub Pages, so updates to HTML are made by replacing the GitHub files, not by editing Wix text boxes.
- GitHub Pages repositories used this way are public. Do not upload secrets or private visitor data.

## Quick test checklist
- Home, About, Events, Resources, Contact all open.
- All images render and pages have no missing assets.
- Desktop and mobile widths are readable.
- Long pages do not get cropped by the Wix iframe height.
- Disabled forms and account buttons are not mistaken for live services.

## Official Wix guides
- https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget
- https://support.wix.com/en/article/wix-editor-adding-embeds-and-custom-elements-to-your-mobile-site
- https://support.wix.com/en/article/studio-editor-adding-an-html-iframe-element
- https://support.wix.com/en/article/studio-two-editor-embedding-a-link-or-html-code
