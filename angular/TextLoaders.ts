// @ts-nocheck
/* TextLoaders from Okkernoot, https://okkernoot.dev/lib/#/c/TextLoaders. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-text-loaders",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TextLoaders" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div class="w-full max-w-215 my-0 mx-auto p-6">
      <div class="flex justify-center mb-5">
        <div
          class="cf-segs flex gap-0.5 max-w-full p-1 overflow-x-auto rounded-full bg-(--surface-chip) [scrollbar-width:none] [&_button]:py-0 [&_button]:px-4 [&_button]:rounded-full [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:flex-none [&_button]:h-9 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:font-(family-name:--font-sans) [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_.2s,background-color_.25s,box-shadow_.25s,scale_.3s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_button[aria-checked=true]]:bg-(--surface-raised) [&_button[aria-checked=true]]:text-(--ink-strong) [&_button[aria-checked=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)] [&_button[aria-selected=true]]:bg-(--surface-raised) [&_button[aria-selected=true]]:text-(--ink-strong) [&_button[aria-selected=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)]"
          role="radiogroup"
          aria-label="Kind"
        ></div>
      </div>
      <div
        class="cf-spins-g grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2 [&_button]:gap-3 [&_button]:rounded-[24px] [&_button]:border-0 [&_button]:text-[12px]/[16px] [&_button]:h-26 [&_button]:bg-(--surface-sunk) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:content-center [&_button]:text-(--ink-strong) [&_button]:cursor-pointer [&_button]:font-normal [&_button]:font-(family-name:--font-sans) [&_button]:[transition:background-color_.2s,scale_.4s_var(--spring)] [&_button]:[font-feature-settings:normal] [&_pre]:m-0 [&_pre]:text-[20px]/[24px] [&_pre]:h-6 [&_pre]:font-normal [&_pre]:font-(family-name:--font-mono) [&_pre]:whitespace-pre [&_pre]:[font-feature-settings:normal] [&_span]:text-(--ink-muted) [&_button:hover]:bg-(--surface-hover) [&_button:active]:scale-96"
      ></div>
    </div>
  `,
})
export class TextLoaders {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      function br(rows) {
        var o = [1, 8, 2, 16, 4, 32, 64, 128],
          W = rows[0].length / 2,
          s = "";
        for (var c = 0; c < W; c++) {
          var v = 0;
          for (var y = 0; y < 4; y++) for (var x = 0; x < 2; x++) if (rows[y][c * 2 + x] === "1") v |= o[y * 2 + x];
          s += String.fromCharCode(0x2800 + v);
        }
        return s;
      }
      function gen(n, w, f) {
        var F = [];
        for (var t = 0; t < n; t++) {
          var R = [];
          for (var y = 0; y < 4; y++) {
            var r = "";
            for (var x = 0; x < w; x++) r += f(x, y, t, n) ? "1" : "0";
            R.push(r);
          }
          F.push(br(R));
        }
        return F;
      }
      var S = function (s) {
          return s.split(" ");
        },
        P = Math.PI * 2;
      var ring = [
          [2, 0],
          [3, 0],
          [4, 0],
          [5, 1],
          [5, 2],
          [4, 3],
          [3, 3],
          [2, 3],
          [1, 2],
          [1, 1],
        ],
        X = {
          Braille: [
            ["Dots", S("⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏"), 80],
            [
              "Orbit",
              gen(10, 8, function (x, y, t) {
                for (var k = 0; k < 3; k++) {
                  var p = ring[(t + k) % 10];
                  if (p[0] === x && p[1] === y) return 1;
                }
              }),
              80,
            ],
            [
              "Wave",
              gen(12, 10, function (x, y, t, n) {
                return Math.round(1.5 + 1.5 * Math.sin(x * 0.75 - (t / n) * P)) === y;
              }),
              70,
            ],
            [
              "Rain",
              gen(8, 8, function (x, y, t) {
                return (y - t + x * 3 + 80) % 8 < 2 && (x * 5) % 3 !== 1;
              }),
              90,
            ],
            [
              "Scan",
              gen(16, 8, function (x, y, t) {
                return x === (t < 8 ? t : 15 - t);
              }),
              60,
            ],
            [
              "Snake",
              gen(20, 8, function (x, y, t) {
                var i = y * 8 + (y % 2 ? 7 - x : x),
                  h = Math.floor(t * 1.6);
                return i <= h && i > h - 6;
              }),
              70,
            ],
            [
              "Pulse",
              gen(12, 8, function (x, y, t, n) {
                var d = Math.abs(Math.hypot(x - 3.5, (y - 1.5) * 1.2) - (t / n) * 4.6);
                return d < 0.75;
              }),
              80,
            ],
            [
              "Helix",
              gen(12, 12, function (x, y, t, n) {
                var a = x * 0.7 + (t / n) * P;
                return Math.round(1.5 + 1.5 * Math.sin(a)) === y || Math.round(1.5 - 1.5 * Math.sin(a)) === y;
              }),
              80,
            ],
            [
              "Fill",
              gen(17, 8, function (x, y, t) {
                return (3 - y) * 8 + x < t * 2;
              }),
              70,
            ],
            [
              "Sparkle",
              gen(12, 8, function (x, y, t) {
                return (x * 7 + y * 13 + t * 5) % 11 < 2;
              }),
              110,
            ],
          ],
          Blocks: [
            ["Bars", S("▁▂▃ ▂▃▄ ▃▄▅ ▄▅▆ ▅▆▇ ▆▇█ ▇█▇ █▇▆ ▇▆▅ ▆▅▄ ▅▄▃ ▄▃▂ ▃▂▁ ▂▁▂"), 80],
            ["Load", S("▱▱▱▱▱ ▰▱▱▱▱ ▰▰▱▱▱ ▰▰▰▱▱ ▰▰▰▰▱ ▰▰▰▰▰"), 180],
            ["Slide", S("█░░░░ ░█░░░ ░░█░░ ░░░█░ ░░░░█ ░░░█░ ░░█░░ ░█░░░"), 110],
            ["Shade", S("░ ▒ ▓ █ ▓ ▒"), 140],
            ["Grow", S("▏ ▎ ▍ ▌ ▋ ▊ ▉ █ ▉ ▊ ▋ ▌ ▍ ▎"), 70],
            ["Rise", S("▁ ▂ ▃ ▄ ▅ ▆ ▇ █ ▇ ▆ ▅ ▄ ▃ ▂"), 70],
            ["Corner", S("▖ ▘ ▝ ▗"), 130],
            ["Halves", S("▌ ▀ ▐ ▄"), 130],
            ["Stack", S("□□□□ ■□□□ ■■□□ ■■■□ ■■■■ □■■■ □□■■ □□□■"), 130],
          ],
          Circles: [
            ["Quarter", S("◜ ◝ ◞ ◟"), 110],
            ["Half", S("◐ ◓ ◑ ◒"), 130],
            ["Clock", S("◴ ◷ ◶ ◵"), 130],
            ["Breathe", S("· ∘ ○ ◯ ○ ∘"), 160],
            ["Step", S("●○○○ ○●○○ ○○●○ ○○○● ○○●○ ○●○○"), 130],
            ["Beads", S("●∙∙ ∙●∙ ∙∙● ∙●∙"), 160],
            ["Target", S("○ ◎ ◉ ●  ◉ ◎").filter(Boolean), 150],
          ],
          Lines: [
            ["Classic", S("| / - \\"), 110],
            ["Arc", S("┤ ┘ ┴ └ ├ ┌ ┬ ┐"), 100],
            ["Pipe", S("╾╌╌ ╶╼╌ ╌╶╼ ╌╌╺ ╌╺╸ ╺╸╌"), 110],
            ["Cross", S("┼ ╳"), 260],
            ["Arrow", S("▹▹▹▹ ▸▹▹▹ ▹▸▹▹ ▹▹▸▹ ▹▹▹▸"), 120],
            ["Turn", S("← ↖ ↑ ↗ → ↘ ↓ ↙"), 100],
            ["Send", S("⟩    ⟩⟩   ⟩⟩⟩"), 200].slice(0, 0),
          ].filter(function (x) {
            return x.length;
          }),
          Text: [
            ["Dots", [".  ", ".. ", "...", " ..", "  .", "   "], 200],
            ["Typing", ["_", " "], 420],
            ["Wait", ["w", "wa", "wai", "wait", "wait.", "wait..", "wait..."], 180],
            ["Bracket", ["[    ]", "[=   ]", "[==  ]", "[=== ]", "[====]", "[ ===]", "[  ==]", "[   =]"], 130],
            ["Ball", ["( o   )", "(  o  )", "(   o )", "(    o)", "(   o )", "(  o  )", "( o   )", "(o    )"], 110],
          ],
        };
      var g = query(".cf-spins-g"),
        bar = query(".cf-segs"),
        T = [],
        still = matchMedia("(prefers-reduced-motion: reduce)").matches,
        cur = "All";
      function draw(k) {
        cur = k;
        T.forEach(clearInterval);
        T = [];
        g.innerHTML = "";
        [].forEach.call(bar.children, function (b) {
          b.setAttribute("aria-checked", b.dataset.k === k);
        });
        Object.keys(X).forEach(function (q) {
          if (k !== "All" && k !== q) return;
          X[q].forEach(function (x) {
            var b = document.createElement("button"); b.dataset.part = "copy";
            b.type = "button";
            b.setAttribute("aria-label", "Copy " + x[0]);
            b.innerHTML = '<pre aria-hidden="true"></pre><span>' + x[0] + "</span>";
            var p = b.firstElementChild,
              i = 0;
            p.textContent = x[1][0];
            if (!still)
              T.push(
                repeat(function () {
                  i = (i + 1) % x[1].length;
                  p.textContent = x[1][i];
                }, x[2]),
              );
            b.onclick = function () {
              ContentFirst.copy(JSON.stringify({ every: x[2], frames: x[1] }));
            };
            g.appendChild(b);
          });
        });
      }
      var N = 0;
      Object.keys(X).forEach(function (q) {
        N += X[q].length;
      });
      ["All"].concat(Object.keys(X)).forEach(function (k) {
        var b = document.createElement("button"); b.dataset.part = "group";
        b.type = "button";
        b.setAttribute("role", "radio");
        b.dataset.k = k;
        b.textContent = k === "All" ? "All " + N : k;
        b.onclick = function () {
          ContentFirst.smooth(function () {
            draw(k);
          }, ".cf-spins-g > button");
        };
        bar.appendChild(b);
      });
      draw("All");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
