# Signet And Seal Mobile Browser Sharing

Signet And Seal is built as a mobile-first static web app. There is no backend, login, or server database in this version.

Each person who opens it stores local app data in that browser.

## Build

```bash
npm run build
```

## Browser Link

The public browser version is served from:

```text
https://thecameronboyer-beep.github.io/signet/
```

Standalone Signet And Seal modules are served from:

```text
https://thecameronboyer-beep.github.io/signet/journal-lab.html
https://thecameronboyer-beep.github.io/signet/quill.html
```

To publish the current browser build to that link:

```bash
npm run publish:browser
```

That command builds `dist`, then copies the generated app files into `docs` for GitHub Pages.

## Phone Use

Open the HTTPS link on your phone.

On Android Chrome:

- Open the link
- Tap the browser menu
- Tap `Add to Home screen` or `Install app`

On iPhone Safari:

- Open the link
- Tap Share
- Tap `Add to Home Screen`

## Important

This version is local-first. Any Journal books, pages, fonts, or saved work stay in that device/browser storage.
