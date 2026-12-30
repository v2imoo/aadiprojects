# Aadi Projects website

71 pages. No build step.

## Put it live
1. In GitHub, back up the current repository (download it as a zip or make a branch).
2. Delete the old site files and upload everything in this folder. Keep the folder structure.
3. Cloudflare Pages settings stay the same: no framework, no build command, output directory `/`.
4. Open the preview address first. Check Home, Leadership, Contact and the menu on a phone.
5. Then publish to www.aadiprojects.com.

## Good to know
- Shared design: `assets/site.css`. Shared menu behaviour: `assets/site.js`.
- `_redirects` works quietly in the background. It sends people who use an old link or search result to the right new page.
- To replace a cartoon with a photo, swap the `<svg class="art">` in `index.html`, `company/leadership/index.html` and the two profile pages for `<img class="art" src="/assets/name.jpg" alt="Name">`.
- Prices are not shown anywhere on purpose.
