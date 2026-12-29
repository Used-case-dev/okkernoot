// @ts-nocheck
/* Breadcrumb from Okkernoot, https://okkernoot.dev/lib/#/c/Breadcrumb. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-breadcrumb",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Breadcrumb" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      style="padding:24px 28px;display:flex;flex-direction:column;gap:20px;width:100%;max-width:508px;margin:0 auto;box-sizing:border-box"
    >
      <nav
        class="cf-bc flex flex-wrap items-center gap-0.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_button]:py-0 [&_button]:px-1.5 [&_button]:gap-1.5 [&_button]:rounded-[4px] [&_button]:border-0 [&_button]:[font:inherit] [&_button]:inline-flex [&_button]:items-center [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:no-underline [&_button]:cursor-pointer [&_button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong)"
        aria-label="Breadcrumb"
      >
        <a
          class="inline-flex items-center gap-1.5 h-7 py-0 px-1.5 rounded-[4px] border-0 bg-transparent text-inherit no-underline [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          data-part="level"
          href="#"
        >Projects</a>
        <span
          class="py-0 px-px text-(--ink-faint) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
        >/</span>
        <a
          class="inline-flex items-center gap-1.5 h-7 py-0 px-1.5 rounded-[4px] border-0 bg-transparent text-inherit no-underline [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          data-part="level"
          href="#"
        >Light Room</a>
        <span
          class="py-0 px-px text-(--ink-faint) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
        >/</span>
        <a
          class="inline-flex items-center gap-1.5 h-7 py-0 px-1.5 rounded-[4px] border-0 bg-transparent text-inherit no-underline [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          data-part="level"
          aria-current="page"
        >Schedule January</a>
      </nav>
      <nav
        class="cf-bc flex flex-wrap items-center gap-0.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_button]:py-0 [&_button]:px-1.5 [&_button]:gap-1.5 [&_button]:rounded-[4px] [&_button]:border-0 [&_button]:[font:inherit] [&_button]:inline-flex [&_button]:items-center [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:no-underline [&_button]:cursor-pointer [&_button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong)"
        aria-label="Breadcrumb"
      >
        <a
          class="inline-flex items-center gap-1.5 h-7 py-0 px-1.5 rounded-[4px] border-0 bg-transparent text-inherit no-underline [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          data-part="level"
          href="#"
        >Studio North</a>
        <span
          class="py-0 px-px text-(--ink-faint) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
        >/</span>
        <span
          class="cf-dd relative inline-block w-auto max-w-none aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          id="bcm"
        >
          <button
            class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
            data-part="more-levels"
            type="button"
            aria-label="More levels"
            aria-expanded="false"
          >…</button>
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none max-[480px]:[.cf-bc>.cf-dd:last-child:not(:first-child)_&]:left-auto max-[480px]:[.cf-bc>.cf-dd:last-child:not(:first-child)_&]:right-0"
            hidden
            style="min-width:180px"
          >
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
            >Customers</button>
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
            >Garden Works Hoorn</button>
          </div>
        </span>
        <span
          class="py-0 px-px text-(--ink-faint) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
        >/</span>
        <a
          class="inline-flex items-center gap-1.5 h-7 py-0 px-1.5 rounded-[4px] border-0 bg-transparent text-inherit no-underline [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          data-part="level"
          href="#"
        >Campaigns</a>
        <span
          class="py-0 px-px text-(--ink-faint) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
        >/</span>
        <a
          class="inline-flex items-center gap-1.5 h-7 py-0 px-1.5 rounded-[4px] border-0 bg-transparent text-inherit no-underline [font:inherit] cursor-pointer [transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong) hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          data-part="level"
          aria-current="page"
        >Spring 2027</a>
      </nav>
      <nav
        class="cf-bc flex flex-wrap items-center gap-0.5 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&_button]:py-0 [&_button]:px-1.5 [&_button]:gap-1.5 [&_button]:rounded-[4px] [&_button]:border-0 [&_button]:[font:inherit] [&_button]:inline-flex [&_button]:items-center [&_button]:h-7 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:no-underline [&_button]:cursor-pointer [&_button]:[transition:background-color_var(--dur-fast),color_var(--dur-fast),scale_.3s_var(--spring)] [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong)"
        aria-label="Breadcrumb"
      >
        <span
          class="cf-dd relative inline-block w-auto max-w-none aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          id="bcw"
        >
          <button
            class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
            data-part="level"
            type="button"
            aria-expanded="false"
          ><span
              class="flex-none size-4.5 rounded-[4px] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
            >
              <img
                class="block size-full object-cover [border-radius:inherit] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                src="https://okkernoot.dev/lib/media/photos/head-emma.jpg"
                alt=""
              >
            </span>Studio North<svg
              class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                d="m7 10 5-5 5 5M7 14l5 5 5-5"
              ></path>
            </svg></button>
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none max-[480px]:[.cf-bc>.cf-dd:last-child:not(:first-child)_&]:left-auto max-[480px]:[.cf-bc>.cf-dd:last-child:not(:first-child)_&]:right-0"
            hidden
            style="min-width:200px"
          >
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
              aria-selected="true"
            ><svg
                class="size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100 hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                  d="m5 12 4 4 10-10"
                ></path>
              </svg>Studio North</button>
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
              aria-selected="false"
            ><svg
                class="size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100 hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                  d="m5 12 4 4 10-10"
                ></path>
              </svg>Light Room</button>
          </div>
        </span>
        <span
          class="py-0 px-px text-(--ink-faint) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
        >/</span>
        <span
          class="cf-dd relative inline-block w-auto max-w-none aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
          id="bcp"
        >
          <button
            class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
            data-part="level"
            type="button"
            aria-expanded="false"
            aria-current="page"
            style="color:var(--ink-strong);cursor:pointer"
          >Website<svg
              class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              viewBox="0 0 24 24"
              width="13"
              height="13"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                d="m7 10 5-5 5 5M7 14l5 5 5-5"
              ></path>
            </svg></button>
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px] hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none max-[480px]:[.cf-bc>.cf-dd:last-child:not(:first-child)_&]:left-auto max-[480px]:[.cf-bc>.cf-dd:last-child:not(:first-child)_&]:right-0"
            hidden
            style="min-width:200px"
          >
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
              aria-selected="true"
            ><svg
                class="size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100 hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                  d="m5 12 4 4 10-10"
                ></path>
              </svg>Website</button>
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
              aria-selected="false"
            ><svg
                class="size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100 hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                  d="m5 12 4 4 10-10"
                ></path>
              </svg>Schedule</button>
            <button
              data-part="level"
              class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] active:opacity-72 hover:bg-(--surface-hover) aria-selected:text-(--ink-strong) aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
              type="button"
              aria-selected="false"
            ><svg
                class="size-4 text-(--ink-strong) opacity-0 [transition:opacity_var(--dur-fast)] aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default [.cf-listbox\\_\\_o[aria-selected=true]_&]:opacity-100 hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path
                  class="aria-[current=page]:text-(--ink-strong) aria-[current=page]:cursor-default hover:aria-[current=page]:bg-transparent hover:aria-[current=page]:bg-none"
                  d="m5 12 4 4 10-10"
                ></path>
              </svg>Invoices</button>
          </div>
        </span>
      </nav>
    </div>
  `,
})
export class Breadcrumb {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ queryAll, onPage }) => {
      queryAll('.cf-bc .cf-dd').forEach(function(dd){var b=dd.querySelector('button'),p=dd.querySelector('.cf-pop');
       b.addEventListener('click',function(e){e.preventDefault();var o=p.hidden;queryAll('.cf-bc .cf-pop').forEach(function(x){x.hidden=true});p.hidden=!o;b.setAttribute('aria-expanded',o)});
       p.addEventListener('click',function(e){var o=e.target.closest('.cf-listbox__o');if(!o)return;if(o.hasAttribute('aria-selected')){p.querySelectorAll('.cf-listbox__o').forEach(function(x){x.setAttribute('aria-selected',x===o)});var t=b.childNodes;for(var i=0;i<t.length;i++)if(t[i].nodeType===3&&t[i].data.trim()){t[i].data=o.textContent;break}}p.hidden=true;b.setAttribute('aria-expanded',false)})});
      onPage(document, 'click',function(e){if(!e.target.closest('.cf-bc .cf-dd'))queryAll('.cf-bc .cf-pop').forEach(function(x){x.hidden=true})});
      queryAll('.cf-bc a[href]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
