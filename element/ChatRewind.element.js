/* ChatRewind from Okkernoot, https://okkernoot.dev/lib/#/c/ChatRewind. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ChatRewind.css");

const HTML = `
  <section class="x-cr" id="x-cr" aria-label="Chat">
    <ol></ol>
    <div class="x-cr__b" role="status">
      <div>
        <div>
          <span></span>
          <nav>
            <button data-part="stay" type="button">Stay here</button>
            <button data-part="go-back" type="button">Go back</button>
          </nav>
        </div>
      </div>
    </div>
    <form data-part="ask">
      <input data-part="question" aria-label="Your question" placeholder="Ask for a change" autocomplete="off">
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
`;

customElements.define("okk-chat-rewind", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ChatRewind";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-cr"), ol = w.querySelector("ol"), bar = w.querySelector(".x-cr__b"), say = bar.querySelector("span"), nav = bar.querySelectorAll("button"), f = w.querySelector("form"), inp = f.querySelector("input"), at = -1, undo = null, sent = false;
      /* f: the files a step changed. Going back puts exactly those files back, so count them for the person. */
      var L = [{ q: "Make a page for my bakery", a: "Done. It has your opening hours, today's bread and a map.", f: ["index.html", "style.css", "map.js"] }, { q: "Bigger photo at the top", a: "The bread now fills the first screen. I moved the hours just below it.", f: ["index.html", "style.css"] }, { q: "Make everything blue", a: "It's all blue now, including the bread. That may not be what you meant.", f: ["style.css", "bread.jpg"] }], BACK = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5v5h5"/><path d="M4.600 10A8 8 0 1 1 4 13.500"/></svg>';
      function draw() { ol.replaceChildren.apply(ol, L.map(function (s, i) { var li = document.createElement("li"); li.innerHTML = '<div class="x-cr__q"><button data-part="rewind" type="button" data-tip="Back to before this">' + BACK + '</button><p></p></div><p class="x-cr__a"></p><div class="x-cr__c"></div>'; var b = li.querySelector("button"); b.setAttribute("aria-label", "Go back to before: " + s.q); b.onclick = function () { pick(i); }; li.querySelector(".x-cr__q p").textContent = s.q; li.querySelector(".x-cr__a").textContent = s.a; var c = li.querySelector(".x-cr__c"); if (s.f.length) { c.append("Changed"); s.f.forEach(function (n) { var x = document.createElement("b"); x.textContent = n; c.append(x); }); } return li; })); }
      function pick(i) { at = i; [].forEach.call(ol.children, function (li, n) { li.classList.toggle("is-off", i > -1 && n >= i); }); bar.classList.toggle("on", i > -1); if (i < 0) return; var n = L.length - i, set = {}; L.slice(i).forEach(function (s) { s.f.forEach(function (x) { set[x] = 1; }); }); var k = Object.keys(set).length; say.innerHTML = "<b></b><span></span>"; say.firstChild.textContent = n === 1 ? "The last step goes away" : "The last " + n + " steps go away"; say.lastChild.textContent = !k ? "No files change" : k === 1 ? "One file goes back to how it was" : k + " files go back to how they were"; nav[1].focus({ preventScroll: true }); }
      nav[0].onclick = function () { var i = at; pick(-1); ol.children[i].querySelector("button").focus(); };
      nav[1].onclick = function () { var old = L.slice(), draft = inp.value, q = L[at].q, back; L = L.slice(0, at); ContentFirst.smooth(function () { draw(); pick(-1); }); inp.value = q; f.lastChild.disabled = false; inp.focus(); inp.select(); back = L; ContentFirst.toast("You're back at that moment", "Undo", function () { if (L !== back || sent) return; L = old; draw(); inp.value = draft; inp.oninput(); inp.focus(); }); undo = query(".cf-toaster .cf-toast:last-child"); sent = false; };
      w.addEventListener("keydown", function (e) { if (e.key === "Escape" && at > -1) nav[0].click(); });
      inp.oninput = function () { f.lastChild.disabled = !inp.value.trim(); }; f.onsubmit = function (e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; pick(-1); /* Something new was asked, so there is nothing to undo any more. */ sent = true; if (undo) { undo.remove(); undo = null; } L.push({ q: v, a: "This is a sample, so nothing changed. Connect your own model here.", f: [] }); draw(); inp.value = ""; f.lastChild.disabled = true; };
      draw();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
