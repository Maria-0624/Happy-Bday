# Happy Birthday, Kaamu ♡ – birthday website

React + Vite, frontend only. Five stages: envelope & letter → photo booth & music → choose a date gift → blushing-duck surprise → heart photo collage.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist (works from any folder or sub-path)
npm run preview
```

## Add your photos (same file names, no code changes)
```
public/assets/images/page1/couple-main.jpg
public/assets/images/page2/photo-1.jpg … photo-6.jpg
public/assets/images/page3/mall-date.jpg, park-date.jpg, restaurant-date.jpg
public/assets/images/page5/heart-photo-1.jpg … heart-photo-18.jpg   (18 tiles form the heart; use any number 1–18)
```
Until a file exists a pastel "your photo goes here" placeholder is shown. Paths, text, the letter, colours,
music and animation speeds all live in `src/config/birthdayConfig.js`.

## Music
`public/assets/audio/cat-happy-birthday.mpeg` and `cant-take-my-eyes-off-you.mpeg`.
All playback goes through `src/hooks/useAudioManager.jsx` (one track at a time, starts only on a tap/click).

## Artwork
The duck, flowers, gift boxes, bubblegum and cat are inline SVG components (crisp at every size, animatable).
The duck moods live in `src/components/AnimatedDuck.jsx`.
