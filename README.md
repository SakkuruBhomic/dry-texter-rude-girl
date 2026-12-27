# The Dry Texter & The Rude Girl

A two-person portfolio told through **Mr. K** and **Ms. Attitude**. Their profiles, milestones and scripted Chat Lab exchanges show two different sides of the same story.

Built with React, Vite, Tailwind CSS and Framer Motion.

## Run locally

From the repository root, with Node.js and npm installed, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173).

## Make it your own

Start in [portfolioConfig.js](src/data/portfolioConfig.js). The content is grouped there so the same names appear across the site.

| To change | Look for |
| --- | --- |
| Both character names | `CHARACTER_NAMES` |
| Profile details | Skills, stats and achievements |
| The story | Timeline milestones and Chat Lab scripts |
| Contact prompts | Messages shown in the contact modal |

After changing a character, check the profile, a conversation and the timeline together.

## Build and deploy

Run `npm run build` and then `npm run preview` to inspect the production build. For Vercel, import this repository as a Vite project with `npm run build` as the build command and `dist` as the output directory. See [vercel.json](vercel.json) for the deployment configuration.
