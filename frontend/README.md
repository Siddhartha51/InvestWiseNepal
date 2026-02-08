InvestWiseNepal

InvestWiseNepal is a modern stock market web application built for beginner and intermediate-level investors in Nepal. It combines real-time NEPSE stock data, AI-powered buy/sell signals, portfolio and watchlist management and stock market learning through MCQs all in one user-friendly platform.

How to Install and Run Locally

Prerequisites

Node.js-v18 or above
MongoDB-Atlas

Installation Steps

1. Clone the Repository

git clone https://github.com/Siddhartha51/InvestWiseNepal.git
cd InvestWiseNepal

2. Setup Backend
cd backend
npm install
Then start the backend server

3. Setup Frontend
In a new terminal:
cd frontend
npm install
Then run the frontend:

Required Libraries
Backend Dependencies
npm install express cors dotenv mongoose bcryptjs jsonwebtoken axios
npm install --save-dev nodemon
express – API server

Frontend Dependencies
npm install axios react-router-dom react-toastify
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

Technologies Used
Frontend: React.js, Vite, Tailwind CSS

Backend: Node.js, Express.js

Database: MongoDB

Authentication: JWT (access token in header)

AI Model: LSTM (trained in Google Colab)

Project Tools: Trello, GitHub, Postman, MongoDB