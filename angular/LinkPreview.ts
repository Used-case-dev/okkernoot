// @ts-nocheck
/* LinkPreview from Okkernoot, https://okkernoot.dev/lib/#/c/LinkPreview. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-link-preview",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "LinkPreview" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="w-full max-w-120 my-0 mx-auto py-0 px-3.5 text-[14.5px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
      id="lp"
    >
      <div
        class="p-2.5 rounded-[32px] bg-(--surface-raised) shadow-[0_0_0_1px_var(--line),0_26px_50px_-36px_rgba(10,10,11,.4)] [&_textarea]:px-3.5 [&_textarea]:border-0 [&_textarea]:text-[17px]/[25px] [&_textarea]:block [&_textarea]:w-full [&_textarea]:h-19 [&_textarea]:pt-3 [&_textarea]:pb-0 [&_textarea]:outline-none [&_textarea]:resize-none [&_textarea]:bg-transparent [&_textarea]:bg-none [&_textarea]:font-normal [&_textarea]:tracking-[-.015em] [&_textarea]:text-(--ink-strong)"
      >
        <textarea data-part="message" aria-label="Message">Look at this house, for the summer? </textarea>
        <div
          class="cf-lkp-c grid grid-rows-[0fr] opacity-0 [transition:grid-template-rows_.55s_var(--ease-out),opacity_.35s] [&>div]:overflow-hidden [&>div]:min-h-0 [&.on]:grid-rows-[1fr] [&.on]:opacity-100"
        >
          <div></div>
        </div>
        <div class="flex items-center justify-end mt-2.5">
          <button
            data-part="paste-link"
            class="relative inline-flex items-center justify-center gap-[7px] h-8.5 py-0 px-[15px] rounded-full border-0 bg-(--surface-chip) font-medium text-(--ink-strong) whitespace-nowrap text-[13.5px]/[20px] cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            data-p
            style="margin-right: auto"
          >Paste a link</button>
          <button
            data-part="send"
            class="relative inline-flex items-center justify-center gap-[9px] size-11.5 p-0 rounded-full border-0 bg-(--action) text-[15px]/[20px] font-medium whitespace-nowrap text-(--on-action) cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:opacity-86 disabled:opacity-35 disabled:cursor-not-allowed active:[transition-duration:.09s]"
            type="button"
            aria-label="Send"
            data-do="toast:Sent"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5M6 11l6-6 6 6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class LinkPreview {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#lp"),
        t = w.querySelector("textarea"),
        c = w.querySelector(".cf-lkp-c"),
        d = c.firstElementChild,
        pb = w.querySelector("[data-p]"),
        L = {
          "canal.house/loft": ["canal-house", "Loft on the canal, two people", "From $140 a night, close to the station"],
          "dune.house/west": ["dune-house", "House behind the dunes", "Six people, ten minutes to the sea"],
        },
        K = Object.keys(L),
        n = 0,
        cur = "",
        no = {},
        tm;
      function look() {
        var m = t.value.match(/[a-z0-9-]+\.[a-z]{2,}\/[a-z0-9-]*/gi),
          u = m && m[m.length - 1];
        if (!u || no[u]) {
          cur = "";
          c.classList.remove("on");
          return;
        }
        if (u === cur) return;
        cur = u;
        clearTimeout(tm);
        d.innerHTML = '<div class="cf-lkp-k relative overflow-hidden rounded-[24px] bg-(--surface-sunk) [&>img]:block [&>img]:w-full [&>img]:h-49 [&>img]:object-cover [&>u]:block [&>u]:w-full [&>u]:h-49 [&>u]:object-cover [&>u]:[background:linear-gradient(100deg,var(--surface-chip)_30%,var(--surface-hover)_50%,var(--surface-chip)_70%)_0_0_/_240%_100%] [&>u]:animate-[cfSk_1.1s_linear_infinite] [&>div]:px-4.5 [&>div]:pt-3.5 [&>div]:pb-4 [&_b]:text-[17px]/[23px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.02em] [&_b]:text-(--ink-strong) [&>button]:p-0 [&>button]:size-8.5 [&>button]:rounded-full [&>button]:border-0 [&>button]:absolute [&>button]:right-2.5 [&>button]:top-2.5 [&>button]:bg-[rgba(255,255,255,.9)] [&>button]:text-[#101012] [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:cursor-pointer motion-reduce:[&&>u]:animate-none"><u></u><div><b>' + u.split("/")[0] + "</b>Looking</div></div>";
        c.classList.add("on");
        tm = setTimeout(function () {
          var x = L[u] || ["fjord", u.split("/")[0], "A page without its own picture"];
          d.innerHTML =
            '<div class="cf-lkp-k relative overflow-hidden rounded-[24px] bg-(--surface-sunk) [&>img]:block [&>img]:w-full [&>img]:h-49 [&>img]:object-cover [&>u]:block [&>u]:w-full [&>u]:h-49 [&>u]:object-cover [&>u]:[background:linear-gradient(100deg,var(--surface-chip)_30%,var(--surface-hover)_50%,var(--surface-chip)_70%)_0_0_/_240%_100%] [&>u]:animate-[cfSk_1.1s_linear_infinite] [&>div]:px-4.5 [&>div]:pt-3.5 [&>div]:pb-4 [&_b]:text-[17px]/[23px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.02em] [&_b]:text-(--ink-strong) [&>button]:p-0 [&>button]:size-8.5 [&>button]:rounded-full [&>button]:border-0 [&>button]:absolute [&>button]:right-2.5 [&>button]:top-2.5 [&>button]:bg-[rgba(255,255,255,.9)] [&>button]:text-[#101012] [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:cursor-pointer motion-reduce:[&&>u]:animate-none"><img src="https://okkernoot.dev/lib/media/photos/' +
            x[0] +
            '.jpg" alt=""><div><b>' +
            x[1] +
            "</b>" +
            x[2] +
            '</div><button data-part=take-card-away type="button" aria-label="Take the card away"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg></button></div>';
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            d.querySelector("img").animate(
              [
                { opacity: 0, filter: "blur(14px)" },
                { opacity: 1, filter: "none" },
              ],
              { duration: 520 },
            );
        }, 900);
      }
      t.oninput = look;
      pb.onclick = function () {
        var u = K[n++ % 2];
        t.value = t.value.replace(/\s*[a-z0-9-]+\.[a-z]{2,}\/[a-z0-9-]*\s*/gi, " ").trimEnd() + " " + u;
        delete no[u];
        look();
        t.focus();
      };
      c.onclick = function (e) {
        if (e.target.closest("button")) {
          no[cur] = 1;
          look();
          t.focus();
        }
      };
      setTimeout(function () {
        if (!cur && !n) pb.click();
      }, 900);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
