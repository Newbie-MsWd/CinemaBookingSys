# Cinema Booking System

Node.js/Express web app with an Oracle backend, built as a course project.

## Folder structure

```
cinemaBooking/
├── server.js                 # Express app entry point
├── package.json              # Dependencies: express, oracledb
├── config/
│   └── db.js                 # Oracle connection helper (getConnection)
├── public/                   # Static frontend, served by express.static
│   ├── index.html            # Landing / login page
│   ├── admin_dashboard.html
│   ├── user_dashboard.html
│   ├── css/                  # (empty — no stylesheet yet)
│   └── js/
│       ├── admin.js          # Admin dashboard logic (currently hardcoded movie data)
│       ├── user.js           # User dashboard logic (currently hardcoded movie data)
│       └── login.js          # (empty — no login logic yet)
└── Docxs/
    └── CinemaBooking Flowchart.png
```

## Current status

- **Backend**: `server.js` only has a stub `/login` route that echoes the
  request back; it doesn't touch the database yet. `config/db.js` has a
  working `getConnection()` helper for Oracle (`C##PROJECTS` user,
  `localhost:1521/orcl`), but no route currently calls it.
- **Frontend**: `admin_dashboard.html`/`admin.js` and
  `user_dashboard.html`/`user.js` render **hardcoded sample movies**
  (Inception, Toy Story) instead of fetching from the API. The "Book" button
  just shows an alert placeholder.
- **Missing pieces**: `login.js` is empty, `css/` is empty, and there are no
  routes yet for Movies, Halls, Showtimes, or Bookings (the schema behind
  these tables is finalized but not wired up).

## Suggested next steps
1. Flesh out `server.js` with real routes (`/movies`, `/showtimes`,
   `/bookings`, etc.) that use `getConnection()` from `config/db.js`.
2. Replace the hardcoded `movies` arrays in `admin.js`/`user.js` with
   `fetch()` calls to those routes.
3. Implement `login.js` to POST credentials to `/login` and handle the
   response (redirect to the right dashboard).
4. Add basic styling in `public/css/`.
