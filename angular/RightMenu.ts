// @ts-nocheck
/* RightMenu from Okkernoot, https://okkernoot.dev/lib/#/c/RightMenu. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-right-menu",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "RightMenu" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="grid grid-cols-[minmax(0,1fr)_auto] min-h-[max(620px,100vh)] bg-(--surface) max-[760px]:grid-cols-[minmax(0,1fr)] max-[760px]:overflow-hidden max-[760px]:relative"
    >
      <main
        class="min-w-0 py-8.5 px-9.5 max-[760px]:py-6 max-[760px]:pr-18.5 max-[760px]:pl-5 [&>p]:mx-0 [&>p]:text-[15px]/[24px] [&>p]:max-w-130 [&>p]:mt-0 [&>p]:mb-5.5 [&>p]:font-normal [&>p]:text-(--ink-muted) [&>p]:[font-feature-settings:normal] [&>img]:rounded-[24px] [&>img]:block [&>img]:w-full [&>img]:max-w-155 [&>img]:aspect-[16/10] [&>img]:object-cover"
      >
        <h1
          class="mx-0 mt-0 mb-1.5 text-[28px]/[34px] font-normal tracking-[-.02em] text-(--ink-strong) [font-feature-settings:normal]"
        >Spring window</h1>
        <p>Two displays for the shop on the corner. The large one faces the square, the small one stays lit after closing.</p>
        <img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="Living room with a wide window">
      </main>
      <aside
        class="cf-rmenu is-open relative grid grid-cols-[auto_64px] max-[760px]:inset-y-0 max-[760px]:absolute max-[760px]:right-0 max-[760px]:left-auto max-[760px]:bg-(--surface) [&_h3]:mx-0 [&_h3]:text-[21px]/[28px] [&_h3]:mt-0 [&_h3]:mb-4 [&_h3]:font-normal [&_h3]:tracking-[-.02em] [&_h3]:text-(--ink-strong) [&_h3]:[font-feature-settings:normal] [&_h4]:mx-0 [&_h4]:text-[13px]/[18px] [&_h4]:mt-5.5 [&_h4]:mb-2 [&_h4]:font-normal [&_h4]:text-(--ink-muted) [&_h4]:[font-feature-settings:normal] max-[760px]:[&.is-open]:rounded-l-[28px] max-[760px]:[&.is-open]:rounded-r-none max-[760px]:[&.is-open]:shadow-[0_0_60px_rgba(10,10,11,.16)] [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_1px_var(--ink-strong)]"
        id="rm"
        aria-label="About this project"
      >
        <div
          class="w-79 overflow-hidden [transition:width_.5s_var(--ease-out),opacity_.3s] max-[760px]:w-[min(300px,calc(100vw_-_84px))] motion-reduce:transition-none [.cf-rmenu:not(.is-open)_&]:w-0 [.cf-rmenu:not(.is-open)_&]:opacity-0 [.cf-rmenu:not(.is-open)_&]:invisible [.cf-rmenu:not(.is-open)_&]:[transition:width_.5s_var(--ease-out),opacity_.2s,visibility_0s_.5s]"
        >
          <div
            class="cf-rmenu-in w-79 h-full pt-7.5 pr-3.5 pb-6 pl-4.5 max-[760px]:w-[min(300px,calc(100vw_-_84px))] [&>div]:animate-[cf-rin_.42s_var(--ease-out)_backwards] motion-reduce:[&&>div]:animate-none"
          ></div>
        </div>
        <nav
          class="flex flex-col items-center gap-1 py-6 px-0 [&>button]:size-10.5 [&>button]:rounded-[15px] [&>button]:border-0 [&>button]:relative [&>button]:z-1 [&>button]:grid [&>button]:items-center [&>button]:justify-items-center [&>button]:bg-transparent [&>button]:bg-none [&>button]:text-(--ink-muted) [&>button]:cursor-pointer [&>button]:transition-[color] [&>button]:duration-200 [&>button]:ease-[ease] [&>button]:after:py-[5px] [&>button]:after:px-[9px] [&>button]:after:rounded-[8px] [&>button]:after:text-[12px]/[16px] [&>button]:after:content-[attr(aria-label)] [&>button]:after:absolute [&>button]:after:right-[calc(100%_+_6px)] [&>button]:after:top-1/2 [&>button]:after:bg-(--action) [&>button]:after:text-(--on-action) [&>button]:after:font-medium [&>button]:after:whitespace-nowrap [&>button]:after:opacity-0 [&>button]:after:transform-[translate(4px,-50%)] [&>button]:after:pointer-events-none [&>button]:after:[transition:opacity_.15s,transform_.25s_var(--ease-out)] [&>button]:after:[font-feature-settings:normal] [&>button_u]:size-[7px] [&>button_u]:rounded-full [&>button_u]:absolute [&>button_u]:top-[9px] [&>button_u]:right-[9px] [&>button_u]:bg-[#e5484d] [&>button:hover]:text-(--ink-strong) [&>button[aria-expanded=true]]:text-(--ink-strong) [&>button[aria-expanded=false]:hover]:after:opacity-100 [&>button[aria-expanded=false]:hover]:after:transform-[translate(0,-50%)] [&>button[aria-expanded=false]:hover]:after:[transition-delay:.35s] [&>button[aria-expanded=false]:focus-visible]:after:opacity-100 [&>button[aria-expanded=false]:focus-visible]:after:transform-[translate(0,-50%)] [&>button[aria-expanded=false]:focus-visible]:after:[transition-delay:.35s]"
          aria-label="Right menu"
        >
          <span
            class="cf-rmenu-on absolute right-[11px] size-10.5 rounded-[15px] bg-(--surface-chip) [transition:top_.45s_var(--spring),opacity_.2s] motion-reduce:transition-none [.cf-rmenu:not(.is-open)_&]:opacity-0"
            aria-hidden="true"
          ></span>
          <button data-part="details" type="button" data-v="info" aria-expanded="true" aria-label="Details">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 7h14M5 12h9M5 17h11"></path>
            </svg>
          </button>
          <button data-part="activity" type="button" data-v="log" aria-expanded="false" aria-label="Activity">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="7.500"></circle>
              <path d="M12 8v4l2.500 2"></path>
            </svg>
          </button>
          <button
            data-part="conversation"
            type="button"
            data-v="say"
            aria-expanded="false"
            aria-label="Conversation"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M5 6.500h14a1.500 1.500 0 0 1 1.500 1.500v7a1.500 1.500 0 0 1-1.500 1.500h-7L8 20v-3.500H5A1.500 1.500 0 0 1 3.500 15V8A1.500 1.500 0 0 1 5 6.500z"
              ></path>
            </svg>
            <u></u>
          </button>
          <button data-part="settings" type="button" data-v="set" aria-expanded="false" aria-label="Settings">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M4 8h9M17 8h3M4 16h3M11 16h9"></path>
              <circle cx="15" cy="8" r="2"></circle>
              <circle cx="9" cy="16" r="2"></circle>
            </svg>
          </button>
        </nav>
      </aside>
    </div>
  `,
})
export class RightMenu {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var m = query("#rm"),
        box = m.querySelector(".cf-rmenu-in"),
        on = m.querySelector(".cf-rmenu-on"),
        P = "https://okkernoot.dev/lib/media/photos/",
        E = "https://okkernoot.dev/lib/media/emoji3d/frosted/";
      var file = function (e, t, s) {
        return (
          '<button data-part=file class="cf-rfile flex items-center gap-3 w-full my-0 -mx-2 p-2 rounded-[16px] border-0 bg-transparent bg-none text-[13px]/[18px] text-left font-normal text-(--ink-muted) cursor-pointer [font-feature-settings:normal] [&&_img]:size-10 [&&_img]:object-contain [&_b]:text-[14px]/[19px] [&_b]:block [&_b]:font-medium [&_b]:text-(--ink-strong) [&_b]:[font-feature-settings:normal] hover:bg-(--surface-hover)" type="button"><img src="' +
          E +
          e +
          '.webp" alt=""><span><b>' +
          t +
          "</b>" +
          s +
          "</span></button>"
        );
      };
      var log = function (h, t, s) {
        return '<li><img src="' + P + "head-" + h + '.jpg" alt=""><span>' + t + "<small>" + s + "</small></span></li>";
      };
      var set = function (t, s, v) {
        return (
          '<label class="cf-rset flex items-center gap-3.5 py-[11px] px-0 text-[14px]/[20px] font-normal text-(--ink-strong) [font-feature-settings:normal] [&_small]:text-[12.5px]/[18px] [&_small]:block [&_small]:font-normal [&_small]:text-(--ink-muted) [&_small]:[font-feature-settings:normal] [&&>:last-child]:ml-auto"><span>' +
          t +
          "<small>" +
          s +
          '</small></span><button data-part=toggle class="cf-toggle relative flex-none w-8.5 h-5 rounded-(--radius-pill) border-0 bg-(--surface-chip) cursor-pointer [transition:background-color_var(--dur-base)_var(--ease-out)] shadow-none after:size-4 after:rounded-full after:absolute after:top-0.5 after:left-0.5 after:bg-(--ink-faint) after:shadow-[0_1px_3px_rgba(10,10,11,.2)] after:[transition:transform_var(--dur-base)_var(--ease-spring),width_var(--dur-fast)_var(--ease-out),background-color_var(--dur-fast)] aria-checked:shadow-none aria-checked:bg-(--action) focus-visible:outline-none [&&]:focus-visible:shadow-[0_0_0_1px_var(--ink-strong)] aria-checked:after:transform-[translateX(14px)] active:after:w-[21px] aria-checked:after:bg-(--on-accent) active:aria-checked:after:transform-[translateX(9px)]" type="button" role="switch" aria-checked="' +
          v +
          '" aria-label="' +
          t +
          '"></button></label>'
        );
      };
      var said = [
        ["", "The glass arrives on Tuesday. Can you be there at nine?"],
        ["me", "Nine works. I bring the lamps."],
        ["", "Perfect. The key is at the bakery."],
      ];
      var V = {
        info: function () {
          return (
            '<h3>Details</h3><dl class="cf-rkv grid grid-cols-[96px_1fr] gap-y-[11px] gap-x-2.5 m-0 text-[14px]/[20px] font-normal [font-feature-settings:normal] [&_dt]:text-(--ink-muted) [&_dd]:m-0 [&_dd]:gap-2 [&_dd]:flex [&_dd]:items-center [&_dd]:text-(--ink-strong) [&&&_dd_img]:size-5.5 [&_dd_img]:rounded-full [&&_dd_img]:object-cover [&_dd_i]:size-2 [&_dd_i]:rounded-full [&_dd_i]:bg-[#2f9e6a]"><dt>Status</dt><dd><i></i>In progress</dd><dt>With</dt><dd><img src="' +
            P +
            'head-sanne.jpg" alt="">Sanne Vos</dd><dt>Ready</dt><dd>March 6</dd><dt>Budget</dt><dd>$2,400</dd></dl><h4>Files</h4>' +
            file("blueprint", "Floor plan", "Updated yesterday") +
            file("color-swatches", "Colors", "Six samples") +
            file("receipt", "Quote for the glass", "$860")
          );
        },
        log: function () {
          return (
            '<h3>Activity</h3><ul class="cf-rlog grid gap-4.5 m-0 p-0 list-none [&_li]:text-[14px]/[20px] [&_li]:grid [&_li]:grid-cols-[34px_1fr] [&_li]:gap-y-0 [&_li]:gap-x-3 [&_li]:font-normal [&_li]:text-(--ink) [&_li]:[font-feature-settings:normal] [&&&_img]:size-8.5 [&&_img]:rounded-full [&&&_img]:object-cover [&_small]:text-[12.5px]/[18px] [&_small]:block [&_small]:font-normal [&_small]:text-(--ink-muted) [&_small]:[font-feature-settings:normal] [&_b]:font-medium [&_b]:text-(--ink-strong)">' +
            log("sanne", "<b>Sanne</b> moved the date to March 6", "Today, 10:24") +
            log("joris", "<b>Joris</b> added the floor plan", "Yesterday, 16:02") +
            log("lina", "<b>Lina</b> approved the colors", "Monday, 11:40") +
            log("sanne", "<b>Sanne</b> started the project", "February 3") +
            "</ul>"
          );
        },
        say: function () {
          return (
            '<h3>Conversation</h3><div class="cf-rsay grid gap-2.5 [&_p]:py-2.5 [&_p]:px-3.5 [&&_p]:m-0 [&_p]:rounded-t-[18px] [&_p]:rounded-br-[18px] [&_p]:rounded-bl-[6px] [&&_p]:text-[14px]/[20px] [&_p]:justify-self-start [&&_p]:max-w-59 [&_p]:bg-(--surface-chip) [&_p]:font-normal [&&_p]:text-(--ink) [&_p]:[font-feature-settings:normal] [&_form]:py-[5px] [&_form]:gap-1.5 [&_form]:rounded-full [&_form]:flex [&_form]:mt-2 [&_form]:pr-[5px] [&_form]:pl-4 [&_form]:bg-(--surface-raised) [&_form]:shadow-[0_8px_26px_-14px_rgba(10,10,11,.3)] [&_input]:border-0 [&_input]:text-[14px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:outline-none [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:[font-feature-settings:normal] [&_form_button]:size-8.5 [&_form_button]:rounded-full [&_form_button]:border-0 [&_form_button]:grid [&_form_button]:items-center [&_form_button]:justify-items-center [&_form_button]:bg-(--action) [&_form_button]:text-(--on-action) [&_form_button]:cursor-pointer [&_p.me]:rounded-t-[18px] [&_p.me]:rounded-br-[6px] [&_p.me]:rounded-bl-[18px] [&_p.me]:justify-self-end [&_p.me]:bg-(--action) [&&_p.me]:text-(--on-action)">' +
            said
              .map(function (x) {
                return '<p class="' + x[0] + '">' + x[1] + "</p>";
              })
              .join("") +
            '<form data-part=form><input data-part=message placeholder="Write to Sanne" aria-label="Write to Sanne"><button data-part=send type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 18V6M7 11l5-5 5 5"/></svg></button></form></div>'
          );
        },
        set: function () {
          return (
            "<h3>Settings</h3>" +
            set("Share with the client", "They see the plan and the photos", true) +
            set("Remind me", "Two days before the date", true) +
            set("Show in the portfolio", "After it is finished", false)
          );
        },
      };
      function show(k) {
        var open = !!k;
        m.classList.toggle("is-open", open);
        m.querySelectorAll("nav button").forEach(function (b) {
          var is = b.dataset.v === k;
          b.setAttribute("aria-expanded", is);
          if (is) {
            on.style.top = b.offsetTop + "px";
            var dot = b.querySelector("u");
            if (dot) dot.remove();
          }
        });
        box.parentNode.inert = !open;
        if (open) box.innerHTML = "<div>" + V[k]() + "</div>";
      }
      m.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        if (b.dataset.v) show(b.getAttribute("aria-expanded") === "true" ? "" : b.dataset.v);
        else if (b.getAttribute("role") === "switch") {
          e.preventDefault();
          b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true");
        }
      });
      m.addEventListener("submit", function (e) {
        e.preventDefault();
        var i = e.target.querySelector("input"),
          t = i.value.trim();
        if (!t) return;
        var d = document.createElement("i");
        d.textContent = t;
        said.push(["me", d.innerHTML]);
        show("say");
        box.querySelector("input").focus();
      });
      m.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          var o = m.querySelector('nav [aria-expanded="true"]');
          show("");
          if (o) o.focus();
        }
      });
      show(innerWidth < 760 ? "" : "info");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
