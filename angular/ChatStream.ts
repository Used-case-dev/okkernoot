// @ts-nocheck
/* ChatStream from Okkernoot, https://okkernoot.dev/lib/#/c/ChatStream. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-chat-stream",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "ChatStream" },
  styleUrls: ["./okkernoot.css", "./ChatStream.css"],
  template: `
    <section
      class="x-cs2 relative flex flex-col w-full max-w-160 h-[min(620px,100vh)] my-0 mx-auto text-[16px]/[28px] font-normal text-(--ink) [font-feature-settings:normal] [&_p]:mx-0 [&_p]:mt-0 [&_p]:mb-3 [&_p]:text-pretty [&_i]:not-italic [&_i]:animate-[x-cs2_.6s_both] [&_form]:py-1.5 [&_form]:mx-4 [&_form]:gap-2 [&_form]:rounded-[32px] [&_form]:flex [&_form]:items-center [&_form]:mt-0 [&_form]:mb-4 [&_form]:pr-1.5 [&_form]:pl-5 [&_form]:bg-(--surface-chip) [&_input]:p-0 [&_input]:border-0 [&_input]:text-[16px]/[24px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-11 [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:placeholder:text-(--ink-muted) [&_form_button]:size-11 [&_form_button]:rounded-full [&_form_button]:border-0 [&_form_button]:grid [&_form_button]:items-center [&_form_button]:justify-items-center [&_form_button]:bg-(--action) [&_form_button]:text-(--on-action) [&_form_button]:cursor-pointer [&_form:focus-within]:bg-(--surface-raised) [&_form:focus-within]:shadow-[0_0_0_1px_var(--ink-strong)] [&_input:focus]:outline-none [&_button:focus-visible]:[outline:1px_solid_var(--ink-strong)] [&&_button:focus-visible]:[outline-offset:2px] [&_form_button:active]:scale-97 [&_form_button:disabled]:opacity-30 [&_form_button:disabled]:cursor-default [&:has(.x-cs2-l:focus-visible)]:before:inset-x-1.5 [&:has(.x-cs2-l:focus-visible)]:before:rounded-[24px] [&:has(.x-cs2-l:focus-visible)]:before:absolute [&:has(.x-cs2-l:focus-visible)]:before:top-1.5 [&:has(.x-cs2-l:focus-visible)]:before:bottom-19.5 [&:has(.x-cs2-l:focus-visible)]:before:shadow-[0_0_0_1px_var(--ink-strong)] [&:has(.x-cs2-l:focus-visible)]:before:pointer-events-none motion-reduce:[&_*]:transition-none! motion-reduce:[&_*]:animate-none!"
      id="x-cs2"
      aria-label="Chat"
    >
      <div
        class="x-cs2-l flex-1 min-h-0 px-6 pt-8 pb-5 overflow-y-auto [overscroll-behavior:contain] [overflow-anchor:none] [-webkit-mask:linear-gradient(transparent,#000_28px,#000_calc(100%_-_28px),transparent)] [mask:linear-gradient(transparent,#000_28px,#000_calc(100%_-_28px),transparent)] focus-visible:outline-none"
        role="log"
        aria-live="off"
        aria-label="Messages"
        tabindex="0"
      ></div>
      <span
        class="cf-sr absolute size-px overflow-hidden whitespace-nowrap [clip:rect(0_0_0_0)] [clip-path:inset(50%)]"
        role="status"
      ></span>
      <button
        class="x-cs2-n absolute left-1/2 bottom-21 flex items-center gap-2 h-10 py-0 pr-4 pl-3 rounded-full border-0 bg-[#0d0d0d] text-[14px]/[20px] font-medium text-white shadow-(--shadow-high) cursor-pointer opacity-0 invisible transform-[translate(-50%,14px)] [transition:opacity_.25s,transform_.5s_var(--spring),visibility_.5s] [&_svg]:size-4.5 [&.on]:opacity-100 [&.on]:visible [&.on]:transform-[translate(-50%,0)] [[data-theme=dark]_&]:bg-white [[data-theme=dark]_&]:text-[#0d0d0d]"
        data-part="to-newest"
        type="button"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M6 13l6 6 6-6"></path>
        </svg>
        <span></span>
      </button>
      <form data-part="ask">
        <input data-part="question" aria-label="Your question" placeholder="Ask something" autocomplete="off">
        <button data-part="send" type="submit"></button>
      </form>
    </section>
  `,
})
export class ChatStream {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, repeat }) => {
      var w = query("#x-cs2"), l = w.querySelector(".x-cs2-l"), n = w.querySelector(".x-cs2-n"), f = w.querySelector("form"), inp = f.querySelector("input"), go = f.querySelector("button"), sr = w.querySelector(".cf-sr"), follow = true, timer = 0, still = matchMedia("(prefers-reduced-motion: reduce)"), last = 0;
      var UP = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>', STOP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.500"/></svg>';
      var T = ["Start with the flour. Put 500 grams in a large bowl and make a hole in the middle.", "Stir 100 grams of starter into 350 grams of lukewarm water. It should smell a little sour and look like thin yogurt.", "Pour that into the hole and mix with one hand until no dry flour is left. It looks messy now, and that is fine. Cover it and leave it alone for half an hour.", "Now add 10 grams of salt with a splash of water. Fold the dough from the outside to the middle, eight times. Wait half an hour and do it again. After four rounds it feels like an earlobe.", "Let it rise on the counter until it is half as big again. In a warm kitchen that takes four hours, in January it can take seven.", "Shape a ball, put it in a basket with rice flour and leave it in the fridge for the night.", "In the morning, heat the oven to 250 degrees with a heavy pan inside. Cut the bread once, quickly, and bake it for 25 minutes with the lid on and 20 without.", "Then the hardest part: wait an hour before you cut it. Inside, it is still baking."];
      function put(cls, t) { var p = document.createElement("p"); if (cls) p.className = cls; p.textContent = t; l.append(p); return p; }
      function end() { return l.scrollHeight - l.clientHeight - l.scrollTop; } function stick() { if (follow) l.scrollTop = l.scrollHeight; }
      /* Somebody who scrolls up is reading. From then on the page stays put, until they are at the bottom again. */
      l.addEventListener("scroll", function () { var up = l.scrollTop < last - 1; last = l.scrollTop; if (up && end() > 24) follow = false; else if (end() < 24) follow = true; mark(); }, { passive: true });
      function mark() { n.classList.toggle("on", !follow); n.lastChild.textContent = timer ? "Still writing" : "Go to newest"; n.setAttribute("aria-label", "Go to the newest message"); }
      /* While it writes, the button stops it. Enter does nothing then, so a question you are typing stays. */
      function button() { go.type = timer ? "button" : "submit"; go.innerHTML = timer ? STOP : UP; go.setAttribute("aria-label", timer ? "Stop writing" : "Send"); go.dataset.tip = timer ? "Stop" : "Send"; go.dataset.tipAlign = "end"; go.disabled = !timer && !inp.value.trim(); }
      function stop(text) { clearInterval(timer); timer = 0; sr.textContent = text || ""; button(); mark(); }
      function write(q) { put("x-cs2-u w-fit max-w-[78%] mt-3! mr-0! mb-5! ml-auto! py-2 px-4 rounded-t-[24px] rounded-br-[4px] rounded-bl-[24px] bg-(--surface-chip) leading-[24px] text-(--ink-strong)", q); follow = true; stick(); var words = [], i = 0, p; T.forEach(function (t) { t.split(" ").forEach(function (x, k) { words.push([x, !k]); }); }); sr.textContent = "Writing an answer"; clearInterval(timer); timer = repeat(function () { for (var k = 0; k < 2 && i < words.length; k++, i++) { if (words[i][1]) p = put("", ""); var s = document.createElement("i"); s.textContent = words[i][0] + " "; p.append(s); } stick(); if (i >= words.length) stop("The answer is done"); }, still.matches ? 20 : 70); button(); mark(); }
      n.onclick = function () { follow = true; l.scrollTo({ top: l.scrollHeight, behavior: timer || still.matches ? "auto" : "smooth" }); mark(); inp.focus({ preventScroll: true }); };
      inp.oninput = button; go.onclick = function (e) { if (!timer) return; e.preventDefault(); inp.focus(); stop("Stopped"); }; f.onsubmit = function (e) { e.preventDefault(); if (timer) return; var v = inp.value.trim(); if (!v) return; inp.value = ""; write(v); };
      put("x-cs2-u w-fit max-w-[78%] mt-3! mr-0! mb-5! ml-auto! py-2 px-4 rounded-t-[24px] rounded-br-[4px] rounded-bl-[24px] bg-(--surface-chip) leading-[24px] text-(--ink-strong)", "Hi, are you any good at bread?"); put("", "I have never eaten any, but I have read a lot about it. What would you like to bake?"); write("Sourdough. I have never done it.");
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
