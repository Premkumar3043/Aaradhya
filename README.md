# Aaradhya | Full-stack pilgrimage planner

A local FEDF project built with React 18, Node.js, Express and MySQL. The original single-page design, stylesheets, temple artwork, lotus introduction and Krishna hero remain in docs. The planner saves enquiries. It does not reserve tickets, collect payments or email anyone. Use sample contact information.

## First run on Windows

1. Install Node.js 22 or 24 with npm and MySQL Community Server 8.4. Start the MySQL service in Windows Services. MySQL Workbench is an optional viewer. It needs a running server.
2. Extract the ZIP. In VS Code, open the folder containing package.json, docs and server. Choose Terminal → New Terminal. Select Command Prompt if PowerShell blocks npm scripts.
3. Run these commands in that folder.

~~~bat
node -v
npm -v
npm ci
copy .env.example .env
~~~

4. Open .env in VS Code and replace the sample DB_PASSWORD inside the quotes with your local MySQL password. Adjust DB_USER, DB_HOST and DB_PORT if necessary. The default database is aaradhya. Use a new database name if you already have an unrelated database by that name. The setup account needs permission to create the database and tables and insert records. Keep .env private.
5. Save .env and run the following.

~~~bat
npm run setup
npm start
~~~

6. Open http://127.0.0.1:5500 in Chrome or Edge. Keep this terminal open. Use Ctrl+C to stop. On subsequent runs, start MySQL and run npm start. The build runs automatically at startup. Restart after source changes.

Use the Node server for this project. Opening index.html directly or using Live Server will leave the API unavailable. The original Google fonts and Wikimedia photos need internet. The original SVG fallbacks, hero, intro, GSAP and Lenis are local after installation.

## Two-minute Teams demonstration

1. Open the website and skip the introduction. Search for Tirumala under Explore Temples. Reset the filters.
2. Open Packages → Short visit → View itinerary → Request this package. The chosen route fills step one.
3. Choose flexible dates, adjust the traveller count, select Train and Budget, add an optional preference, then continue. Show how Back preserves the values.
4. Try Send enquiry with an empty name to show validation. Enter Demo Student and demo@example.com, tick consent and submit. Read the AA reference number.
5. Open a second terminal in the same folder and run `npm run recent`. Match the reference to the saved destination and traveller count. This command reads MySQL directly and omits contact details. Restart Node and repeat the command to show persistence.
6. Open http://127.0.0.1:5500/api/catalog to show the JSON consumed by React. In browser developer tools, the Network tab shows GET /api/catalog and POST /api/enquiries. A successful insert returns HTTP 201.

If using Workbench, run the query below. Adjust the database name if you changed it.

~~~sql
USE aaradhya;
SHOW TABLES;
SELECT e.id, COALESCE(t.name, p.title) AS destination,
       e.adults, e.children, e.seniors, e.travel, e.stay, e.created_at
FROM enquiries e
LEFT JOIN temples t ON t.id = e.temple_id
LEFT JOIN packages p ON p.id = e.package_id
ORDER BY e.id DESC LIMIT 10;
~~~

## How to explain the implementation

| File | Responsibility |
| --- | --- |
| docs/js/main.jsx | Fetches the catalogue and mounts the React component tree. Manages package filters and the selected dialog. |
| docs/js/Layout.jsx | Preserves the opening, header, hero, story sections and footer markup. |
| docs/js/Catalog.jsx | Renders temple and package cards, filters, detailed guides, itineraries and FAQ. |
| docs/js/Planner.jsx | Uses React state for steps, counts, review, errors and receipt. Reads the fields with FormData and sends JSON with fetch. |
| docs/js/motion.js and animations.js | Attach the original animation and scrolling behavior once the page has mounted. |
| choices.js | Shares options and validation rules across React and Node. The server checks all seven steps independently. |
| server/index.js | Express serves the frontend and the two API endpoints. Parameterized INSERT statements keep values separate from SQL. |
| server/db.js | Reads private settings and creates a mysql2 connection pool. The browser never connects directly to MySQL. |
| server/schema.sql and setup.js | Create tables, then seed missing records in a transaction. Repeating setup preserves enquiries and existing catalogue records. |
| server/seed.js | Original sample data for nine temples, five packages and static FAQ. Catalogue requests read temples and packages from MySQL. |

A temple can appear in multiple packages. A package can visit multiple temples. The package_temples table represents this many-to-many relationship and records stop order. Each enquiry references exactly one temple or package. The prefix pkg: distinguishes a package from a temple with the same ID. JSON columns hold variable details such as itinerary days and accessibility preferences.

React sends the form to Express. Node validates the submitted values, inserts the row and returns the MySQL-generated ID. React shows confirmation only after the request succeeds. There is no public endpoint listing contact information.

## Checks and troubleshooting

- Run `npm test` after setup. It uses the configured database, starts an API on a temporary port, verifies valid and invalid requests, reads back two sample enquiries and removes those test rows. Gaps in reference numbers are expected.
- ECONNREFUSED usually means MySQL is stopped or the database port is incorrect. Check DB_PORT, normally 3306.
- Access denied means the MySQL credentials or permissions need attention. Confirm .env is saved without a .txt extension.
- Missing database or table means you should run npm run setup from the project root.
- EADDRINUSE means port 5500 is occupied. Stop Live Server or set PORT=5501 in .env and restart.
- This project is configured for local classroom review. It has no production account system or live booking integrations. Keep sample data on the review computer.
