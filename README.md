# 🛍️ Clyora Backend API

Clyora Backend API is a **Node.js + Express + MongoDB** based backend service that powers core e-commerce features such as **Cart**, **Wishlist**, and **Address Management**.

This backend is designed to support a modern shopping application with clean API design, schema validation, and production-ready structure.

---

## 🚀 Features

- Cart management (Add, Fetch, Update, Delete, Clear)
- Wishlist management (Add, Fetch, Delete)
- User address management (Add, Fetch, Update, Delete)
- MongoDB schema validation using Mongoose
- Duplicate checks for cart, wishlist, and address
- Clean RESTful API endpoints
- Centralized database connection
- CORS enabled for frontend integration
- Deployed and live API

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS
- Vercel (Deployment)

---

## 🌐 API Base URL

https://clyora-app-backend.vercel.app/


---

## 📁 Project Structure

```text
├── db/
│   └── db.connect.js
├── models/
│   ├── clyoraCart.models.js
│   ├── clyoraWishlist.models.js
│   └── clyoraAddress.models.js
├── index.js
├── package.json
├── vercel.json
└── .env
```
---

## 🛒 Cart APIs

| Method | Endpoint | Description |
|------|----------|-------------|
| GET | `/cart` | Fetch all cart products |
| POST | `/cart` | Add product to cart |
| POST | `/cart/:prodId` | Update cart product |
| DELETE | `/cart/:prodId` | Remove product from cart |
| DELETE | `/cart` | Clear entire cart |

---

## ❤️ Wishlist APIs

| Method | Endpoint | Description |
|------|----------|-------------|
| GET | `/wishlist` | Fetch all wishlist products |
| POST | `/wishlist` | Add product to wishlist |
| DELETE | `/wishlist/:prodId` | Remove product from wishlist |

---

## 🏠 Address APIs

| Method | Endpoint | Description |
|------|----------|-------------|
| GET | `/address` | Fetch all saved addresses |
| POST | `/address` | Add new address |
| POST | `/address/:id` | Update existing address |
| DELETE | `/address/:id` | Delete address |

---

## 📦 Sample Request Body – Cart / Wishlist

```json
{
  "id": 101,
  "title": "Men Slim Fit Shirt",
  "category": "fashion",
  "price": 1299,
  "discountPercentage": 5,
  "brand": "Clyora",
  "stock": 25,
  "thumbnail": "https://example.com/image.jpg",
  "quantity": 1
}
```
## 📦 Sample Request Body – Address
```json
{
  "name": "Badal Tomar",
  "phone": 9876543210,
  "pincode": 110001,
  "city": "New Delhi",
  "state": "Delhi",
  "address": "Connaught Place, Block A",
  "addressType": "Home (All day delivery)",
  "isDefault": true
}
```

---
## ⚙️ Environment Variables
Create a .env file in the root directory:
```json
MONGODB=your_mongodb_connection_string
```

---
## ▶️ Running the Project (Locally)

Clone the repo  
```bash
git clone https://github.com/badaltomar/clyora-app-backend
cd clyora-backend
npm install
npm run dev
```
The server will start on: http://localhost:3000/

---

## 🤝 Contributing

- Fork the repository
- Create a new branch (feature/my-feature)
- Commit changes
- Create a pull request

---

## 🧑‍💻 Author

- [Badal Tomar](https://github.com/badaltomar)
