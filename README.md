# 👩‍💻 Portfolio

This is the repo for my portfolio website, which you can visit ✨[HERE](https://kazvee.com/)✨

## Screenshots

![Main View](/public/images/readme/Portfolio-Main-View.png)

![Projects View](/public/images/readme/Portfolio_Projects.png)

## Demo Video

Featuring some festive snowfall from winter 2024! ❄️

https://github.com/user-attachments/assets/2a143ff7-b9ee-4dd6-a8a9-26abb4717dfa

## Built With

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Node.js](https://nodejs.org/)
- [EmailJS](https://www.emailjs.com/)
- [RSS Parser](https://www.npmjs.com/package/rss-parser)
- [hCaptcha](https://www.hcaptcha.com/)
- [Dotenv](https://www.npmjs.com/package/dotenv/)
- [PostgreSQL](https://www.postgresql.org/)
- [PostHog](https://posthog.com/) (privacy-friendly analytics)
- [Cloudflare Web Analytics](https://cloudflare.com/web-analytics/)

## Acknowledgements & Thanks

- Chickadee photo by [teyi 徐](https://www.pexels.com/photo/black-capped-chickadee-bird-on-a-redcurrant-shrub-19097681/) from [Pexels](https://www.pexels.com/)
- Icons from [icons8](https://icons8.com/)
- Project Loading status placeholder image from [Imgflip](https://imgflip.com/memegenerator)

## Installation

- Clone this repo to your local machine
- From the project root in your terminal, install dependencies using the `npm i` (or `npm install`) command

### Database Setup

- Start PostgreSQL
  - `sudo service postgresql start`
- Log in as the `postgres` user
  - `sudo -u postgres psql`
- Create the database
  - `CREATE DATABASE portfolio_projects_db;`
- Connect to the database
  - `\c portfolio_projects_db`
- Create the tables
  - `\i backend/db/create.sql`
- Seed the database
  - `\i backend/db/seeds.sql`
- Create `.env` with your PostgreSQL credentials
  - Use the `.env.example` for guidance

### Start the Development Server

- Run `npm run dev`
- The development app will be served at [http://localhost:5173](http://localhost:5173/)

### Build the Production-Ready Application

- Run `npm run build`

This will:
- Sync PostgreSQL project data into `src/data`
- Fetch latest RSS feed
- Build static site with Vite
- Generate sitemap in `dist/`

#### Start the Production Server

- Run `npm run preview`
- The production app will be served at [http://localhost:4173](http://localhost:4173/)
