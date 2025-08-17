const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const  PORT = 3000; //} = require("./config");
const routeNotFound = require("./middlewares/routeNotFound");

const app = express();

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

// test api
app.get("/test", (req, res) => {
  res.json({ message: "API is working" });
});

// Routes
const userRoutes = require("./routes/user");
const bookRoutes = require("./routes/book");
const purchaseRoutes = require("./routes/purchase");

app.use("/user", userRoutes);
app.use("/book", bookRoutes);
app.use("/purchase", purchaseRoutes);

// if no routes exist
app.use(routeNotFound);

// Start the server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server started on port: ${PORT}`);
});
