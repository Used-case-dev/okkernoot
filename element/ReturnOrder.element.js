/* ReturnOrder from Okkernoot, https://okkernoot.dev/lib/#/c/ReturnOrder. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ReturnOrder.css");

const HTML = `
  <section class="x-ro" id="x-ro"></section>
`;

customElements.define("okk-return-order", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ReturnOrder";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      /* Since 19 June 2026 a shop that sells to consumers in the EU needs this online (Directive 2011/83/EU, article 11a):
         a button that says clearly what it does, a second step to confirm, and right after that a receipt by email with what was said, the date and the time.
         Keep the button easy to find for the whole 14 days, and let people use it without logging in: then they type the order number themselves. You may ask why, but never make it required. Some goods are excepted, and the words differ per country: let somebody who knows the law check yours. */
      var w = query("#x-ro"), P = "https://okkernoot.dev/lib/media/products/", ID = "NW-20418", name = "Emma Jansen", mail = "emma@jansen.example", SENT = 4.95, DAY = 864e5, got = new Date(Date.now() - 5 * DAY), until = new Date(+got + 14 * DAY);
      var A = [{ n: "Running shoes", s: "Size 40", p: 139, i: "sneaker.jpg", on: true }, { n: "Quiet headphones", s: "Sand", p: 229, i: "headphones.jpg", on: false }, { n: "Hand cream", s: "50 ml", p: 18, i: "cream.jpg", on: false }];
      function day(d, year) { return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: year ? "numeric" : undefined }).replace(",", ""); } function eur(n) { return "€" + n.toFixed(2); } function picked() { return A.filter(function (a) { return a.on; }); } function all() { return picked().length === A.length; }
      /* Everything goes back? Then what they paid for normal delivery goes back too. */
      function back() { return picked().reduce(function (s, a) { return s + a.p; }, 0) + (all() ? SENT : 0); } function what() { var t = picked().map(function (a) { return a.n; }); return t.length > 1 ? t.slice(0, -1).join(", ") + " and " + t[t.length - 1] : t[0]; }
      function page(html, focus) { w.innerHTML = html; if (focus) w.querySelector("h2").focus({ preventScroll: true }); }
      function one(focus) {
        page('<h2 tabindex="-1">Send something back</h2><p>You can change your mind until <b></b>. You don\'t have to say why.</p><div class="x-ro__l" role="group" aria-label="What goes back"></div><div class="x-ro__b"><button class="is-main" data-part="withdraw" type="button">Withdraw from contract here</button></div>', focus); w.querySelector("p b").textContent = day(until);
        var go = w.querySelector(".is-main"); A.forEach(function (a) { var l = document.createElement("label"); l.innerHTML = '<input data-part="goes-back" type="checkbox"><img alt=""><span><b></b><span></span></span><em></em>'; var c = l.querySelector("input"); c.checked = a.on; c.onchange = function () { a.on = c.checked; go.disabled = !picked().length; }; l.querySelector("img").src = P + a.i; l.querySelector("b").textContent = a.n; l.querySelector("span span").textContent = a.s; l.querySelector("em").textContent = eur(a.p); w.querySelector(".x-ro__l").append(l); }); go.disabled = !picked().length; go.onclick = function () { two(); };
      }
      function two() {
        page('<h2 tabindex="-1">Check your withdrawal</h2><p class="x-ro__q"></p><form class="x-ro__f" data-part="statement" novalidate><label>Order number<input data-part="order-number" name="id" autocomplete="off" spellcheck="false"><small role="alert"></small></label><label>Your name<input data-part="name" name="name" autocomplete="name"><small role="alert"></small></label><label>Where we send the receipt<input data-part="email" name="mail" type="email" autocomplete="email"><small role="alert"></small></label><div class="x-ro__b"><button class="is-main" data-part="confirm" type="submit">Confirm withdrawal</button><button data-part="back" type="button">Back</button></div></form>', true);
        var f = w.querySelector("form"); function wrong(k, t) { ["id", "name", "mail"].forEach(function (x) { var i = f.elements[x]; i.nextSibling.textContent = x === k ? t : ""; i.setAttribute("aria-invalid", x === k); }); if (k) f.elements[k].focus(); return Boolean(k); } function quote() { w.querySelector(".x-ro__q").textContent = "I withdraw from the purchase of " + what() + (f.elements.id.value.trim() ? " in order " + f.elements.id.value.trim() : "") + ". I get " + eur(back()) + " back" + (all() ? ", including " + eur(SENT) + " for delivery." : "."); } f.elements.id.value = ID; f.elements.id.oninput = quote; quote(); f.elements.name.value = name; f.elements.mail.value = mail;
        w.querySelector("[data-part=back]").onclick = function () { name = f.elements.name.value; mail = f.elements.mail.value; one(true); };
        f.onsubmit = function (e) { e.preventDefault(); name = f.elements.name.value.trim(); mail = f.elements.mail.value.trim(); var id = f.elements.id.value.trim(); if (!id) { wrong("id", "Fill in your order number. It is in the email we sent you."); return; } ID = id; if (!name) { wrong("name", "Fill in your name."); return; } if (!/^\S+@\S+\.\S+$/.test(mail)) { wrong("mail", "Enter a full email address, like you@home.com."); return; } done(new Date()); };
      }
      function done(at) {
        var when = day(at, true) + " at " + at.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), text = "Received " + when + "\n\nFrom: " + name + ", " + mail + "\nOrder: " + ID + "\n\nI withdraw from the purchase of " + what() + ".\nTo pay back: " + eur(back()) + "\n";
        page('<h2 tabindex="-1">We received it</h2><p></p><ol><li><span><b></b><span></span></span></li><li><span><b></b><span></span></span></li></ol><div class="x-ro__b"><button class="is-main" data-part="label" type="button">Get the label</button><button data-part="save-receipt" type="button">Save the receipt</button></div>', true);
        w.querySelector("p").textContent = "On " + when + ". A copy is on its way to " + mail + "."; var b = w.querySelectorAll("li b"), s = w.querySelectorAll("li span span"); b[0].textContent = "Send it by " + day(new Date(+at + 14 * DAY)); s[0].textContent = "Put the label on the box and bring it to any parcel point. We pay for it."; b[1].textContent = eur(back()) + " comes back to you" + (all() ? ", with the delivery" : ""); s[1].textContent = "The same way you paid, within 14 days. We may wait until the box is here or you show us that you sent it.";
        w.querySelector("[data-part=label]").onclick = function () { save("Return label " + ID + ".svg", label(), "image/svg+xml"); };
        w.querySelector("[data-part=save-receipt]").onclick = function () { save("Withdrawal " + ID + ".txt", text, "text/plain"); };
      }
      function save(name, text, type) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); }
      /* A label to print. Ask your carrier for one with their barcode on it and give that instead. */
      function label() { function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;"); } return '<svg xmlns="http://www.w3.org/2000/svg" width="105mm" height="74mm" viewBox="0 0 420 296" font-family="Helvetica, Arial, sans-serif"><rect width="420" height="296" fill="#fff"/><text x="28" y="44" font-size="13">From: ' + esc(name) + '</text><text x="28" y="120" font-size="30">Returns, North Webshop</text><text x="28" y="156" font-size="22">Handelsweg 40</text><text x="28" y="186" font-size="22">3542 AB Utrecht</text><text x="28" y="262" font-size="16">Order ' + esc(ID) + "</text></svg>"; }
      one(false);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
