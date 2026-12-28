# Portfolio

Static site for GitHub Pages: no build step, no dependencies.

- `index.html`: all the text. English and Chinese sit next to each other as `<span lang="en">` and `<span lang="zh-Hans">`; change both.
- `assets/style.css`: colours, layout and motion. `assets/main.js`: language button, slide-in effect, mini auction.
- `assets/logos/`: tech logos from Devicon and Simple Icons. To add one, drop in an SVG and copy a `<li class="tile">` line.
- After changing `style.css` or `main.js`, change the `?v=` number next to it in `index.html`. Otherwise browsers may keep using the old file.
- Add `?lang=zh` or `?lang=en` to a link to open it in that language.

Preview locally, then open http://localhost:4321:

```bash
python3 -m http.server 4321
```
