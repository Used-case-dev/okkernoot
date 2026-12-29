/* ChatStream from Okkernoot, https://okkernoot.dev/lib/#/c/ChatStream. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ChatStream.css");

const HTML = `
  <section class="x-cs2" id="x-cs2" aria-label="Chat">
    <div class="x-cs2__l" role="log" aria-live="off" aria-label="Messages" tabindex="0"></div>
    <span class="cf-sr" role="status"></span>
    <button class="x-cs2__n" data-part="to-newest" type="button">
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
`;

customElements.define("okk-chat-stream", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ChatStream";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var w = query("#x-cs2"), l = w.querySelector(".x-cs2__l"), n = w.querySelector(".x-cs2__n"), f = w.querySelector("form"), inp = f.querySelector("input"), go = f.querySelector("button"), sr = w.querySelector(".cf-sr"), follow = true, timer = 0, still = matchMedia("(prefers-reduced-motion: reduce)"), last = 0;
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
      function write(q) { put("x-cs2__u", q); follow = true; stick(); var words = [], i = 0, p; T.forEach(function (t) { t.split(" ").forEach(function (x, k) { words.push([x, !k]); }); }); sr.textContent = "Writing an answer"; clearInterval(timer); timer = repeat(function () { for (var k = 0; k < 2 && i < words.length; k++, i++) { if (words[i][1]) p = put("", ""); var s = document.createElement("i"); s.textContent = words[i][0] + " "; p.append(s); } stick(); if (i >= words.length) stop("The answer is done"); }, still.matches ? 20 : 70); button(); mark(); }
      n.onclick = function () { follow = true; l.scrollTo({ top: l.scrollHeight, behavior: timer || still.matches ? "auto" : "smooth" }); mark(); inp.focus({ preventScroll: true }); };
      inp.oninput = button; go.onclick = function (e) { if (!timer) return; e.preventDefault(); inp.focus(); stop("Stopped"); }; f.onsubmit = function (e) { e.preventDefault(); if (timer) return; var v = inp.value.trim(); if (!v) return; inp.value = ""; write(v); };
      put("x-cs2__u", "Hi, are you any good at bread?"); put("", "I have never eaten any, but I have read a lot about it. What would you like to bake?"); write("Sourdough. I have never done it.");
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
