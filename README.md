# Coupon Manager

A full-stack web app for keeping all your coupons and gift cards in one place. Store codes, amounts and expiry dates, and share coupons with friends and family by email.

## Features

- **Accounts** — register and log in with JWT authentication; passwords are hashed with bcrypt.
- **Coupon management** — add, edit and delete coupons, gift cards or custom types, each with a code, amount and expiry date.
- **Sharing** — share a coupon with another registered user by email. Shared users can view and edit it; only the creator can delete or re-share it.
- **Protected API** — every coupon route requires a valid token, and ownership is checked on the server.

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, React Router, Axios |
| Backend | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Auth | JSON Web Tokens, bcrypt |

## Project structure

```
coupons-client/          # React frontend
  src/
    pages/               # LoginPage, HomePage, AddEditCouponPage
    components/          # CouponCard, ShareCouponModal
    services/api.js      # Axios instance (adds the JWT to every request)
coupons-server/          # Express backend
  server.js              # App entry point
  routes/                # auth.js, Coupons.js
  models/                # User, Coupon (Mongoose schemas)
  middleware/            # JWT authentication middleware
```

## Getting started

### Prerequisites

- Node.js 18+
- A MongoDB database (local, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Backend

```bash
cd coupons-server
npm install
```

Copy `coupons-server/.env.example` to `coupons-server/.env` and fill in your values:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret
PORT=5000
```

Run the server:

```bash
node server.js
```

The API runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd coupons-client
npm install
npm start
```

Open `http://localhost:3000`.

## API

All `/api/coupons` routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Create an account (`name`, `email`, `password`) |
| `POST` | `/api/auth/login` | Log in and receive a JWT |
| `GET` | `/api/coupons` | List coupons created by or shared with the user |
| `POST` | `/api/coupons/add` | Add a coupon |
| `PUT` | `/api/coupons/:id` | Update a coupon (creator or shared user) |
| `DELETE` | `/api/coupons/:id` | Delete a coupon (creator only) |
| `POST` | `/api/coupons/share/:id` | Share a coupon with a user by `email` (creator only) |

## Coupon model

| Field | Type | Notes |
|---|---|---|
| `name` | String | Required |
| `code` | String | Required |
| `amount` | Number | Required |
| `expiryDate` | Date | Required |
| `type` | String | `Coupon`, `GiftCard` or `Other` |
| `customType` | String | Required when `type` is `Other` |
| `createdBy` | User | Set automatically |
| `sharedWith` | [User] | Users the coupon was shared with |
