// @ts-nocheck
/* SettingsLayout from Okkernoot, https://okkernoot.dev/lib/#/c/SettingsLayout. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-settings-layout",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "SettingsLayout" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div
      class="x-se grid grid-cols-[190px_minmax(0,1fr)] gap-14 w-full max-w-215 min-h-140 my-0 mx-auto py-10 px-7 text-[14.5px]/[21px] font-normal text-(--ink-muted) [font-feature-settings:normal] max-[760px]:py-6 max-[760px]:px-4.5 max-[760px]:gap-6 max-[760px]:grid-cols-[minmax(0,1fr)] max-[760px]:[align-content:start] [&_h2]:mx-0 [&_h2]:text-[32px]/[40px] [&_h2]:mt-0 [&_h2]:mb-6 [&_h2]:font-normal [&_h2]:tracking-[-.05em] [&_h2]:text-(--ink-strong) [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px] motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
      id="x-se"
    >
      <nav
        class="relative grid [align-content:start] max-[760px]:py-0 max-[760px]:px-4.5 max-[760px]:my-0 max-[760px]:-mx-4.5 max-[760px]:gap-0.5 max-[760px]:flex max-[760px]:overflow-x-auto max-[760px]:[scrollbar-width:none] [&_button]:py-0 [&_button]:px-3.5 [&_button]:border-0 [&_button]:text-[15px]/[22px] [&_button]:relative [&_button]:h-10.5 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:tracking-[-.012em] [&_button]:text-(--ink-muted) [&_button]:text-left [&_button]:cursor-pointer [&_button]:transition-[color] [&_button]:duration-250 [&_button]:ease-[ease] max-[760px]:[&&_button]:rounded-[14px] max-[760px]:[&_button]:flex-none [&_[aria-current]]:text-(--ink-strong) max-[760px]:[&&_[aria-current]]:bg-(--surface-chip) [&_button:hover]:text-(--ink-strong)"
        aria-label="Settings"
        style="--at:0"
      >
        <i
          class="absolute left-0 top-0 w-full h-10.5 rounded-[14px] bg-(--surface-chip) transform-[translateY(calc(var(--at)_*_42px))] transition-[transform] duration-500 ease-(--spring) max-[760px]:hidden"
        ></i>
      </nav>
      <div>
        <div class="b"></div>
        <div
          class="x-se-o h-5.5 mt-5.5 opacity-0 transition-opacity duration-300 ease-[ease] [&.on]:opacity-100"
          role="status"
        >Saved</div>
      </div>
    </div>
  `,
})
export class SettingsLayout {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-se"), n = w.querySelector("nav"), b = w.querySelector(".b"), o = w.querySelector(".x-se-o"), t, V = {};
      function row(l, s, c) { return '<div class="x-se-r grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 min-h-17 [&_b]:text-[15.5px]/[22px] [&_b]:block [&_b]:font-medium [&_b]:tracking-[-.014em] [&_b]:text-(--ink-strong) max-[760px]:[&:has(input)]:py-2 max-[760px]:[&:has(input)]:px-0 max-[760px]:[&:has(input)]:gap-2 max-[760px]:[&:has(input)]:grid-cols-[minmax(0,1fr)] [&:has(.x-se-f)]:min-h-24 [&_input[type=text]]:py-0 [&_input[type=text]]:px-4 [&_input[type=text]]:rounded-[15px] [&_input[type=text]]:border-0 [&_input[type=text]]:text-[15px]/[22px] [&_input[type=text]]:w-62.5 [&_input[type=text]]:h-11 [&_input[type=text]]:outline-none [&_input[type=text]]:bg-(--surface-chip) [&_input[type=text]]:font-normal [&_input[type=text]]:text-(--ink-strong) [&_input[type=text]]:transition-[background-color] [&_input[type=text]]:duration-200 [&_input[type=text]]:ease-[ease] [&_input[type=email]]:py-0 [&_input[type=email]]:px-4 [&_input[type=email]]:rounded-[15px] [&_input[type=email]]:border-0 [&_input[type=email]]:text-[15px]/[22px] [&_input[type=email]]:w-62.5 [&_input[type=email]]:h-11 [&_input[type=email]]:outline-none [&_input[type=email]]:bg-(--surface-chip) [&_input[type=email]]:font-normal [&_input[type=email]]:text-(--ink-strong) [&_input[type=email]]:transition-[background-color] [&_input[type=email]]:duration-200 [&_input[type=email]]:ease-[ease] [&_input:hover]:bg-(--surface-hover)! [&_input:focus]:bg-(--surface-hover)! max-[760px]:[&_input[type]]:w-full!"><span><b>' + l + "</b>" + (s || "") + "</span>" + c + "</div>"; } function sw(k, d) { return '<button data-part=switch class="x-se-k relative w-12.5 h-7.5 p-0 rounded-[15px] border-0 bg-(--surface-hover) cursor-pointer transition-[background-color] duration-300 ease-[ease] before:size-6 before:rounded-[12px] before:absolute before:left-[3px] before:top-[3px] before:bg-white before:shadow-[0_1px_4px_rgba(10,10,11,.2)] before:[transition:transform_.55s_var(--spring),width_.25s] aria-checked:bg-(--action) active:before:w-7.5 aria-checked:before:transform-[translateX(20px)] active:aria-checked:before:transform-[translateX(14px)] [[data-theme=dark]_&[aria-checked=true]]:before:bg-[#111113]" type="button" role="switch" data-k="' + k + '" aria-label="' + k + '" aria-checked="' + (V[k] === undefined ? d : V[k]) + '"></button>'; } function inp(k, d, y) { return '<input data-part=field type="' + (y || "text") + '" data-k="' + k + '" aria-label="' + k + '" value="' + (V[k] === undefined ? d : V[k]).replace(/"/g, "&quot;") + '">'; } function seg(k, L, d) { var v = V[k] === undefined ? d : V[k]; return '<div class="x-se-g flex gap-0.5 p-1 rounded-[15px] bg-(--surface-chip) [&_button]:py-0 [&&_button]:px-[15px] [&_button]:rounded-[11px] [&_button]:border-0 [&&_button]:text-[14.5px]/[20px] [&&_button]:h-9 [&_button]:bg-transparent [&_button]:bg-none [&_button]:font-medium [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&&_button]:transition-[background-color,color] [&&_button]:duration-250 [&&_button]:ease-[ease] [&_[aria-pressed=true]]:bg-(--surface-raised) [&_[aria-pressed=true]]:text-(--ink-strong) [&_[aria-pressed=true]]:shadow-[0_1px_3px_rgba(10,10,11,.1)]" role="group" aria-label="' + k + '" data-k="' + k + '">' + L.map(function (x) { return '<button data-part=choice type="button" aria-pressed="' + (x === v) + '">' + x + "</button>"; }).join("") + "</div>"; }
      var S = [["You", function () { return row("Your photo", "", '<button data-part=pick-another-photo class="x-se-f relative size-19 p-0 overflow-hidden rounded-[26px] border-0 bg-transparent bg-none cursor-pointer [&_img]:size-full [&_img]:object-cover [&_img]:block [&_img]:transition-[scale] [&_img]:duration-600 [&_img]:ease-(--spring) [&_svg]:m-auto [&_svg]:inset-0 [&_svg]:size-6 [&_svg]:absolute [&_svg]:text-white [&_svg]:opacity-0 [&_svg]:transition-opacity [&_svg]:duration-250 [&_svg]:ease-[ease] after:inset-0 after:absolute after:bg-[rgba(10,10,11,.36)] after:opacity-0 after:transition-opacity after:duration-250 after:ease-[ease] [&_svg]:z-1 [&:hover_img]:scale-108 hover:after:opacity-100 [&:hover_svg]:opacity-100" type="button" aria-label="Pick another photo"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9a2.500 2.500 0 0 1 2.500-2.500h1.300L9.300 4.500h5.400l1.500 2h1.300A2.500 2.500 0 0 1 20 9v7.500a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 16.500Z"/><circle cx="12" cy="12.700" r="3.300"/></svg></button>') + row("Name", "", inp("Name", "Emma Hall")) + row("Mail", "Your bills go here too", inp("Mail", "emma@harborbakery.com", "email")) + row("Show when you are there", "Only to the people you work with", sw("There", true)); }], ["Messages", function () { return row("New order", "", sw("New order", true)) + row("Somebody writes", "", sw("Somebody writes", true)) + row("Ideas from us", "Once a month at most", sw("Ideas", false)) + row("Quiet hours", "Nothing between these times", seg("Quiet", ["Never", "8 to 7", "Weekend"], "8 to 7")); }], ["Look", function () { return row("Light or dark", "", seg("Light", ["Light", "Dark", "Like my computer"], "Like my computer")) + row("Text", "", seg("Text", ["Small", "Normal", "Large"], "Normal")) + row("Less movement", "Things appear without sliding", sw("Less movement", false)); }], ["Plan", function () { return row("With a few", "$24 a month, the next bill comes on January 4", '<button data-part=change class="relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none [&&]:active:[transition-duration:.09s] [&.is-busy]:text-transparent!" style="height:42px;border-radius:14px" type="button">Change</button>') + row("Paid with", "Visa ending in 4417", '<button data-part=other-card class="relative inline-flex items-center justify-center gap-[9px] h-11.5 py-0 px-5.5 rounded-full border-0 bg-(--surface-chip) text-[15px]/[20px] font-medium text-(--ink-strong) whitespace-nowrap cursor-pointer [transition:background-color_.2s,color_.2s,box-shadow_.2s,opacity_.2s,scale_.4s_var(--spring)] active:scale-97 hover:bg-(--surface-hover) disabled:opacity-35 disabled:cursor-not-allowed [&.is-busy]:pointer-events-none [&&]:active:[transition-duration:.09s] [&.is-busy]:text-transparent!" style="height:42px;border-radius:14px" type="button">Other card</button>') + row("Bills by mail", "", sw("Bills", true)); }]];
      S.forEach(function (s, i) { var k = document.createElement("button"); k.dataset.part = "section"; k.type = "button"; k.textContent = s[0]; k.onclick = function () { go(i); }; n.append(k); });
      function go(i) { n.style.setProperty("--at", i); [].forEach.call(n.querySelectorAll("button"), function (k, x) { x === i ? k.setAttribute("aria-current", "page") : k.removeAttribute("aria-current"); }); b.innerHTML = '<div class="x-se-c animate-[x-se-in_.5s_var(--ease-out)]"><h2>' + S[i][0] + "</h2>" + S[i][1]() + "</div>"; }
      /* There is no save button: every change is kept at once and says so. */
      function saved() { o.classList.add("on"); clearTimeout(t); t = setTimeout(function () { o.classList.remove("on"); }, 1500); }
      b.onclick = function (e) { var k = e.target.closest(".x-se-k"), g = e.target.closest(".x-se-g button"); if (k) { V[k.dataset.k] = k.getAttribute("aria-checked") !== "true"; k.setAttribute("aria-checked", V[k.dataset.k]); saved(); } if (g) { V[g.parentElement.dataset.k] = g.textContent; [].forEach.call(g.parentElement.children, function (x) { x.setAttribute("aria-pressed", x === g); }); saved(); } }; b.onchange = function (e) { if (e.target.dataset.k) { V[e.target.dataset.k] = e.target.value; saved(); } }; go(0);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
