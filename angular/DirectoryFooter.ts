// @ts-nocheck
/* DirectoryFooter from Okkernoot, https://okkernoot.dev/lib/#/c/DirectoryFooter. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-directory-footer",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "DirectoryFooter" },
  styleUrls: ["./okkernoot.css", "./DirectoryFooter.css"],
  template: `
    <footer
      class="x-df px-6 pt-5 pb-6 bg-(--surface-chip) text-(--ink-muted) [&>div]:m-auto [&>div]:max-w-250 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.8] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round] [&_h3]:m-0 [&_h3]:text-[14px]/[20px] [&_h3]:font-medium [&_h3]:text-(--ink-strong) [&_h3]:[font-feature-settings:normal] [&_ul]:p-0 [&_ul]:mx-0 [&_ul]:mt-1.5 [&_ul]:mb-0 [&_ul]:list-none [&_a]:py-1 [&_a]:px-0 [&_a]:text-[14px]/[20px] [&_a]:block [&_a]:w-fit [&_a]:text-inherit [&_a]:font-normal [&_a]:no-underline [&_a]:transition-[color] [&_a]:duration-200 [&_a]:ease-[ease] [&_a]:[font-feature-settings:normal] max-[720px]:[&&_h3]:text-[0px] max-[720px]:[&&_a]:py-1.5 max-[720px]:[&_a]:px-0 max-[720px]:[&&_a]:text-[14px] [&_h3_button]:hidden max-[720px]:[&_h3_button]:py-3 max-[720px]:[&_h3_button]:px-0 max-[720px]:[&_h3_button]:border-0 max-[720px]:[&_h3_button]:text-[16px]/[24px] max-[720px]:[&&_h3_button]:flex max-[720px]:[&_h3_button]:items-center max-[720px]:[&_h3_button]:justify-between max-[720px]:[&_h3_button]:w-full max-[720px]:[&_h3_button]:bg-transparent max-[720px]:[&_h3_button]:bg-none max-[720px]:[&_h3_button]:text-(--ink-strong) max-[720px]:[&_h3_button]:font-medium max-[720px]:[&_h3_button]:cursor-pointer max-[720px]:[&_h3_svg]:size-4 max-[720px]:[&_h3_svg]:transition-[transform] max-[720px]:[&_h3_svg]:duration-400 max-[720px]:[&_h3_svg]:ease-[cubic-bezier(0.32,0.72,0,1)] [&_a:hover]:text-(--ink-strong) [&_a:hover]:[text-decoration:underline] [&_a:hover]:[text-underline-offset:3px] [&&_a:hover]:[text-decoration-thickness:1px]"
    >
      <div>
        <ol
          class="mx-0 mt-0 mb-6 py-0 pr-0 pl-4 text-[12px]/[16px] font-normal [font-feature-settings:normal] [&_li]:py-0.5 [&_li]:px-0"
        >
          <li>Measured at half volume, with bluetooth on and the light off.</li>
          <li>Delivery before 6 pm counts for orders before 11 pm in the Netherlands and Belgium.</li>
        </ol>
        <div
          class="flex items-center gap-2 mb-5 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [&_svg]:size-[13px]"
        ><b class="text-[16px]/none font-semibold tracking-[-.01em]">noor</b><svg viewBox="0 0 24 24"><path d="m10 7 5 5-5 5"></path></svg>Speakers<svg viewBox="0 0 24 24">
            <path d="m10 7 5 5-5 5"></path>
          </svg>Dome</div>
        <div
          class="x-df-g grid grid-cols-[repeat(5,1fr)] gap-y-6 gap-x-5 max-[720px]:gap-0 max-[720px]:grid-cols-[1fr]"
        ></div>
        <div
          class="flex flex-wrap items-center justify-between gap-y-2 gap-x-6 mt-10 text-[14px]/[20px] font-normal [font-feature-settings:normal] [&_button]:py-0 [&_button]:px-2 [&_button]:gap-1.5 [&_button]:rounded-full [&_button]:border-0 [&_button]:[font:inherit] [&_button]:inline-flex [&_button]:items-center [&_button]:h-9 [&_button]:-mr-2 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:cursor-pointer [&_button_svg]:size-3.5 [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong)"
        >
          <span>© 2026 noor, made in Haarlem</span>
          <nav class="flex flex-wrap gap-y-0.5 gap-x-4" aria-label="Legal">
            <a data-part="privacy" href="#privacy">Privacy</a>
            <a data-part="terms" href="#terms">Terms</a>
            <a data-part="cookies" href="#cookies">Cookies</a>
          </nav>
          <button
            data-part="country"
            type="button"
            data-do="menu:Netherlands, €|Belgium, €|United Kingdom, £|United States, $"
            data-set
          >
            <span>Netherlands, €</span>
            <svg viewBox="0 0 24 24"><path d="m8 10 4 4 4-4"></path></svg>
          </button>
        </div>
      </div>
    </footer>
  `,
})
export class DirectoryFooter {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      const D = [
        ["Shop", "Speakers", "Headphones", "Cloth covers", "Gift cards", "Refurbished"],
        ["Service", "My order", "Repairs", "Returns", "Warranty"],
        ["Shops", "Haarlem", "Utrecht", "Ghent", "Book a listen"],
        ["For business", "Cafés and hotels", "Offices", "Become a dealer"],
        ["About noor", "How we make it", "Jobs", "Press", "Contact"],
      ];
      const root = query(".x-df"),
        g = root.querySelector(".x-df-g");
      g.innerHTML = D.map(
        ([t, ...l]) =>
          `<div><h3>${t}<button data-part=group type="button" aria-expanded="false">${t}<svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg></button></h3><div class="x-df-l max-[720px]:grid max-[720px]:grid-rows-[0fr] max-[720px]:transition-[grid-template-rows] max-[720px]:duration-420 max-[720px]:ease-[cubic-bezier(0.32,0.72,0,1)] max-[720px]:[&&_ul]:m-0 max-[720px]:[&_ul]:overflow-hidden max-[720px]:[&_ul]:min-h-0 max-[720px]:[&_li:last-child]:pb-3 max-[720px]:[.x-df_.on_&]:grid-rows-[1fr]"><ul>${l.map((x) => `<li><a data-part=link href="#${x.toLowerCase().replace(/[^a-z]+/g, "-")}">${x}</a></li>`).join("")}</ul></div></div>`,
      ).join("");
      /* On a phone the columns are drawers. A closed drawer is skipped by the Tab key. */
      const small = matchMedia("(max-width: 720px)"),
        sync = () =>
          [...g.children].forEach((c) => {
            c.querySelector("ul").inert = small.matches && !c.classList.contains("on");
          });
      g.addEventListener("click", (e) => {
        const b = e.target.closest("button"),
          a = e.target.closest("a");
        if (a) e.preventDefault();
        if (!b) return;
        const c = b.closest("h3").parentNode;
        b.setAttribute("aria-expanded", c.classList.toggle("on"));
        sync();
      });
      small.addEventListener("change", sync);
      sync();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
