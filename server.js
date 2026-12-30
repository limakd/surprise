
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Birthday details
const birthdayWish = {
    name: "Special Person",

    message: `On your special day, I just want you to know
    how wonderful you are.

    May your life be filled with happiness,
    beautiful memories, endless success
    and countless reasons to smile.

    You deserve all the beautiful things
    life has to offer.

    Keep smiling and stay amazing.
    Happy Birthday! 💖`,

    greeting: "A little surprise made especially for you!"
};

// API route
app.get("/api/wish", (req, res) => {
    res.json(birthdayWish);
});

// Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
