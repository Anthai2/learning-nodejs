const express = require("express");
const morgan = require("morgan");
const dotenv = require("dotenv");
const { checkConnection } = require("./config/db");

dotenv.config();
checkConnection();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
