// @ts-nocheck
/* Editor from Okkernoot, https://okkernoot.dev/lib/#/c/Editor. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-editor",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "Editor" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="relative w-[min(680px,100%)] my-0 mx-auto px-6 pt-12 pb-22.5 [&_*]:selection:bg-[rgba(10,10,11,.13)]"
      id="ed"
    >
      <div
        class="cf-wrt-b absolute left-0 top-0 z-5 flex gap-0.5 p-[5px] rounded-[18px] bg-[#161618] text-white shadow-[0_16px_40px_-14px_rgba(10,10,11,.5)] origin-[50%_100%] [transition:opacity_.16s,scale_.4s_var(--spring),visibility_.16s] [&_button]:py-0 [&_button]:px-2.5 [&_button]:rounded-[13px] [&_button]:border-0 [&_button]:text-[15px]/[20px] [&_button]:min-w-9.5 [&_button]:h-9.5 [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-[rgba(255,255,255,.78)] [&_button]:font-medium [&_button]:cursor-pointer [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:[font-feature-settings:normal] [&[hidden]]:flex [&[hidden]]:opacity-0 [&[hidden]]:scale-90 [&[hidden]]:invisible [&_button:hover]:bg-[rgba(255,255,255,.12)] [&_button:hover]:text-white [&_button[aria-pressed=true]]:bg-white [&_button[aria-pressed=true]]:text-[#0a0a0b]"
        role="toolbar"
        aria-label="Text"
        hidden
      >
        <button data-part="bold" type="button" data-c="bold" aria-label="Bold"><b>B</b></button>
        <button data-part="italic" type="button" data-c="italic" aria-label="Italic"><i style="font-family: Georgia, serif">I</i></button>
        <button data-part="heading" type="button" data-c="h2" aria-label="Heading">H</button>
        <button data-part="mark" type="button" data-c="mark" aria-label="Mark">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m5 19 1-4L16 5l3 3L9 18z"></path>
            <path d="m14 7 3 3"></path>
          </svg>
        </button>
        <button data-part="link" type="button" data-c="link" aria-label="Link">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M10 13.500a4 4 0 0 0 6 .4l2.5-2.500a4 4 0 0 0-5.7-5.700L11.5 7"></path>
            <path d="M14 10.500a4 4 0 0 0-6-.4l-2.5 2.500a4 4 0 0 0 5.7 5.700l1.3-1.3"></path>
          </svg>
        </button>
      </div>
      <div
        data-part="your-text"
        class="cf-wrt-t text-[18px]/[30px] font-normal text-(--ink) outline-none [font-feature-settings:normal] [&_h2]:mx-0 [&_h2]:text-[22px]/[30px] [&_h2]:mt-8.5 [&_h2]:mb-1.5 [&_h2]:font-medium [&_h2]:tracking-[-.03em] [&_h2]:text-(--ink-strong) [&_h2]:[font-feature-settings:normal] [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-4.5 [&_mark]:py-px [&_mark]:px-[3px] [&_mark]:rounded-[5px] [&_mark]:bg-(--surface-chip) [&_mark]:text-inherit [&_a]:text-inherit [&_a]:[text-underline-offset:4px]"
        contenteditable="true"
        spellcheck="false"
        role="textbox"
        aria-multiline="true"
        aria-label="Your text"
      >
        <h1 class="mx-0 mt-0 mb-1.5 text-[46px]/[50px] font-normal tracking-[-.042em] text-(--ink-strong)">The baker who starts at noon</h1>
        <p class="text-(--ink-faint) text-[15px] [&&]:mb-10">Emma Jansen, December 21</p>
        <p>Most bakers go to bed when you eat dinner. Not this one. <span id="eds">She sleeps in until seven</span>, walks the dog, and lights the oven when the lunch crowd is already leaving.</p>
        <img
          class="block w-full h-65 mx-0 mt-2.5 mb-6 rounded-[24px] object-cover"
          src="https://okkernoot.dev/lib/media/photos/bread.jpg"
          alt="Bread from the oven"
        >
        <h2>Warm at five</h2>
        <p>The first bread comes out when people cycle home. That was the whole idea.</p>
        <ul class="mx-0 mt-0 mb-4.5 pl-5.5">
          <li>One kind of bread a day</li>
          <li>Sold from the window</li>
          <li>Closed when it is gone</li>
        </ul>
      </div>
    </div>
  `,
})
export class Editor {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      var w = query("#ed"),
        b = w.querySelector(".cf-wrt-b"),
        t = w.querySelector(".cf-wrt-t");
      function inn() {
        var s = getSelection();
        return s.rangeCount && !s.isCollapsed && t.contains(s.anchorNode) && t.contains(s.focusNode)
          ? s.getRangeAt(0)
          : null;
      }
      function up(tag) {
        var r = inn();
        if (!r) return null;
        var n = r.commonAncestorContainer;
        if (n.nodeType === 3) n = n.parentNode;
        return n.closest(tag);
      }
      function show() {
        var r = inn();
        if (!r) {
          b.hidden = true;
          return;
        }
        var q = r.getBoundingClientRect(),
          W = w.getBoundingClientRect(),
          x = Math.max(8, Math.min(W.width - b.offsetWidth - 8, q.left - W.left + q.width / 2 - b.offsetWidth / 2)),
          y = q.top - W.top - b.offsetHeight - 10;
        if (q.top < 64) y = q.bottom - W.top + 10;
        b.style.left = x + "px";
        b.style.top = y + "px";
        b.hidden = false;
        [].forEach.call(b.children, function (c) {
          var k = c.dataset.c,
            o =
              k === "bold" || k === "italic"
                ? document.queryCommandState(k)
                : !!up({ h2: "h2", mark: "mark", link: "a" }[k]);
          c.setAttribute("aria-pressed", o);
        });
      }
      b.addEventListener("pointerdown", function (e) {
        e.preventDefault();
      });
      b.onclick = function (e) {
        var c = e.target.closest("button");
        if (!c) return;
        var k = c.dataset.c,
          r = inn(),
          n;
        if (!r) return;
        if (k === "h2") document.execCommand("formatBlock", false, up("h2") ? "p" : "h2");
        else if (k === "mark") {
          n = up("mark");
          if (n) n.replaceWith.apply(n, n.childNodes);
          else {
            n = document.createElement("mark");
            try {
              r.surroundContents(n);
              getSelection().selectAllChildren(n);
            } catch (x) {}
          }
        } else if (k === "link") document.execCommand(up("a") ? "unlink" : "createLink", false, "https://example.com");
        else document.execCommand(k);
        show();
      };
      onPage(document, "selectionchange", show);
      t.addEventListener("keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
          e.preventDefault();
          b.querySelector("[data-c=link]").click();
        }
      });
      onPage(window, "resize", show);
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
        getSelection().selectAllChildren(query("#eds"));
        show();
      });
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
