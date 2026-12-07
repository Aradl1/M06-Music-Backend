const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Song = require("./models/song");

const app = express();

app.use(cors());
app.use(express.json());

// Backend homepage
app.get("/", (req, res) => {
    res.send("Music App Backend is running!");
});

// GET - Retrieve all songs
app.get("/api/songs", async (req, res) => {
    try {
        const songs = await Song.find({});
        res.json(songs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET - Retrieve an individual song
app.get("/api/songs/:id", async (req, res) => {
    try {
        const song = await Song.findById(req.params.id);

        if (!song) {
            return res.status(404).json({
                error: "Song not found"
            });
        }

        res.json(song);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// POST - Add a new song
app.post("/api/songs", async (req, res) => {
    try {
        const song = new Song(req.body);
        await song.save();

        res.status(201).json(song);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// PUT - Update an existing song
app.put("/api/songs/:id", async (req, res) => {
    try {
        const song = await Song.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!song) {
            return res.status(404).json({
                error: "Song not found"
            });
        }

        res.json(song);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// DELETE - Delete a song
app.delete("/api/songs/:id", async (req, res) => {
    try {
        const song = await Song.findByIdAndDelete(req.params.id);

        if (!song) {
            return res.status(404).json({
                error: "Song not found"
            });
        }

        res.json({
            message: "Song deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Start the server
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});