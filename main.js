const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);
const redoBtn = $(".btn.redoBtn");
const prevBtn = $(".btn.prevBtn");
const toggleBtn = $(".btn.toggleBtn");
const nextBtn = $(".btn.nextBtn");
const shuffleBtn = $(".btn.shuffleBtn");
const progress = $("#progress");
const audio = $("audio");
const app = {
  currentIndex: 0,
  lyricsIndex: 0,
  lyrics: [],
  isLoop: false,
  isShuffle: false,
  songs: [
    {
      name: "Tháp rơi tự do",
      link: "./music/Thaproitudo.mp3",
      image: "./image/Thaproitudo.png",
      lyric: "./lyrics/Thaproitudo.lrc",
    },
    {
      name: "Phép màu",
      link: "./music/Phepmau.mp3",
      image: "./image/Phepmau.png",
      lyric: "./lyrics/Phepmau.lrc",
    },
    {
      name: "Tada Koe Hitotsu",
      link: "./music/Tadakoehitotsu.mp3",
      image: "./image/Tadakoehitotsu.png",
      lyric: "./lyrics/Tadakoehitotsu.lrc",
    },
    {
      name: "Nơi này có anh",
      link: "./music/Noinaycoanh.mp3",
      image: "./image/Noinaycoanh.png",
      lyric: "./lyrics/Noinaycoanh.lrc",
    },
    {
      name: "Yume To Hazakura - 夢と葉桜",
      link: "./music/YumeToHazakura.mp3",
      image: "./image/YumeToHazakura.png",
      lyric: "./lyrics/YumeToHazakura.lrc",
    },
    {
      name: "Michishirube - Violet Evergarden Ending",
      link: "./music/Michishirube.mp3",
      image: "./image/Michishirube.png",
      lyric: "./lyrics/Michishirube.lrc",
    },
    {
      name: "Hazy Moon - かすんでいる月",
      link: "./music/HazyMoon.mp3",
      image: "./image/HazyMoon.png",
      lyric: "./lyrics/HazyMoon.lrc",
    },
    {
      name: "Gotoubun no Katachi - Gotoubun no Hanayome Season 2 AMV",
      link: "./music/GotoubunNoKatachi.mp3",
      image: "./image/GotoubunNoKatachi.png",
      lyric: "./lyrics/GotoubunNoKatachi.lrc",
    },
    {
      name: "Từ Cửu Môn Hồi Ức - 辞九门回忆 ",
      link: "./music/TuCuuMonHoiUc.mp3",
      image: "./image/TuCuuMonHoiUc.png",
      lyric: "./lyrics/TuCuuMonHoiUc.lrc",
    },
    {
      name: "Thanh Ti -  青絲",
      link: "./music/Thanhti.mp3",
      image: "./image/ThanhTi.png",
      lyric: "./lyrics/ThanhTi.lrc",
    },
    {
      name: "Nửa Đời Tuyết - 半生雪",
      link: "./music/NuaDoiTuyet.mp3",
      image: "./image/NuaDoiTuyet.png",
      lyric: "./lyrics/NuaDoiTuyet.lrc",
    },
    {
      name: "Summertime",
      link: "./music/Summertime.mp3",
      image: "./image/Summertime.png",
      lyric: "./lyrics/Summertime.lrc",
    },
    {
      name: "Kaiju No. 8 ED _ Ending 1",
      link: "./music/Nobody.mp3",
      image: "./image/Nobody.png",
      lyric: "./lyrics/Nobody.lrc",
    },
  ],

  handleEvent() {
    const _this = this;
    const playBtn = toggleBtn.children[0];
    const pauseBtn = toggleBtn.children[1];
    const cdThumbs = $("#cdThumbs");
    const songsPlaylist = $$(".songs");

    const cd = cdThumbs.animate([{ transform: "rotate(360deg)" }], {
      duration: 10000,
      iterations: Infinity,
    });
    cd.pause();

    toggleBtn.onclick = function (e) {
      if (!playBtn.classList.contains("undisplay")) {
        playBtn.classList.add("undisplay");
        pauseBtn.classList.remove("undisplay");
        toggleBtn.classList.toggle("active");
        _this.playSong();
        cd.play();
      } else {
        playBtn.classList.remove("undisplay");
        pauseBtn.classList.add("undisplay");
        toggleBtn.classList.toggle("active");
        _this.pauseSong();
        cd.pause();
      }
    };

    nextBtn.onclick = function (e) {
      playBtn.classList.add("undisplay");
      pauseBtn.classList.remove("undisplay");
      toggleBtn.classList.add("active");
      if (_this.isShuffle === true) {
        _this.randomSong();
      } else {
        _this.nextSong();
        _this.currentSongPlaylist();
        _this.scrollIntoView();
        _this.playSong();
      }
      _this.loadCurrentLyrics();
      _this.lyricsIndex = 0;
      cd.play();
    };

    prevBtn.onclick = function (e) {
      playBtn.classList.add("undisplay");
      pauseBtn.classList.remove("undisplay");
      toggleBtn.classList.add("active");
      if (_this.isShuffle === true) {
        _this.randomSong();
      } else {
        _this.prevSong();
        _this.currentSongPlaylist();
        _this.scrollIntoView();
        _this.playSong();
      }
      _this.loadCurrentLyrics();
      _this.lyricsIndex = 0;
      cd.play();
    };

    redoBtn.onclick = function (e) {
      redoBtn.classList.toggle("active");
      _this.isLoop = !_this.isLoop;
    };

    shuffleBtn.onclick = function (e) {
      shuffleBtn.classList.toggle("active");
      _this.isShuffle = !_this.isShuffle;
    };

    audio.ontimeupdate = function (e) {
      if (audio.duration) {
        const percent = Math.floor((audio.currentTime / audio.duration) * 100);
        progress.value = percent;
        if (audio.currentTime >= audio.duration) {
          _this.isLoop === false
            ? ((audio.loop = false), nextBtn.click())
            : ((audio.loop = true), _this.playSong(), (_this.lyricsIndex = 0));
          if (_this.isLoop === false && _this.isShuffle === true) {
            _this.randomSong();
            _this.loadCurrentLyrics();
            _this.lyricsIndex = 0;
          }
        }
        const currentTime = audio.currentTime;
        if (_this.lyricsIndex === null && currentTime >= _this.lyrics[0].time) {
          _this.lyricsIndex = 0;
          _this.currentLineLyric();
        }
        if (_this.lyricsIndex !== _this.lyrics.length - 1) {
          if (
            _this.lyricsIndex !== null &&
            currentTime >= _this.lyrics[_this.lyricsIndex + 1].time &&
            _this.lyricsIndex < _this.lyrics.length - 1
          ) {
            _this.lyricsIndex++;
            _this.currentLineLyric();
            _this.scrollLyricIntoView();
          }
        }
      }
    };

    progress.onchange = function (e) {
      const currentTime = (e.target.value / 100) * audio.duration;
      audio.currentTime = currentTime;
      const newLyricIndex = _this.findCurrentLyric(currentTime);
      _this.lyricsIndex = newLyricIndex;
    };

    songsPlaylist.forEach((song) => {
      song.onclick = function (e) {
        $(".songActive").classList.remove("songActive");
        song.classList.add("songActive");
        _this.currentIndex = Number(song.dataset.key);
        _this.loadCurrentSong();
        _this.loadCurrentLyrics();
        _this.lyricsIndex = 0;
        playBtn.classList.add("undisplay");
        pauseBtn.classList.remove("undisplay");
        toggleBtn.classList.add("active");
        _this.playSong();
        cd.play();
      };
    });
  },

  currentSongPlaylist() {
    const playListSongs = $$(".songs");
    const lastSong = $(".songs.songActive");
    if (lastSong !== null) {
      lastSong.classList.remove("songActive");
    }
    playListSongs[this.currentIndex].classList.add("songActive");
  },

  currentLineLyric() {
    const lyricLines = $$(".lyrics");
    const lastLyricLine = $(".lyrics.lyricsActive");
    if (lastLyricLine !== null) {
      lastLyricLine.classList.remove("lyricsActive");
    }
    if (this.lyricsIndex !== null) {
      lyricLines[this.lyricsIndex].classList.add("lyricsActive");
    }
  },

  findCurrentLyric(currentTime) {
    let left = 0;
    let right = this.lyrics.length - 1;
    let result = 0;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (currentTime >= this.lyrics[mid].time) {
        result = mid;
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return result;
  },

  defineProperties() {
    Object.defineProperty(this, "currentSong", {
      get() {
        return this.songs[this.currentIndex];
      },
    });
  },

  loadCurrentSong() {
    $("#heading h3").textContent = this.currentSong.name;
    $("#cdThumbs img").src = this.currentSong.image;
    audio.src = this.currentSong.link;
  },

  loadCurrentLyrics() {
    this.getTimeAndLyrics().then((value) => {
      this.renderLyrics();
      this.currentLineLyric();
      this.scrollLyricIntoView();
    });
  },

  playSong() {
    audio.play();
  },

  pauseSong() {
    audio.pause();
  },

  nextSong() {
    this.currentIndex++;
    if (this.currentIndex >= this.songs.length) {
      this.currentIndex = 0;
    }
    this.loadCurrentSong();
  },

  prevSong() {
    this.currentIndex--;
    if (this.currentIndex < 0) {
      this.currentIndex = this.songs.length - 1;
    }
    this.loadCurrentSong();
  },

  randomSong() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * this.songs.length);
    } while (newIndex === this.currentIndex);
    this.currentIndex = newIndex;
    this.loadCurrentSong();
    this.currentSongPlaylist();
    this.scrollIntoView();
    this.playSong();
  },

  renderSongs() {
    const title = `<div id="playListTitle">
        <h2>Playlist</h2>
      </div>`;
    const htmls = this.songs
      .map((song, index) => {
        return `<div class="songs" data-key="${index}">
                        <div class="songImage">
                         <img src="${song.image}" style="width: 60px; hight: 60px" />
                        </div>
                         <div class="songInfo">
                            <h2>${song.name}</h2>
                         </div>
                    </div>`;
      })
      .join("");
    $("#playListDisplay").innerHTML = title + htmls;
  },

  renderLyrics() {
    const htmls = this.lyrics
      .map((lyric, index) => {
        return `<div class="lyrics lyricsUnactive" data-key="${index}">
                         <p class="lyricsInfo">
                            <h2>${lyric.lyrics}</h2>
                         </p>
                    </div>`;
      })
      .join("");
    $("#songLyrics").innerHTML = htmls;
  },

  scrollIntoView() {
    setTimeout(() => {
      $(".songs.songActive").scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 300);
  },

  scrollLyricIntoView() {
    setTimeout(() => {
      $(".lyrics.lyricsActive").scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);
  },

  async getTimeAndLyrics() {
    const songApi = this.currentSong.lyric;

    async function convertLrcToJs(api) {
      try {
        const response = await fetch(api);
        if (!response.ok) {
          throw new Error("Song Api cannot be fetched");
        }
        const data = await response.text();
        const lines = data.split("\n").flat();
        return lines
          .map((line, index) => {
            if (index > 2) {
              const time = line.slice(1, 10);
              const lyrics = line.slice(12);
              const [minutes, seconds] = time.split(":");
              const totalTime = Number(
                (Number(minutes) * 60 + Number(seconds)).toFixed(3)
              );
              return { time: totalTime, lyrics: lyrics };
            }
          })
          .filter(Boolean);
      } catch (error) {
        console.error(error);
      }
    }

    return (this.lyrics = await convertLrcToJs(songApi));
  },

  start() {
    this.defineProperties();
    this.loadCurrentSong();
    this.renderSongs();
    this.handleEvent();
    this.currentSongPlaylist();
    this.loadCurrentLyrics();
  },
};
app.start();
