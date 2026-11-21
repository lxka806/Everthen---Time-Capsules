# Time Capsule

The React app uses the Express API in `../backend` for account authentication and
time-capsule storage. Capsules are private to the signed-in user and remain
sealed until their selected opening time.

## Run locally

1. Start MongoDB, then copy `../backend/.env.example` to `../backend/.env` and set
   `JWT_SECRET` to a long random value. Update `MONGODB_URL` if MongoDB is not
   running locally.
2. In `../backend`, run `npm start`.
3. Copy `.env.example` to `.env` if needed. In this folder, run `npm run dev`.
4. Open the Vite URL (normally `http://localhost:5173`), then register an account.

The API URL defaults to `http://localhost:3000/api` and can be changed with
`VITE_API_URL`. The backend accepts the Vite origin by default; set
`FRONTEND_URL` if the frontend is hosted elsewhere.
