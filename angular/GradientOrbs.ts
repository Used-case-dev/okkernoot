// @ts-nocheck
/* GradientOrbs from Okkernoot, https://okkernoot.dev/lib/#/c/GradientOrbs. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-gradient-orbs",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <section
      class="cf-k cf-kd grid items-center justify-items-center py-9 px-4.5 bg-(--surface) max-[640px]:py-3.5 max-[640px]:px-3 [&_button]:overflow-hidden [&_button]:rounded-[22px] [&_button]:relative [&_button]:aspect-[1/0.98] [&_button]:bg-(--surface-sunk) [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:text-(--ink-strong) [&_button]:text-[14px] [&_i]:rounded-[50%] [&_i]:relative [&_i]:w-[54%] [&_i]:aspect-square [&_i]:transition-[transform] [&_i]:duration-700 [&_i]:ease-[cubic-bezier(0.2,1.1,0.3,1)] [&_button>span]:absolute [&_button>span]:left-4.5 [&_button>span]:top-[15px] [&_button>small]:absolute [&_button>small]:right-4.5 [&_button>small]:bottom-3.5 [&_button>small]:text-[13px] [&_button>small]:leading-[normal] [&_button>small]:font-normal [&_button>small]:font-(family-name:--font-mono) [&_button>small]:text-(--ink-muted) [&_button>small]:[font-feature-settings:normal] [&_i]:before:rounded-[50%] [&_i]:before:absolute [&_i]:before:[background:var(--g)] [&&_i]:before:[background-size:160%_160%] [&_i]:before:animate-[x-orb_11s_ease-in-out_infinite_alternate] [&_i_u]:inset-0 [&_i_u]:rounded-[50%] [&_i_u]:content-[''] [&_i_u]:absolute [&_i_u]:[background:var(--g)] [&&_i_u]:[background-size:160%_160%] [&_i_u]:animate-[x-orb_11s_ease-in-out_infinite_alternate] [&_i]:before:inset-[-3%] [&_i]:before:blur-[20px] [&_i]:before:opacity-75 [&_i_u]:overflow-hidden [&_i_u]:blur-[3.5px] [&_button_u]:transition-[filter] [&_button_u]:duration-500 [&_button_u]:ease-[ease] [&_i]:after:inset-0 [&_i]:after:rounded-[50%] [&_i]:after:absolute [&_i]:after:[background:radial-gradient(circle_at_34%_22%,#ffffff73,#fff0_36%),radial-gradient(circle_at_50%_50%,#0000_62%,#ffffff4d_82%,#fff0)] [&_i]:after:blur-[2px] [&_button_i]:before:transition-[filter] [&_button_i]:before:duration-500 [&_button_i]:before:ease-[ease] [&_button:hover_i]:transform-[scale(1.07)] [&_button:hover_i]:before:[filter:saturate(1.2)_brightness(1.06)]"
    >
      <div
        class="x-orb-g grid grid-cols-[repeat(3,1fr)] gap-2 w-[min(860px,100%)] max-[640px]:grid-cols-[1fr_1fr]"
      ></div>
    </section>
  `,
})
export class GradientOrbs {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      const s = query(".x-orb-g");
      [
        ["Fjord", "linear-gradient(140deg,#5b8fc4,#8fc4e8 26%,#dbeaf4 42%,#4f9ad0 56%,#a8d8ea 74%,#e9d0dc)"],
        ["Night", "linear-gradient(150deg,#0b1430,#12314a 34%,#4fa8b8 52%,#1b3a72 72%,#0f1a40)"],
        ["Glow", "linear-gradient(130deg,#ff7a2a,#f5402c 34%,#a5122c 56%,#ff5a3a 74%,#ffb04a)"],
        ["Moss", "linear-gradient(145deg,#dff5c2,#97dd9c 30%,#3fae80 54%,#1f7f6e 74%,#a9e3a0)"],
        ["Mist", "linear-gradient(140deg,#8a97a3,#d3dbe1 34%,#f7f8f9 48%,#a7b3bd 66%,#4a5762)"],
        ["Evening", "linear-gradient(150deg,#1a2433,#7d2a2c 28%,#ec5a3c 52%,#f9a45c 74%,#ffe3b8)"],
      ].forEach(([n, g], i) => {
        const b = document.createElement("button");
        b.style.setProperty("--g", g);
        b.innerHTML = `<span>${n}</span><i><u></u></i><small>0${i + 1}</small>`;
        const t = b.querySelector("span");
        b.onclick = () => {
          navigator.clipboard?.writeText(`background: ${g};`).catch(() => {});
          t.textContent = "Copied";
          setTimeout(() => (t.textContent = n), 1200);
        };
        s.append(b);
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
