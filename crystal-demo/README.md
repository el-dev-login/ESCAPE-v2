# ESCAPE demo for Crystal

A clickable, throwaway design demo. Everything that gets deployed is in `site/`.
`PROMPT.md`, `design/` and this README stay outside it on purpose.

- **Change wording or numbers:** edit `site/data.json`, then reload.
- **Start on option 2:** add `?option=2` to the address, e.g. `http://localhost:8000/?option=2`.
- **Switch options during the session:** tap the small "1 | 2" at the bottom center.

## Preview on your computer

The page reads `data.json`, which browsers block when you double-click `index.html`, so run a tiny local server instead:

```sh
cd crystal-demo/site
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Press `Ctrl+C` in Terminal to stop.

**On the iPad, before deploying:** with the server running and the iPad on the same Wi-Fi, find your Mac's address with `ipconfig getifaddr en0` and open `http://THAT-ADDRESS:8000` in Safari on the iPad.

To check iPad sizes on the Mac, open Chrome's developer tools (`Cmd+Option+I`), turn on the device toolbar (`Cmd+Shift+M`) and enter 1194 × 834 (landscape) or 834 × 1194 (portrait).

## Deploy with the Vercel command line

One-time setup:

```sh
npm install -g vercel
vercel login
```

First deploy, from inside `site/`:

```sh
cd crystal-demo/site
vercel
```

Answer the questions: set up and deploy → yes; pick your account; link to an existing project → no; give it a name (e.g. `escape-crystal-demo`); code directory → `./`; modify settings → **no**. There is no build step, so Vercel serves the files as they are.

That gives you a **preview** link. To make the main (production) link:

```sh
vercel --prod
```

### Publishing an update

Edit the files, then from `crystal-demo/site` run:

```sh
vercel --prod
```

The main link updates in a few seconds. Running plain `vercel` instead makes a separate preview link and leaves the main link alone.

### Notes

- Search engines are told not to index the site in three ways: a `noindex` tag in the page, an `X-Robots-Tag` header (`site/vercel.json`) and `site/robots.txt`. A noindex tag doesn't make the link private, though: anyone who has the link can open it.
- Vercel may turn on Deployment Protection for preview links, which asks visitors to log in. The `--prod` link is usually public. If Crystal sees a login screen, check Project → Settings → Deployment Protection.
- The font is Manrope, bundled in `site/fonts/` under the SIL Open Font License (`OFL.txt`).
