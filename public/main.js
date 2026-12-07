// Everything here is optional: the page reads fine with JS off.

// "Add more contrast" / "Inverted mode". The inline script in <head> applies
// saved state before paint; these buttons flip it and keep the labels honest.
(() => {
  const root = document.documentElement;

  const toggle = (id, attr, labels) => {
    const button = document.getElementById(id);
    if (!button) return;

    const render = () => {
      button.textContent = labels[root.hasAttribute(attr) ? 1 : 0];
    };

    button.addEventListener("click", () => {
      const on = root.toggleAttribute(attr);
      try {
        localStorage.setItem(id, String(on));
      } catch {
        // Storage blocked (private mode, etc.) — still works for this visit.
      }
      render();
    });

    render();
  };

  toggle("contrast", "data-contrast", ["Add more contrast", "Remove additional contrast"]);
  toggle("inverted", "data-inverted", ["Inverted mode", "Normal mode"]);
})();

// Now playing: Butterflies by Hearts2Hearts, streamed from a hidden YouTube
// player. Starts muted (autoplay policy); clicking the card unmutes it and
// pops the speech bubble.
(() => {
  const card = document.getElementById("nowPlaying");
  if (!card) return;

  const YOUTUBE_ID = "rvduT4ZasWI";
  const VOLUME = 22; // 0–100, quiet enough to sit in the background
  const TITLE = "Butterflies";

  const art = card.querySelector(".nowPlaying__art");
  const meta = card.querySelector(".nowPlaying__meta");
  const bubble = card.querySelector(".nowPlaying__bubble");
  const bars = card.querySelector(".nowPlaying__bars");

  let player = null;
  let ready = false;
  let muted = true;

  const render = () => {
    art.setAttribute("aria-pressed", String(!muted));
    art.setAttribute("aria-label", `${muted ? "Unmute" : "Mute"} ${TITLE}`);
    bars.classList.toggle("is-active", ready && !muted);
  };

  const setBubble = (open) => {
    bubble.hidden = !open;
    art.setAttribute("aria-expanded", String(open));
    meta.setAttribute("aria-expanded", String(open));
  };

  const toggleMute = () => {
    if (!player || !ready) return;
    if (player.isMuted()) {
      player.setVolume(VOLUME);
      player.unMute();
      player.playVideo();
      muted = false;
    } else {
      player.mute();
      muted = true;
    }
    render();
  };

  const engage = () => {
    toggleMute();
    setBubble(true);
  };

  art.addEventListener("click", engage);
  meta.addEventListener("click", engage);

  // Close the bubble with Escape or a click/tap anywhere outside the card.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setBubble(false);
  });
  const outside = (event) => {
    if (!bubble.hidden && !card.contains(event.target)) setBubble(false);
  };
  document.addEventListener("mousedown", outside);
  document.addEventListener("touchstart", outside);

  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player("nowPlayingYt", {
      videoId: YOUTUBE_ID,
      width: 1,
      height: 1,
      playerVars: {
        autoplay: 1,
        mute: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        playsinline: 1,
        rel: 0,
        loop: 1,
        playlist: YOUTUBE_ID,
      },
      events: {
        onReady: (event) => {
          event.target.setVolume(VOLUME);
          event.target.mute();
          event.target.playVideo();
          ready = true;
          render();
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.ENDED) event.target.playVideo();
        },
      },
    });
  };

  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  api.async = true;
  document.head.appendChild(api);

  render();
})();
