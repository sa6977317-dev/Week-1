## Full-Stack Application – React, Vite, Tailwind, Express.js & MongoDB

This project is a fully functional full-stack setup that uses a modern JavaScript ecosystem.
The client side is created using React (powered by Vite) and styled with Tailwind CSS.
The server is built with Express.js, and the data is stored in a MongoDB database.
The goal is to provide a simple, organized, and scalable starting point for full-stack applications.

## Technologies Used

## Frontend

React
Vite
Tailwind CSS
Node modules

## Backend

Node.js
Express.js
Database
MongoDB

## Folder Layout

project-root
│
├── /frontend # React + Vite client
│ ├── src
│ ├── public
│ └── tailwind.config.js
│
├── /backend # Express API
│ ├── routes
│ ├── models # Database models
│ └── index.js

🔧 Setup Instructions

1. Install Required Packages

Frontend

cd frontend
npm install

Backend

cd backend
npm install

2. Add Environment Variables

Create a file named .env inside the backend folder and add:

PORT=8000
DB_URL=your_mongodb_connection_string

3. Run the Application

Start the frontend (React + Vite):

cd frontend
npm run dev

Start the backend (Express server):

cd backend
npm run dev
