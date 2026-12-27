# utm.codes Website

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org)
[![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Biome](https://img.shields.io/badge/Biome-%2360A5FA.svg?style=for-the-badge&logo=biome&logoColor=white)](https://biomejs.dev)

The utm.codes Website project contains the public website that provides information about the utm.codes WordPress plugin & Drupal module projects.

[See it in action.](https://utm.codes)

## About

utm.codes is a static site built with Next.js. This project includes a .lando.yml file for local development convenience, but Lando is optional, you can use Node directly on your device to develop/export the site if you prefer.

## Use

### Prerequisites

Recommended, this is what Lando will use.

- Node.js v24+
- npm v11+
- Lando 3.26+ (optional)

### Commands

Lando tooling is available for node, npm, and npx. If you opt to use Lando adjust the commands below by prepending "lando", i.e. `$ npm run build` becomes `$ lando npm run build`

This project is configured as a static export (enabled in `next.config.ts`) and generates fully static HTML, CSS, and JavaScript files that do not require a Node.js server to run.

```
$ npm run setup             # Clean install of all dependencies
$ npm run dev               # Development build
$ npm run build             # Production build static export, outputs to /out
$ npm run lint              # Check project code with Biome
$ npm run lint:fix          # Apply safe fixes from Biome checks
$ npm run lint:fix:unsafe   # Apply all fixes from Biome checks
$ npm run build-images      # Build webp optimized images (included in prod build)
$ npm run build-redirects   # Build redirect files (included in prod build)
```

> Lando Note: After building the container and installing dependencies for the first time it is generally easiest to just restart lando.


### Local Development URLs

Lando will serve the project at the following URLs.

Dev Instance

- http://dev.utmdotcodes-next.lndo.site/
- http://localhost:3000

"Prod" Instance (Output to /out directory)

- http://static.utmdotcodes-next.lndo.site/
- http://localhost:4000
