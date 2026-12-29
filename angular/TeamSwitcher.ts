// @ts-nocheck
/* TeamSwitcher from Okkernoot, https://okkernoot.dev/lib/#/c/TeamSwitcher. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-team-switcher",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "TeamSwitcher" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative w-75 h-110 my-0 mx-auto text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal] [&>button]:py-2 [&>button]:gap-3 [&>button]:rounded-[24px] [&>button]:border-0 [&>button]:[font:inherit] [&>button]:grid [&>button]:grid-cols-[40px_minmax(0,1fr)_auto] [&>button]:items-center [&>button]:w-full [&>button]:pr-3 [&>button]:pl-2 [&>button]:bg-(--surface-sunk) [&>button]:text-inherit [&>button]:text-left [&>button]:cursor-pointer [&>button]:transition-[background-color,opacity] [&>button]:duration-200 [&>button]:ease-[ease] [&_b]:text-[16px]/[20px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_img]:size-10 [&_img]:rounded-[16px] [&_img]:block [&_img]:object-cover [&_kbd]:text-[14px]/[20px] [&_kbd]:font-medium [&_kbd]:font-(family-name:--font-sans) [&_kbd]:text-(--ink-muted) [&_svg]:text-(--ink-strong) [&>button:active]:opacity-72 [&>button:hover]:bg-(--surface-chip)"
      id="ts"
    >
      <button data-part="open" type="button" aria-haspopup="menu" aria-expanded="true"></button>
    </div>
  `,
})
export class TeamSwitcher {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var w = query("#ts"),
        b = w.querySelector("button"),
        T = [
          ["Bakery Smith", "bread", "4 people", "3 new"],
          ["Light Room", "head-sanne", "2 people", ""],
          ["Harbor Bikes", "bike-shop", "7 people", "1 new"],
          ["Only me", "firs", "Private", ""],
        ],
        k = 0,
        p = null,
        at = 0;
      function top() {
        b.innerHTML =
          '<img src="https://okkernoot.dev/lib/media/photos/' +
          T[k][1] +
          '.jpg" alt=""><span><b>' +
          T[k][0] +
          "</b>" +
          T[k][2] +
          '</span><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
      }
      function mark() {
        [].forEach.call(p.children, function (x, i) {
          x.classList.toggle("at", i === at);
        });
      }
      function open(o, f) {
        if (p) {
          p.remove();
          p = null;
        }
        b.setAttribute("aria-expanded", !!o);
        if (!o) return;
        p = document.createElement("div");
        p.className = "cf-tsw-p absolute inset-x-0 top-16.5 p-2 rounded-[24px] bg-(--surface-raised) shadow-(--shadow-pop) origin-[50%_0] animate-[cfMplP_.26s_var(--ease-out)_both] motion-reduce:animate-none [&_button]:py-2 [&_button]:gap-3 [&_button]:rounded-[24px] [&_button]:border-0 [&_button]:[font:inherit] [&_button]:grid [&_button]:grid-cols-[40px_minmax(0,1fr)_auto] [&_button]:items-center [&_button]:w-full [&_button]:pr-3 [&_button]:pl-2 [&&_button]:bg-transparent [&_button]:bg-none [&_button]:text-inherit [&_button]:text-left [&_button]:cursor-pointer [&_button:active]:opacity-72 [&&_button:hover]:bg-(--surface-sunk) [&&_button.at]:bg-(--surface-sunk) [&_button>span:first-child:not(.n)]:size-10 [&_button>span:first-child:not(.n)]:rounded-[16px] [&_button>span:first-child:not(.n)]:bg-(--surface-chip) [&_button>span:first-child:not(.n)]:text-(--ink-strong) [&_button>span:first-child:not(.n)]:grid [&_button>span:first-child:not(.n)]:items-center [&_button>span:first-child:not(.n)]:justify-items-center";
        p.setAttribute("role", "menu");
        p.innerHTML =
          T.map(function (t, i) {
            return (
              '<button data-part=menu-item type="button" role="menuitem" data-i="' +
              i +
              '"><img src="https://okkernoot.dev/lib/media/photos/' +
              t[1] +
              '.jpg" alt=""><span><b>' +
              t[0] +
              "</b>" +
              (t[3] || t[2]) +
              "</span>" +
              (i === k
                ? '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>'
                : "<kbd>" + (i + 1) + "</kbd>") +
              "</button>"
            );
          }).join("") +
          '<button data-part=new-company type="button" role="menuitem" data-n><span><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span><span><b>A new company</b></span></button>';
        w.appendChild(p);
        at = k;
        if (f) {
          mark();
          p.children[at].focus();
        }
      }
      function go(i) {
        k = i;
        top();
        open(0);
        b.focus();
      }
      b.onclick = function () {
        open(!p, 1);
      };
      w.addEventListener("click", function (e) {
        var x = e.target.closest(".cf-tsw-p button");
        if (!x) return;
        if ("n" in x.dataset) {
          open(0);
          ContentFirst.toast("What is it called?");
        } else go(+x.dataset.i);
      });
      w.addEventListener("keydown", function (e) {
        if (!p) return;
        if (e.key === "Escape") {
          open(0);
          b.focus();
        } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          at = (at + (e.key === "ArrowDown" ? 1 : -1) + p.children.length) % p.children.length;
          mark();
          p.children[at].focus();
        } else if (/^[1-4]$/.test(e.key)) go(+e.key - 1);
      });
      onPage(document, "pointerdown", function (e) {
        if (p && !w.contains(e.target)) open(0);
      });
      top();
      open(1);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
