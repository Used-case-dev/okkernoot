/* OtpInput from Okkernoot, https://okkernoot.dev/lib/#/c/OtpInput. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "OtpInput.css");

const HTML = `
  <div style="padding:32px 28px;width:100%;max-width:378px;margin:0 auto;box-sizing:border-box">
    <h2 class="cf-h2">Enter the code</h2>
    <p class="cf-sub" style="font-size:14px;margin:4px 0 20px">We sent six digits to nora@studionorth.com</p>
    <div class="cf-otp" id="otp"><input
        data-part="six-digit-code"
        inputmode="numeric"
        autocomplete="one-time-code"
        maxlength="6"
        aria-label="Six digit code"
        value="481"
      ><span class="cf-otp__c"></span><span class="cf-otp__c"></span><span class="cf-otp__c"></span><span class="cf-otp__gap"></span><span class="cf-otp__c"></span><span class="cf-otp__c"></span><span class="cf-otp__c"></span></div>
    <p class="cf-item__s" id="otpm" style="margin:16px 0 0">No mail yet? <button data-part="send-again" class="cf-btn cf-btn--text" id="otpr" disabled>Send again in 0:24</button></p>
  </div>
`;

customElements.define("okk-otp-input", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "OtpInput";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ byId, repeat }) => {
      (function(){var w=byId('otp'),inp=w.querySelector('input'),cs=w.querySelectorAll('.cf-otp__c'),m=byId('otpm'),r=byId('otpr'),left=24;
      function draw(){var v=inp.value;cs.forEach(function(c,i){c.textContent=v[i]||'';c.classList.toggle('is-on',i===Math.min(v.length,5)&&!w.classList.contains('is-ok'))})}
      inp.addEventListener('input',function(){inp.value=inp.value.replace(/\D/g,'').slice(0,6);w.classList.remove('is-bad');draw();
       if(inp.value.length===6){if(inp.value==='000000'){w.classList.add('is-bad');setTimeout(function(){inp.value='';draw()},340);m.firstChild.textContent='That code is not right. Try again. '}else{w.classList.add('is-ok');inp.blur();draw();m.innerHTML='Done. You go on to your workspace.'}}});
      var t=repeat(function(){left--;if(left<=0){clearInterval(t);r.disabled=false;r.textContent='Send again';return}r.textContent='Send again in 0:'+String(left).padStart(2,'0')},1000);
      r.addEventListener('click',function(){r.disabled=true;r.textContent='Sent';});
      draw();})();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
