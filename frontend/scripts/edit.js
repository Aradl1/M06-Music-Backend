const API_URL = "https://m06-music-backend.onrender.com/api/songs";

const urlParams = new URLSearchParams(window.location.search);
const songId = urlParams.get("id");

document.addEventListener("DOMContentLoaded", () => {
    loadSong();

    document.getElementById("songForm")
        .addEventListener("submit", updateSong);
});

async function loadSong() {
    const errorDiv = document.getElementById("error");

    try {
        if (!songId) {
            throw new Error("No song ID was provided.");
        }

        const response = await fetch(`${API_URL}/${songId}`);

        if (!response.ok) {
            throw new Error("Unable to retrieve song.");
        }

        const song = await response.json();

        document.getElementById("title").value =
            song.title || "";

        document.getElementById("artist").value =
            song.artist || "";

        document.getElementById("release").value =
            song.releaseDate
                ? song.releaseDate.substring(0, 10)
                : "";

        document.getElementById("popularity").value =
            song.popularity || "";

        document.getElementById("genre").value =
            song.genre ? song.genre.join(", ") : "";

        document.getElementById("updateButton").disabled = false;

    } catch (error) {
        errorDiv.textContent = error.message;
    }
}

async function updateSong(event) {
    event.preventDefault();

    const errorDiv = document.getElementById("error");
    errorDiv.textContent = "";

    const release = document.getElementById("release").value;
    const popularity = document.getElementById("popularity").value;

    const song = {
        title: document.getElementById("title").value.trim(),
        artist: document.getElementById("artist").value.trim(),

        releaseDate: release || null,

        popularity: popularity ? Number(popularity) : null,

        genre: document.getElementById("genre").value
            .split(",")
            .map(genre => genre.trim())
            .filter(genre => genre !== "")
    };

    try {
        const response = await fetch(`${API_URL}/${songId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(song)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to update song.");
        }

        alert("Song updated successfully!");

        window.location.href = "index.html";

    } catch (error) {
        errorDiv.textContent = error.message;
    }
}