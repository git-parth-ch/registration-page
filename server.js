const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;
const DATA_FILE = "registrations.json";

app.use(cors());
app.use(bodyParser.json());

// Serve static files (registration.html, view.html)
app.use(express.static(path.join(__dirname)));

// Ensure JSON file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, "[]");
}

// Register endpoint
app.post("/register", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format." });
  }

  const newEntry = { name, email, timestamp: new Date() };

  let data = [];
try {
  data = JSON.parse(fs.readFileSync(DATA_FILE));
} catch(err) {
  data = [];
}
  data.push(newEntry);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  console.log("New Registration:", newEntry);
  res.json({ message: "Registration successful!" });
});

// View registrations
app.get("/registrations", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
