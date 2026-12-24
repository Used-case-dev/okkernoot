// @ts-nocheck
/* ShortcutSheet from Okkernoot, https://okkernoot.dev/lib/#/c/ShortcutSheet. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-shortcut-sheet",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ShortcutSheet" },
  styleUrls: ["./okkernoot.css", "./ShortcutSheet.css"],
  template: `
    <div
      style="
    position: relative;
    min-height: max(480px, 100vh);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    place-items: center;
    padding: 20px;
  "
    >
      <div
        class="absolute inset-0 bg-[rgba(10,10,11,.18)] backdrop-blur-[2px] animate-[cf-fade_var(--dur-base)_ease_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none"
      ></div>
      <div
        class="cf-shortcuts relative w-[min(640px,100%)] max-h-full p-6 overflow-auto rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] max-[480px]:w-[calc(100%_-_32px)] [&_mark]:rounded-[3px] [&_mark]:bg-(--accent-soft) [&_mark]:text-(--accent-ink) [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none"
        role="dialog"
        aria-label="Shortcuts"
      >
        <div style="display: flex; align-items: center; gap: 12px">
          <div
            class="mx-0 mt-0 mb-1.5 text-[19px]/[26px] font-medium font-(family-name:--font-sans) tracking-[-.01em] text-(--ink-strong) [font-feature-settings:normal]"
            style="margin: 0 auto 0 0"
          >Shortcuts</div>
          <label class="cf-search relative block cursor-pointer" style="width: 200px"><svg
              class="absolute left-2.5 top-1/2 z-1 text-(--ink-muted) transform-[translateY(-50%)] pointer-events-none [transition:transform_var(--dur-base)_var(--ease-out),color_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown):hover_&]:text-(--ink-strong)"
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
            </svg><input
              data-part="search-shortcut"
              class="cf-input w-full h-(--control-height) py-0 pr-(--space-3) pl-8.5 rounded-(--radius-md) border-0 bg-(--surface-chip) text-[14px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) outline-none [font-feature-settings:normal] [clip-path:inset(0_0_0_0_round_var(--radius-md))] [transition:clip-path_var(--dur-base)_var(--ease-out),background-color_var(--dur-base),box-shadow_var(--dur-base)] placeholder:text-(--ink-faint) focus-visible:outline-none focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--accent-soft),0_0_0_1px_var(--accent)] placeholder:[transition:opacity_var(--dur-fast)] [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:bg-transparent [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:cursor-pointer [.cf-search:not(:focus-within):has(.cf-input:placeholder-shown)_&]:placeholder:text-(--ink-muted)"
              id="ssq"
              placeholder="Search"
              aria-label="Search a shortcut"
            ></label>
        </div>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-y-2 gap-x-8 mt-4" id="ssc"></div>
      </div>
    </div>
  `,
})
export class ShortcutSheet {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var G = [
        [
          "General",
          [
            ["Search", "⌘ K"],
            ["Shortcuts", "?"],
            ["Settings", "⌘ ,"],
            ["Sidebar", "⌘ \\"],
          ],
        ],
        [
          "Tasks",
          [
            ["New task", "N"],
            ["Finish", "⌘ ↵"],
            ["Assign", "A"],
            ["Deadline", "D"],
          ],
        ],
        [
          "Go to",
          [
            ["Dashboard", "G D"],
            ["Schedule", "G R"],
            ["Customers", "G K"],
          ],
        ],
        [
          "Text",
          [
            ["Bold", "⌘ B"],
            ["Italic", "⌘ I"],
            ["Link", "⌘ K"],
            ["Task list", "⌘ ⇧ 7"],
          ],
        ],
      ];
      var C = query("#ssc"),
        q = query("#ssq");
      function draw() {
        var s = q.value.trim().toLowerCase();
        C.innerHTML =
          G.map(function (g) {
            var rows = g[1].filter(function (r) {
              return !s || r[0].toLowerCase().indexOf(s) > -1;
            });
            if (!rows.length) return "";
            return (
              '<div><div class="cf-meta text-[13px]/[18px] font-normal font-(family-name:--font-sans) tracking-normal text-(--ink-muted) [font-feature-settings:normal] [.cf-shortcuts_&]:mx-0 [.cf-shortcuts_&]:mt-2 [.cf-shortcuts_&]:mb-1">' +
              g[0] +
              "</div>" +
              rows
                .map(function (r) {
                  var k = r[0].toLowerCase().indexOf(s),
                    t = s
                      ? r[0].slice(0, k) + "<mark>" + r[0].slice(k, k + s.length) + "</mark>" + r[0].slice(k + s.length)
                      : r[0];
                  return (
                    '<div class="cf-shortcuts-row flex items-center justify-between gap-3 min-h-9 text-[13.5px]/[20px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal]"><span>' +
                    t +
                    '</span><span class="cf-keys inline-flex items-center gap-1">' +
                    r[1]
                      .split(" ")
                      .map(function (x) {
                        return '<span class="cf-key-c inline-grid items-center justify-items-center min-w-6.5 h-6.5 py-0 px-[7px] rounded-[6px] bg-(--surface-raised) text-[12.5px]/none font-medium font-(family-name:--font-mono) text-(--ink-strong) shadow-[0_0_0_1px_var(--line),0_1px_0_var(--line)] animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] [font-feature-settings:normal] [.cf-shortcuts-row_.cf-keys_&]:py-0 [.cf-shortcuts-row_.cf-keys_&]:px-1.5 [.cf-shortcuts-row_.cf-keys_&]:min-w-5.5 [.cf-shortcuts-row_.cf-keys_&]:h-5.5 [.cf-shortcuts-row_.cf-keys_&]:text-[11.5px]">' + x + "</span>";
                      })
                      .join("") +
                    "</span></div>"
                  );
                })
                .join("") +
              "</div>"
            );
          }).join("") || '<p class="cf-item-s text-[13px]/[18px] font-normal font-(family-name:--font-sans) text-(--ink-muted) [font-feature-settings:normal]">No shortcut with "' + q.value.replace(/</g, "&lt;") + '".</p>';
      }
      q.addEventListener("input", draw);
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
