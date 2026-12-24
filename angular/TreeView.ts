// @ts-nocheck
/* TreeView from Okkernoot, https://okkernoot.dev/lib/#/c/TreeView. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-tree-view",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TreeView" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div style="padding: 22px 28px; width: 100%; max-width: 360px; margin: 0 auto; box-sizing: border-box">
      <div
        class="text-[13px]/[18px] font-normal tracking-normal text-(--ink-muted) [font-feature-settings:normal]"
        style="margin-bottom: 10px"
      >Files</div>
      <div
        class="text-[13.5px]/[20px] font-normal text-(--ink) select-none [font-feature-settings:normal] [&_ul]:p-0 [&_ul]:m-0 [&_ul]:list-none [&_ul_ul]:overflow-hidden [&_ul_ul]:pl-4.5 [&_li[aria-expanded=false]>ul]:hidden"
        id="tv"
        role="tree"
        aria-label="Files"
      ></div>
    </div>
  `,
})
export class TreeView {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var D = [
        [
          "Light Room",
          1,
          [
            ["Schedule", 1, [["january.md"], ["february.md"]]],
            ["Members", 0, [["members.csv"], ["class-cards.csv"]], 148],
            ["logo.svg"],
          ],
        ],
        ["Garden Works Hoorn", 0, [["offer-spring.pdf"], ["photos", 0, [["garden-front.jpg"], ["tuin-na.jpg"]], 24]]],
        ["Archive", 0, [["2025"], ["2024"]]],
      ];
      var FO = '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
        FI = '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>';
      function svg(d) {
        return (
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          d +
          "</svg>"
        );
      }
      function li(n) {
        var kids = n[2];
        return (
          '<li data-part=row role="treeitem"' +
          (kids ? ' aria-expanded="' + !!n[1] + '"' : "") +
          '><div class="cf-tree-r flex items-center gap-1.5 w-full h-7.5 py-0 pr-2 pl-1 rounded-[6px] cursor-pointer [transition:background-color_var(--dur-fast)] [&>svg]:text-(--ink-muted) [&_small]:ml-2 [&_small]:text-[12px] [&_small]:text-(--ink-faint) hover:bg-(--surface-hover) [&.is-sel]:bg-(--surface-chip) [&.is-sel]:text-(--ink-strong) focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]' +
          (n[0] === "january.md" ? " is-sel" : "") +
          '" tabindex="-1"><span class="cf-tree-c grid flex-none items-center justify-items-center size-4 text-(--ink-faint) [transition:transform_var(--dur-base)_var(--ease-out)] [li[aria-expanded=true]>.cf-tree-r_&]:transform-[rotate(90deg)]">' +
          (kids
            ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
            : "") +
          "</span>" +
          svg(kids ? FO : FI) +
          "<span>" +
          n[0] +
          "</span>" +
          (n[3] ? "<small>" + n[3] + "</small>" : "") +
          "</div>" +
          (kids ? '<ul role="group">' + kids.map(li).join("") + "</ul>" : "") +
          "</li>"
        );
      }
      var T = query("#tv");
      T.innerHTML = "<ul>" + D.map(li).join("") + "</ul>";
      var cur = T.querySelector(".is-sel");
      cur.tabIndex = 0;
      function vis() {
        return [].filter.call(T.querySelectorAll(".cf-tree-r"), function (r) {
          return r.offsetParent !== null;
        });
      }
      function pick(r) {
        T.querySelectorAll(".cf-tree-r").forEach(function (x) {
          x.classList.remove("is-sel");
          x.tabIndex = -1;
        });
        r.classList.add("is-sel");
        r.tabIndex = 0;
        r.focus();
        cur = r;
      }
      function tog(li, o) {
        if (li.hasAttribute("aria-expanded"))
          li.setAttribute("aria-expanded", o == null ? li.getAttribute("aria-expanded") !== "true" : o);
      }
      T.addEventListener("click", function (e) {
        var r = e.target.closest(".cf-tree-r");
        if (!r) return;
        pick(r);
        tog(r.parentNode);
      });
      T.addEventListener("keydown", function (e) {
        var v = vis(),
          i = v.indexOf(cur),
          li = cur.parentNode;
        if (e.key === "ArrowDown" && v[i + 1]) {
          e.preventDefault();
          pick(v[i + 1]);
        } else if (e.key === "ArrowUp" && v[i - 1]) {
          e.preventDefault();
          pick(v[i - 1]);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          tog(li, true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          if (li.getAttribute("aria-expanded") === "true") tog(li, false);
          else {
            var up = li.parentNode.closest("li");
            if (up) pick(up.querySelector(".cf-tree-r"));
          }
        } else if (e.key === "Enter") {
          tog(li);
        }
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
