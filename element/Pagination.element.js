/* Pagination from Okkernoot, https://okkernoot.dev/lib/#/c/Pagination. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Pagination.css");

const HTML = `
  <div class="x-pg" id="x-pg">
    <nav class="x-pg__n" aria-label="Pages"></nav>
    <div class="x-pg__d" role="group" aria-label="Photos"></div>
    <div class="x-pg__m">
      <button data-part="show-more" class="x-pg__b" type="button"><span></span></button>
      <small aria-live="polite" style="font-size:14px"></small>
    </div>
  </div>
`;

customElements.define("okk-pagination", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Pagination";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#x-pg"), n = w.children[0], d = w.children[1], m = w.children[2], L = '<path d="m14.500 6-6 6 6 6"/>', R = '<path d="m9.500 6 6 6-6 6"/>', A = function (p, t) { return '<button data-part=previous-or-next class="a" type="button" aria-label="' + t + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg></button>"; }, T = 13, p = 6;
      n.innerHTML = A(L, "Previous page") + "<b></b><i></i>" + A(R, "Next page");
      function one() {
        var s = [1, 2, 3, 4, 5]; if (p > 3 && p < T - 2) s = [1, "", p - 1, p, p + 1, "", T]; else if (p <= 3) s = [1, 2, 3, 4, 5, "", T]; else s = [1, "", T - 4, T - 3, T - 2, T - 1, T];
        n.children[1].innerHTML = s.map(function (x) { return x === "" ? "<span>…</span>" : '<button data-part=page type="button" data-p="' + x + '"' + (x === p ? ' aria-current="page"' : "") + ' aria-label="Page ' + x + '">' + x + "</button>"; }).join("");
        var c = n.querySelector("[aria-current]"); n.children[2].style.transform = "translateX(" + (n.children[1].offsetLeft + c.offsetLeft - (c.offsetParent === n ? n.children[1].offsetLeft : 0)) + "px)"; n.children[0].disabled = p === 1; n.children[3].disabled = p === T;
      }
      n.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; p = b.dataset.p ? +b.dataset.p : Math.max(1, Math.min(T, p + (b === n.children[0] ? -1 : 1))); one(); }; one();
      var N = 24, k = 4; d.innerHTML = A(L, "Previous photo") + '<div aria-hidden="true"><span>' + new Array(N + 1).join("<i></i>") + "</span></div>" + A(R, "Next photo");
      function two() { var s = d.querySelector("span"); [].forEach.call(s.children, function (x, i) { x.className = i === k ? "on" : ""; }); s.style.transform = "translateX(" + (88 - 19.500 - k * 21) + "px)"; d.children[0].disabled = !k; d.children[2].disabled = k === N - 1; }
      d.children[0].onclick = function () { k--; two(); }; d.children[2].onclick = function () { k++; two(); }; two();
      var all = 312, seen = 25, b = m.children[0]; function three() { b.style.setProperty("--p", seen / all); b.firstElementChild.textContent = seen >= all ? "Back to the first 25" : "Show " + Math.min(48, all - seen) + " more"; m.children[1].textContent = seen >= all ? "That was everything" : "You have seen " + seen + " of " + all; }
      b.onclick = function () { seen = seen >= all ? 25 : Math.min(all, seen + 48); three(); }; three();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
