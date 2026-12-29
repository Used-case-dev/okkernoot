/* VerifyEmail from Okkernoot, https://okkernoot.dev/lib/#/c/VerifyEmail. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "VerifyEmail.css");

const HTML = `
  <section class="x-ve" id="x-ve"></section>
`;

customElements.define("okk-verify-email", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "VerifyEmail";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query, repeat }) => {
      var w = query("#x-ve"), mail = "emma@gmail.com", tick = 0;
      /* Where somebody reads mail, so one press opens the right one. */
      var OPEN = { "gmail.com": ["Gmail", "https://mail.google.com"], "googlemail.com": ["Gmail", "https://mail.google.com"], "outlook.com": ["Outlook", "https://outlook.live.com"], "hotmail.com": ["Outlook", "https://outlook.live.com"], "live.com": ["Outlook", "https://outlook.live.com"], "icloud.com": ["iCloud Mail", "https://www.icloud.com/mail"], "yahoo.com": ["Yahoo Mail", "https://mail.yahoo.com"], "proton.me": ["Proton Mail", "https://mail.proton.me"] };
      /* The slips that happen most. One typo means the mail never arrives. */
      var SLIP = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gnail.com": "gmail.com", "hotmial.com": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "iclod.com": "icloud.com", "yaho.com": "yahoo.com" };
      function page(html, focus) { clearInterval(tick); w.innerHTML = html; if (focus) w.querySelector("h2").focus({ preventScroll: true }); } function q(s) { return w.querySelector(s); }
      var n = 0;
      /* kept: somebody looked at the other field and came back. Nothing was sent, so the waiting time goes on. */
      function wait(focus, kept) {
        page('<h2 tabindex="-1">Check your email</h2><p>We sent a link to <b></b>. Press it and you\'re in.</p><div class="x-ve__b"><a class="is-main" data-part="open-mail" target="_blank" rel="noopener" hidden></a><button class="is-quiet" data-part="send-again" type="button"></button><button class="is-quiet" data-part="wrong-address" type="button">That\'s not my address</button></div><output role="status"></output><button class="x-ve__d" data-part="press-link" type="button">Sample: act as if the link was pressed</button>', focus);
        q("p b").textContent = mail; var o = OPEN[mail.split("@")[1].toLowerCase()], a = q("a"), again = q("[data-part=send-again]"); if (o) { a.hidden = false; a.href = o[1]; a.textContent = "Open " + o[0]; }
        function count(from) { n = from; again.disabled = n > 0; show(); clearInterval(tick); if (n > 0) tick = repeat(function () { n--; if (n < 1) { clearInterval(tick); again.disabled = false; } show(); }, 1000); } function show() { again.textContent = n > 0 ? "Send it again in " + n + " seconds" : "Send it again"; }
        again.onclick = function () { q("output").textContent = "Sent again. Look in your spam folder too."; count(30); q("h2").focus({ preventScroll: true }); }; q("[data-part=wrong-address]").onclick = change; q("[data-part=press-link]").onclick = done; count(kept ? n : 30);
      }
      function change() {
        page('<h2 tabindex="-1">Use another address</h2><p>Once we send a new link, the old one stops working.</p><form data-part="new-address" novalidate><input data-part="email" type="email" autocomplete="email" aria-label="Email"><button class="is-main" data-part="send" type="submit">Send the link</button></form><output role="alert"></output><button class="is-quiet" data-part="keep" type="button"></button>'); var i = q("input"), out = q("output"), asked = ""; i.value = mail; i.focus(); i.select(); q("[data-part=keep]").textContent = "Keep " + mail; q("[data-part=keep]").onclick = function () { wait(true, true); }; i.oninput = function () { asked = ""; q("[data-part=send]").textContent = "Send the link"; };
        q("form").onsubmit = function (e) { e.preventDefault(); var v = i.value.trim(), d = (v.split("@")[1] || "").toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(v)) { out.textContent = "Enter a full email address, like you@home.com."; i.focus(); return; }
          if (SLIP[d] && asked !== v) { asked = v; var fix = v.split("@")[0] + "@" + SLIP[d], b = document.createElement("button"); b.type = "button"; b.className = "is-quiet"; b.dataset.part = "suggestion"; b.textContent = fix; b.onclick = function () { mail = fix; wait(true); }; out.replaceChildren("Did you mean ", b, "?"); q("[data-part=send]").textContent = "Send it anyway"; return; } mail = v; wait(true); };
      }
      function done() { page('<h2 tabindex="-1">Your email is confirmed</h2><p>You can close this tab, your first tab continues by itself.</p><div class="x-ve__b"><button class="is-main" data-part="continue" type="button">Continue here</button></div>', true); q("button").onclick = function () { ContentFirst.toast("You're in"); }; }
      wait(false);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
