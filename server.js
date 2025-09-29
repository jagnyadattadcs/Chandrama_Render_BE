require("dotenv").config();
const fetch = require('node-fetch'); // ✅ For node-fetch v2
const app = require("./app");
const connectDB = require("./config/db");

const SELF_URL = "https://chandramarealconbackend-wsct.onrender.com";

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

connectDB(MONGO_URI);

// Ping every 14 minutes to keep Render awake
setInterval(async () => {
  try {
    const res = await fetch(SELF_URL);
    console.log(`Self-ping status: ${res.status} at ${new Date().toISOString()}`);
  } catch (err) {
    console.error("Self-ping failed:", err.message);
  }
}, 14 * 60 * 1000);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
