/* Timeline from Okkernoot, https://okkernoot.dev/lib/#/c/Timeline. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Timeline.css");

const HTML = `
  <div style="padding: 16px 28px; width: 100%; max-width: 640px; margin: 0 auto; box-sizing: border-box">
    <div style="display: flex; align-items: center; margin-bottom: 8px">
      <h2 class="cf-h1" style="margin-right: auto">Timeline</h2>
      <div class="cf-seg" role="group">
        <button data-part="option" aria-pressed="true">Day</button>
        <button data-part="option" aria-pressed="false">Week</button>
        <button data-part="option" aria-pressed="false">Month</button>
      </div>
    </div>
    <div class="cf-tl">
      <div class="cf-tl__day">Today</div>
      <div data-part="event" class="cf-tl__item">Store images for Time made<time>16:40</time></div>
      <div data-part="event" class="cf-tl__item">Sign in animation finished<time>14:12</time></div>
      <div data-part="event" class="cf-tl__item">okkernoot v2 published<time>13:36</time></div>
      <div class="cf-tl__day">Yesterday</div>
      <div data-part="event" class="cf-tl__item on">Research into Composio connections<time>18:05</time></div>
      <div data-part="event" class="cf-tl__item">Demo prepared for Studio North<time>11:20</time></div>
      <div data-part="event" class="cf-tl__item">Widget for GitHub built<time>09:48</time></div>
      <div class="cf-tl__day">November 29, 2026</div>
      <div data-part="event" class="cf-tl__item">Voice-over recorded with ElevenLabs<time>15:30</time></div>
      <div data-part="event" class="cf-tl__item">Pinterest button in the extension<time>10:02</time></div>
    </div>
  </div>
`;

customElements.define("okk-timeline", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Timeline";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ queryAll }) => {
      queryAll(".cf-seg").forEach(function (seg) {
        var pill = document.createElement("span");
        pill.className = "cf-seg__pill cf-seg__pill--k";
        seg.prepend(pill);
        var last = null;
        function place(anim) {
          var on = seg.querySelector('[aria-pressed="true"]');
          if (!on) return;
          var L = on.offsetLeft,
            R = seg.clientWidth - on.offsetLeft - on.offsetWidth;
          if (anim && last !== null && L !== last) {
            var lead = "240ms var(--ease-out)",
              trail = "400ms var(--ease-out) 50ms";
            pill.style.transition =
              L > last ? "--pil-r " + lead + ", --pil-l " + trail : "--pil-l " + lead + ", --pil-r " + trail;
          } else {
            pill.style.transition = "none";
          }
          pill.style.setProperty("--pil-l", L + "px");
          pill.style.setProperty("--pil-r", R + "px");
          last = L;
        }
        seg.addEventListener("click", function (e) {
          var b = e.target.closest("button");
          if (!b) return;
          seg.querySelectorAll("button").forEach(function (x) {
            x.setAttribute("aria-pressed", x === b);
          });
          place(true);
        });
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () {
          place(false);
        });
        place(false);
        try {
          new ResizeObserver(function () {
            place(false);
          }).observe(seg);
        } catch (e) {}
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
