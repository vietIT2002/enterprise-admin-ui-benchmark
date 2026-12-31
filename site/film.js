// The video: one big button in front of it, chapters that jump, subtitles in the visitor's language.
// Without this file the browser's own player does the work, and a chapter opens the video file at its time.
const newTab = (e) => e.ctrlKey || e.metaKey || e.shiftKey || e.altKey; // or a new window, or a download

export function mountFilm() {
  const section = document.getElementById('video'),
    screen = section.querySelector('.screen'),
    video = screen.querySelector('video'),
    button = screen.querySelector('.play'),
    label = button.querySelector('.long'),
    length = label.textContent,
    note = screen.querySelector('.stuck'),
    chapters = [...section.querySelectorAll('.chapters a')].map((link) => ({ link, at: Number(link.hash.slice(3)) }));
  // Two files with the same pictures. Some browsers made from Chromium, such as the one inside VS Code, have no decoder for AAC sound and do
  // not say so. All of them take the second file, which has MP3 sound. Safari and Firefox always have AAC, and get the first.
  const [aac, mp3] = video.querySelectorAll('source'),
    files = /^Google/.test(navigator.vendor) ? [mp3, aac] : [aac];
  mp3.remove();
  let ready = false, // the first picture has been shown
    broke; // where the film stopped because the network failed

  const wait = (on) => {
    screen.classList.toggle('busy', on);
    label.textContent = on ? 'Loading…' : length;
  };
  const subtitles = () => {
    const tracks = [...video.textTracks],
      wanted = navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find((l) => tracks.some((t) => t.language === l)) ?? 'en';
    for (const t of tracks) t.mode = t.language === wanted ? 'showing' : 'disabled';
  };
  const start = async (at) => {
    if (!ready) {
      if (!files[0].isConnected) {
        video.prepend(...files);
        video.load();
      }
      at ??= broke;
      subtitles();
      wait(true);
      note.hidden = true;
    }
    if (at !== undefined) {
      if (video.readyState) video.currentTime = at;
      else video.addEventListener('loadedmetadata', () => (video.currentTime = at), { once: true });
    }
    try {
      await video.play();
    } catch (e) {
      if (ready || e.name === 'AbortError') return;
      wait(false);
      note.hidden = e.name === 'NotAllowedError'; // the browser wants the visitor to press the button
    }
  };

  // Everything back to the start. The files are taken out, so that the next press asks for them again.
  const reset = () => {
    ready = false;
    for (const f of files) f.remove();
    video.load();
    video.controls = false;
    button.hidden = false;
    wait(false);
  };
  const failed = () => {
    broke = video.currentTime || broke;
    reset();
    note.hidden = false;
  };

  // The files are put in at the first play: WebKit holds back the page's load event for three seconds because of them, even with preload="none".
  reset();
  files.at(-1).addEventListener('error', failed); // neither file could be loaded
  video.addEventListener('error', failed); // the network broke in the middle
  video.addEventListener('playing', () => {
    if (ready) return;
    ready = true;
    wait(false);
    video.controls = true;
    if (button === document.activeElement) video.focus({ preventScroll: true });
    button.hidden = true;
  });
  video.addEventListener('pause', () => {
    if (!ready) wait(false);
  });
  // The running chapter is marked, with a small bar that shows how far it has come.
  video.addEventListener('timeupdate', () => {
    if (!ready) return; // after a break the time goes back to 0, and the mark stays
    const t = video.currentTime,
      i = chapters.findLastIndex((c) => c.at <= t + 0.05),
      end = chapters[i + 1]?.at ?? video.duration;
    chapters.forEach((c, k) => {
      if (k === i) {
        c.link.setAttribute('aria-current', 'true');
        c.link.style.setProperty('--p', Math.max(0, Math.min(1, (t - c.at) / (end - c.at))).toFixed(3));
      } else c.link.removeAttribute('aria-current');
    });
  });
  button.addEventListener('click', () => start());
  for (const { link, at } of chapters)
    link.addEventListener('click', (e) => {
      if (newTab(e)) return;
      e.preventDefault();
      start(at);
      screen.scrollIntoView({ block: 'nearest' });
    });
  document.querySelector('.watch').addEventListener('click', (e) => {
    if (video.paused && !newTab(e)) start();
  });
}
