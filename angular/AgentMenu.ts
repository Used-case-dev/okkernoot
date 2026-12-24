// @ts-nocheck
/* AgentMenu from Okkernoot, https://okkernoot.dev/lib/#/c/AgentMenu. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-agent-menu",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "AgentMenu" },
  styleUrls: ["./okkernoot.css", "./AgentMenu.css"],
  template: `
    <section
      class="cf-k x-am h-155 overflow-hidden text-white [background:linear-gradient(#1c4aa8a6,#1c4aa800_34%),radial-gradient(50%_90%_at_78%_40%,#ffb26b,#0000_80%),radial-gradient(40%_60%_at_92%_90%,#f58d6b,#0000_80%),radial-gradient(40%_60%_at_54%_0,#d3e2ea,#0000_80%),linear-gradient(100deg,#3f8ef5,#6bb0ff_38%,#a9c3ee_54%,#f7b487_74%,#f79a6a)] max-[760px]:h-170"
    >
      <svg class="absolute inset-0 size-full mix-blend-soft-light opacity-75" aria-hidden="true">
        <filter id="amr" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".0016 .012" numOctaves="3" seed="8"></feTurbulence>
          <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.600 0 0 0 -1.050"></feColorMatrix>
        </filter>
        <g transform="rotate(-34 600 300)"><rect x="-500" y="-900" width="2400" height="2400" filter="url(#amr)"></rect></g>
      </svg>
      <h2
        class="absolute inset-x-0 top-14.5 text-center text-[length:clamp(28px,4vw,44px)] tracking-[-0.035em] [text-shadow:0_2px_24px_#2a5aa059]"
      >Your first automation</h2>
      <div
        class="x-am-v absolute left-[max(18px,calc(50%_-_400px))] top-42.5 flex items-start transition-[transform] duration-500 ease-[cubic-bezier(0.2,1,0.2,1)] max-[760px]:inset-x-4.5 max-[760px]:flex-col max-[760px]:top-32.5"
      >
        <div
          class="x-am-n flex items-center gap-[11px] h-16 py-0 pr-5.5 pl-4.5 rounded-[21px] bg-[linear-gradient(#ffffff57,#ffffff33)] whitespace-nowrap text-[18px] font-medium tracking-[-0.015em] text-[#14213a] backdrop-blur-[18px] shadow-[inset_0_1px_0_#ffffffa6,0_18px_26px_-20px_#1b3a6a80] animate-[x-am_0.45s_cubic-bezier(0.2,1.2,0.4,1)]"
        ><span
            class="x-am-i grid flex-none items-center justify-items-center size-6 text-[#14213a] [&_svg]:size-5.5"
          >
            <svg
              class="cf-i flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 24 24"
            >
              <path d="m8 5.5 10.5 6.5L8 18.5Z"></path>
            </svg>
          </span>New mail</div>
        <span
          class="x-am-l relative flex-none w-11.5 h-[2.5px] mt-[31px] bg-white max-[760px]:my-0 max-[760px]:w-[2.5px] max-[760px]:h-6 max-[760px]:mr-0 max-[760px]:ml-[31px] before:size-2.5 before:rounded-full before:absolute before:left-[-5px] before:-top-1 before:bg-white max-[760px]:before:-left-1 max-[760px]:before:top-[-5px]"
        ></span>
        <button
          data-part="add-step"
          class="x-am-p grid flex-none items-center justify-items-center h-8.5 w-8.5! mt-[15px]! rounded-[50%]! bg-white! text-[#14213a]! shadow-[0_8px_16px_-8px_#1b3a6a99] transition-[transform] duration-300 ease-[ease] aria-expanded:transform-[rotate(45deg)] max-[760px]:my-0! max-[760px]:mr-0! max-[760px]:ml-[15px]!"
          aria-label="Add a step"
          title="Add a step"
          aria-expanded="true"
        >
          <svg
            class="cf-i flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
            viewBox="0 0 24 24"
          >
            <path d="M12 6v12M6 12h12"></path>
          </svg>
        </button>
        <div
          class="x-am-m w-82.5 my-0 mr-0 ml-3.5 p-3 rounded-[30px] bg-[linear-gradient(#ffffff6b,#ffffff4d)] text-[#14213a] [backdrop-filter:blur(26px)_saturate(1.3)] shadow-[inset_0_1px_0_#ffffffb3,0_40px_50px_-34px_#7a3a1a99] origin-[0_40px] transition-all duration-300 ease-[cubic-bezier(0.2,0.9,0.2,1)] max-[760px]:mx-0 max-[760px]:mt-3 max-[760px]:mb-0 max-[760px]:w-[min(330px,100%)] [&_button]:py-3 [&_button]:px-[13px] [&_button]:gap-[13px] [&_button]:rounded-[17px] [&_button]:w-full [&_button]:flex [&_button]:items-center [&_button]:text-[17px] [&_button]:font-medium [&_button]:tracking-[-0.015em] [&.shut]:opacity-0 [&.shut]:transform-[scale(0.92)] [&.shut]:pointer-events-none [&_button.now]:bg-[#ffffff80] [&&_button[hidden]]:hidden"
        >
          <div
            class="x-am-z relative flex items-center h-11.5 mb-0.5 pl-[13px] text-[15px] text-[#2c3a55] [&>span]:transition-opacity [&>span]:duration-250 [&>span]:ease-[ease] [&_input]:border-0 [&_input]:text-[17px]/[inherit] [&_input]:absolute [&_input]:left-[13px] [&_input]:right-13 [&_input]:top-0 [&_input]:h-11.5 [&_input]:bg-transparent [&_input]:bg-none [&_input]:[font-weight:inherit] [&_input]:[font-family:inherit] [&_input]:text-[#14213a] [&_input]:opacity-0 [&_input]:pointer-events-none [&_input]:transform-[translateX(18px)] [&_input]:transition-all [&_input]:duration-350 [&_input]:ease-[cubic-bezier(0.2,0.9,0.2,1)] [&_input]:placeholder:text-[#3f4f6b] [&&_button]:p-0 [&&_button]:size-11 [&&_button]:rounded-full [&_button]:ml-auto [&_button]:justify-center [&&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&.op>span]:opacity-0 [&.op_input]:opacity-100 [&.op_input]:pointer-events-auto [&.op_input]:transform-none [&_input]:outline-none!"
          >
            <span>Then what?</span>
            <input data-part="find-step" placeholder="Find a step" aria-label="Find a step" tabindex="-1">
            <button data-part="search" aria-label="Search" title="Search">
              <svg
                class="cf-i flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 24 24"
              >
                <path d="M10.5 4.5a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM15 15l4.5 4.5"></path>
              </svg>
            </button>
          </div>
          <div></div>
        </div>
      </div>
    </section>
  `,
})
export class AgentMenu {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      const s = query(".x-am"),
        v = s.querySelector(".x-am-v"),
        p = s.querySelector(".x-am-p"),
        m = s.querySelector(".x-am-m"),
        i = m.querySelector("input"),
        zk = m.querySelector(".x-am-z"),
        l = m.lastElementChild,
        D = [
          ["Reply", "#7fc4ff", "M6 4.5 19 12 6 19.5 8.5 12Z"],
          [
            "Search files",
            "#ffd873",
            "M5 6c0-1.3 3-2.5 7-2.5S19 4.7 19 6s-3 2.5-7 2.5S5 7.3 5 6ZM5 6v12c0 1.3 3 2.5 7 2.5s7-1.2 7-2.5V6M5 12c0 1.3 3 2.5 7 2.5s7-1.2 7-2.5",
          ],
          ["If and else", "#ffbe78", "M4 12h5l5-6h6M9 12l5 6h6M17 3l3 3-3 3M17 15l3 3-3 3"],
          ["Ask a colleague", "#a9e0bd", "M5 5h14v10H11l-4 4v-4H5Z"],
          ["Wait", "#d8c7f5", "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 8v4l3 2"],
        ];
      let k = 0;
      l.innerHTML = D.map(
        ([t, c, d]) =>
          `<button data-part=step><span class="x-am-i grid flex-none items-center justify-items-center size-6 text-[#14213a] [&_svg]:size-5.5"><svg class="cf-i flex-none size-5 fill-none stroke-current [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24"><path d="${d}"/></svg></span>${t}</button>`,
      ).join("");
      const B = [...l.children],
        zicht = () => B.filter((b) => !b.hidden),
        mark = () => {
          const z = zicht();
          k = Math.max(0, Math.min(k, z.length - 1));
          B.forEach((b) => b.classList.toggle("now", b === z[k]));
        };
      mark();
      zk.querySelector("button").onclick = () => {
        const o = zk.classList.toggle("op");
        i.tabIndex = o ? 0 : -1;
        if (o) i.focus();
        else {
          i.value = "";
          i.oninput();
        }
      };
      const shut = (d) => {
        zk.classList.remove("op");
        i.tabIndex = -1;
        m.classList.toggle("shut", d);
        p.setAttribute("aria-expanded", !d);
        if (!d) {
          i.value = "";
          B.forEach((b) => (b.hidden = false));
          k = 0;
          mark();
        }
      };
      p.onclick = () => shut(!m.classList.contains("shut"));
      i.oninput = () => {
        B.forEach((b) => (b.hidden = !b.textContent.toLowerCase().includes(i.value.toLowerCase())));
        k = 0;
        mark();
      };
      i.onkeydown = (e) => {
        if (e.key === "ArrowDown") {
          k++;
          mark();
          e.preventDefault();
        }
        if (e.key === "ArrowUp") {
          k--;
          mark();
          e.preventDefault();
        }
        if (e.key === "Enter") zicht()[k]?.click();
        if (e.key === "Escape") shut(true);
      };
      B.forEach((b) => {
        b.onpointerenter = () => {
          k = zicht().indexOf(b);
          mark();
        };
        b.onclick = () => {
          const N = v.querySelectorAll(".x-am-n");
          if (N.length > 1) {
            N[1].nextSibling.remove();
            N[1].remove();
          }
          const n = document.createElement("div");
          n.className = "x-am-n flex items-center gap-[11px] h-16 py-0 pr-5.5 pl-4.5 rounded-[21px] bg-[linear-gradient(#ffffff57,#ffffff33)] bg-transparent whitespace-nowrap text-[18px] font-medium tracking-[-0.015em] text-[#14213a] backdrop-blur-[18px] shadow-[inset_0_1px_0_#ffffffa6,0_18px_26px_-20px_#1b3a6a80] animate-[x-am_0.45s_cubic-bezier(0.2,1.2,0.4,1)]";
          n.innerHTML = b.innerHTML;
          const q = document.createElement("span");
          q.className = "x-am-l relative flex-none w-11.5 h-[2.5px] mt-[31px] bg-white max-[760px]:my-0 max-[760px]:w-[2.5px] max-[760px]:h-6 max-[760px]:mr-0 max-[760px]:ml-[31px] before:size-2.5 before:rounded-full before:absolute before:left-[-5px] before:-top-1 before:bg-white max-[760px]:before:-left-1 max-[760px]:before:top-[-5px]";
          v.insertBefore(n, p);
          v.insertBefore(q, p);
          shut(true);
        };
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
