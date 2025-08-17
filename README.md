# 📚 React Native Book Shop App

A full-stack mobile application built using **React Native**, **Express.js**, and **MySQL**. This app provides a simple and smooth user experience for browsing books, registering/logging in, placing orders, and viewing purchase history.

![UI](extras/screen-shot.jpg)

---

## 🖼️ Screenshots

You can find project screenshots in the `extras/` directory to get a visual overview of the app's UI.

---

## 🗃️ Database Setup

1. Make sure you have MySQL installed and running.
2. Import the provided `database.sql` file (from extras/) into your MySQL server to create the necessary tables.

```bash
mysql -u your_username -p your_database < database.sql
```

Replace `your_username` and `your_database` with your actual MySQL credentials.

---

## 🔐 Configuration

In the backend project folder, create a `config.js` file where you need to add your environment-specific details:

```js
module.exports = {
  HOST: "",           // Your MySQL host (e.g., "localhost")
  PORT: ,             // Your SERVER port (e.g., 4444)
  USERNAME: "",       // Your MySQL username
  PASSWORD: "",       // Your MySQL password
  DATABASE: "",       // Your database name
  SECRET_KEY: "",     // A secret key for JWT or session management
  USER_TABLE: "",     // Name of the users table
  BOOK_TABLE: "",     // Name of the books table
  PURCHASE_TABLE: "", // Name of the purchases table
};

```

---

## 🖥️ Backend Setup (Node.js)

1. Navigate to the `server/` directory.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```js
node index.js

// OR nodemon index.js
```

Make sure the database connection is successful and all environment variables are correctly configured.

---

### 📲 Device & Network Setup

To run this app on a physical mobile device and connect it to your backend server, make sure:

- Your mobile device and your computer (running the backend server) are **connected to the same Wi-Fi network**.
- You update the backend server IP address in the React Native app so it can reach the server.

#### 🔧 Frontend Configuration

In your React Native project, locate the file:

```
rn-frontend/services/config.js
```

Inside, you should see something like this:

```js
const PORT = `4444`;
const HOST = `192.168.1.4`; // Replace this with your current local IP
const URL = `http://${HOST}:${PORT}`;

module.exports = { URL };
```

Make sure to **replace `192.168.1.4` with your actual local IP address** — you can find it by running `ipconfig` (Windows) or `ifconfig` (macOS/Linux) in your terminal.

This ensures that your React Native app can properly connect to the backend server running on your machine.

> ⚠️ **Do not use** `localhost` or `127.0.0.1` in mobile development — these will point to the mobile device itself, not your development server.

---

## 📱 React Native Frontend Setup

1. Navigate to the `client/` or React Native project directory.
2. Install dependencies:

```bash
npm install
```

3. Run the app using an emulator or physical device:

```bash
npm start
```

---

## ✅ Features

- User Registration and Login
- View All Books
- Place Orders
- View Purchase History

---

## 📂 Project Structure

- `client/` – React Native frontend
- `server/` – Node.js backend
- `extras/` – UI previews
- `extras/database.sql` – MySQL schema

---

## 📩 Feedback

Feel free to open issues or submit pull requests for improvements or bug fixes.

---
