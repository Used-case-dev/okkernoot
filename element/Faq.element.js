/* Faq from Okkernoot, https://okkernoot.dev/lib/#/c/Faq. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "Faq.css");

const HTML = `
  <section class="x-fq" id="x-fq">
    <div>
      <h2>What people ask before they start</h2>
      <a data-part="ask" class="x-fq__p" href="#"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt=""><span><b>Ask Sanne</b>Answers within ten minutes, until six</span></a>
    </div>
    <div class="x-fq__l"></div>
  </section>
`;

customElements.define("okk-faq", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "Faq";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ query }) => {
      var l = query("#x-fq .x-fq__l"); [["Can I move my customers over?", "Yes. Send us the list you have now, a photo of a notebook is fine too. We put it in for you and you check it the next day."], ["What if I stop?", "You press stop and it ends that month. Your list stays yours: you download it as one file."], ["Do my customers need an account?", "No. They get a link, pick a time and that is it."], ["Does it work without internet?", "Reading works, changing waits. As soon as you are back online it catches up by itself."], ["Who can see my numbers?", "You and the people you name. We only look when you ask us to, and you see it when we do."]].forEach(function (x, i) { var d = document.createElement("div"); d.innerHTML = '<button data-part=question type="button" aria-expanded="' + !i + '">' + x[0] + "</button><div><p>" + x[1] + "</p></div>"; if (!i) d.className = "on"; d.firstChild.onclick = function () { var o = !d.classList.contains("on"); [].forEach.call(l.children, function (k) { var y = o && k === d; k.classList.toggle("on", y); k.firstChild.setAttribute("aria-expanded", y); }); }; l.append(d); });
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
