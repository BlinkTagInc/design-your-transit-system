# Design Your Transit System

## Description

This is a web-based survey system for collecting user preferences about improvements. It can be used to survey about any set of options, but has been tailored to be used for surveying about transportation investments and improvements.

Users are given a "budget" and asked to spend it on a set of investments and improvements. The budget provided isn't enough to cover all of the options, so users have to make choices. Users are shown the costs and benefits they have accrued as they add and remove options. In this way, the survey serves two purposes: collecting data on user preferences while at the same time educating users about the costs and benefits of investments and improvements in transit systems.

The results of the survey can be exported by an admin as a CSV file for use in comparing how different groups of transit users prioritize various improvements and investments.

The App Router serves the English survey at `/` and the Spanish survey at `/es`. A first visit to `/` uses the browser's preferred language. Switching languages keeps the current selections. Configure supported languages in `data/locales.js` and translations in `data/settings.js` and `data/strategies.js`.

An example can be seen at https://design-your-transit-system.blinktag.com/

## Local setup

### Prerequisites

Use Node.js 22.22.1 or newer, the pnpm version specified in `package.json`, and a local or hosted MongoDB database.

### Install dependencies

    pnpm install

### Create a .env file

Create a file in the project root called `.env`. Setup values for `MONGODB_URI` and `BASIC_AUTH_CREDENTIALS`.

    MONGODB_URI=mongodb://127.0.0.1:27017/yoursurveydatabase
    BASIC_AUTH_CREDENTIALS=username:password

The `BASIC_AUTH_CREDENTIALS` are used for bulk .csv export of survey responses.

### Run the app

Start your MongoDB instance, then start the development server.

    pnpm dev

### Open your browser and visit:

    http://localhost:3000

## Exporting responses

While running the app, visit:

    http://localhost:3000/api/export

The username and password are defined in the `.env` file in the root of the project.

## Current Use

A version of this survey system has been used by over 30 transportation agencies, including Long Beach Transit, Boulder Transit, BART, Santa Monica Big Blue Bus, Lincoln Transit, Chapel Hill Transit, Foothill Transit, Ohio DOT, Salt Lake City and Fort Worth Transportation Authority and The Kauaʻi Bus.

## Development checks

Run Biome to check lint rules, imports, and formatting. The pre-commit hook also checks staged JavaScript, JSX, JSON, and CSS files.

    pnpm lint

Apply formatting or build the production site with the corresponding command.

    pnpm format
    pnpm build

## License

This project is licensed under GNU General Public License v3.0.
