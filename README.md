# Portfolio

My portfolio site. Plain HTML, CSS and JavaScript, no build step.

## Run it locally

On Windows, double-click `run-local.bat`. Or serve the folder yourself:

```
python -m http.server 8000
```

Then go to http://localhost:8000

## Where things are

- `index.html` has the about text and project cards
- `js/main.js` has the terminal menu and card tilt
- `css/style.css` has the colors at the top
- `assets/` has the resume, fonts and project images. To update the resume, replace `Neel_Patel_Resume.pdf` and keep the name

## Adding another page

Put it in its own folder with an `index.html`, then add a line for it under `pages` in `js/main.js`. It shows up in the terminal under Other Pages.

`label-maker/` is a copy of my [Phomemo-Label-Maker-Tool](https://github.com/NeelPPatel05/Phomemo-Label-Maker-Tool) repo, so copy the files over again if that changes.

## After changing the CSS or JS

Bump the `?v=` number on both links in `index.html` so browsers don't keep using the old copy.
