const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/simpledb");

app.use("/api", authRoutes);
app.use("/api", studentRoutes);
app.use("/api", enrollmentRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
