/* Comments from Okkernoot, https://okkernoot.dev/lib/#/c/Comments. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Comments.css");

const HTML = `
  <div class="x-co" id="x-co">
    <div class="x-co__p"><img src="https://okkernoot.dev/lib/media/photos/living-room.jpg" alt="A light living room"></div>
  </div>
`;

customElements.define("okk-comments", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Comments";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, onPage }) => {
      var w = query("#x-co"), a = w.firstElementChild, box = null, at = null, C = [{ x: .53, y: .7, f: "lina", t: [["Lina", "Can the table be a bit darker? It falls away against the floor.", "9:12"], ["David", "Agree. I have a photo with the walnut one.", "9:20"]] }, { x: .83, y: .28, f: "joris", t: [["Joris", "This frame hangs crooked, I will fix it.", "Yesterday"]] }];
      function esc(x) { return x.replace(/[&<>]/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
      function pin(c) { var b = document.createElement("button"); b.dataset.part = "comment"; b.type = "button"; b.className = "x-co__k"; b.style.left = c.x * 100 + "%"; b.style.top = c.y * 100 + "%"; b.setAttribute("aria-label", "Comment by " + c.f); b.setAttribute("aria-expanded", false); b.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-' + c.f + '.jpg" alt="">'; b.onclick = function (e) { e.stopPropagation(); at === c ? shut() : open(c); }; c.b = b; a.append(b); return c; }
      function shut() { if (!at) return; at.b.setAttribute("aria-expanded", false); if (!at.t.length) at.b.remove(); box.remove(); at = box = null; }
      function open(c) { shut(); at = c; c.b.setAttribute("aria-expanded", true); box = document.createElement("div"); box.className = "x-co__b"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Comments"); box.onclick = function (e) { e.stopPropagation(); }; fill(); a.append(box); place(); if (!c.t.length) box.querySelector("input").focus(); }
      function fill() { var c = at; box.innerHTML = c.t.map(function (x) { return "<p><b>" + x[0] + "</b> <small>" + x[2] + "</small><span>" + esc(x[1]) + "</span></p>"; }).join("") + '<form data-part=form class="x-co__f"><input data-part=your-comment placeholder="' + (c.t.length ? "Write back" : "What do you see?") + '" aria-label="Your comment">' + (c.t.length ? '<button data-part=done type="button" title="Done" aria-label="Done"><svg viewBox="0 0 24 24"><path d="m5.500 12.500 4.200 4.200 8.800-9.200"/></svg></button>' : "") + '<button data-part=send type="submit" title="Send" aria-label="Send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form>'; var f = box.querySelector("form"), i = f.querySelector("input"); f.onsubmit = function (e) { e.preventDefault(); if (!i.value.trim()) return; c.t.push(["Emma", i.value.trim(), "now"]); fill(); place(); box.querySelector("input").focus(); }; i.onkeydown = function (e) { if (e.key === "Escape") shut(); }; if (f.children.length > 2) f.children[1].onclick = function () { c.b.classList.toggle("done"); shut(); }; }
      function place() { var W = a.clientWidth, H = a.clientHeight, x = at.x * W, y = at.y * H, bw = box.offsetWidth, bh = box.offsetHeight, l = x + 50 + bw < W - 8 ? x + 50 : x - bw - 12; if (l < 8) l = Math.max(8, Math.min(W - bw - 8, x - bw / 2)); var t = l === x + 50 || l === x - bw - 12 ? Math.max(8, Math.min(H - bh - 8, y - 40)) : y + 12 + bh < H ? y + 12 : y - bh - 50; box.style.left = l + "px"; box.style.top = t + "px"; box.style.setProperty("--ox", x - l + "px"); box.style.setProperty("--oy", y - 18 - t + "px"); }
      /* Click anywhere on the photo and your face stands there, ready to type. */
      a.onclick = function (e) { if (at) { shut(); return; } var r = a.getBoundingClientRect(), c = pin({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, f: "emma", t: [] }); C.push(c); open(c); };
      C.forEach(pin); open(C[0]); onPage(window, "resize", function () { if (at) place(); });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
