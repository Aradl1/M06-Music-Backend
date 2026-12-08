const API_URL = "https://m06-music-backend.onrender.com/api/songs";

document.addEventListener("DOMContentLoaded", loadSongs);

async function loadSongs() {
    const songList = document.getElementById("songList");
    const errorDiv = document.getElementById("error");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve songs.");
        }

        const songs = await response.json();

        songList.replaceChildren();

        if (songs.length === 0) {
            songList.textContent = "No songs found.";
            return;
        }

        for (const song of songs) {
            const column = document.createElement("div");
            column.className = "col-md-4";

            column.innerHTML = `
                <div class="card h-100">
                    <div class="card-body">
                        <h5 class="card-title"></h5>
                        <p class="card-text"></p>

                        <a class="btn btn-primary details-link">
                            Details
                        </a>

                        <a class="btn btn-warning edit-link">
                            Edit
                        </a>
                    </div>
                </div>
            `;

            column.querySelector(".card-title").textContent =
                song.title;

            column.querySelector(".card-text").textContent =
                song.artist || "Unknown artist";

            column.querySelector(".details-link").href =
                `details.html?id=${encodeURIComponent(song._id)}`;

            column.querySelector(".edit-link").href =
                `edit.html?id=${encodeURIComponent(song._id)}`;

            songList.appendChild(column);
        }

    } catch (error) {
        errorDiv.textContent = error.message;
    }
}