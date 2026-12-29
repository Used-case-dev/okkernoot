/* PlaneFaq from Okkernoot, https://okkernoot.dev/lib/#/c/PlaneFaq. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "PlaneFaq.css");

const HTML = `
  <section class="x-pf" id="pf">
    <div>
      <h2>What shops ask <span>before the first round</span></h2>
      <a class="pill" href="#talk" data-part="ask-something-else">Ask something else</a>
    </div>
    <div>
      <details name="pf" open>
        <summary data-part="how-many-stops">From how many stops does it pay?<i></i></summary>
        <p>From about eight a day. With fewer you see the shortest round yourself, and then a list on paper is faster.</p>
      </details>
      <details name="pf">
        <summary data-part="does-the-driver-need-an-app">Does the driver need an app?<i></i></summary>
        <p>No. He gets a link by text message and opens it on his own phone. It also works in a street without a signal.</p>
      </details>
      <details name="pf">
        <summary data-part="can-i-change-the-round">Can I still change the round myself?<i></i></summary>
        <p>Always. Drag a stop to another place, and the times of everyone behind it change along.</p>
      </details>
      <details name="pf">
        <summary data-part="nobody-home">What if nobody is home?<i></i></summary>
        <p>You choose that per customer: to the neighbours, in a safe place with a photo, or back in the van for tomorrow.</p>
      </details>
      <details name="pf">
        <summary data-part="who-sees-the-addresses">Who gets to see the addresses?<i></i></summary>
        <p>You and the driver of that day. Three months after the delivery the name and the house number are erased.</p>
      </details>
    </div>
  </section>
`;

customElements.define("okk-plane-faq", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "PlaneFaq";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
  }
});
