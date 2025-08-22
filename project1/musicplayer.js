// Playlist
const songs = [
  { title: "Song 1 - Apple beauty", src: "Apple Beauty-320kbps.mp3" },
  { title: "Song 2 - Aavan Jaavan From War two", src: "Aavan Jaavan From WAR 2-320kbps.mp3" },
  { title: "Song 3 - pilla O pilla", src: "[iSongs.info] 04 - Pilla O Pilla (1).mp3" }
];

let currentSongIndex = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const pauseBtn = document.getElementById("pause");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const volumeControl = document.getElementById("volumeControl");
const songList = document.getElementById("songList");

// Load songs into playlist
songs.forEach((song, index) => {
  const li = document.createElement("li");
  li.textContent = song.title;
  li.addEventListener("click", () => {
    currentSongIndex = index;
    loadSong();
    audio.play();
  });
  songList.appendChild(li);
});

function loadSong() {
  audio.src = songs[currentSongIndex].src;
  updatePlaylistUI();
}

function updatePlaylistUI() {
  const items = songList.getElementsByTagName("li");
  for (let i = 0; i < items.length; i++) {
    items[i].classList.remove("active");
  }
  items[currentSongIndex].classList.add("active");
}

// Controls
playBtn.addEventListener("click", () => {
  audio.play();
});

pauseBtn.addEventListener("click", () => {
  audio.pause();
});

nextBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong();
  audio.play();
});

prevBtn.addEventListener("click", () => {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong();
  audio.play();
});

volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value;
});

// Initialize
loadSong();