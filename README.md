# webdev-server

Node.js / Express HTTP server for the Kambaz application, backed by MongoDB
through Mongoose (Chapter 6).

```bash
npm install
npm run seed    # optional: import Kambaz/Database/*.json into empty collections
npm run dev     # nodemon --exec tsx index.ts  (port 4000)
npm start       # tsx index.ts
```

Copy `.env.example` to `.env` (not committed) and fill in your own values:

```
SERVER_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:4000
SESSION_SECRET=<a phrase>
DATABASE_CONNECTION_STRING=mongodb://127.0.0.1:27017/kambaz
```

`CLIENT_URL` may list several origins separated by commas. On Render,
`DATABASE_CONNECTION_STRING` is the Atlas `mongodb+srv://` URI with `kambaz`
between the last `/` and the `?`.

- `Hello.ts`: `/` and `/hello`
- `Lab5/`: Lab 5 exercises under `/lab5/...`
- `Lab6/`: Lab 6 Mongoose todos under `/lab6/todos` and `/lab6/connection`
- `Kambaz/`: Mongoose schemas, models, DAOs, and routes for users, courses,
  modules, assignments, and enrollments under `/api/...`.
  `Kambaz/Database/*.json` is the seed data imported into MongoDB.
