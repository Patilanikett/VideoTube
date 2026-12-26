# VideoTube – Video Sharing Platform Backend

A feature-rich backend for a video-sharing platform inspired by YouTube, built using **Node.js, Express.js, MongoDB, and Mongoose**.

## 🚀 Project Overview

VideoTube is a backend project designed to provide the core functionality of a modern video-sharing platform. It allows users to register, authenticate, upload videos, interact with content, manage playlists, and subscribe to other channels.

The project follows standard backend development practices, including JWT authentication, access and refresh tokens, password hashing, file uploads, and RESTful API architecture.

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Security:** bcrypt
- **File Upload:** Multer
- **Cloud Storage:** Cloudinary
- **Environment Variables:** dotenv

## ✨ Features

### User Management
- User registration and login
- Secure password hashing
- JWT-based authentication
- Access token and refresh token management
- Logout functionality
- Update account details
- Update avatar and cover image
- User channel profiles
- Watch history

### Video Management
- Upload videos and thumbnails
- Retrieve videos
- Update video details
- Delete videos
- Publish and unpublish videos

### Other Platform Features
- Like and dislike functionality
- Comments and replies
- Tweet management
- Channel subscriptions
- Playlist management
- User dashboard and analytics

*Note: Some features and endpoints may require additional testing and completion.*

## 📁 Project Structure

```text
VideoTube/
│
├── public/
│   └── temp/
│
├── src/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   ├── constants.js
│   └── index.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── Readme.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Patilanikett/VideoTube.git
```

### 2. Navigate to the project directory

```bash
cd VideoTube
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a reference.

Configure your own:

- MongoDB connection string
- Cloudinary credentials
- Access token secret
- Refresh token secret
- Port number

**Never upload your `.env` file or expose your credentials on GitHub.**

### 5. Start the development server

```bash
npm run dev
```

The server runs at:

```text
http://localhost:8000
```

## 🔐 Authentication

The project uses JWT-based authentication with:

- Access tokens
- Refresh tokens
- Protected routes
- Password hashing with bcrypt
- Secure cookie handling

## 🧪 API Testing

APIs can be tested using Postman.

Health Check:

```http
GET /api/v1/healthcheck
```

User Registration:

```http
POST /api/v1/users/register
```

User Login:

```http
POST /api/v1/users/login
```

Get Current User:

```http
GET /api/v1/users/current-user
```

User Logout:

```http
POST /api/v1/users/logout
```

## 📚 Learning Resources

This project was developed as part of my learning journey in backend development.

- [Chai aur Code – Backend Development Playlist](https://www.youtube.com/watch?v=EH3vGeqeIAo&list=PLu71SKxNbfoBGh_8p_NS-ZAh6v7HhYqHW)
- [Project Architecture and Data Models](https://app.eraser.io/workspace/YtPqZ1VogxGy1jzIDkzj?origin=share)

## 🎯 Learning Outcomes

Through this project, I gained practical experience with:

- Building REST APIs using Express.js
- Designing MongoDB schemas using Mongoose
- Implementing JWT authentication
- Managing file uploads using Multer
- Integrating Cloudinary for media storage
- Creating modular controllers, routes, and middleware
- Working with environment variables
- Testing backend APIs using Postman
- Using Git and GitHub for version control

## 👨‍💻 Author

**Aniket Patil**

GitHub: [@Patilanikett](https://github.com/Patilanikett)

Project Repository: [VideoTube](https://github.com/Patilanikett/VideoTube)

---

⭐ If you find this project interesting, consider giving it a star!

