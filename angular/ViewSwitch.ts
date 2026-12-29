// @ts-nocheck
/* ViewSwitch from Okkernoot, https://okkernoot.dev/lib/#/c/ViewSwitch. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-view-switch",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ViewSwitch" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-[min(860px,100%)] min-h-160 my-0 mx-auto p-6 text-[16px]/[24px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[640px]:p-4"
      id="vs"
    >
      <header class="flex items-center justify-between mb-5">
        <h2 class="m-0 text-[32px]/[40px] font-normal tracking-[-.035em] text-(--ink-strong)">Posters</h2>
        <div
          class="cf-segs flex gap-0.5 max-w-full p-1 overflow-x-auto rounded-full bg-(--surface-chip) [scrollbar-width:none] [&_button]:py-0 [&_button]:px-4 [&_button]:rounded-full [&_button]:border-0 [&_button]:text-[14px]/[20px] [&_button]:flex-none [&_button]:h-9 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:color_.2s,background-color_.25s,box-shadow_.25s,scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:text-(--ink-strong) [&_button[aria-checked=true]]:bg-(--surface-raised) [&_button[aria-checked=true]]:text-(--ink-strong) [&_button[aria-checked=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)] [&_button[aria-selected=true]]:bg-(--surface-raised) [&_button[aria-selected=true]]:text-(--ink-strong) [&_button[aria-selected=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)] [&_button]:gap-1.5 [&_button]:flex [&_button]:items-center max-[640px]:[&_button]:py-0 max-[640px]:[&&_button]:px-2 max-[640px]:[&&_button]:gap-0 max-[640px]:[&&_button]:text-[0px]"
          role="radiogroup"
          aria-label="View"
        >
          <button
            data-part="cards"
            type="button"
            role="radio"
            data-v="cards"
            aria-checked="true"
            aria-label="Cards"
          ><svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="4.5" y="4.5" width="6" height="6" rx="1.5"></rect>
              <rect x="13.5" y="4.5" width="6" height="6" rx="1.5"></rect>
              <rect x="4.5" y="13.5" width="6" height="6" rx="1.5"></rect>
              <rect x="13.5" y="13.5" width="6" height="6" rx="1.5"></rect>
            </svg>Cards</button>
          <button
            data-part="list"
            type="button"
            role="radio"
            data-v="list"
            aria-checked="false"
            aria-label="List"
          ><svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"></path>
            </svg>List</button>
          <button
            data-part="pile"
            type="button"
            role="radio"
            data-v="stack"
            aria-checked="false"
            aria-label="Pile"
          ><svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>Pile</button>
        </div>
      </header>
      <div
        class="cf-vsw-g relative [&>button]:p-0 [&>button]:border-0 [&>button]:[font:inherit] [&>button]:block [&>button]:bg-transparent [&>button]:bg-none [&>button]:text-left [&>button]:text-inherit [&>button]:cursor-pointer [&_img]:block [&_img]:object-cover [&_b]:text-[16px]/[24px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.01em] [&_b]:text-(--ink-strong) [&_small]:[font:inherit] [&_small]:not-italic [&_em]:[font:inherit] [&_em]:not-italic [&_em]:text-right [&_em]:text-(--ink-strong) [&_em]:tabular-nums data-[v=cards]:grid data-[v=cards]:grid-cols-3 data-[v=cards]:gap-y-6 data-[v=cards]:gap-x-4 data-[v=stack]:h-130 max-[640px]:data-[v=cards]:grid-cols-2 max-[640px]:data-[v=cards]:gap-y-4 max-[640px]:data-[v=cards]:gap-x-2 [&>button:active]:opacity-72 [&[data-v=cards]_img]:rounded-[24px] [&[data-v=cards]_img]:w-full [&[data-v=cards]_img]:aspect-square [&[data-v=cards]_img]:mb-2 [&[data-v=cards]_small]:col-1 [&[data-v=cards]_em]:row-1 [&[data-v=cards]_em]:col-2 [&[data-v=list]>button]:py-2 [&[data-v=list]>button]:px-0 [&[data-v=list]>button]:gap-4 [&[data-v=list]>button]:grid [&[data-v=list]>button]:grid-cols-[64px_minmax(0,1fr)] [&[data-v=list]>button]:items-center [&[data-v=list]>button]:w-full [&[data-v=list]>button]:shadow-[0_1px_0_var(--line)] [&[data-v=list]_img]:size-16 [&[data-v=list]_img]:rounded-[16px] [&[data-v=stack]>button]:absolute [&[data-v=stack]>button]:left-1/2 [&[data-v=stack]>button]:top-7.5 [&[data-v=stack]>button]:w-82.5 [&[data-v=stack]>button]:ml-[-165px] [&[data-v=stack]>button]:transform-[translate(calc(var(--k)_*_16px_*_var(--s)),calc(var(--k)_*_-9px))_rotate(calc(var(--k)_*_3.2deg_*_var(--s)))_scale(calc(1_-_var(--k)_*_.035))] [&[data-v=stack]>button]:[z-index:calc(10_-_var(--k))] [&[data-v=stack]>button]:[transition:transform_.5s_var(--ease-out),opacity_.3s] [&[data-v=stack]_img]:rounded-[24px] [&[data-v=stack]_img]:w-82.5 [&[data-v=stack]_img]:h-97.5 [&[data-v=stack]_img]:shadow-(--shadow-pop) [&[data-v=stack]_em]:hidden max-[640px]:[&[data-v=list]_small]:col-1 max-[640px]:[&[data-v=list]_small]:-mt-3 max-[640px]:[&[data-v=list]_em]:row-1 max-[640px]:[&[data-v=list]_em]:col-2 max-[640px]:[&&[data-v=stack]>button]:w-70 max-[640px]:[&&[data-v=stack]>button]:-ml-35 max-[640px]:[&&[data-v=stack]_img]:w-70 max-[640px]:[&&[data-v=stack]_img]:h-87.5 [&[data-v=cards]>button>span]:grid [&[data-v=cards]>button>span]:grid-cols-[minmax(0,1fr)_auto] [&[data-v=list]>button>span]:gap-3 [&[data-v=list]>button>span]:grid [&[data-v=list]>button>span]:grid-cols-[1.3fr_1fr_56px] [&[data-v=list]>button>span]:items-center [&[data-v=stack]>button>span]:grid [&[data-v=stack]>button>span]:justify-items-center [&[data-v=stack]>button>span]:mt-4 [&[data-v=stack]>button>span]:opacity-0 [&[data-v=stack]>button>span]:transition-opacity [&[data-v=stack]>button>span]:duration-300 [&[data-v=stack]>button>span]:ease-[ease] max-[640px]:[&&[data-v=list]>button>span]:grid-cols-[minmax(0,1fr)_auto] [&[data-v=list]>button:last-child]:shadow-none [&[data-v=stack]>button.go]:transform-[translate(var(--gx),-20px)_rotate(var(--gr))] [&[data-v=stack]>button.go]:opacity-0"
        data-v="cards"
      ></div>
    </div>
  `,
})
export class ViewSwitch {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#vs"),
        g = w.querySelector(".cf-vsw-g"),
        D = [
          ["covers/cactus", "Cactus in bloom", "Riso, 40 by 60", "€85"],
          ["covers/circles", "Three arches", "Silkscreen, 50 by 70", "€60"],
          ["covers/dunes", "Sand in your shoes", "Riso, 40 by 60", "€70"],
          ["covers/red-chair", "The red chair", "Photo, 60 by 80", "€120"],
          ["covers/moon", "Low tide", "Photo, 60 by 80", "€110"],
          ["covers/dancer", "Last dance", "Photo, 50 by 70", "€95"],
        ].map(function (d, i) {
          return d.concat(i);
        }),
        v = "cards",
        busy = 0;
      function draw() {
        g.dataset.v = v;
        g.innerHTML = D.map(function (d, i) {
          return (
            '<button data-part=item type="button" data-n="' +
            d[4] +
            '" class="[.cf-vsw-g[data-v=stack]>&.top:is(button)>span]:opacity-100 ' +
            (i ? "" : "top") +
            '" style="--k:' +
            Math.min(i, 4) +
            ";--s:" +
            (i % 2 ? 1 : -1) +
            '"><img src="https://okkernoot.dev/lib/media/' +
            d[0] +
            '.jpg" alt="" style="view-transition-name:vsw-' +
            d[4] +
            '"><span><b>' +
            d[1] +
            "</b><small>" +
            d[2] +
            "</small><em>" +
            d[3] +
            "</em></span></button>"
          );
        }).join("");
      }
      w.querySelector(".cf-segs").onclick = function (e) {
        var b = e.target.closest("[data-v]");
        if (!b || b.dataset.v === v) return;
        v = b.dataset.v;
        [].forEach.call(b.parentNode.children, function (x) {
          x.setAttribute("aria-checked", x === b);
        });
        ContentFirst.smooth(draw);
      };
      g.onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (v !== "stack") {
          ContentFirst.toast(
            D.filter(function (d) {
              return d[4] === +b.dataset.n;
            })[0][1] + " is in your basket",
          );
          return;
        }
        if (busy) return;
        busy = 1;
        var t = g.firstElementChild;
        t.style.setProperty("--gx", (busy = Math.random() < 0.5 ? -1 : 1) * 320 + "px");
        t.style.setProperty("--gr", busy * 14 + "deg");
        t.classList.add("go");
        [].slice.call(g.children, 1).forEach(function (x, i) {
          x.style.setProperty("--k", Math.min(i, 4));
          x.classList.toggle("top", i === 0);
        });
        setTimeout(function () {
          D.push(D.shift());
          draw();
          busy = 0;
        }, 380);
      };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
