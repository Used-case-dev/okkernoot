// @ts-nocheck
/* BranchGraph from Okkernoot, https://okkernoot.dev/lib/#/c/BranchGraph. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-branch-graph",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "BranchGraph" },
  styleUrls: ["./okkernoot.css", "./BranchGraph.css"],
  template: `
    <div
      class="w-full max-w-245 my-0 mx-auto py-0 px-3.5 text-[14.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      id="bg"
    >
      <div
        class="cf-brg relative max-w-155 my-0 mx-auto [&_svg]:overflow-visible [&_svg]:absolute [&_svg]:left-0 [&_svg]:top-0 [&_svg_path]:fill-none [&_svg_path]:stroke-3 [&_svg_path]:[stroke-linecap:round] [&_svg_path]:stroke-(--ink-strong) [&_svg_circle]:fill-(--ink-strong) [&_svg_circle]:stroke-(--surface) [&_svg_circle]:stroke-4 [&_svg_path.b]:stroke-(--ink-faint) [&_svg_circle.b]:fill-(--ink-faint)"
      ></div>
      <div class="flex flex-wrap justify-center gap-2 mt-3.5">
        <button
          data-part="bring-it-together"
          class="relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
          type="button"
        >Bring it together</button>
      </div>
    </div>
  `,
})
export class BranchGraph {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#bg"),
        g = w.querySelector(".cf-brg"),
        b = w.querySelector("button"),
        C = [
          [1, "Price for groups in the form", "david", "10:42"],
          [1, "Discount from six people", "david", "10:20"],
          [0, "Photo above the menu", "sanne", "9:55"],
          [1, "Start with group prices", "david", "9:30"],
          [0, "New opening hours", "emma", "Yesterday"],
          [0, "Bread page faster", "joris", "Yesterday"],
        ],
        m = 0,
        H = 52,
        X = [20, 52],
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      function draw(first) {
        var L = (m ? [[0, "Group prices are in", "emma", "Now"]] : []).concat(C),
          y = function (i) {
            return i * H + H / 2;
          },
          p = "",
          last = null;
        var o = m;
        p += '<path d="M' + X[0] + " " + y(m ? 0 : 2) + "V" + y(5) + '"/>';
        p +=
          '<path class="b" d="M' +
          X[1] +
          " " +
          y(o) +
          "V" +
          y(3 + o) +
          "C" +
          X[1] +
          " " +
          (y(3 + o) + 34) +
          " " +
          X[0] +
          " " +
          (y(4 + o) - 34) +
          " " +
          X[0] +
          " " +
          y(4 + o) +
          '"/>';
        if (m)
          p +=
            '<path d="M' +
            X[1] +
            " " +
            y(1) +
            "C" +
            X[1] +
            " " +
            (y(1) - 30) +
            " " +
            X[0] +
            " " +
            (y(0) + 30) +
            " " +
            X[0] +
            " " +
            y(0) +
            '"/>';
        if (m) p = p.replace("V" + y(5), "V" + y(6));
        p += L.map(function (c, i) {
          return '<circle class="' + (c[0] ? "b" : "") + '" cx="' + X[c[0]] + '" cy="' + y(i) + '" r="9"/>';
        }).join("");
        g.innerHTML =
          '<svg width="74" height="' +
          L.length * H +
          '" aria-hidden="true">' +
          p +
          "</svg>" +
          L.map(function (c, i) {
            return (
              '<div class="cf-brg-r grid grid-cols-[minmax(0,1fr)_auto_30px] items-center gap-3 h-13 ml-18.5 py-0 pr-2.5 pl-3.5 rounded-[18px] transition-[background-color] duration-200 ease-[ease] animate-[cfBrg_.5s_var(--ease-out)_both] [animation-delay:calc(var(--i)_*_70ms)] motion-reduce:animate-none [&_b]:overflow-hidden [&_b]:text-[15px]/[21px] [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:whitespace-nowrap [&_b]:text-ellipsis hover:bg-(--surface-sunk)" style="--i:' +
              (first ? L.length - i : 0) +
              '"><b>' +
              c[1] +
              "</b><span>" +
              c[3] +
              '</span><span class="cf-face relative inline-grid flex-none items-center justify-items-center size-[var(--s,48px)] rounded-full bg-(--surface-chip) text-(--ink-strong) font-medium tracking-[-.02em] text-[length:calc(var(--s,48px)_*_.36)]/none [&_img]:[border-radius:inherit] [&_img]:object-cover [&_img]:block [&_i]:size-[26%] [&_i]:rounded-full [&_i]:absolute [&_i]:right-[2%] [&_i]:bottom-[2%] [&_i]:[background:var(--dot,#1f9d61)] [&_i]:shadow-[0_0_0_2.5px_var(--surface)] [&_img]:inset-0 [&_img]:size-full [&_img]:absolute [&_i_img]:static [.cf-brg-r_&]:[--s:30px] [&_i.b]:size-[38%] [&_i.b]:right-[-8%] [&_i.b]:bottom-[-8%] [&_i.b]:bg-(--surface-raised) [&_i.b]:grid [&_i.b]:items-center [&_i.b]:justify-items-center"><img src="https://okkernoot.dev/lib/media/photos/head-' +
              c[2] +
              '.jpg" alt="' +
              c[2] +
              '"></span></div>'
            );
          }).join("");
        if (!calm)
          [].forEach.call(g.querySelectorAll("path"), function (q, i) {
            if (!first && i < 2) return;
            var l = q.getTotalLength();
            q.animate(
              [
                { strokeDasharray: l, strokeDashoffset: i === 2 ? -l * 0 + l : -l },
                { strokeDasharray: l, strokeDashoffset: 0 },
              ],
              {
                duration: first ? 900 : 520,
                delay: first && i ? 260 : 0,
                easing: "cubic-bezier(.4,0,.2,1)",
                fill: "backwards",
              },
            );
          });
      }
      b.onclick = function () {
        m = !m;
        draw();
        b.textContent = m ? "Take it apart" : "Bring it together";
      };
      draw(1);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
