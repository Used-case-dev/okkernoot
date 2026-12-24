// @ts-nocheck
"use client";
/* OtpInput from Okkernoot, https://okkernoot.dev/lib/#/c/OtpInput. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./OtpInput.css";

export function OtpInput() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ byId, repeat }) => {
    (function(){var w=byId('otp'),inp=w.querySelector('input'),cs=w.querySelectorAll('.cf-otp__c'),m=byId('otpm'),r=byId('otpr'),left=24;
    function draw(){var v=inp.value;cs.forEach(function(c,i){c.textContent=v[i]||'';c.classList.toggle('is-on',i===Math.min(v.length,5)&&!w.classList.contains('is-ok'))})}
    inp.addEventListener('input',function(){inp.value=inp.value.replace(/\D/g,'').slice(0,6);w.classList.remove('is-bad');draw();
     if(inp.value.length===6){if(inp.value==='000000'){w.classList.add('is-bad');setTimeout(function(){inp.value='';draw()},340);m.firstChild.textContent='That code is not right. Try again. '}else{w.classList.add('is-ok');inp.blur();draw();m.innerHTML='Done. You go on to your workspace.'}}});
    var t=repeat(function(){left--;if(left<=0){clearInterval(t);r.disabled=false;r.textContent='Send again';return}r.textContent='Send again in 0:'+String(left).padStart(2,'0')},1000);
    r.addEventListener('click',function(){r.disabled=true;r.textContent='Sent';});
    draw();})();
  }), []);
  return (
    <div className="okk" data-okk="OtpInput" ref={root}>
      <div
        style={{ padding: "32px 28px", width: "100%", maxWidth: "378px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <h2 className="cf-h2">Enter the code</h2>
        <p className="cf-sub" style={{ fontSize: "14px", margin: "4px 0 20px" }}>We sent six digits to nora@studionorth.com</p>
        <div className="cf-otp" id="otp">
          <input
            data-part="six-digit-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            aria-label="Six digit code"
            defaultValue="481"
          />
          <span className="cf-otp__c" />
          <span className="cf-otp__c" />
          <span className="cf-otp__c" />
          <span className="cf-otp__gap" />
          <span className="cf-otp__c" />
          <span className="cf-otp__c" />
          <span className="cf-otp__c" />
        </div>
        <p className="cf-item__s" id="otpm" style={{ margin: "16px 0 0" }}>
          No mail yet?{" "}<button data-part="send-again" className="cf-btn cf-btn--text" id="otpr" disabled>Send again in 0:24</button>
        </p>
      </div>
    </div>
  );
}
