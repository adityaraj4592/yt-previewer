# ThumbCheck — YouTube Thumbnail & Title Previewer

A frontend web app that lets creators preview how their YouTube thumbnail and title will actually look in a live Home Feed before publishing.

## Live Demo
[Add your Vercel link here after deployment]

## What it does
- **Real Feed Simulation:** Places your video alongside 5 realistic videos so you can check if your thumbnail stands out.
- **Multi-Device Frames:** Switch between Desktop (3-column), Tablet (2-column), and Mobile (1-column) layouts.
- **Light & Dark Mode:** Test your thumbnail contrast on both YouTube Light and Dark (`#0F0F0F`) themes.
- **Mobile Title Truncation:** Automatically cuts off titles past ~56 characters on mobile with `...` so you can check if your hook gets hidden.
- **Structured Controls:** Upload a custom thumbnail and channel logo, shuffle your video's position in the feed, and adjust video length, views, and upload time without typos.

## Tech Stack
- React
- Vite
- Tailwind CSS

## Run Locally
```bash
git clone [https://github.com/adityaraj4592/yt-previewer.git](https://github.com/adityaraj4592/yt-previewer.git)
cd yt-previewer
npm install
npm run dev