# Teyvat Florist

A personalized flower delivery built with React and Vite. Each regional bouquet has its own illustrated flowers, letter, and botanical field notes. The SVG artwork, fonts, and optional synthesized chimes run locally without external asset services.

## Using it

Tap or click a bouquet to step inside. It opens full screen: swipe or use the arrow keys to travel between regions, and tap to scatter petals. Ambient music starts on its own (browsers require one tap or key press first) and can be muted from the Sound button.

## Run locally

```sh
npm ci
npm run dev
```

## Personalize a gift

Open `/?name=Sam&from=Nabil&region=liyue`. The available regions are `liyue`, `mondstadt`, `inazuma`, and `snezhnaya`. Changing the region updates the address so the current arrangement can be shared.

## Production

Run `npm run build`, then publish the contents of `dist/` to a static host. To check the build locally, run `npm run preview`.
