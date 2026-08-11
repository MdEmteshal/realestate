# 🏡 GharDekho — Real Estate (College Project)

A simple real estate platform where **brokers** list properties and **buyers** connect with them via call or chat to close a deal.

- **Frontend:** React + Vite + Tailwind CSS + Redux Toolkit
- **Backend:** Node.js + Express + MongoDB (Mongoose)
- **Auth:** Simple email + password (JWT). No OTP.
- **Roles:** `broker` and `buyer`

---

## 📁 Folder structure

```
realestate/
├── backend/
│   ├── config/          # db.js (MongoDB connection)
│   ├── controllers/     # auth, property, message logic
│   ├── middleware/      # login/role checks + error handler
│   ├── models/          # User, Property, Message
│   ├── routes/          # API endpoints
│   ├── services/        # seedService.js (demo data)
│   ├── utils/           # generateToken.js (JWT)
│   ├── validation/      # simple input checks
│   ├── index.js         # express app
│   └── server.js        # server start
│
└── frontend/
    └── src/
        ├── api/         # axios instance (token auto-attach)
        ├── assets/
        ├── components/  # Navbar, PropertyCard, ChatModal, SoldModal, etc.
        ├── customHooks/ # useAuth, useProperties, useMessages
        ├── pages/       # Home, Login, Signup, Dashboard, Listings, MyDeals...
        ├── redux/       # authSlice, propertySlice, store
        ├── routes/      # AppRoutes.jsx
        ├── App.jsx
        └── main.jsx
```

---

## 🚀 How to run

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env        # then open .env and set MONGO_URI
npm run seed                # (optional) create demo data
npm run dev                 # http://localhost:5000
```

> You need a local MongoDB or a MongoDB Atlas connection string. Setting `MONGO_URI` in `.env` is required.

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev                 # http://localhost:5173
```

---

## 🔑 Demo logins (after seeding)

| Role   | Email               | Password |
|--------|---------------------|----------|
| Broker | ramesh@broker.com   | 123456   |
| Broker | sunita@broker.com   | 123456   |
| Buyer  | amit@buyer.com      | 123456   |

> Note: `npm run seed` clears existing data and recreates the demo data.
> Run it only when you want a fresh demo. Your data is saved permanently in
> MongoDB otherwise — you do not need to seed every time.

---

## 🔄 Workflow (full flow)

1. A **broker** signs up (with a contact number) and logs in.
2. The broker **adds a property**: title, type (home/land/flat), price, location, image URL, contact number.
3. A **buyer** signs up / logs in and sees the **available listings**.
4. The buyer can **📞 Call** or **💬 Message** on any property.
5. **Two-way chat:** both sides can reply to each other from the `Messages`
   page (chat bubbles, auto-refresh every 4 seconds).
6. When the deal is done, the broker clicks **🔒 Lock deal (Sold)** and
   **picks which buyer the deal was closed with** (from those who messaged).
7. Once SOLD, the property leaves the available list and appears in that
   buyer's **My Deals** page (with the broker's contact).
8. The broker can also make it **available** again (toggle).

## 💬 Chat + Deals — how it works

- The buyer clicks **Message** on a property → a chat opens → the message reaches the broker.
- The broker opens **Messages** → taps a chat → replies. The buyer sees the reply.
- When the broker marks it **Sold**, they pick a buyer → the property moves to that buyer's **My Deals**.

---

## 🌐 API endpoints (quick reference)

### Auth
- `POST /api/auth/signup` — new account
- `POST /api/auth/login` — login
- `GET  /api/auth/me` — my profile (login required)

### Properties
- `GET    /api/properties` — all available (unsold) listings
- `GET    /api/properties/:id` — one property
- `GET    /api/properties/mine/list` — the broker's own listings
- `GET    /api/properties/assigned/list` — the buyer's deals (assigned to them)
- `POST   /api/properties` — add (broker)
- `PUT    /api/properties/:id` — update (broker)
- `PATCH  /api/properties/:id/sold` — SOLD toggle + buyer assignment (broker)
- `DELETE /api/properties/:id` — delete (broker)

### Messages (two-way chat)
- `POST /api/messages` — send a message `{ propertyId, receiverId, text }`
- `GET  /api/messages/threads` — my chat list (inbox)
- `GET  /api/messages/conversation/:propertyId/:otherUserId` — messages of one chat
- `GET  /api/messages/property/:propertyId/buyers` — buyers who messaged (for sold assignment)

---

## 💡 Notes
- The code has helpful comments throughout to make the flow easy to follow.
- Instead of image upload, a simple **image URL** is used (paste an Unsplash link).
- Everything is modular — components, hooks, and slices can each be changed easily.

Happy building! 🚀
