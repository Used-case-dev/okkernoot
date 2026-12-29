// @ts-nocheck
/* FilterBar from Okkernoot, https://okkernoot.dev/lib/#/c/FilterBar. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-filter-bar",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "FilterBar" },
  styleUrls: ["./okkernoot.css", "./FilterBar.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 720px; margin: 0 auto; box-sizing: border-box">
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px">
        <div
          class="m-0 text-[24px]/[28px] font-normal tracking-[-.025em] text-(--ink-strong) [font-feature-settings:normal]"
          style="margin-right: auto"
        >Leads</div>
        <span
          class="cf-item-s text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
          id="fbn"
        ></span>
      </div>
      <div class="cf-fbar flex flex-wrap items-center gap-1.5" id="fb"></div>
      <div class="[&>*+*]:shadow-[0_-1px_0_var(--line)] [&[hidden]]:hidden" id="fbr" style="margin-top: 12px"></div>
    </div>
  `,
})
export class FilterBar {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var D = [
        ["Smith Bakery", "New", "Website", "Leiden", 1200],
        ["Clay Atelier", "Talking", "Referred", "Haarlem", 3400],
        ["Jansen Bikes", "New", "Website", "Zwolle", 800],
        ["Garden Works Hoorn", "Offer", "Fair", "Hoorn", 5200],
        ["Sun Café", "New", "Referred", "Utrecht", 950],
        ["Iris Hair Studio", "Talking", "Website", "Utrecht", 1800],
        ["Studio Physio", "New", "Website", "Amersfoort", 2600],
      ];
      var F = [
          ["Status", 1, ["New", "Talking", "Offer"]],
          ["Source", 2, ["Website", "Referred", "Fair"]],
          ["City", 3, ["Utrecht", "Leiden", "Haarlem", "Zwolle", "Hoorn", "Amersfoort"]],
        ],
        on = [
          ["Status", "New"],
          ["Source", "Website"],
        ];
      var B = query("#fb"),
        R = query("#fbr"),
        N = query("#fbn"),
        T = { New: "blue", Talking: "orange", Offer: "green" };
      var X =
        '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>';
      function draw() {
        B.innerHTML =
          on
            .map(function (f, i) {
              return (
                '<span class="cf-fchip inline-flex items-center h-7.5 overflow-hidden rounded-(--radius-md) bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [font-feature-settings:normal] [&>span]:py-0 [&>span]:pr-1.5 [&>span]:pl-2 [&>span]:text-(--ink-muted) [&>b]:font-medium [&>b]:text-(--ink-strong) [&>b]:pr-0.5 [&>button]:border-0 [&>button]:w-7 [&>button]:h-7.5 [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:bg-transparent [&>button]:bg-none [&>button]:text-(--ink-muted) [&>button]:cursor-pointer [&>button:active]:scale-97 [&>button:hover]:bg-(--surface-hover) [&>button:hover]:text-(--ink-strong)"><span>' +
                f[0] +
                " is</span><b>" +
                f[1] +
                '</b><button data-part=remove-filter type="button" aria-label="Remove filter" data-rm="' +
                i +
                '">' +
                X +
                "</button></span>"
              );
            })
            .join("") +
          '<span class="cf-dd relative w-full max-w-75 [.cf-fbar_&]:w-auto [.cf-fbar_&]:max-w-none"><button data-part=filter class="cf-fadd inline-flex items-center gap-1.5 h-7 py-0 px-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink-muted) cursor-pointer [font-feature-settings:normal] active:scale-97 hover:bg-(--surface-hover) hover:text-(--ink-strong)" type="button" data-add><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Filter</button><div class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]" hidden style="min-width:200px"></div></span>' +
          (on.length
            ? '<button data-part=clear class="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&.is-done]:bg-(--accent-soft) [&.is-done]:text-(--accent-ink) [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]" type="button" data-clear style="margin-left:auto;font-weight:400;color:var(--ink-muted)">Clear</button>'
            : "");
        var hits = D.filter(function (d) {
          return on.every(function (f) {
            var col = F.filter(function (x) {
              return x[0] === f[0];
            })[0][1];
            return d[col] === f[1];
          });
        });
        N.textContent = hits.length + (hits.length === 1 ? " lead" : " leads");
        R.innerHTML = hits.length
          ? hits
              .map(function (d) {
                return (
                  '<div class="cf-item flex items-center gap-(--space-3) min-h-14 py-2 px-0 [&>div]:flex-1 [&>div]:min-w-0 [&>svg]:text-(--ink-strong) [&[hidden]]:hidden"><div><div class="cf-item-t text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]">' +
                  d[0] +
                  '</div><div class="cf-item-s text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]">' +
                  d[3] +
                  ", through " +
                  d[2].toLowerCase() +
                  '</div></div><span class="inline-flex items-center gap-1.5 h-5.5 py-0 px-2 rounded-(--radius-sm) bg-(--tag-gray-bg) text-[12px]/[16px] text-(--ink) font-medium whitespace-nowrap [font-feature-settings:normal] [&.cf-status--green]:[--c:var(--success)] [&.cf-status--orange]:[--c:var(--chart-mark)] [&.cf-status--red]:[--c:var(--danger)] [&.cf-status--blue]:[--c:var(--accent)] before:size-1.5 before:rounded-full before:[background:var(--c,var(--ink-faint))] cf-status--' +
                  T[d[1]] +
                  '">' +
                  d[1] +
                  '</span><span style="width:80px;text-align:right;font-variant-numeric:tabular-nums">$' +
                  d[4].toLocaleString("en-US") +
                  "</span></div>"
                );
              })
              .join("")
          : '<p class="cf-item-s text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]" style="padding:14px 0">No leads with these filters. Remove one.</p>';
      }
      function menu(step) {
        var p = B.querySelector(".cf-pop");
        p.hidden = false;
        if (!step) {
          p.innerHTML =
            '<div class="cf-listbox__g px-2 pt-2 pb-1 text-[12px]/[16px] font-medium text-(--ink-faint) [font-feature-settings:normal]">Filter by</div>' +
            F.map(function (f) {
              return '<button data-part=option class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:font-normal [&_small]:text-(--ink-faint) [&_small]:[font-feature-settings:normal] [&_img]:size-5 [&_img]:rounded-full [&_img]:object-cover active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)" type="button" data-field="' + f[0] + '">' + f[0] + "</button>";
            }).join("");
        } else {
          var f = F.filter(function (x) {
            return x[0] === step;
          })[0];
          p.innerHTML =
            '<div class="cf-listbox__g px-2 pt-2 pb-1 text-[12px]/[16px] font-medium text-(--ink-faint) [font-feature-settings:normal]">' +
            step +
            " is</div>" +
            f[2]
              .map(function (v) {
                return (
                  '<button data-part=option class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:font-normal [&_small]:text-(--ink-faint) [&_small]:[font-feature-settings:normal] [&_img]:size-5 [&_img]:rounded-full [&_img]:object-cover active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)" type="button" data-val="' +
                  v +
                  '" data-f="' +
                  step +
                  '">' +
                  v +
                  "</button>"
                );
              })
              .join("");
        }
      }
      B.addEventListener("click", function (e) {
        var t = e.target.closest("button");
        if (!t) return;
        e.stopPropagation();
        if (t.dataset.rm != null) {
          on.splice(+t.dataset.rm, 1);
          ContentFirst.smooth(draw, "#fbr > .cf-item, .cf-filters > *");
        } else if (t.hasAttribute("data-add")) menu();
        else if (t.dataset.field) menu(t.dataset.field);
        else if (t.dataset.val) {
          on = on.filter(function (f) {
            return f[0] !== t.dataset.f;
          });
          on.push([t.dataset.f, t.dataset.val]);
          ContentFirst.smooth(draw, "#fbr > .cf-item, .cf-filters > *");
        } else if (t.hasAttribute("data-clear")) {
          on = [];
          ContentFirst.smooth(draw, "#fbr > .cf-item, .cf-filters > *");
        }
      });
      onPage(document, "click", function () {
        var p = B.querySelector(".cf-pop");
        if (p) p.hidden = true;
      });
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
