/* Testimonials from Okkernoot, https://okkernoot.dev/lib/#/c/Testimonials. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Testimonials.css");

const HTML = `
  <section class="cf-pg">
    <h2 style="max-width: 560px; margin-bottom: 30px">They stopped making the schedule on Sunday</h2>
    <div class="cf-say">
      <figure class="p">
        <img src="https://okkernoot.dev/lib/media/photos/sun-woman.jpg" alt="">
        <div>
          <blockquote>Clients now book at eleven at night. I see it in the morning, with coffee.</blockquote>
          <figcaption>
            <span><b>Mila Jansen</b>Light Room, Utrecht</span>
          </figcaption>
        </div>
      </figure>
      <figure>
        <blockquote>I moved forty regulars over in one afternoon. Two called. The rest just booked.</blockquote>
        <figcaption>
          <span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt=""></span>
          <span><b>Arjun Mehta</b>Barber on 5th</span>
        </figcaption>
      </figure>
      <figure class="k">
        <strong>-81%</strong>
        <figcaption>missed appointments at Home Care West, March to November 2026</figcaption>
      </figure>
      <figure style="grid-column: span 2; min-height: 0">
        <blockquote>My mother works the front desk. She is 71 and she never asked me how it works.</blockquote>
        <figcaption>
          <span class="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt=""></span>
          <span><b>Lina Haddad</b>Haddad Physio, Haarlem</span>
        </figcaption>
      </figure>
    </div>
  </section>
`;

customElements.define("okk-testimonials", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Testimonials";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
