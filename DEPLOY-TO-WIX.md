# FunWithBenefits: Wix deployment guide

## What is included
- `index.html`: a self-contained copy of the supplied FunWithBenefits website mockup, including its embedded images, styling, page content and navigation JavaScript.
- The source contains both Rewrite and Original versions and a comparison switcher. This is a **mockup**, not a production membership platform.

## Recommended deployment: host the HTML, then embed it in Wix
Wix does not import a standalone HTML file as a native Wix page. An **Embed a Site** element displays the HTML inside a sandboxed iframe. Hosting the HTML first avoids pasting a roughly 2.4 MB document into Wix's code entry box.

### A. Publish the file on GitHub Pages
1. Sign in to GitHub and create a **public** repository, for example `funwithbenefits-wix` (or use an existing public repository).
2. Upload `index.html` from this package to the repository root. Commit the file.
3. Open repository **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**; select `main` and `/ (root)`, then save.
5. Once deployment finishes, copy the HTTPS URL shown on the Pages settings screen. For a project repository it usually has the structure `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. Use the URL GitHub actually gives you.
6. Visit that URL in a browser. Check that the home page, About, Events, Resources, Contact, menu, and modal resources work.

### B. Embed in Wix Editor
1. Open your Wix site and go to its editor. Create a blank page named `FunWithBenefits` or use your homepage.
2. Select **Add Elements > Embed Code > Popular Embeds > Embed a site**.
3. Select the embedded element, choose **Enter Website Address**, and paste the HTTPS GitHub Pages URL. Apply.
4. Stretch the embed to the page width, and set its height large enough to display the content. Start around **1800–2600 px**, then adjust based on the longest page. The iframe will otherwise scroll internally or clip content. Remove extra page padding if desired.
5. Preview desktop and mobile. In the Wix mobile editor, resize the embed and test navigation; if the mobile embed renders poorly, hide the desktop embed on mobile and add a mobile-sized Embed a site element.
6. Publish the Wix site, open its public URL, and test again.

### C. Wix Studio / Studio Two
- **Wix Studio:** **Add Elements > Embed & Social > Embed Site > Change Website Address**, paste the HTTPS Pages URL, update, and size the element.
- **Studio Two:** **Add Elements > Elements > Embed > Embed a site**, open Settings, paste the URL and set an accessible name. Adjust sizing at each breakpoint.

## Alternative: paste HTML directly
If you prefer not to use GitHub Pages, use Wix's **Embed HTML / Embed Code** element and paste the entire contents of `index.html` into its code field. Because this file is large, the editor may reject, truncate, or be difficult to manage. The hosted URL method is recommended.

## Important production limitations
- The supplied file is a **website copy preview**. Its contact form deliberately shows a preview message and **does not send messages**.
- Sign-in, membership application, dashboard, privacy, and concern-reporting content include preview dialogs or informational text. They are **not connected** to Wix Members, Wix Forms, a database, payment processor, or an inbox.
- The navigation uses URL hash fragments inside the iframe. The browser's outer Wix URL will not become separate native Wix pages. This limits page-level SEO, direct links, and Wix-native analytics.
- Embedded iframe content is isolated from Wix's native site controls. For real forms, accounts, membership access, event registration, and payments, rebuild those features with Wix native apps or Velo and link them from the Wix page.
- The mockup includes a Rewrite/Original comparison switcher. Remove that only after deciding which content version should be public.
- Never collect personal or sensitive data through the preview-only forms.

## Testing checklist
- Desktop and mobile: no horizontal overflow; menu links and dialog close buttons work.
- Check all sections, both copy versions, and accessibility (keyboard navigation, focus, contrast).
- Confirm image assets load (they are embedded directly in the HTML).
- Check whether the iframe scrolls separately from the Wix page; increase element height if necessary.
- Confirm that visitors understand the site is a preview until real forms and membership services are implemented.

## Official Wix documentation
- Wix Editor embeds: https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget
- Wix Studio iframe: https://support.wix.com/en/article/studio-editor-adding-an-html-iframe-element
- Wix Studio Two embeds: https://support.wix.com/en/article/studio-two-editor-embedding-a-link-or-html-code
- Mobile embeds: https://support.wix.com/en/article/wix-editor-adding-embeds-and-custom-elements-to-your-mobile-site
