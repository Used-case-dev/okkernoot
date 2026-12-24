/* MediaPlayer from Okkernoot, https://okkernoot.dev/lib/#/c/MediaPlayer. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MediaPlayer.css");

const HTML = `
  <div class="cf-mid" style="min-height: 720px">
    <div
      style="display: flex; flex-wrap: wrap; gap: 40px; align-items: center; justify-content: center; width: 100%"
    >
      <div class="cf-tune" id="pl">
        <div class="cf-tune__c"></div>
        <div class="cf-tune__t">
          <div><b></b><span></span></div>
          <button
            data-part="keep"
            class="cf-rbn"
            type="button"
            aria-label="Keep"
            aria-pressed="false"
            style="background: none"
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"
              ></path>
            </svg>
          </button>
        </div>
        <div
          data-part="place-song"
          class="cf-tune__w"
          role="slider"
          tabindex="0"
          aria-label="Place in the song"
          aria-valuemin="0"
        ></div>
        <div class="cf-tune__s"><span></span><span></span></div>
        <div class="cf-tune__b">
          <button data-part="previous" class="cf-rbn" type="button" aria-label="Previous">
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6v12l-8-6zM6 6v12"></path>
            </svg>
          </button>
          <button data-part="play" class="cf-rbn cf-tune__p" type="button" aria-label="Play"></button>
          <button data-part="next" class="cf-rbn" type="button" aria-label="Next">
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M6 6v12l8-6zM18 6v12"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="cf-tune__v" id="pv">
        <video
          src="https://okkernoot.dev/lib/media/video/silk-scrub.mp4"
          poster="https://okkernoot.dev/lib/media/video/silk-poster.jpg"
          muted
          loop
          playsinline
        ></video>
        <div>
          <button data-part="play" type="button" aria-label="Play"></button>
          <span>0:00</span>
          <input
            data-part="place-video"
            type="range"
            min="0"
            max="1000"
            value="0"
            aria-label="Place in the video"
          >
          <button data-part="full-screen" type="button" aria-label="Full screen">
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
`;

customElements.define("okk-media-player", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MediaPlayer";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var ic = function (p, z) {
          return (
            '<svg viewBox="0 0 24 24" width="' +
            (z || 26) +
            '" height="' +
            (z || 26) +
            '" fill="currentColor" stroke="none" aria-hidden="true"><path d="' +
            p +
            '"/></svg>'
          );
        },
        PLAY = "M8 5.300v13.400a1 1 0 0 0 1.500.86l11-6.700a1 1 0 0 0 0-1.720l-11-6.700A1 1 0 0 0 8 5.300z",
        PAUSE = "M7 5h3.500v14H7zM13.500 5H17v14h-3.500z",
        S = [
          ["Slow Morning", "Lena Voss", "art/dune", 214],
          ["Two Centers", "Ada & the Room", "art/moire", 187],
          ["Red Hour", "Halden", "art/field", 241],
        ],
        w = query("#pl"),
        W = w.querySelector(".cf-tune__w"),
        B = w.querySelectorAll(".cf-tune__b button"),
        tm = w.querySelectorAll(".cf-tune__s span"),
        cur = 0,
        t = 38,
        on = false,
        last = 0,
        N = 54;
      function mm(s) {
        s = Math.max(0, Math.round(s));
        return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
      }
      for (var i = 0; i < N; i++) W.appendChild(document.createElement("i"));
      function load(d) {
        var s = S[cur],
          c = w.querySelector(".cf-tune__c"),
          m = new Image();
        m.src = "https://okkernoot.dev/lib/media/" + s[2] + ".jpg";
        m.alt = "Cover of " + s[0];
        m.style.setProperty("--d", d > 0 ? "100%" : "-100%");
        if (!d) m.style.animation = "none";
        c.appendChild(m);
        setTimeout(function () {
          while (c.children.length > 1) c.firstElementChild.remove();
        }, 700);
        w.querySelector("b").textContent = s[0];
        w.querySelector(".cf-tune__t span").textContent = s[1];
        var r = cur * 31 + 7;
        [].forEach.call(W.children, function (e, i) {
          r = (r * 1103 + 377) % 997;
          e.style.height =
            14 + 62 * Math.abs(Math.sin(i * 0.33 + cur)) * (0.45 + (0.55 * r) / 997) + (18 * r) / 997 + "%";
        });
        W.setAttribute("aria-valuemax", s[3]);
        show();
      }
      function show() {
        var s = S[cur],
          p = t / s[3];
        [].forEach.call(W.children, function (e, i) {
          e.className = i / N < p ? "on" : "";
        });
        tm[0].textContent = mm(t);
        tm[1].textContent = "-" + mm(s[3] - t);
        W.setAttribute("aria-valuenow", Math.round(t));
        W.setAttribute("aria-valuetext", mm(t));
      }
      function play(o) {
        on = o;
        B[1].innerHTML = ic(o ? PAUSE : PLAY);
        B[1].setAttribute("aria-label", o ? "Pause" : "Play");
        last = 0;
        if (o) requestAnimationFrame(tick);
      }
      function tick(n) {
        if (!on) return;
        if (last) {
          t += (n - last) / 1000;
          if (t >= S[cur][3]) go(1);
          show();
        }
        last = n;
        requestAnimationFrame(tick);
      }
      function go(d) {
        cur = (cur + d + S.length) % S.length;
        t = 0;
        load(d);
      }
      B[0].onclick = function () {
        t > 4 ? ((t = 0), show()) : go(-1);
      };
      B[2].onclick = function () {
        go(1);
      };
      B[1].onclick = function () {
        play(!on);
      };
      w.querySelector(".cf-tune__t button").onclick = function () {
        var o = this.getAttribute("aria-pressed") !== "true";
        this.setAttribute("aria-pressed", o);
        this.firstElementChild.style.fill = o ? "currentColor" : "none";
      };
      var dr = false;
      function at(e) {
        var r = W.getBoundingClientRect();
        t = Math.max(0, Math.min(0.999, (e.clientX - r.left) / r.width)) * S[cur][3];
        show();
      }
      W.addEventListener("pointerdown", function (e) {
        dr = true;
        W.setPointerCapture(e.pointerId);
        at(e);
      });
      W.addEventListener("pointermove", function (e) {
        if (dr) at(e);
      });
      W.addEventListener("pointerup", function () {
        dr = false;
      });
      W.addEventListener("keydown", function (e) {
        var k = { ArrowRight: 5, ArrowLeft: -5 }[e.key];
        if (k) {
          e.preventDefault();
          t = Math.max(0, Math.min(S[cur][3] - 1, t + k));
          show();
        }
      });
      load(0);
      play(false);
      var q = query("#pv"),
        v = q.querySelector("video"),
        b = q.querySelectorAll("button"),
        r = q.querySelector("input"),
        idle;
      function vs() {
        b[0].innerHTML = ic(v.paused ? PLAY : PAUSE, 20);
        b[0].setAttribute("aria-label", v.paused ? "Play" : "Pause");
      }
      function wake() {
        q.classList.remove("is-idle");
        clearTimeout(idle);
        idle = setTimeout(function () {
          if (!v.paused) q.classList.add("is-idle");
        }, 2000);
      }
      b[0].onclick = function () {
        v.paused ? v.play() : v.pause();
      };
      v.onclick = function () {
        v.paused ? v.play() : v.pause();
      };
      v.onplay = v.onpause = function () {
        vs();
        wake();
      };
      v.ontimeupdate = function () {
        var p = v.currentTime / (v.duration || 1);
        r.value = p * 1000;
        r.style.setProperty("--p", p);
        q.querySelector("span").textContent = mm(v.currentTime);
      };
      r.oninput = function () {
        v.currentTime = (r.value / 1000) * (v.duration || 0);
        r.style.setProperty("--p", r.value / 1000);
      };
      b[1].onclick = function () {
        if (q.requestFullscreen)
          document.fullscreenElement ? document.exitFullscreen() : q.requestFullscreen().catch(function () {});
      };
      q.addEventListener("pointermove", wake);
      q.addEventListener("focusin", wake);
      vs();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
