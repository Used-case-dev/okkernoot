/* ExpandableText from Okkernoot, https://okkernoot.dev/lib/#/c/ExpandableText. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "ExpandableText.css");

const HTML = `
  <div style="padding: 28px; width: 100%; max-width: 609px; margin: 0 auto; box-sizing: border-box">
    <div class="cf-more" id="mr">
      <div class="cf-h2" style="margin-bottom: 8px">About Light Room</div>
      <div class="cf-more__text">
        <p>Light Room is a yoga studio on the Oudegracht in Utrecht, in an old warehouse with windows up to the ceiling. We teach every day, from seven in the morning to nine at night.</p>
        <p>Classes are small, with fourteen people at most, so the teacher sees everyone. New here? Start with Hatha for beginners on Wednesday morning. Mats, blocks and blankets are ready.</p>
        <p>After class there is tea in the hall. Your class card stays valid for a year.</p>
      </div>
      <button data-part="read-more" class="cf-btn cf-btn--text" type="button" aria-expanded="false">Read more</button>
    </div>
  </div>
`;

customElements.define("okk-expandable-text", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "ExpandableText";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var w = query("#mr"),
        t = w.querySelector(".cf-more__text"),
        b = w.querySelector("button"),
        closed = 75;
      t.style.height = closed + "px";
      b.addEventListener("click", function () {
        var o = !w.classList.contains("is-open");
        w.classList.toggle("is-open", o);
        t.style.height = (o ? t.scrollHeight : closed) + "px";
        b.textContent = o ? "Show less" : "Read more";
        b.setAttribute("aria-expanded", o);
      });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
