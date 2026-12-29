// @ts-nocheck
/* SiteTree from Okkernoot, https://okkernoot.dev/lib/#/c/SiteTree. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-site-tree",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "SiteTree" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="cf-stree p-8 overflow-x-auto max-[600px]:py-6 max-[600px]:px-0 [&_svg]:inset-0 [&_svg]:size-full [&_svg]:absolute [&_svg]:pointer-events-none [&_svg_path]:fill-none [&_svg_path]:stroke-[color-mix(in_srgb,var(--ink)_24%,transparent)] [&_svg_path]:stroke-1 [&_svg_path]:transition-[stroke] [&_svg_path]:duration-200 [&_svg_path]:ease-[ease] [&_svg_path.on]:stroke-(--ink-strong)"
    >
      <div class="relative w-215 my-0 mx-auto max-[600px]:w-full" id="sx"><svg></svg></div>
    </div>
  `,
})
export class SiteTree {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var T = [
          "Home",
          [
            ["Classes", ["Schedule", "Class page", "Teachers"]],
            ["Prices", ["Single class", "Ten classes", "Membership"]],
            ["Account", ["Bookings", "Invoices", "Settings"]],
            ["About", ["Studio", "Contact"]],
          ],
        ],
        w = query("#sx"),
        s = w.querySelector("svg"),
        shut = {},
        E = [];
      function node(t, k) {
        var b = document.createElement("button"); b.dataset.part = "page";
        b.type = "button";
        b.className = "cf-stree-n absolute inline-flex items-center gap-2 h-9 m-0 py-0 px-4 rounded-full border-0 bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink) whitespace-nowrap appearance-none cursor-pointer [-webkit-tap-highlight-color:transparent] shadow-[0_0_0_1px_var(--line)] [transition:top_.4s_var(--ease-out),opacity_.25s,box-shadow_.2s,scale_.3s_var(--spring)] [font-feature-settings:normal] max-[600px]:py-0 max-[600px]:px-2 max-[600px]:text-[14px] [&.cf-stree-n--root]:bg-(--action) [&.cf-stree-n--root]:text-(--on-action) [&.cf-stree-n--root]:shadow-none [&_small]:[font:inherit] [&_small]:text-(--ink-faint) focus-visible:[outline:1px_solid_var(--ink-strong)] [&&]:focus-visible:[outline-offset:3px] active:scale-97 [&&]:hover:shadow-[0_0_0_1px_var(--ink-strong)] [&.on]:shadow-[0_0_0_1px_var(--ink-strong)]" + (k === 0 ? " cf-stree-n--root" : "");
        b.innerHTML = t;
        w.appendChild(b);
        return b;
      }
      var root = node(T[0], 0),
        M = T[1].map(function (m, i) {
          var o = {
            b: node(m[0] + " <small>" + m[1].length + "</small>", 1),
            k: m[1].map(function (c) {
              return node(c, 2);
            }),
          };
          o.b.setAttribute("aria-expanded", "true");
          o.b.onclick = function () {
            shut[i] = !shut[i];
            o.b.setAttribute("aria-expanded", !shut[i]);
            ContentFirst.smooth(lay, ".cf-stree-n, .cf-stree svg");
          };
          return o;
        });
      function lay() {
        var y = 0,
          X = w.clientWidth < 600 ? [92, 200] : [230, 500]; // closer together on a phone, so all three levels fit
        E = [];
        M.forEach(function (m, i) {
          var n = shut[i] ? 1 : m.k.length,
            h = n * 46,
            c = y + h / 2 - 17;
          m.b.style.left = X[0] + "px";
          m.b.style.top = c + "px";
          m.k.forEach(function (k, j) {
            k.style.left = X[1] + "px";
            k.style.top = (shut[i] ? c : y + j * 46 + 6) + "px";
            k.style.opacity = shut[i] ? 0 : 1;
            k.inert = !!shut[i];
            if (!shut[i]) E.push([X[0], c, X[1], y + j * 46 + 6, m.b, k]);
          });
          m.c = c;
          y += h + 12;
        });
        var rc = (M[0].c + M[3].c) / 2;
        root.style.left = 0;
        root.style.top = rc + "px";
        M.forEach(function (m) {
          E.push([0, rc, X[0], m.c, root, m.b]);
        });
        w.style.height = y + "px";
        s.innerHTML = E.map(function (e) {
          var a = e[0] + e[4].offsetWidth,
            m = (a + e[2]) / 2;
          return (
            '<path d="M' +
            a +
            " " +
            (e[1] + 17) +
            "C" +
            m +
            " " +
            (e[1] + 17) +
            " " +
            m +
            " " +
            (e[3] + 17) +
            " " +
            e[2] +
            " " +
            (e[3] + 17) +
            '"/>'
          );
        }).join("");
      }
      w.addEventListener("pointerover", function (e) {
        var b = e.target.closest(".cf-stree-n"),
          P = s.querySelectorAll("path");
        w.querySelectorAll(".on").forEach(function (q) {
          q.classList.remove("on");
        });
        var c = b;
        while (c) {
          var f = null;
          E.forEach(function (x, i) {
            if (x[5] === c) {
              P[i].classList.add("on");
              f = x[4];
            }
          });
          if (f) f.classList.add("on");
          c = f;
        }
      });
      lay();
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(lay);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
