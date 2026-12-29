/* FloatingCall from Okkernoot, https://okkernoot.dev/lib/#/c/FloatingCall. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "FloatingCall.css");

const HTML = `
  <div class="x-fcp">
    <h1>A morning with Willem</h1>
    <p>At six the first bread goes in the van. Willem has the round for today on his phone, forty-six addresses, and knows that he is home before noon.</p>
    <p>That was different last year. Then he had a list, a pen and a feeling for traffic, and the last customer got his bread at three.</p>
    <img src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt="Bread and croissants on a wooden board">
    <p>The difference is in the first hour. The addresses that lie next to each other now also stand next to each other in the list, and nobody has to sit down for it.</p>
    <p>At half past eleven the last bell rings. The door is already open, because the message came ten minutes ago.</p>
    <footer data-call-end><a href="#start" data-part="plan-a-round">Plan a round</a></footer>
  </div>
  <div class="x-fc" id="fc" role="region" aria-label="Start"><span><span>Ready in a quarter of an hour</span></span><a class="pill k" href="#start" data-part="plan-a-round">Plan a round</a><a class="pill" href="#talk" data-part="talk-to-us">Talk to us</a></div>
`;

customElements.define("okk-floating-call", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "FloatingCall";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, queryAll, onPage }) => {
      /* It comes when the button on top of the page is out of sight, and goes when another button to start or the footer is in view.
         Put data-call on the button on top and data-call-end on what comes at the end. */
      (function () {
        var bar = query("#fc"), first = query("[data-call]"), ends = [].slice.call(queryAll("[data-call-end]")), on = new Set(), past = !first;
        function show() { bar.classList.toggle("is-on", past && !on.size); var d = document.documentElement; bar.classList.toggle("is-end", (d.scrollTop + innerHeight) / d.scrollHeight > .55); }
        if (first) new IntersectionObserver(function (e) { past = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; show(); }).observe(first); var o = new IntersectionObserver(function (e) { e.forEach(function (x) { on[x.isIntersecting ? "add" : "delete"](x.target); }); show(); }); ends.forEach(function (x) { o.observe(x); }); onPage(window, "scroll", show, { passive: true }); show();
      })();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
