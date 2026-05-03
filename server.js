const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();

// Cache (prevents Roblox timeout)
let cache = [
    { type: "h1", text: "Loading..." }
];

// Update cache every 5 seconds
setInterval(async () => {
    try {
        const response = await axios.get("https://firsttestforroblox.carrd.co/", {
            timeout: 3000
        });

        const $ = cheerio.load(response.data);

        let result = [];

        $("h1, h2, p").each((i, el) => {
            result.push({
                type: el.tagName,
                text: $(el).text().trim()
            });
        });

        if (result.length > 0) {
            cache = result;
            console.log("Cache updated");
        }

    } catch (err) {
        console.log("Fetch failed:", err.message);
    }
}, 5000);

// Route for Roblox
app.get("/data", (req, res) => {
    res.json(cache);
});

// Optional homepage
app.get("/", (req, res) => {
    res.send("Server running. Use /data");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});