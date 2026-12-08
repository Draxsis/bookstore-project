# Folio

Folio is a responsive personal library for browsing and managing a book collection. Search by title, author, or publication year, filter by genre, sort the results, and switch between cover and list views. Every book has a detail page with edit and delete actions.

![Folio desktop catalog with the cover grid](docs/folio-desktop.png)

[Mobile screenshot](docs/folio-mobile.png)

## Try the showcase

Use Node.js 24 LTS. In the repository root, run:

```sh
cd frontend
npm ci
npm run dev
```

Open the URL Vite prints. The demo starts with eight sample books and saves additions, edits, and deletions in the current browser. Clearing the site's browser storage restores the sample collection.

Build the browser-local demo with `npm run build` inside `frontend`. Publish `frontend/dist` on a static host and configure it to serve `index.html` for frontend routes so shared book links and refreshes work. Run `npm run preview` to check the build locally.

## Use MongoDB storage

1. Copy [backend/.env.example](backend/.env.example) to `backend/.env` and set `MONGODB_URI` to your own MongoDB connection string.
2. Run `npm ci` and `npm run dev` in `backend`. The API listens on loopback port 5000 by default.
3. Copy [frontend/.env.example](frontend/.env.example) to `frontend/.env.local` and restart Vite. Its local development proxy forwards `/api` to port 5000.

The MongoDB catalog starts empty when connected to a new database. For a hosted frontend using a private API, set `VITE_API_BASE_URL` to its base URL at build time and set the API's `CLIENT_ORIGIN` to the frontend origin. The API has no built-in authentication. Use the browser-local demo for a public showcase.

## Book API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Check whether the API is responding |
| GET | `/books` | List books |
| POST | `/books` | Add a book |
| GET | `/books/:id` | Get a book |
| PUT | `/books/:id` | Update supplied book fields |
| DELETE | `/books/:id` | Delete a book |

New books require `title`, `author`, and an integer `publishYear` from 1 to 9999. The `genre` and `description` fields are optional.

## Stack and credits

React, React Router, Vite, CSS, Express, Mongoose, and MongoDB. Original project by [Mostafa Koolabadi](https://github.com/Draxsis) and [Mohammad Rahimi](https://github.com/Mohammad-M-rahimi). The cover treatments are original CSS designs and the hero photography was generated for this project.

[MIT License](LICENSE)
