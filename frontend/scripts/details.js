const API_URL = "https://m06-music-backend.onrender.com/api/songs";

const urlParams = new URLSearchParams(window.location.search);
const songId = urlParams.get("id");

document.addEventListener("DOMContentLoaded", () => {
    loadSong();

    document.getElementById("deleteButton")
        .addEventListener("click", deleteSong);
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

        document.getElementById("title").textContent =
            song.title;

        document.getElementById("artist").textContent =
            song.artist || "Unknown artist";

        document.getElementById("release").textContent =
            song.releaseDate
                ? song.releaseDate.substring(0, 10)
                : "Not provided";

        document.getElementById("popularity").textContent =
            song.popularity ? `${song.popularity}/10` : "Not rated";

        document.getElementById("genre").textContent =
            song.genre && song.genre.length
                ? song.genre.join(", ")
                : "Not provided";

        document.getElementById("editButton").href =
            `edit.html?id=${encodeURIComponent(songId)}`;

        document.getElementById("songDetails")
            .classList.remove("d-none");

    } catch (error) {
        errorDiv.textContent = error.message;
    }
}

async function deleteSong() {
    const confirmed = confirm(
        "Are you sure you want to delete this song?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${songId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete song.");
        }

        alert("Song deleted successfully!");

        window.location.href = "index.html";

    } catch (error) {
        document.getElementById("error").textContent =
            error.message;
    }
}