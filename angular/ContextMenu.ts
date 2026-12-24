// @ts-nocheck
/* ContextMenu from Okkernoot, https://okkernoot.dev/lib/#/c/ContextMenu. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-context-menu",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ContextMenu" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative h-full py-6 px-7 select-none"
      id="cx"
      style="height: 420px; width: 100%; max-width: 794px; margin: 0 auto; box-sizing: border-box"
    >
      <div
        class="text-[13px]/[18px] font-normal font-(family-name:--font-sans) tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 14px"
      >Right click on a file</div>
      <div class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
        <div
          class="cf-filecard flex flex-col gap-2 p-2 rounded-(--radius-lg) cursor-default [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) [&.is-on]:bg-(--surface-hover)"
          tabindex="0"
        >
          <i
            class="block aspect-[4/3] rounded-[8px] [background:var(--surface-sunk)_center/cover_no-repeat]"
            style="background-image: url(https://okkernoot.dev/lib/media/photos/sun-woman.jpg)"
          ></i>
          <b
            class="overflow-hidden text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-strong) text-ellipsis whitespace-nowrap [font-feature-settings:normal]"
          >summer-hero.jpg</b>
          <small
            class="-mt-1.5 text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >2.4 MB</small>
        </div>
        <div
          class="cf-filecard is-on flex flex-col gap-2 p-2 rounded-(--radius-lg) cursor-default [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) [&.is-on]:bg-(--surface-hover)"
          tabindex="0"
        >
          <i
            class="block aspect-[4/3] rounded-[8px] [background:var(--surface-sunk)_center/cover_no-repeat]"
            style="background-image: url(https://okkernoot.dev/lib/media/photos/cafe-latte.jpg)"
          ></i>
          <b
            class="overflow-hidden text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-strong) text-ellipsis whitespace-nowrap [font-feature-settings:normal]"
          >menu-winter.jpg</b>
          <small
            class="-mt-1.5 text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >1.1 MB</small>
        </div>
        <div
          class="cf-filecard flex flex-col gap-2 p-2 rounded-(--radius-lg) cursor-default [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) [&.is-on]:bg-(--surface-hover)"
          tabindex="0"
        >
          <i
            class="block aspect-[4/3] rounded-[8px] [background:var(--surface-sunk)_center/cover_no-repeat]"
            style="background-image: url(https://okkernoot.dev/lib/media/products/chair.jpg)"
          ></i>
          <b
            class="overflow-hidden text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-strong) text-ellipsis whitespace-nowrap [font-feature-settings:normal]"
          >stoel-eiken.jpg</b>
          <small
            class="-mt-1.5 text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >860 kB</small>
        </div>
        <div
          class="cf-filecard flex flex-col gap-2 p-2 rounded-(--radius-lg) cursor-default [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) [&.is-on]:bg-(--surface-hover)"
          tabindex="0"
        >
          <i
            class="block aspect-[4/3] rounded-[8px] [background:var(--surface-sunk)_center/cover_no-repeat]"
            style="background-image: url(https://okkernoot.dev/lib/media/photos/home-living.jpg)"
          ></i>
          <b
            class="overflow-hidden text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-strong) text-ellipsis whitespace-nowrap [font-feature-settings:normal]"
          >woonkamer.jpg</b>
          <small
            class="-mt-1.5 text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >3.0 MB</small>
        </div>
        <div
          class="cf-filecard flex flex-col gap-2 p-2 rounded-(--radius-lg) cursor-default [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) [&.is-on]:bg-(--surface-hover)"
          tabindex="0"
        >
          <i
            class="block aspect-[4/3] rounded-[8px] [background:var(--surface-sunk)_center/cover_no-repeat]"
            style="background-image: url(https://okkernoot.dev/lib/media/products/plant.jpg)"
          ></i>
          <b
            class="overflow-hidden text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-strong) text-ellipsis whitespace-nowrap [font-feature-settings:normal]"
          >office-plant.jpg</b>
          <small
            class="-mt-1.5 text-[12px]/[16px] font-normal font-(family-name:--font-sans) text-(--ink-faint) [font-feature-settings:normal]"
          >740 kB</small>
        </div>
      </div>
      <div class="cf-ctx absolute z-30 [&[hidden]]:hidden" id="cxm" style="left: 330px; top: 150px">
        <div
          class="w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
        >
          <div
            data-part="menu-item"
            class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
            role="menuitem"
          ><svg
              class="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M14 4h6v6M20 4l-8 8M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"></path>
            </svg>Open</div>
          <div
            data-part="menu-item"
            class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
            role="menuitem"
          ><svg
              class="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"></path>
            </svg>Rename<span
              class="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >R</span></div>
          <div
            data-part="menu-item"
            class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
            role="menuitem"
          ><svg
              class="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="12" height="12" rx="2.5"></rect>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
            </svg>Duplicate<span
              class="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >⌘D</span></div>
          <div
            data-part="menu-item"
            class="cf-menu-item has-sub is-open relative flex items-center gap-2.5 h-8 w-full py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none after:size-1.5 after:border-t-[length:1.5px] after:border-r-[length:1.5px] after:[border-top-style:solid] after:[border-right-style:solid] after:border-t-(--ink-faint) after:border-r-(--ink-faint) after:ml-auto after:transform-[rotate(45deg)]"
            role="menuitem"
            aria-haspopup="true"
          ><svg
              class="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            </svg>Move to <div
              class="absolute left-[calc(100%_+_2px)] -top-1.5 hidden [.cf-ctx.is-left_&]:left-auto [.cf-ctx.is-left_&]:right-[calc(100%_+_2px)] [.cf-ctx.is-narrow_&]:left-6 [.cf-ctx.is-narrow_&]:right-auto [.cf-ctx.is-narrow_&]:top-[calc(100%_-_4px)] [.cf-ctx.is-narrow_&]:z-2 [.cf-menu-item.has-sub:hover>&]:block [.cf-menu-item.has-sub.is-open>&]:block"
            >
              <div
                class="w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
                style="width: 200px"
              >
                <div
                  data-part="menu-item"
                  class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) bg-(--surface-hover) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                >Campaigns</div>
                <div
                  data-part="menu-item"
                  class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                >Customers</div>
                <div
                  data-part="menu-item"
                  class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                >Website</div>
                <div
                  data-part="menu-item"
                  class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
                >Archive</div>
              </div>
            </div></div>
          <div
            data-part="menu-item"
            class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
            role="menuitem"
          ><svg
              class="text-(--ink-muted)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"
              ></path>
            </svg>Copy link</div>
          <hr class="h-px my-1.5 mx-1 border-0 [background:var(--line)]">
          <div
            data-part="menu-item"
            class="cf-menu-item flex items-center gap-2.5 w-full h-8 py-0 px-2.5 rounded-(--radius-md) text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--danger) cursor-pointer [transition:background-color_var(--dur-fast)] [font-feature-settings:normal] hover:bg-(--surface-hover) aria-disabled:text-(--ink-faint) aria-disabled:pointer-events-none"
            role="menuitem"
          ><svg
              class="text-(--danger)"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"></path>
            </svg>Delete<span
              class="ml-auto pl-4 text-[11px]/[18px] font-medium font-(family-name:--font-mono) text-(--ink-faint)"
            >⌫</span></div>
        </div>
      </div>
    </div>
  `,
})
export class ContextMenu {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var a = query("#cx"),
        m = query("#cxm");
      if (a.clientWidth < 640) {
        m.classList.add("is-narrow");
        m.style.left = "16px";
        m.style.top = "130px";
        m.querySelector(".has-sub").classList.remove("is-open");
      }
      function close() {
        m.hidden = true;
        a.querySelectorAll(".cf-filecard").forEach(function (f) {
          f.classList.remove("is-on");
        });
        m.querySelectorAll(".is-open").forEach(function (x) {
          x.classList.remove("is-open");
        });
      }
      a.addEventListener("contextmenu", function (e) {
        var f = e.target.closest(".cf-filecard");
        if (!f) return;
        e.preventDefault();
        close();
        f.classList.add("is-on");
        m.hidden = false;
        var r = a.getBoundingClientRect(),
          x = e.clientX - r.left,
          y = e.clientY - r.top,
          mw = 240,
          mh = m.offsetHeight;
        x = Math.min(x, r.width - mw - 8);
        y = Math.min(y, r.height - mh - 8);
        m.style.left = Math.max(8, x) + "px";
        m.style.top = Math.max(8, y) + "px";
        m.classList.toggle("is-left", x + mw + 210 > r.width && x > 220);
        m.classList.toggle("is-narrow", r.width < 640);
      });
      m.addEventListener("mouseover", function () {
        m.querySelectorAll(".is-open").forEach(function (x) {
          x.classList.remove("is-open");
        });
      });
      m.addEventListener("click", function (e) {
        if (e.target.closest(".cf-menu-item:not(.has-sub)")) close();
      });
      onPage(document, "click", function (e) {
        if (!m.contains(e.target)) close();
      });
      onPage(document, "keydown", function (e) {
        if (e.key === "Escape") close();
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
