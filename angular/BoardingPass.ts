// @ts-nocheck
/* BoardingPass from Okkernoot, https://okkernoot.dev/lib/#/c/BoardingPass. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-boarding-pass",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "BoardingPass" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)] items-center justify-items-center content-center gap-6 py-10 px-5 overflow-x-clip"
      style="min-height: 560px"
    >
      <div
        class="cf-bpw grid justify-items-center w-full max-w-205 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
        id="bw"
      >
        <div
          class="cf-bpw-st relative w-75 h-82.5 transition-[translate] duration-800 ease-(--spring) max-[720px]:h-85 max-[720px]:w-[min(300px,100%)] [.cf-bpw.has-one_&]:[translate:-170px_0] max-[720px]:[.cf-bpw.has-one_&&]:[translate:0_-40px]"
        ></div>
      </div>
    </div>
  `,
})
export class BoardingPass {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      var D = [
          [
            "Nordair",
            "AMS",
            "CPH",
            "Dec 23",
            "08:05",
            "09:30",
            "D 14",
            "12A",
            "07:35",
            "#1f3a8a",
            "#fff",
            "NA 1184",
            "Economy",
          ],
          [
            "Sol Air",
            "CPH",
            "LIS",
            "Dec 27",
            "11:20",
            "14:25",
            "B 07",
            "4C",
            "10:50",
            "#c64c28",
            "#fff",
            "SL 902",
            "Economy plus",
          ],
          [
            "Alba",
            "LIS",
            "AMS",
            "Jan 3",
            "17:45",
            "21:35",
            "C 21",
            "22F",
            "17:10",
            "#e9c46a",
            "#2b2208",
            "AB 377",
            "Economy",
          ],
        ],
        w = query("#bw"),
        s = w.querySelector(".cf-bpw-st"),
        on = -1;
      s.innerHTML =
        '<div class="cf-bpf absolute top-auto inset-x-0 bottom-0 w-full h-59 p-0 border-0 bg-transparent text-left [font:inherit] cursor-pointer transition-[transform,height] duration-800 ease-(--spring) [&_svg]:size-full [&_svg]:block" aria-hidden="true"><svg viewBox="0 0 300 236" preserveAspectRatio="none"><path d="M0 24A24 24 0 0 1 24 0H102C114 0 119 6 125 14C131 22 137 28 149 28H276A24 24 0 0 1 300 52V212A24 24 0 0 1 276 236H24A24 24 0 0 1 0 212Z" fill="#9d9da8"/></svg></div>' +
        D.map(function (d, i) {
          return (
            '<button data-part=pass class="cf-bps absolute inset-x-3.5 top-0 z-2 flex justify-between items-start h-37.5 py-3 px-4 rounded-[16px] border-0 text-(--t) text-left [font:inherit] [background:var(--c)] cursor-pointer transform-[translateY(calc(74px_+_var(--i)_*_14px))_scale(calc(.94_+_var(--i)_*_.02))] [transition:transform_.8s_var(--spring),box-shadow_.3s,opacity_.2s] shadow-[0_-6px_16px_-8px_rgba(10,10,11,.22),inset_0_1px_0_rgba(255,255,255,.35)] [&_b]:text-[16px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.01em] [&_b]:[font-feature-settings:normal] [&_small]:[font:inherit] [&_small]:opacity-65 active:opacity-72 aria-pressed:shadow-[0_0_0_1px_var(--ink-strong)] [&>span:last-child]:text-right [.cf-bpw.is-open_&]:transform-[translateY(calc(var(--i)_*_62px))] [.cf-bpw.is-open_&:hover]:transform-[translateY(calc(var(--i)_*_62px_-_8px))]" type="button" tabindex="-1" aria-pressed="false" style="--i:' +
            i +
            ";--c:" +
            d[9] +
            ";--t:" +
            d[10] +
            '"><span><b>' +
            d[0] +
            "</b><small>" +
            d[3] +
            ", " +
            d[4] +
            "</small></span><span><b>" +
            d[1] +
            " to " +
            d[2] +
            "</b><small>Seat " +
            d[7] +
            "</small></span></button>"
          );
        }).join("") +
        '<button data-part=passes class="cf-bpf absolute inset-x-0 top-auto bottom-0 h-59 w-full p-0 border-0 bg-transparent bg-none text-left [font:inherit] cursor-pointer [.cf-bpw.is-open_&]:h-21.5" type="button" aria-expanded="false" aria-label="Boarding passes, 3 flights"><span class="cf-bpf-f absolute inset-x-0 bottom-0 z-6 flex flex-col justify-between h-49 py-4 px-5 rounded-[24px] bg-[linear-gradient(180deg,rgba(246,246,249,.72),rgba(206,206,214,.82))] text-(--ink) transition-[transform,height] duration-800 ease-(--spring) [backdrop-filter:blur(14px)_saturate(1.3)] shadow-[inset_0_1px_0_rgba(255,255,255,.95),inset_0_0_0_1px_rgba(255,255,255,.4),0_24px_44px_-20px_rgba(10,10,11,.4)] origin-[50%_100%] transform-[perspective(900px)_rotateX(-8deg)] pointer-events-none [--ink:#1d1d20] [--ink-strong:#0a0a0b] [--ink-muted:#55555c] [&_b]:text-[16px]/[20px] [&_b]:font-medium [&_b]:tracking-[-.01em] [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&_span]:flex [&_span]:justify-between [&_span]:items-center [.cf-bpw.is-open_&]:h-21.5 [.cf-bpw.is-open_&]:transform-[perspective(900px)_rotateX(-14deg)]"><b>Boarding passes</b><span><span>3 flights, 1 traveller</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.500L13 8 4.8 6.200c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.300c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.200z"/></svg></span></span></button>';
      var f = s.querySelector("button.cf-bpf"),
        P = s.querySelectorAll(".cf-bps");
      f.style.zIndex = 6;
      function code(seed) {
        var n = 23,
          h = "",
          r = seed;
        function q() {
          r = (r * 16807) % 2147483647;
          return r / 2147483647;
        }
        function fin(x, y) {
          return (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
        }
        for (var y = 0; y < n; y++)
          for (var x = 0; x < n; x++) if (!fin(x, y) && q() > 0.52) h += "M" + x + " " + y + "h1v1h-1z";
        [
          [0, 0],
          [n - 7, 0],
          [0, n - 7],
        ].forEach(function (c) {
          h +=
            "M" +
            c[0] +
            " " +
            c[1] +
            "h7v7h-7zM" +
            (c[0] + 1) +
            " " +
            (c[1] + 1) +
            "v5h5v-5zM" +
            (c[0] + 2) +
            " " +
            (c[1] + 2) +
            "h3v3h-3z";
        });
        return (
          '<svg viewBox="0 0 ' +
          n +
          " " +
          n +
          '" shape-rendering="crispEdges" role="img" aria-label="Boarding code"><path fill="currentColor" fill-rule="evenodd" d="' +
          h +
          '"/></svg>'
        );
      }
      function open(o) {
        w.classList.toggle("is-open", o);
        f.setAttribute("aria-expanded", o);
        P.forEach(function (p) {
          p.tabIndex = o ? 0 : -1;
        });
        if (!o) show(-1);
      }
      function show(i) {
        on = i;
        w.classList.toggle("has-one", i >= 0);
        P.forEach(function (p, k) {
          p.setAttribute("aria-pressed", k === i);
        });
        var c = s.querySelector(".cf-bpc");
        if (c) c.remove();
        if (i < 0) return;
        var d = D[i];
        c = document.createElement("article");
        c.className = "cf-bpc absolute left-[calc(100%_+_40px)] bottom-0 w-75 overflow-hidden rounded-[24px] bg-(--surface-raised) shadow-(--shadow-pop) animate-[cfBpc_.8s_var(--spring)_backwards] max-[720px]:left-0 max-[720px]:-bottom-10 max-[720px]:z-9 max-[720px]:w-full [&_dl]:px-4 [&_dl]:m-0 [&_dl]:gap-3 [&_dl]:pt-0 [&_dl]:pb-4 [&_dl]:grid [&_dl]:grid-cols-[repeat(3,1fr)] [&_dt]:text-[12px]/[16px] [&_dt]:font-normal [&_dt]:[font-feature-settings:normal] [&_dd]:m-0 [&_dd]:text-[16px]/[20px] [&_dd]:font-medium [&_dd]:text-(--ink-strong) [&_dd]:[font-feature-settings:normal]";
        c.style.cssText = "--c:" + d[9] + ";--t:" + d[10];
        c.innerHTML =
          '<div class="cf-bpc-h flex items-center justify-between h-13.5 py-0 px-4 text-[14px]/[20px] text-(--t) font-medium [background:var(--c)] [font-feature-settings:normal]"><span>' +
          d[0] +
          "</span><span>" +
          d[11] +
          '</span></div><div class="cf-bpc-r grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 pt-4 pb-3 [&&_b]:text-[32px]/[36px] [&_b]:block [&&_b]:font-normal [&&_b]:tracking-[-.035em] [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] [&>:last-child]:text-right"><span><b>' +
          d[1] +
          "</b>" +
          d[4] +
          '</span><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.500L13 8 4.8 6.200c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.300L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.300c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.200z"/></svg><span><b>' +
          d[2] +
          "</b>" +
          d[5] +
          "</span></div><dl><div><dt>Gate</dt><dd>" +
          d[6] +
          "</dd></div><div><dt>Seat</dt><dd>" +
          d[7] +
          "</dd></div><div><dt>Boarding</dt><dd>" +
          d[8] +
          '</dd></div></dl><div class="cf-bpc-q relative flex items-center gap-4 p-4 border-t border-t-(--line) [border-top-style:dashed] before:size-5 before:rounded-full before:absolute before:-top-2.5 before:bg-(--surface) before:shadow-[inset_0_1px_2px_rgba(10,10,11,.12)] after:size-5 after:rounded-full after:absolute after:-top-2.5 after:bg-(--surface) after:shadow-[inset_0_1px_2px_rgba(10,10,11,.12)] before:-left-2.5 after:-right-2.5 [&&_svg]:size-23 [&_svg]:text-(--ink-strong) [&&&_b]:text-[16px]/[20px] [&_b]:block [&&&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal]">' +
          code(7919 * (i + 3)) +
          "<span><b>Sophie Miller</b>" +
          d[3] +
          ", " +
          d[12] +
          '<br><button data-part=add-to-wallet type="button" class="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--surface-chip) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--surface-hover) [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" style="margin-top:10px;height:36px" data-do="toast:Added to your wallet">Add to wallet</button></span></div>';
        s.appendChild(c);
      }
      f.onclick = function () {
        open(!w.classList.contains("is-open"));
      };
      P.forEach(function (p, i) {
        p.onclick = function () {
          w.classList.contains("is-open") ? show(on === i ? -1 : i) : open(true);
        };
      });
      w.addEventListener("keydown", function (e) {
        if (e.key === "Escape") on >= 0 ? show(-1) : open(false);
      });
      setTimeout(function () {
        open(true);
        setTimeout(function () {
          if (innerWidth > 720 && on < 0 && w.classList.contains("is-open")) show(1);
        }, 900);
      }, 700);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
