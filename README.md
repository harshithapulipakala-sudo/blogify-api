#Blogify API
#we are creating it
🚀 Blogify API

A RESTful API for a blogging platform built with Node.js, Express, and MongoDB.
Blogify allows users to register, authenticate, create blog posts, upload images, and process payments through Stripe.

This API is designed with scalable architecture, secure authentication, and cloud integrations including MongoDB Atlas and Cloudinary.

✨ Features

🔐 User Authentication using JWT

📝 CRUD Operations for Blog Posts

☁️ Image Uploads with Cloudinary

💳 Payment Processing using Stripe

📦 Order Management System

📄 Cursor-based Pagination for posts

🌐 MongoDB Atlas Cloud Database

🔒 Protected Routes with Middleware

⚡ RESTful API Design

🛠 Tech Stack

Runtime: Node.js

Framework: Express.js

Database: MongoDB with Mongoose ODM

Authentication: JWT (JSON Web Tokens)

File Storage: Cloudinary

Payment Processing: Stripe

Cloud Database: MongoDB Atlas

📋 Prerequisites

Before running this project, make sure you have installed:

Node.js (v16 or higher)

npm or yarn

MongoDB Atlas account

Cloudinary account

Stripe account

Git

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/blogify-api.git
2️⃣ Navigate to project directory
cd blogify-api
3️⃣ Install dependencies
npm install
4️⃣ Create environment variables

Create a .env file in the root directory.

Example:

# Server
PORT=3000

# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blogify-api

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
▶️ Running the Project

Start the development server:

npm run dev

OR

npm start

The server will run at:

http://localhost:3000
📡 API Endpoints
🔐 Authentication
Method	Endpoint	Description	Auth Required
POST	/api/auth/register	Register new user	❌
POST	/api/auth/login	User login	❌
📝 Posts
Method	Endpoint	Description	Auth Required
GET	/api/posts	Get all posts (pagination supported)	❌
GET	/api/posts/:id	Get single post	❌
POST	/api/posts	Create new post	✅
PUT	/api/posts/:id	Update post	✅
DELETE	/api/posts/:id	Delete post	✅
📤 File Upload
Method	Endpoint	Description	Auth Required
POST	/api/upload	Upload image to Cloudinary	✅
💳 Payments
Method	Endpoint	Description	Auth Required
POST	/api/payments/create-payment-intent	Create Stripe payment intent	✅
POST	/api/payments/confirm-payment	Confirm Stripe payment	✅
📦 Orders
Method	Endpoint	Description	Auth Required
POST	/api/orders	Create order	✅
GET	/api/orders/my-orders	Get user's orders	✅
GET	/api/orders/:id	Get order details	✅
📂 Project Structure
blogify-api
│
├── controllers
│   ├── auth.controller.js
│   ├── posts.controller.js
│   ├── payments.controller.js
│   └── orders.controller.js
│
├── models
│   ├── user.model.js
│   ├── post.model.js
│   └── order.model.js
│
├── routes
│   ├── auth.routes.js
│   ├── posts.routes.js
│   ├── payments.routes.js
│   └── orders.routes.js
│
├── middleware
│   └── auth.middleware.js
│
├── config
│   └── cloudinary.js
│
├── .env
├── server.js
├── package.json
└── README.md
🔐 Authentication Flow

User registers using /api/auth/register

User logs in via /api/auth/login

Server returns JWT token

Token must be sent in requests to protected routes

Example:

Authorization: Bearer <JWT_TOKEN>
🧪 API Testing

You can test the API using:

Postman

Thunder Client (VS Code)

Insomnia

Example request:

POST /api/auth/register
Content-Type: application/json

Body:

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
🤝 Contributing

Contributions are welcome!

Steps:

Fork the repository

Create a new branch

git checkout -b feature/new-feature

Commit your changes

git commit -m "Added new feature"

Push to the branch

git push origin feature/new-feature

Create a Pull Request

📜 License

This project is licensed under the MIT License.

👩‍💻 Author

Harshitha Pulipakala