// @ts-nocheck
/* MediaPlayer from Okkernoot, https://okkernoot.dev/lib/#/c/MediaPlayer. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-media-player",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MediaPlayer" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 720px"
    >
      <div
        style="display: flex; flex-wrap: wrap; gap: 40px; align-items: center; justify-content: center; width: 100%"
      >
        <div
          class="w-[min(348px,100%)] p-4 rounded-[40px] bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink-muted) shadow-(--shadow-pop) [font-feature-settings:normal]"
          id="pl"
        >
          <div
            class="cf-tune-c relative aspect-square overflow-hidden rounded-[24px] bg-(--surface-chip) [&_img]:inset-0 [&_img]:size-full [&_img]:absolute [&_img]:object-cover [&_img]:animate-[cfPlayC_.7s_var(--spring)_backwards]"
          ></div>
          <div
            class="cf-tune-t flex items-center gap-3 px-2 pt-4.5 pb-0 [&_b]:text-[20px]/[26px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.025em] [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal]"
          >
            <div class="flex-1 min-w-0"><b></b><span></span></div>
            <button
              data-part="keep"
              class="grid items-center justify-items-center size-11.5 p-0 rounded-full border-0 bg-(--surface-sunk) text-(--ink-strong) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] hover:bg-(--surface-hover) active:scale-92"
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
            class="cf-tune-w relative flex items-center gap-0.5 h-12 mx-2 mt-3.5 mb-0 cursor-pointer touch-none [outline-offset:6px] [&_i]:rounded-[3px] [&_i]:flex-1 [&_i]:bg-(--ink-strong) [&_i]:opacity-16 [&_i]:min-h-[3px] [&_i]:transition-opacity [&_i]:duration-200 [&_i]:ease-[ease] [&_i.on]:opacity-100"
            role="slider"
            tabindex="0"
            aria-label="Place in the song"
            aria-valuemin="0"
          ></div>
          <div class="cf-tune-s flex justify-between px-2 pt-1.5 pb-0 text-[13px] tabular-nums"><span></span><span></span></div>
          <div class="cf-tune-b flex items-center justify-center gap-3.5 py-1.5 px-0">
            <button
              data-part="previous"
              class="grid items-center justify-items-center size-11.5 p-0 rounded-full border-0 bg-transparent bg-none text-(--ink-strong) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] active:scale-92 hover:bg-(--surface-sunk)"
              type="button"
              aria-label="Previous"
            >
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
            <button
              data-part="play"
              class="grid items-center justify-items-center size-16.5 p-0 rounded-full border-0 bg-(--action) text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] active:scale-92 hover:bg-(--action) hover:opacity-88"
              type="button"
              aria-label="Play"
            ></button>
            <button
              data-part="next"
              class="grid items-center justify-items-center size-11.5 p-0 rounded-full border-0 bg-transparent bg-none text-(--ink-strong) cursor-pointer [transition:background-color_.2s,color_.2s,scale_.4s_var(--spring)] active:scale-92 hover:bg-(--surface-sunk)"
              type="button"
              aria-label="Next"
            >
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
        <div
          class="cf-tune-v relative w-[min(420px,100%)] aspect-[16/10] overflow-hidden rounded-[30px] bg-black shadow-[0_30px_60px_-30px_rgba(10,10,11,.5)] [&_video]:size-full [&_video]:object-cover [&_video]:block [&_button]:p-0 [&_button]:size-9.5 [&_button]:rounded-full [&_button]:border-0 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-white [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:cursor-pointer [&_input]:flex-1 [&_input]:min-w-0 [&_input]:m-0 [&_input]:appearance-none [&_input]:h-6 [&_input]:bg-transparent [&_input]:bg-none [&_input]:cursor-pointer [&_input::-webkit-slider-runnable-track]:rounded-[6px] [&_input::-webkit-slider-runnable-track]:h-1.5 [&_input::-webkit-slider-runnable-track]:bg-[linear-gradient(90deg,#fff_calc(var(--p,0)_*_100%),rgba(255,255,255,.3)_calc(var(--p,0)_*_100%))] [&_input::-webkit-slider-runnable-track]:bg-transparent [&_input::-webkit-slider-runnable-track]:transition-[height] [&_input::-webkit-slider-runnable-track]:duration-250 [&_input::-webkit-slider-runnable-track]:ease-(--ease-out) [&_input::-moz-range-track]:rounded-[6px] [&_input::-moz-range-track]:h-1.5 [&_input::-moz-range-track]:bg-[linear-gradient(90deg,#fff_calc(var(--p,0)_*_100%),rgba(255,255,255,.3)_calc(var(--p,0)_*_100%))] [&_input::-moz-range-track]:bg-transparent [&_input::-webkit-slider-thumb]:[-webkit-appearance:none] [&_input::-webkit-slider-thumb]:w-px [&_input::-webkit-slider-thumb]:h-full [&_input::-webkit-slider-thumb]:bg-transparent [&_input::-webkit-slider-thumb]:bg-none [&_input::-moz-range-thumb]:size-px [&_input::-moz-range-thumb]:border-0 [&_input::-moz-range-thumb]:bg-transparent [&_input::-moz-range-thumb]:bg-none [&_button:hover]:bg-[rgba(255,255,255,.16)] [&_input:hover::-webkit-slider-runnable-track]:h-2.5 [&_input:active::-webkit-slider-runnable-track]:h-2.5 [&_input:focus-visible::-webkit-slider-runnable-track]:h-2.5"
          id="pv"
        >
          <video
            src="https://okkernoot.dev/lib/media/video/silk-scrub.mp4"
            poster="https://okkernoot.dev/lib/media/video/silk-poster.jpg"
            muted
            loop
            playsinline
          ></video>
          <div
            class="absolute inset-x-3.5 bottom-3.5 flex items-center gap-2.5 h-13 py-0 px-2 rounded-[26px] bg-[rgba(28,28,32,.42)] text-[13px]/[18px] text-white font-normal tabular-nums [backdrop-filter:blur(20px)_saturate(1.5)] shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)] [transition:opacity_.4s,translate_.6s_var(--spring)] [font-feature-settings:normal] [.cf-tune-v.is-idle>&]:opacity-0 [.cf-tune-v.is-idle>&]:[translate:0_14px]"
          >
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
  `,
})
export class MediaPlayer {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, showAs }) => {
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
        W = w.querySelector(".cf-tune-w"),
        B = w.querySelectorAll(".cf-tune-b button"),
        tm = w.querySelectorAll(".cf-tune-s span"),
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
          c = w.querySelector(".cf-tune-c"),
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
        w.querySelector(".cf-tune-t span").textContent = s[1];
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
          showAs(e, i / N < p ? "on" : "", "on");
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
      w.querySelector(".cf-tune-t button").onclick = function () {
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

  ngOnDestroy() {
    this.stop?.();
  }
}
