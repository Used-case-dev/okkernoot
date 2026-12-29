// @ts-nocheck
/* ChatRewind from Okkernoot, https://okkernoot.dev/lib/#/c/ChatRewind. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-chat-rewind",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ChatRewind" },
  styleUrls: ["./okkernoot.css", "./ChatRewind.css"],
  template: `
    <section
      class="x-cr w-full max-w-160 my-0 mx-auto px-6 pt-12 pb-10 text-[16px]/[24px] font-normal font-(family-name:--font-sans) text-(--ink) [font-feature-settings:normal] max-[480px]:px-4 max-[480px]:pt-8 max-[480px]:pb-6 [&_ol]:p-0 [&_ol]:m-0 [&_ol]:list-none [&_li]:px-0 [&_li]:relative [&_li]:pt-0 [&_li]:pb-6 [&_li]:transition-opacity [&_li]:duration-400 [&_li]:ease-[ease] [&_form]:py-1.5 [&_form]:gap-2 [&_form]:rounded-[32px] [&_form]:flex [&_form]:items-center [&_form]:mt-2 [&_form]:pr-1.5 [&_form]:pl-5 [&_form]:bg-(--surface-chip) [&_input]:p-0 [&_input]:border-0 [&_input]:text-[16px]/[24px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-11 [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:font-(family-name:--font-sans) [&_input]:text-(--ink-strong) [&_input]:placeholder:text-(--ink-muted) [&&_form_button]:size-11 [&_form_button]:rounded-full [&_form_button]:border-0 [&_form_button]:grid [&_form_button]:items-center [&_form_button]:justify-items-center [&&_form_button]:bg-(--action) [&&_form_button]:text-(--on-action) [&_form_button]:cursor-pointer [&_li.is-off]:opacity-62 [&_form:focus-within]:bg-(--surface-raised) [&_form:focus-within]:shadow-[0_0_0_1px_var(--ink-strong)] [&_input:focus]:outline-none [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px] [&&_form_button:disabled]:opacity-30 [&_form_button:disabled]:cursor-default motion-reduce:[&_*]:transition-none!"
      id="x-cr"
      aria-label="Chat"
    >
      <ol></ol>
      <div
        class="x-cr-b sticky bottom-4 grid grid-rows-[0fr] opacity-0 invisible [transition:grid-template-rows_.5s_var(--spring),opacity_.25s,visibility_.5s] [&>div]:overflow-hidden [&_b]:block [&&_b]:font-medium [&&_b]:text-white [&>div>div]:py-3 [&>div>div]:rounded-[24px] [&>div>div]:text-[16px]/[24px] [&>div>div]:flex [&>div>div]:flex-wrap [&>div>div]:items-center [&>div>div]:justify-between [&>div>div]:gap-y-2 [&>div>div]:gap-x-4 [&>div>div]:pr-3 [&>div>div]:pl-5 [&>div>div]:bg-[#0d0d0d] [&>div>div]:text-[#c9c9d1] [&_span_span]:block [&_nav_button]:py-0 [&_nav_button]:px-5 [&_nav_button]:rounded-full [&_nav_button]:border-0 [&_nav_button]:text-[16px]/[20px] [&_nav_button]:h-11 [&_nav_button]:bg-[#2c2c31] [&_nav_button]:font-medium [&_nav_button]:font-(family-name:--font-sans) [&_nav_button]:text-white [&_nav_button]:cursor-pointer max-[480px]:[&_nav_button]:flex-1 [&.on]:grid-rows-[1fr] [&.on]:opacity-100 [&.on]:visible [&.on]:[transition:grid-template-rows_.5s_var(--spring),opacity_.25s,visibility_0s] [&&_button:focus-visible]:[outline-color:#fff] [&&&_button:focus-visible]:[outline-offset:-5px] [[data-theme=dark]_&>div>div]:bg-[#2b2b31] [&&_nav_button:last-child]:bg-white [&&_nav_button:last-child]:text-[#0d0d0d] [&_nav_button:hover]:opacity-86 [[data-theme=dark]_&_nav_button:first-child]:bg-[#44444c]"
        role="status"
      >
        <div>
          <div>
            <span></span>
            <nav class="flex gap-1.5 max-[480px]:flex-1">
              <button data-part="stay" type="button">Stay here</button>
              <button data-part="go-back" type="button">Go back</button>
            </nav>
          </div>
        </div>
      </div>
      <form data-part="ask">
        <input
          data-part="question"
          aria-label="Your question"
          placeholder="Ask for a change"
          autocomplete="off"
        >
        <button data-part="send" type="submit" aria-label="Send" data-tip="Send" data-tip-align="end" disabled>
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 19V5M6 11l6-6 6 6"></path>
          </svg>
        </button>
      </form>
    </section>
  `,
})
export class ChatRewind {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query }) => {
      var w = query("#x-cr"), ol = w.querySelector("ol"), bar = w.querySelector(".x-cr-b"), say = bar.querySelector("span"), nav = bar.querySelectorAll("button"), f = w.querySelector("form"), inp = f.querySelector("input"), at = -1, undo = null, sent = false;
      /* f: the files a step changed. Going back puts exactly those files back, so count them for the person. */
      var L = [{ q: "Make a page for my bakery", a: "Done. It has your opening hours, today's bread and a map.", f: ["index.html", "style.css", "map.js"] }, { q: "Bigger photo at the top", a: "The bread now fills the first screen. I moved the hours just below it.", f: ["index.html", "style.css"] }, { q: "Make everything blue", a: "It's all blue now, including the bread. That may not be what you meant.", f: ["style.css", "bread.jpg"] }], BACK = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5v5h5"/><path d="M4.600 10A8 8 0 1 1 4 13.500"/></svg>';
      function draw() { ol.replaceChildren.apply(ol, L.map(function (s, i) { var li = document.createElement("li"); li.innerHTML = '<div class="x-cr-q flex items-center justify-end gap-2 mb-3 [&_p]:py-2 [&_p]:px-4 [&_p]:m-0 [&_p]:rounded-t-[24px] [&_p]:rounded-br-[4px] [&_p]:rounded-bl-[24px] [&_p]:max-w-[78%] [&_p]:bg-(--surface-chip) [&_p]:text-(--ink-strong) [&_p]:text-pretty [&_button]:size-9 [&_button]:rounded-full [&_button]:border-0 [&_button]:grid [&_button]:items-center [&_button]:justify-items-center [&_button]:flex-none [&_button]:bg-transparent [&_button]:bg-none [&_button]:text-(--ink-muted) [&_button]:cursor-pointer [&_button]:[transition:background-color_.2s,color_.2s,scale_.3s_var(--spring)] [&_button:active]:scale-97 [&&_button:hover]:bg-(--surface-chip) [&&_button:hover]:text-(--ink-strong)"><button data-part="rewind" type="button" data-tip="Back to before this">' + BACK + '</button><p></p></div><p class="x-cr-a max-w-130 m-0 text-pretty"></p><div class="x-cr-c flex flex-wrap gap-y-1 gap-x-3 mt-2 text-[14px]/[20px] text-(--ink-muted) [&_b]:text-[14px]/[20px] [&_b]:font-normal [&_b]:font-(family-name:--font-mono) [&_b]:text-(--ink)"></div>'; var b = li.querySelector("button"); b.setAttribute("aria-label", "Go back to before: " + s.q); b.onclick = function () { pick(i); }; li.querySelector(".x-cr-q p").textContent = s.q; li.querySelector(".x-cr-a").textContent = s.a; var c = li.querySelector(".x-cr-c"); if (s.f.length) { c.append("Changed"); s.f.forEach(function (n) { var x = document.createElement("b"); x.textContent = n; c.append(x); }); } return li; })); }
      function pick(i) { at = i; [].forEach.call(ol.children, function (li, n) { li.classList.toggle("is-off", i > -1 && n >= i); }); bar.classList.toggle("on", i > -1); if (i < 0) return; var n = L.length - i, set = {}; L.slice(i).forEach(function (s) { s.f.forEach(function (x) { set[x] = 1; }); }); var k = Object.keys(set).length; say.innerHTML = "<b></b><span></span>"; say.firstChild.textContent = n === 1 ? "The last step goes away" : "The last " + n + " steps go away"; say.lastChild.textContent = !k ? "No files change" : k === 1 ? "One file goes back to how it was" : k + " files go back to how they were"; nav[1].focus({ preventScroll: true }); }
      nav[0].onclick = function () { var i = at; pick(-1); ol.children[i].querySelector("button").focus(); };
      nav[1].onclick = function () { var old = L.slice(), draft = inp.value, q = L[at].q, back; L = L.slice(0, at); ContentFirst.smooth(function () { draw(); pick(-1); }); inp.value = q; f.lastChild.disabled = false; inp.focus(); inp.select(); back = L; ContentFirst.toast("You're back at that moment", "Undo", function () { if (L !== back || sent) return; L = old; draw(); inp.value = draft; inp.oninput(); inp.focus(); }); undo = query(".cf-toaster .cf-toast:last-child"); sent = false; };
      w.addEventListener("keydown", function (e) { if (e.key === "Escape" && at > -1) nav[0].click(); });
      inp.oninput = function () { f.lastChild.disabled = !inp.value.trim(); }; f.onsubmit = function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; pick(-1); /* Something new was asked, so there is nothing to undo any more. */ sent = true; if (undo) { undo.remove(); undo = null; } L.push({ q: v, a: "This is a sample, so nothing changed. Connect your own model here.", f: [] }); draw(); inp.value = ""; f.lastChild.disabled = true; };
      draw();
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
