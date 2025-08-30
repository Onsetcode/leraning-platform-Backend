const express = require("express");
const route = require("./route/book.route");
const mongoose = require("mongoose");
const cors = require("cors");
const userRoute = require("./route/user.route");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
require("dotenv").config();

const PORT = process.env.PORT || 4000;
const URI = process.env.MongodbURI;

// MongoDB connection
mongoose.connect(URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.error("Error connecting to MongoDB:", error));

// Routes
app.use("/book", route);
app.use("/user", userRoute);


// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
