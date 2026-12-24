// @ts-nocheck
/* TerminalDemo from Okkernoot, https://okkernoot.dev/lib/#/c/TerminalDemo. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-terminal-demo",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TerminalDemo" },
  styleUrls: ["./okkernoot.css", "./TerminalDemo.css"],
  template: `
    <div
      class="cf-trm w-full max-w-165 my-0 mx-auto py-0 px-3 [&_header]:gap-0.5 [&_header]:flex [&_header]:items-center [&_header]:pt-2.5 [&_header]:pr-2.5 [&_header]:pb-0 [&_header]:pl-4 [&_pre]:px-6.5 [&_pre]:m-0 [&_pre]:text-[14.5px]/[25px] [&_pre]:pt-4.5 [&_pre]:pb-6.5 [&_pre]:h-56.5 [&_pre]:font-normal [&_pre]:font-(family-name:--font-mono) [&_pre]:whitespace-pre-wrap [&_pre]:[font-feature-settings:normal] [&_header_button]:py-0 [&_header_button]:px-3.5 [&_header_button]:rounded-[18px] [&_header_button]:border-0 [&_header_button]:text-[14px]/[20px] [&_header_button]:h-9 [&_header_button]:bg-transparent [&_header_button]:bg-none [&_header_button]:font-medium [&_header_button]:font-(family-name:--font-sans) [&_header_button]:text-[#8d8d97] [&_header_button]:cursor-pointer [&_header_button]:transition-[background-color,color] [&_header_button]:duration-200 [&_header_button]:ease-[ease] [&_header_button]:[font-feature-settings:normal] [&_pre_b]:font-normal [&_pre_b]:text-white [&_pre_i]:inline-block [&_pre_i]:w-[9px] [&_pre_i]:h-[19px] [&_pre_i]:[vertical-align:-4px] [&_pre_i]:bg-white [&_pre_i]:animate-[cfCur_1s_steps(2)_infinite] motion-reduce:[&&_pre_i]:animate-none [&_header_button[aria-selected=true]]:bg-[#26262b] [&_header_button[aria-selected=true]]:text-white [&_header_button:last-child]:p-0 [&_header_button:last-child]:ml-auto [&_header_button:last-child]:w-10 [&_header_button:last-child]:grid [&_header_button:last-child]:items-center [&_header_button:last-child]:justify-items-center [[data-theme=dark]_&_header_button[aria-selected=true]]:bg-[#34343a]"
      id="td"
    >
      <div
        class="overflow-hidden rounded-[30px] bg-[#101012] text-[#a3a3ad] shadow-[0_40px_70px_-46px_rgba(10,10,11,.7)]"
      >
        <header role="tablist">
          <button
            data-part="npm"
            type="button"
            role="tab"
            aria-selected="true"
            data-t="npm create light-room@latest"
          >npm</button>
          <button
            data-part="pnpm"
            type="button"
            role="tab"
            aria-selected="false"
            data-t="pnpm create light-room"
          >pnpm</button>
          <button
            data-part="bun"
            type="button"
            role="tab"
            aria-selected="false"
            data-t="bun create light-room"
          >bun</button>
          <button data-part="copy" type="button" aria-label="Copy" data-c>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>
          </button>
        </header>
        <pre></pre>
      </div>
    </div>
  `,
})
export class TerminalDemo {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#td"),
        p = w.querySelector("pre"),
        T = w.querySelectorAll("[data-t]"),
        cur = T[0].dataset.t,
        n = 0,
        calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
        L = [
          ["What is it called?  ", "open-day", 500],
          ["Photos included?    ", "yes", 420],
          ["", ""],
          ["Made 14 files in 1.2 seconds", "", 700],
          ["Next: cd open-day, then start", "", 300],
        ];
      function wait(m) {
        return new Promise(function (r) {
          setTimeout(r, calm ? 0 : m);
        });
      }
      async function run() {
        var me = ++n;
        p.innerHTML = "<b>$ </b><b data-l></b><i></i>";
        var b = p.querySelector("[data-l]"),
          i = p.querySelector("i");
        await wait(350);
        for (var k = 1; k <= cur.length; k++) {
          if (me !== n) return;
          b.textContent = cur.slice(0, k);
          await wait(cur[k - 1] === " " ? 70 : 30 + Math.random() * 34);
        }
        await wait(520);
        for (var j = 0; j < L.length; j++) {
          if (me !== n) return;
          i.before("\n" + L[j][0]);
          if (L[j][1]) {
            await wait(420);
            var a = document.createElement("b");
            i.before(a);
            for (k = 1; k <= L[j][1].length; k++) {
              if (me !== n) return;
              a.textContent = L[j][1].slice(0, k);
              await wait(52);
            }
          }
          await wait(L[j][2] || 60);
        }
      }
      w.querySelector("header").onclick = function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if ("c" in b.dataset) {
          ContentFirst.copy(cur);
          return;
        }
        [].forEach.call(T, function (t) {
          t.setAttribute("aria-selected", t === b);
        });
        cur = b.dataset.t;
        run();
      };
      run();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
