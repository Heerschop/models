// The interface: loader, opening screen, playback bar, chapter menu,
// Director Mode panel and the end screen. It only reports what the viewer
// does; main.js decides what happens.
import { formatTime, clamp } from '../core/util.js';

const $ = (id) => document.getElementById(id);

export class UI {
  constructor({ chapters, duration, viewpoints, handlers }) {
    this.chapters = chapters;
    this.duration = duration;
    this.h = handlers;
    this.mode = 'loading';
    this.playing = false;
    this.scrubbing = false;
    this.idleTimer = 0;
    this.el = {
      loader: $('loader'), loaderFill: $('loader-fill'), loaderMsg: $('loader-msg'),
      intro: $('intro'), hud: $('hud'), director: $('director'), end: $('end'), error: $('error'),
      title: $('titlecard'), play: $('btn-play'), time: $('time'), duration: $('duration'),
      timeline: $('timeline'), fill: $('timeline-fill'), head: $('timeline-head'), marks: $('timeline-marks'), tip: $('timeline-tip'),
      chaptersBtn: $('btn-chapters'), chapters: $('chapters'), chapterN: $('chapter-n'), chapterT: $('chapter-t'),
      mute: $('btn-mute'), volume: $('volume'), directorBtn: $('btn-director'), viewpoints: $('viewpoints'),
      soundHint: $('sound-hint'), soundHintText: $('sound-hint-text'),
    };
    this.el.duration.textContent = formatTime(duration);
    this._buildChapters();
    this._buildViewpoints(viewpoints);
    this._bind();
  }

  _buildChapters() {
    const { marks, chapters } = this.el;
    this.chapters.forEach((c, i) => {
      if (i > 0) {
        const m = document.createElement('i');
        m.style.left = `${(c.start / this.duration) * 100}%`;
        marks.appendChild(m);
      }
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<span class="n">${c.n}</span><span class="t">${c.title}</span><span class="s">${formatTime(c.start)}</span>`;
      b.addEventListener('click', () => { this._closeMenu(); this.h.onChapter(i); });
      li.appendChild(b);
      chapters.appendChild(li);
    });
  }

  _buildViewpoints(viewpoints) {
    viewpoints.forEach((v, i) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.index = i;
      b.innerHTML = `<span class="k">${i + 1}</span><span class="t">${v.name}</span>`;
      b.addEventListener('click', () => this.h.onViewpoint(i));
      li.appendChild(b);
      this.el.viewpoints.appendChild(li);
    });
  }

  _bind() {
    const e = this.el;
    $('btn-start').addEventListener('click', () => this.h.onStart());
    $('btn-explore').addEventListener('click', () => this.h.onExplore());
    e.soundHint.addEventListener('click', () => this.h.onSoundToggle());
    e.play.addEventListener('click', () => this.h.onPlayPause());
    e.mute.addEventListener('click', () => this.h.onMute());
    e.volume.addEventListener('input', () => this.h.onVolume(parseFloat(e.volume.value)));
    e.directorBtn.addEventListener('click', () => this.h.onDirector());
    $('btn-fs').addEventListener('click', () => this.h.onFullscreen());
    $('btn-reset').addEventListener('click', () => this.h.onReset());
    $('btn-return').addEventListener('click', () => this.h.onReturn());
    $('btn-again').addEventListener('click', () => this.h.onAgain());
    $('btn-end-director').addEventListener('click', () => this.h.onEndDirector());

    // Chapter menu.
    e.chaptersBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      if (e.chapters.hidden) this._openMenu(); else this._closeMenu();
    });
    addEventListener('click', (ev) => { if (!e.chapters.hidden && !ev.target.closest('.menu-wrap')) this._closeMenu(); });

    // Timeline: click or drag to scrub, arrows to step.
    const tl = e.timeline;
    const timeAt = (x) => {
      const r = tl.getBoundingClientRect();
      return clamp((x - r.left) / r.width) * this.duration;
    };
    tl.addEventListener('pointerdown', (ev) => {
      this.scrubbing = true;
      tl.setPointerCapture(ev.pointerId);
      tl.classList.add('scrub');
      this.h.onScrub(timeAt(ev.clientX));
    });
    tl.addEventListener('pointermove', (ev) => {
      const t = timeAt(ev.clientX);
      const r = tl.getBoundingClientRect();
      const c = this.chapters[this._chapterIndex(t)];
      e.tip.hidden = false;
      e.tip.textContent = `${c.n} · ${c.title} — ${formatTime(t)}`;
      e.tip.style.left = `${clamp((ev.clientX - r.left) / r.width) * 100}%`;
      if (this.scrubbing) this.h.onScrub(t);
    });
    const end = (ev) => {
      if (!this.scrubbing) return;
      this.scrubbing = false;
      tl.classList.remove('scrub');
      try { tl.releasePointerCapture(ev.pointerId); } catch { /* not captured */ }
      this.h.onScrubEnd(timeAt(ev.clientX));
    };
    tl.addEventListener('pointerup', end);
    tl.addEventListener('pointercancel', end);
    tl.addEventListener('pointerleave', () => { if (!this.scrubbing) e.tip.hidden = true; });
    tl.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
        ev.preventDefault();
        ev.stopPropagation();
        this.h.onStep(ev.key === 'ArrowLeft' ? -5 : 5);
      }
    });

    // Controls fade away while the film plays and nobody touches anything.
    const wake = () => this.wake();
    addEventListener('pointermove', wake);
    addEventListener('pointerdown', wake);
    addEventListener('keydown', wake);
  }

  _openMenu() {
    this.el.chapters.hidden = false;
    this.el.chaptersBtn.setAttribute('aria-expanded', 'true');
    this.wake();
  }

  _closeMenu() {
    this.el.chapters.hidden = true;
    this.el.chaptersBtn.setAttribute('aria-expanded', 'false');
  }

  _chapterIndex(t) {
    let c = 0;
    for (let i = 0; i < this.chapters.length; i++) if (t >= this.chapters[i].start - 1e-3) c = i;
    return c;
  }

  wake() {
    document.body.classList.remove('idle');
    clearTimeout(this.idleTimer);
    if (this.mode === 'film' && this.playing) {
      this.idleTimer = setTimeout(() => {
        if (this.mode === 'film' && this.playing && this.el.chapters.hidden && !this.scrubbing && !this.el.hud.matches(':hover')) {
          document.body.classList.add('idle');
        }
      }, 2600);
    }
  }

  // ---- state from main --------------------------------------------------------
  progress(p, msg) {
    this.el.loaderFill.style.transform = `scaleX(${clamp(p)})`;
    if (msg) this.el.loaderMsg.textContent = msg;
  }

  showError() {
    this.el.loader.hidden = true;
    this.el.error.hidden = false;
  }

  setMode(mode) {
    this.mode = mode;
    const e = this.el;
    document.body.dataset.mode = mode;
    if (mode !== 'loading') e.loader.classList.add('gone');
    e.intro.hidden = mode !== 'intro';
    e.hud.hidden = !(mode === 'film' || mode === 'director');
    e.director.hidden = mode !== 'director';
    e.end.hidden = mode !== 'end';
    e.directorBtn.setAttribute('aria-pressed', String(mode === 'director'));
    e.directorBtn.classList.toggle('on', mode === 'director');
    if (mode !== 'film') document.body.classList.remove('idle');
    this._closeMenu();
    this.wake();
  }

  setPlaying(p) {
    if (this.playing === p) return;
    this.playing = p;
    this.el.play.classList.toggle('paused', !p);
    this.el.play.setAttribute('aria-label', p ? 'Pause' : 'Play');
    this.wake();
  }

  setTime(t) {
    const k = clamp(t / this.duration);
    this.el.fill.style.transform = `scaleX(${k})`;
    this.el.head.style.left = `${k * 100}%`;
    const s = formatTime(t);
    if (this.el.time.textContent !== s) {
      this.el.time.textContent = s;
      this.el.timeline.setAttribute('aria-valuenow', String(Math.floor(t)));
    }
    const ci = this._chapterIndex(t);
    if (ci !== this._ci) {
      this._ci = ci;
      const c = this.chapters[ci];
      this.el.chapterN.textContent = c.n;
      this.el.chapterT.textContent = c.title;
      [...this.el.chapters.querySelectorAll('button')].forEach((b, i) => b.classList.toggle('current', i === ci));
    }
  }

  setTitle(opacity) {
    const o = opacity.toFixed(3);
    if (this._titleO !== o) {
      this._titleO = o;
      this.el.title.style.opacity = o;
      this.el.title.classList.toggle('show', opacity > 0.001);
    }
  }

  setVolume(v, muted) {
    this.el.volume.value = String(v);
    this.el.volume.style.setProperty('--v', `${(muted ? 0 : v) * 100}%`);
    this.el.mute.classList.toggle('muted', muted || v === 0);
    this.el.mute.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  }

  setSound(on) {
    this.el.soundHint.classList.toggle('on', on);
    this.el.soundHint.setAttribute('aria-pressed', String(on));
    this.el.soundHintText.textContent = on ? 'Sound on' : 'Sound off · click to turn on';
  }

  setViewpoint(i) {
    [...this.el.viewpoints.querySelectorAll('button')].forEach((b) => b.classList.toggle('current', Number(b.dataset.index) === i));
  }
}
