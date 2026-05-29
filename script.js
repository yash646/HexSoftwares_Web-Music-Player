const songs = [

  {
    title: "Dreams",
    artist: "Artist One",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:13"
  },

  {
    title: "Night Sky",
    artist: "Artist Two",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "5:31"
  },

  {
    title: "Ocean Waves",
    artist: "Artist Three",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:03"
  }

];

/* Elements */

const audio = document.getElementById("audio");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");

const current = document.getElementById("current");

const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");

/* Navbar */

const menuBtn = document.getElementById("menuBtn");
const moreBtn = document.getElementById("moreBtn");
const menu = document.getElementById("menu");

/* Menu Buttons */

const homeBtn = document.getElementById("homeBtn");
const playlistBtn = document.getElementById("playlistBtn");
const favoriteBtn = document.getElementById("favoriteBtn");
const settingBtn = document.getElementById("settingBtn");

let songIndex = 0;
let isPlaying = false;

/* Menu Toggle */

menuBtn.addEventListener("click", function(e){

  e.stopPropagation();

  menu.classList.toggle("active");

});

/* More Button */

moreBtn.addEventListener("click", function(){

  alert("Setting Opened");

});

/* Menu Buttons */

homeBtn.addEventListener("click", function(){

  alert("Home Button Clicked");

});

playlistBtn.addEventListener("click", function(){

  alert("Playlist Button Clicked");

});

favoriteBtn.addEventListener("click", function(){

  alert("Favourite Button Clicked");

});

settingBtn.addEventListener("click", function(){

  alert("Setting Button Clicked");

});

/* Close Menu */

document.addEventListener("click", function(e){

  if(
    !menu.contains(e.target) &&
    !menuBtn.contains(e.target)
  ){

    menu.classList.remove("active");

  }

});

/* Load Song */

function loadSong(index){

  title.innerText = songs[index].title;

  artist.innerText = songs[index].artist;

  audio.src = songs[index].src;

  updatePlaylist();

}

/* Play Song */

function playSong(){

  isPlaying = true;

  audio.play();

  playBtn.innerHTML =
    `<i class="fa-solid fa-pause"></i>`;

}

/* Pause Song */

function pauseSong(){

  isPlaying = false;

  audio.pause();

  playBtn.innerHTML =
    `<i class="fa-solid fa-play"></i>`;

}

/* Play Pause */

playBtn.addEventListener("click", function(){

  if(isPlaying){

    pauseSong();

  }else{

    playSong();

  }

});

/* Next Song */

nextBtn.addEventListener("click", function(){

  songIndex++;

  if(songIndex > songs.length - 1){

    songIndex = 0;

  }

  loadSong(songIndex);

  playSong();

});

/* Previous Song */

prevBtn.addEventListener("click", function(){

  songIndex--;

  if(songIndex < 0){

    songIndex = songs.length - 1;

  }

  loadSong(songIndex);

  playSong();

});

/* Progress */

audio.addEventListener("timeupdate", function(e){

  const duration = e.srcElement.duration;

  const currentTime = e.srcElement.currentTime;

  if(duration){

    const progressPercent =
      (currentTime / duration) * 100;

    progress.style.width =
      `${progressPercent}%`;

    const currentMinutes =
      Math.floor(currentTime / 60);

    const currentSeconds =
      Math.floor(currentTime % 60)
      .toString()
      .padStart(2, "0");

    current.innerText =
      `${currentMinutes}:${currentSeconds}`;

    const durationMinutes =
      Math.floor(duration / 60);

    const durationSeconds =
      Math.floor(duration % 60)
      .toString()
      .padStart(2, "0");

    document.getElementById("duration").innerText =
      `${durationMinutes}:${durationSeconds}`;

  }

});

/* Progress Click */

progressBar.addEventListener("click", function(e){

  const width = progressBar.clientWidth;

  const clickX = e.offsetX;

  const duration = audio.duration;

  audio.currentTime =
    (clickX / width) * duration;

});

/* Volume */

volume.addEventListener("input", function(e){

  audio.volume = e.target.value;

});

/* Auto Next */

audio.addEventListener("ended", function(){

  nextBtn.click();

});

/* Playlist */

function renderPlaylist(){

  playlist.innerHTML = "";

  songs.forEach(function(song, index){

    const div = document.createElement("div");

    div.classList.add("song");

    if(index === songIndex){

      div.classList.add("active");

    }

    div.innerHTML = `

      <div class="song-info">

        <h4>${song.title}</h4>

        <p>${song.artist}</p>

      </div>

      <span>${song.duration}</span>

    `;

    div.addEventListener("click", function(){

      songIndex = index;

      loadSong(songIndex);

      playSong();

    });

    playlist.appendChild(div);

  });

}

/* Update Playlist */

function updatePlaylist(){

  const allSongs =
    document.querySelectorAll(".song");

  allSongs.forEach(function(song, index){

    song.classList.remove("active");

    if(index === songIndex){

      song.classList.add("active");

    }

  });

}

/* Initialize */

loadSong(songIndex);

renderPlaylist();