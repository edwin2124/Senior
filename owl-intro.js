/* =========================================================
   OWL ARRIVAL: cinematic intro controller
   Timeline (video time): 0 to 8.95 s the owl flaps in place and we make it
   grow toward the viewer. At 9.0 s the footage cuts to the standing pose;
   a golden flash hides the cut. The scroll is released at 10.2 s, falls onto
   the invitation, and the owl dissolves into light.
   Exposes window.startOwlArrival() so script.js (Home button) can replay it.
   ========================================================= */
(function () {
    "use strict";

    const $ = id => document.getElementById(id);
    const stage = $("owlStage"), approach = $("owlApproach"), video = $("owlVideo"),
          scroll = $("beakScroll"), flash = $("cutFlash"), veil = $("cineVeil"),
          screen = $("welcomeScreen"), skipBtn = $("skipIntro"), invitation = $("invitation"),
          seal = $("seal");

    // If the new markup is missing, never leave the invitation hidden.
    if (!stage || !approach || !video || !scroll || !screen || !invitation) {
        window.startOwlArrival = function () {
            if (!screen) return;
            screen.classList.remove("arrival-active");
            screen.classList.add("arrival-finished");
        };
        window.startOwlArrival();
        return;
    }

    /* ---- timings (seconds of video time) ---- */
    const FLIGHT_END = 8.95, STAND_AT = 9.0, RELEASE_AT = 10.2, PAUSE_AT = 10.7;
    const DARK_MS = 1500;          // darkness before the owl appears

    let state = "idle", timers = [], raf = 0, falls = [];
    let cut = false, released = false, paused = false, nextWing = 0;

    const later = (ms, fn) => timers.push(setTimeout(fn, ms));

    /* ---------- synthesized sound: starts only after a real click, tap or key ---------- */
    const Sfx = (() => {
        let ctx = null, noise = null;
        function unlock() {
            if (!ctx) {
                const AC = window.AudioContext || window.webkitAudioContext;
                if (!AC) return;
                ctx = new AC();
                noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
                const d = noise.getChannelData(0);
                for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
            }
            if (ctx.state === "suspended") ctx.resume();
        }
        ["pointerdown", "keydown"].forEach(e => addEventListener(e, unlock, { passive: true }));
        const ready = () => ctx && ctx.state === "running";

        function burst(type, f0, f1, dur, vol) {
            if (!ready()) return;
            const t = ctx.currentTime, s = ctx.createBufferSource(),
                  f = ctx.createBiquadFilter(), g = ctx.createGain();
            s.buffer = noise;
            f.type = type; f.Q.value = .8;
            f.frequency.setValueAtTime(f0, t);
            f.frequency.exponentialRampToValueAtTime(f1, t + dur);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(vol, t + dur * .35);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            s.connect(f); f.connect(g); g.connect(ctx.destination);
            s.start(t); s.stop(t + dur + .05);
        }
        function tone(freq, delay, dur, vol) {
            if (!ready()) return;
            const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
            o.type = "sine"; o.frequency.value = freq;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(vol, t + .02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g); g.connect(ctx.destination);
            o.start(t); o.stop(t + dur + .05);
        }
        return {
            wing:   v => burst("bandpass", 260, 820, .34, v),
            rustle: () => burst("highpass", 1800, 5200, .5, .1),
            pat:    () => tone(95, 0, .28, .2),
            chime:  () => [880, 1318.5, 1760, 2637].forEach((f, i) => tone(f, i * .09, 1.6, .08 / (i + 1)))
        };
    })();

    /* ---------- helpers ---------- */
    function layout() {
        const fit = innerHeight / 1280 * 0.98;
        stage.style.setProperty("--fit", fit.toFixed(4));
        stage.classList.toggle("edge-fade", 720 * fit < innerWidth * 0.94);
    }
    addEventListener("resize", layout);

    function sparks(x, y, n, spread) {
        for (let i = 0; i < n; i++) {
            const s = document.createElement("span");
            s.className = "spark";
            s.textContent = Math.random() > .5 ? "✦" : "✧";
            s.style.left = x + "px";
            s.style.top = y + "px";
            s.style.fontSize = (10 + Math.random() * 14) + "px";
            s.style.setProperty("--x", ((Math.random() * 2 - 1) * spread) + "px");
            s.style.setProperty("--y", ((Math.random() * 2 - 1) * spread) + "px");
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 1400);
        }
    }

    function applyApproach(p) {
        p = Math.max(0, Math.min(1, p));
        const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;   // ease in-out
        const s = .18 + .82 * e;
        const x = Math.sin(p * 5) * 18 * (1 - p);
        const y = -90 * (1 - e) + Math.sin(p * 9) * 6 * (1 - p);
        approach.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
        approach.style.opacity = Math.min(1, p * 6).toFixed(2);
    }

    /* ---------- the cut to the standing pose ---------- */
    function doCut() {
        cut = true;
        approach.style.transform = "none";
        approach.style.opacity = 1;
        scroll.classList.add("stand");
        flash.classList.remove("pop"); void flash.offsetWidth; flash.classList.add("pop");
        const r = video.getBoundingClientRect();
        sparks(r.left + r.width * .42, r.top + r.height * .42, 18, 130);
    }

    /* ---------- scroll leaves the beak and settles on the invitation ---------- */
    function release() {
        if (released) return;
        released = true;
        Sfx.rustle();

        const r = scroll.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const sc = parseFloat(stage.style.getPropertyValue("--fit")) || 1;
        const ir = invitation.getBoundingClientRect();
        const dx = (ir.left + ir.width / 2) - cx, dy = (ir.top + ir.height / 2) - cy;

        const el = document.createElement("div");
        el.className = "scroll-fall";
        el.innerHTML = scroll.innerHTML;
        el.style.left = cx + "px";
        el.style.top = cy + "px";
        document.body.appendChild(el);
        falls.push(el);
        scroll.classList.remove("shown");

        const k = (x, y, rot, s, o) => ({
            transform: `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${rot}deg) scale(${s})`,
            opacity: o
        });
        el.animate([
            k(0, 0, -9, sc, 1),
            k(dx * .25 + 34, dy * .35, 16, sc * 1.05, 1),
            k(dx * .6 - 26, dy * .7, -12, sc * 1.15, 1),
            k(dx, dy, 0, sc * 1.5, 1),
            k(dx, dy, 0, sc * 2.6, 0)
        ], { duration: 2300, easing: "cubic-bezier(.4,.1,.3,1)", fill: "forwards" });

        later(1700, () => { Sfx.pat(); Sfx.chime(); sparks(cx + dx, cy + dy, 26, 170); });
        later(900,  () => {
            approach.classList.add("depart");
            const v = video.getBoundingClientRect();
            sparks(v.left + v.width * .42, v.top + v.height * .4, 22, 150);
        });
        later(1800, () => finish(false));
    }

    /* ---------- end of the sequence ---------- */
    function finish(instant) {
        if (state === "done") return;
        state = "done";
        timers.forEach(clearTimeout); timers = [];
        cancelAnimationFrame(raf);
        video.pause();
        stage.classList.remove("on", "hold");
        if (instant) veil.style.transition = "opacity 1s ease";   // skipped: lift the darkness faster
        veil.classList.add("lift");
        skipBtn.classList.remove("show");
        screen.classList.remove("arrival-active");
        screen.classList.add("arrival-finished");
        const gone = () => { falls.forEach(e => e.remove()); falls = []; };
        if (instant) gone(); else setTimeout(gone, 900);
        setTimeout(() => {
            if (!seal) return;
            const r = seal.getBoundingClientRect();
            sparks(r.left + r.width / 2, r.top + r.height / 2, 14, 80);
        }, 900);
    }

    function stop() {
        timers.forEach(clearTimeout); timers = [];
        cancelAnimationFrame(raf);
        falls.forEach(e => e.remove()); falls = [];
        video.pause();
    }

    /* ---------- per-frame driver (reads the real video clock) ---------- */
    function loop() {
        if (state !== "playing") return;
        const t = video.currentTime;

        if (!cut) {
            if (t >= STAND_AT) {
                doCut();
            } else {
                const p = t / FLIGHT_END;
                applyApproach(p);
                const now = performance.now();
                if (now >= nextWing) { Sfx.wing(.05 + .13 * p); nextWing = now + 560 - 130 * p; }
            }
        }
        if (cut && !released && t >= RELEASE_AT) release();
        if (!paused && t >= PAUSE_AT) {
            paused = true;
            video.pause();                 // hold the last standing frame
            stage.classList.add("hold");
        }
        raf = requestAnimationFrame(loop);
    }

    /* ---------- start (also called by the Home button in script.js) ---------- */
    function start() {
        stop();
        state = "armed";
        cut = released = paused = false;
        nextWing = 0;

        stage.className = "owl-stage";
        approach.className = "owl-approach";
        approach.style.transform = "";
        approach.style.opacity = 0;
        scroll.className = "beak-scroll";
        flash.className = "cut-flash";
        layout();

        // start fully dark, with no fade, then let it lift later
        veil.style.transition = "none";
        veil.classList.remove("lift");
        void veil.offsetWidth;
        veil.style.transition = "";

        screen.classList.remove("arrival-finished");
        screen.classList.add("arrival-active");
        skipBtn.classList.add("show");

        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || !video.canPlayType('video/webm; codecs="vp9"')) {
            finish(true);
            return;
        }

        later(DARK_MS, () => {
            if (state !== "armed") return;
            state = "playing";
            try { video.currentTime = 0; } catch (e) {}
            stage.classList.add("on");
            scroll.classList.add("shown");
            const p = video.play();
            if (p && p.then) {
                p.then(() => { raf = requestAnimationFrame(loop); })
                 .catch(() => finish(true));
            } else {
                raf = requestAnimationFrame(loop);
            }
        });
        later(DARK_MS + 400, () => veil.classList.add("lift"));   // castle emerges
        later(40000, () => finish(true));                          // safety net
    }

    video.addEventListener("error", () => finish(true));
    video.addEventListener("ended", () => { if (state === "playing" && !released) release(); });
    skipBtn.addEventListener("click", () => finish(true));

    const openBtn = $("openLetter");
    if (openBtn) openBtn.addEventListener("click", () => { Sfx.chime(); Sfx.rustle(); });

    window.startOwlArrival = start;
    start();
})();
