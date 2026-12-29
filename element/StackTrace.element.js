/* StackTrace from Okkernoot, https://okkernoot.dev/lib/#/c/StackTrace. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "StackTrace.css");

const HTML = `
  <section class="x-st" id="x-st">
    <h2>We couldn't work out the total</h2>
    <p class="x-st__m">TypeError: Cannot read properties of undefined (reading 'price')</p>
    <div class="x-st__a">
      <button data-part="copy-for-ai" type="button">Copy for your AI</button>
      <button data-part="copy-trace" type="button">Copy the trace</button>
    </div>
    <div class="x-st__l"></div>
  </section>
`;

customElements.define("okk-stack-trace", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "StackTrace";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-st"), l = w.querySelector(".x-st__l"), b = w.querySelectorAll(".x-st__a button"), title = w.querySelector("h2").textContent, msg = w.querySelector(".x-st__m").textContent;
      /* Put frames of your own code in with their lines, and pack frames from node_modules in one group. */
      var F = [{ fn: "total", at: "src/bag/total.ts:14", l: 12, hit: 14, code: ["export function total(lines: Line[]) {", "  return lines.reduce((sum, line) => {", "    return sum + line.product.price * line.count", "  }, 0)", "}"] }, { fn: "PayPage", at: "src/pages/pay.tsx:31", l: 29, hit: 31, code: ["export function PayPage() {", "  const bag = useBag()", "  const amount = total(bag.lines)", "", "  return <Pay amount={amount} />"] }, { lib: "react-dom", n: ["renderWithHooks  react-dom.js:15486", "updateFunctionComponent  react-dom.js:19612", "beginWork  react-dom.js:21635", "performUnitOfWork  react-dom.js:27426"] }, { fn: "openPay", at: "src/bag/bag.tsx:58", l: 56, hit: 58, code: ["async function openPay() {", "  await save(bag)", "  router.push(\"/pay\")", "}"] }];
      F.forEach(function (f, i) { var d = document.createElement("details"), s = document.createElement("summary"), n = document.createElement("b"), a = document.createElement("span"); s.dataset.part = f.lib ? "library-frames" : "frame"; if (f.lib) { d.className = "is-lib"; s.textContent = f.n.length + " steps in " + f.lib; var p = document.createElement("p"); f.n.forEach(function (x, k) { if (k) p.append(document.createElement("br")); p.append(x); }); d.append(s, p); } else { n.textContent = f.fn; a.textContent = f.at; s.append(n, a); var pre = document.createElement("pre"), c = document.createElement("code"); pre.tabIndex = 0; pre.setAttribute("aria-label", f.at); f.code.forEach(function (t, k) { var r = document.createElement("span"); r.dataset.l = f.l + k; r.textContent = t || " "; if (f.l + k === f.hit) r.className = "is-hit"; c.append(r); }); pre.append(c); d.append(s, pre); d.open = !i; } l.append(d); });
      function trace() { return msg + "\n" + F.map(function (f) { return f.lib ? f.n.map(function (x) { return "    at " + x; }).join("\n") : "    at " + f.fn + " (" + f.at + ")"; }).join("\n"); }
      /* What a model needs and nothing more: what went wrong, where, and the code around it. */
      function forAi() { return title + ".\n\n" + msg + "\n\n" + F.filter(function (f) { return !f.lib; }).map(function (f) { return f.at + "\n" + f.code.map(function (t, k) { return (f.l + k === f.hit ? "> " : "  ") + (f.l + k) + "  " + t; }).join("\n"); }).join("\n\n") + "\n\nFind the cause and fix it there. Don't just hide the error."; }
      b[0].onclick = function () { ContentFirst.copy(forAi()); }; b[1].onclick = function () { ContentFirst.copy(trace()); };
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
