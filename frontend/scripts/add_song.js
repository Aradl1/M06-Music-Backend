const API_URL = "https://m06-music-backend.onrender.com/api/songs";

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("songForm")
        .addEventListener("submit", addSong);
});

async function addSong(event) {
    event.preventDefault();

    const errorDiv = document.getElementById("error");
    errorDiv.textContent = "";

    const song = {
        title: document.getElementById("title").value.trim(),
        artist: document.getElementById("artist").value.trim(),
        genre: document.getElementById("genre").value
            .split(",")
            .map(genre => genre.trim())
            .filter(genre => genre !== "")
    };

    const release = document.getElementById("release").value;
    const popularity = document.getElementById("popularity").value;

    if (release) {
        song.releaseDate = release;
    }

    if (popularity) {
        song.popularity = Number(popularity);
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(song)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to add song.");
        }

        alert("Song added successfully!");

        document.getElementById("songForm").reset();

        window.location.href = "index.html";

    } catch (error) {
        errorDiv.textContent = error.message;
    }
}