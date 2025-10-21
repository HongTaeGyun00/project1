const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const setupDatabase = require("./config/dbSetup");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Hello Shopping Mall!" });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

const startServer = async () => {
  await setupDatabase();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

startServer();
