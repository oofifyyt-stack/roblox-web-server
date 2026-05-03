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
        const response = await axios.get("https://sites.google.com/view/shopukraine2/%D0%B3%D0%BE%D0%BB%D0%BE%D0%B2%D0%BD%D0%B0-%D1%81%D1%82%D0%BE%D1%80%D1%96%D0%BD%D0%BA%D0%B0", {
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
