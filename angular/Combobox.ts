// @ts-nocheck
/* Combobox from Okkernoot, https://okkernoot.dev/lib/#/c/Combobox. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-combobox",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Combobox" },
  styleUrls: ["./okkernoot.css", "./Combobox.css"],
  template: `
    <div
      style="padding: 28px; width: 100%; max-width: 340px; margin: 0 auto; box-sizing: border-box; min-height: 294px"
    >
      <div class="flex flex-col gap-1.5 [&[hidden]]:hidden">
        <label
          class="text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
          for="cbi"
        >Location</label>
        <div
          class="relative w-full max-w-75 [&>svg]:absolute [&>svg]:left-[11px] [&>svg]:top-2.5 [&>svg]:text-(--ink-faint) [&>svg]:pointer-events-none [&_mark]:bg-transparent [&_mark]:bg-none [&_mark]:text-(--ink-strong) [&_mark]:font-medium"
          id="combo"
        >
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
            <circle cx="11" cy="11" r="6.5"></circle>
            <path d="m20 20-4-4"></path>
          </svg>
          <input
            data-part="search-city"
            class="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-10 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)]"
            id="cbi"
            role="combobox"
            aria-expanded="true"
            aria-controls="cbl"
            aria-autocomplete="list"
            autocomplete="off"
            placeholder="Search a city"
            value="dam"
          >
          <div
            class="cf-pop absolute left-0 top-[calc(100%_+_6px)] z-20 min-w-full p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
            role="listbox"
            id="cbl"
          >
            <div class="cf-pop-scroll max-h-54 overflow-auto [scrollbar-width:thin]"></div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class Combobox {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var P = [
        "Amsterdam",
        "Rotterdam",
        "Utrecht",
        "The Hague",
        "Eindhoven",
        "Groningen",
        "Haarlem",
        "Arnhem",
        "Nijmegen",
        "Leiden",
        "Maastricht",
        "Zwolle",
        "Breda",
        "Delft",
        "Edam",
        "Zaandam",
        "Schiedam",
        "Tilburg",
        "Amersfoort",
        "Apeldoorn",
      ];
      var wrap = query("#combo"),
        inp = query("#cbi"),
        pop = wrap.querySelector(".cf-pop"),
        list = pop.querySelector(".cf-pop-scroll"),
        hits = [],
        ai = 0;
      var CK =
        '<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
      function esc(s) {
        return s.replace(/[&<>]/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
        });
      }
      function render() {
        var q = inp.value.trim().toLowerCase();
        hits = P.filter(function (p) {
          return p.toLowerCase().indexOf(q) > -1;
        }).slice(0, 7);
        ai = 0;
        if (!hits.length) {
          list.innerHTML = '<div class="cf-listbox__none p-2 text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]">No city with "' + esc(inp.value) + '". Enter adds it.</div>';
          return;
        }
        list.innerHTML = hits
          .map(function (p, i) {
            var k = p.toLowerCase().indexOf(q);
            var t = q
              ? esc(p.slice(0, k)) + "<mark>" + esc(p.slice(k, k + q.length)) + "</mark>" + esc(p.slice(k + q.length))
              : esc(p);
            return (
              '<button data-part=option class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:font-normal [&_small]:text-(--ink-faint) [&_small]:[font-feature-settings:normal] [&_img]:size-5 [&_img]:rounded-full [&_img]:object-cover active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)' +
              (i === ai ? " is-active" : "") +
              '" role="option" aria-selected="false" data-v="' +
              p +
              '">' +
              CK +
              "<span>" +
              t +
              "</span></button>"
            );
          })
          .join("");
      }
      function open(o) {
        pop.hidden = !o;
        inp.setAttribute("aria-expanded", o);
      }
      function pick(v) {
        if (P.indexOf(v) < 0) P.push(v);
        inp.value = v;
        open(false);
      }
      inp.addEventListener("input", function () {
        render();
        open(true);
      });
      inp.addEventListener("focus", function () {
        render();
        open(true);
      });
      inp.addEventListener("keydown", function (e) {
        var os = list.querySelectorAll("[role=option]");
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (pop.hidden) {
            open(true);
            return;
          }
          ai = Math.max(0, Math.min(os.length - 1, ai + (e.key === "ArrowDown" ? 1 : -1)));
          os.forEach(function (o, i) {
            o.classList.toggle("is-active", i === ai);
          });
          if (os[ai]) os[ai].scrollIntoView({ block: "nearest" });
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (hits[ai]) pick(hits[ai]);
          else if (inp.value.trim()) pick(inp.value.trim());
        } else if (e.key === "Escape") open(false);
      });
      list.addEventListener("mousedown", function (e) {
        var o = e.target.closest("[role=option]");
        if (o) {
          e.preventDefault();
          pick(o.dataset.v);
        }
      });
      onPage(document, "click", function (e) {
        if (!wrap.contains(e.target)) open(false);
      });
      render();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
