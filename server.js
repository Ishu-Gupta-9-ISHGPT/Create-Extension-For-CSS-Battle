require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json()); // <---- without this req.body is undefined

const CLIENT_ID = process.env.CLIENT_ID; // your real one
const CLIENT_SECRET = process.env.CLIENT_SECRET; // your real one

app.post("/auth/github", async (req, res) => {
  const { code } = req.body;
  console.log("📩 Received code:", code);

  try {
    const tokenRes = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          client_id: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          code,
          redirect_uri:
            "https://fejpeifbpknfbhbgpljikcemikmalelh.chromiumapp.org/",
        }),
      }
    );

    const data = await tokenRes.json();
    console.log("🔑 GitHub token response:", data);

    if (data.error) {
      return res.status(400).json(data);
    }

    res.json(data);
  } catch (err) {
    console.error("❌ Error exchanging token:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(4000, () =>
  console.log("✅ Backend running at http://localhost:4000")
);
