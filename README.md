# energy.feridun.info — site draft

Draft homepage for publishing home-energy material. **Not published yet.**
Built 6 Dec 2026. Files are plain HTML/CSS/JS, commented, no framework —
open `index.html` in a browser to preview.

## Files
- `index.html` — homepage (English + Japanese toggle)
- `ha-two-hosts.html` — post: Linxdot board vs Windows PC as HA host (6 Dec 2026)
- `style.css` / `script.js` — shared styling and language toggle
- `CNAME` — GitHub Pages custom-domain file (`energy.feridun.info`)

## Decisions still open
1. Language: draft assumes English + Japanese (like the HA guide).
2. Byline: footer has a `[ byline to decide ]` placeholder.
3. Guide page: homepage teases the HA-on-Windows guide; full text still
   lives in the Muse artifact draft and needs review before import.

## Privacy rules (keep for every post)
- No address, no live data — monthly totals only, delayed.
- No Wi-Fi names, IP addresses, tokens, passwords, hostnames.
- Family details only as explicitly approved.

## Publish steps (when approved)
1. Create public GitHub repo, e.g. `feridunfindik/home-energy`.
2. Push these files to `main` (CNAME included).
3. Repo Settings → Pages → deploy from `main` / root;
   custom domain `energy.feridun.info`.
4. Namecheap DNS for feridun.info: add
   `CNAME  energy  feridunfindik.github.io` (TTL automatic).
   (design.feridun.info uses A records to GitHub Pages IPs instead;
   CNAME is the cleaner option for a subdomain.)
5. Wait for DNS, then enable **Enforce HTTPS** in Pages settings.
6. Verify https://energy.feridun.info loads and the toggle works.

Cost: ¥0 extra (GitHub Pages free, subdomain free).
