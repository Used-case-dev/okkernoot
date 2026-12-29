// @ts-nocheck
/* MultiSelect from Okkernoot, https://okkernoot.dev/lib/#/c/MultiSelect. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-multi-select",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "MultiSelect" },
  styleUrls: ["./okkernoot.css", "./MultiSelect.css"],
  template: `
    <div
      style="padding: 28px; width: 100%; max-width: 380px; margin: 0 auto; box-sizing: border-box; min-height: 384px"
    >
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
        <label
          class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          for="msi"
        >Labels</label>
        <div class="relative w-full max-w-75" id="ms" style="max-width: none">
          <div
            class="cf-ms relative flex flex-wrap items-center gap-1 min-h-(--control-height) py-1 pr-10 pl-1 rounded-(--radius-md) bg-(--surface-chip) cursor-text [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [&>svg]:absolute [&>svg]:right-[11px] [&>svg]:top-2.5 [&>svg]:text-(--ink-muted) [&_input]:py-0 [&_input]:px-1.5 [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-15 [&_input]:h-7 [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:text-(--ink) [&_input]:[font-feature-settings:normal] [&_input]:placeholder:text-(--ink-faint) focus-within:bg-(--surface-raised) focus-within:shadow-[0_0_0_1px_var(--control-line)]"
          >
            <input data-part="labels" id="msi" placeholder="Search or make a label" autocomplete="off">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6"></path>
            </svg>
          </div>
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
            role="listbox"
            aria-multiselectable="true"
          >
            <div class="cf-pop-scroll max-h-54 overflow-auto [scrollbar-width:thin]"></div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class MultiSelect {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var all = ["Design", "Backend", "Research", "Marketing", "Bug", "Client request", "Website", "Invoices"],
        on = ["Design", "Research"];
      var w = query("#ms"),
        box = w.querySelector(".cf-ms"),
        inp = query("#msi"),
        pop = w.querySelector(".cf-pop"),
        list = pop.querySelector(".cf-pop-scroll"),
        ai = 0,
        hits = [];
      var X =
          '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>',
        CK =
          '<span class="box"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg></span>';
      function chips() {
        box.querySelectorAll(".cf-chipx").forEach(function (c) {
          c.remove();
        });
        on.forEach(function (v) {
          var c = document.createElement("span");
          c.className = "cf-chipx inline-flex items-center gap-1 h-6.5 py-0 pr-1 pl-2 rounded-(--radius-sm) bg-(--surface-raised) text-[14px]/[20px] font-normal text-(--ink-strong) shadow-[0_1px_2px_rgba(10,10,11,.06)] animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [font-feature-settings:normal] [&_button]:p-0 [&_button]:size-4.5 [&_button]:rounded-[4px] [&_button]:border-0 [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button:active]:scale-97 [&_button:hover]:bg-(--surface-hover) [&_button:hover]:text-(--ink-strong) [.cf-ms:focus-within_&]:bg-(--surface-chip) [.cf-ms:focus-within_&]:shadow-none";
          c.innerHTML = v + '<button data-part=take-away type="button" aria-label="' + v + ' remove">' + X + "</button>";
          c.querySelector("button").onclick = function (e) {
            e.stopPropagation();
            toggle(v);
          };
          box.insertBefore(c, inp);
        });
      }
      function render() {
        var q = inp.value.trim().toLowerCase();
        hits = all.filter(function (v) {
          return v.toLowerCase().indexOf(q) > -1;
        });
        ai = Math.min(ai, Math.max(0, hits.length - 1));
        list.innerHTML = hits.length
          ? hits
              .map(function (v, i) {
                return (
                  '<button data-part=option class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:font-normal [&_small]:text-(--ink-faint) [&_small]:[font-feature-settings:normal] [&_img]:size-5 [&_img]:rounded-full [&_img]:object-cover active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)' +
                  (i === ai ? " is-active" : "") +
                  '" role="option" aria-selected="' +
                  (on.indexOf(v) > -1) +
                  '" data-v="' +
                  v +
                  '">' +
                  CK +
                  v +
                  "</button>"
                );
              })
              .join("")
          : '<div class="cf-listbox__none p-2 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]">Enter makes the label "' + inp.value.replace(/</g, "&lt;") + '"</div>';
      }
      function toggle(v) {
        var i = on.indexOf(v);
        if (i > -1) on.splice(i, 1);
        else {
          if (all.indexOf(v) < 0) all.push(v);
          on.push(v);
        }
        chips();
        render();
      }
      function open(o) {
        pop.hidden = !o;
      }
      box.addEventListener("click", function () {
        inp.focus();
        open(true);
      });
      inp.addEventListener("input", function () {
        ai = 0;
        render();
        open(true);
      });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Backspace" && !inp.value && on.length) {
          toggle(on[on.length - 1]);
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          ai = Math.max(0, Math.min(hits.length - 1, ai + (e.key === "ArrowDown" ? 1 : -1)));
          render();
        } else if (e.key === "Enter") {
          e.preventDefault();
          var v = hits[ai] || inp.value.trim();
          if (v) {
            toggle(v);
            inp.value = "";
            render();
          }
        } else if (e.key === "Escape") open(false);
      });
      list.addEventListener("mousedown", function (e) {
        var o = e.target.closest("[role=option]");
        if (o) {
          e.preventDefault();
          toggle(o.dataset.v);
        }
      });
      onPage(document, "click", function (e) {
        if (!w.contains(e.target)) open(false);
      });
      chips();
      render();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
