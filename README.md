# Meme Generator

Live site: https://thepurpleclub.github.io/MemeGenerator

This is a small React app that makes memes in the browser. On load it asks the public [Imgflip `get_memes` API](https://api.imgflip.com/get_memes) for template images. You type a top caption and a bottom caption, and **Generate** swaps in a random template. The words are drawn on top of the picture in the page. Nothing is uploaded, and the API does not need a key.

Pushes to `master` run [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). That workflow installs dependencies, builds the app, and publishes the `build` folder with GitHub Pages. The site is served from `/MemeGenerator/`.

## Run it locally

```bash
npm ci
npm start
```

Open http://localhost:3000. `npm run build` writes the production site into `build/`.
