/* TwoFactor from Okkernoot, https://okkernoot.dev/lib/#/c/TwoFactor. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "TwoFactor.css");

const HTML = `
  <div style="padding: 22px 28px; width: 100%; max-width: 603px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-h1" style="margin-bottom: 16px">Sign in in two steps</div>
    <div class="cf-steplabels" id="tfs">
      <div class="on">Scan</div>
      <div>Enter the code</div>
      <div>Recovery codes</div>
    </div>
    <div id="tfp"></div>
  </div>
`;

customElements.define("okk-two-factor", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "TwoFactor";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var P = query("#tfp"),
        S = query("#tfs").children,
        step = 0,
        seed = 5;
      function r() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      }
      function qr() {
        var n = 25,
          c = 8,
          h = "";
        function fin(x, y) {
          h +=
            '<rect x="' +
            x * c +
            '" y="' +
            y * c +
            '" width="' +
            7 * c +
            '" height="' +
            7 * c +
            '" fill="#111"/><rect x="' +
            (x + 1) * c +
            '" y="' +
            (y + 1) * c +
            '" width="' +
            5 * c +
            '" height="' +
            5 * c +
            '" fill="#fff"/><rect x="' +
            (x + 2) * c +
            '" y="' +
            (y + 2) * c +
            '" width="' +
            3 * c +
            '" height="' +
            3 * c +
            '" fill="#111"/>';
        }
        for (var y = 0; y < n; y++)
          for (var x = 0; x < n; x++) {
            var f = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
            if (!f && r() > 0.52)
              h += '<rect x="' + x * c + '" y="' + y * c + '" width="' + c + '" height="' + c + '" fill="#111"/>';
          }
        fin(0, 0);
        fin(18, 0);
        fin(0, 18);
        return '<svg viewBox="0 0 200 200" role="img" aria-label="QR code">' + h + "</svg>";
      }
      function set(i) {
        step = i;
        [].forEach.call(S, function (s, k) {
          s.className = k < i ? "done" : k === i ? "on" : "";
        });
        if (i === 0)
          P.innerHTML =
            '<div class="cf-2fa cf-msf__pane"><div class="cf-qr">' +
            qr() +
            '</div><div><p class="cf-sub" style="font-size:14px;margin:0 0 12px">Scan the code with an app like 1Password, Authy or your password manager.</p><div class="cf-meta" style="margin-bottom:6px">Cannot scan? Type this key</div><div class="cf-mono" style="font-size:13px;color:var(--ink-strong);margin-bottom:20px">JBSW Y3DP EHPK 3PXP</div><button data-part=have-scanned class="cf-btn cf-btn--primary" type="button" data-n>I have scanned it</button></div></div>';
        if (i === 1)
          P.innerHTML =
            '<div class="cf-msf__pane"><p class="cf-sub" style="font-size:14px;margin:0 0 14px">Enter the six digits your app shows now.</p><div class="cf-otp" id="tfo"><input data-part=six-digit-code inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="Six digit code"><span class="cf-otp__c is-on"></span><span class="cf-otp__c"></span><span class="cf-otp__c"></span><span class="cf-otp__gap"></span><span class="cf-otp__c"></span><span class="cf-otp__c"></span><span class="cf-otp__c"></span></div><div class="cf-msf__nav"><button data-part=back class="cf-btn" type="button" data-b>Back</button></div></div>';
        if (i === 2)
          P.innerHTML =
            '<div class="cf-msf__pane"><p class="cf-sub" style="font-size:14px;margin:0 0 12px">If you lose your phone, you get in with one of these codes. Each code works once.</p><div class="cf-codes">' +
            ["4K7Q-2MXP", "9TRB-W3ZD", "H6NC-81LV", "Q2FA-7YKE", "MZ4R-P0TB", "8EVU-JD63"]
              .map(function (c) {
                return "<span>" + c + "</span>";
              })
              .join("") +
            '</div><div class="cf-msf__nav"><button data-part=download class="cf-btn cf-btn--soft" type="button">Download</button><button data-part=copy class="cf-btn" type="button">Copy</button><button data-part=ready class="cf-btn cf-btn--primary" type="button" style="margin-left:auto" data-done>Ready</button></div></div>';
        if (i === 1) {
          var w = query("#tfo"),
            inp = w.querySelector("input"),
            cs = w.querySelectorAll(".cf-otp__c");
          inp.addEventListener("input", function () {
            inp.value = inp.value.replace(/\D/g, "").slice(0, 6);
            cs.forEach(function (c, k) {
              c.textContent = inp.value[k] || "";
              c.classList.toggle("is-on", k === inp.value.length);
            });
            if (inp.value.length === 6) {
              w.classList.add("is-ok");
              setTimeout(function () {
                set(2);
              }, 500);
            }
          });
        }
      }
      P.addEventListener("click", function (e) {
        if (e.target.closest("[data-n]")) set(1);
        if (e.target.closest("[data-b]")) set(0);
        if (e.target.closest("[data-done]")) {
          [].forEach.call(S, function (s) {
            s.className = "done";
          });
          P.innerHTML =
            '<div class="cf-alert cf-alert--ok"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg><div><b>It is on.</b> From now on we also ask for a code from your app when you sign in.</div></div>';
        }
      });
      set(0);
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
