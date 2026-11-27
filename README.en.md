# Rombik rombik treuholnik

[Русский](README.md)

Two Pascal programs in a browser window styled after Turbo Pascal. The first draws two rhombuses and a triangle. The second calculates `Abs(x)` for an integer.

![Turbo Pascal window with the dedication “With love for Alia” and two rhombuses and a triangle framed by hearts](docs/screenshot.png)

`Ctrl+F9` runs the selected program, and `Alt+F5` toggles the output view. The menu buttons also work on phones. In the «Паскаль абс» tab, press Enter or click «Ввод» to submit the number.

## Local preview

On Linux x86-64, the build requires Node.js 22 or later, `curl`, and `unzip`. The preview requires Python 3.

```sh
npm run build
npm run preview
```

Open `http://127.0.0.1:8080`. If the port is busy, run `PORT=8091 npm run preview`.

The build downloads Pas2JS 3.0.1, checks its SHA-256 hash, and compiles both `.pas` files. To use an existing compiler installation, set `PAS2JS_HOME` to the distribution directory containing `bin/` and `packages/`.

## Vercel

Import the repository into Vercel. `vercel.json` specifies `npm run build` and `dist/` as the output directory. Both programs run in the browser.

Pascal sources are in [pascal/](pascal/) and the interface is in [web/](web/). [Third-party notices](web/third-party.txt).
