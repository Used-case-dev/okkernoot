// @ts-nocheck
"use client";
/* SlideToConfirm from Okkernoot, https://okkernoot.dev/lib/#/c/SlideToConfirm. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./SlideToConfirm.css";

export function SlideToConfirm() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll("[data-s2c]").forEach(function (w) {
      var k = w.querySelector(".cf-s2c__k"),
        cv = w.querySelector("canvas"),
        d = null,
        x = 0,
        busy = 0,
        sh =
          cv &&
          ContentFirst.shader(
            cv,
            "uniform float pill;\nfloat H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\nfloat N(vec2 p){vec2 i=floor(p),w=fract(p);w=w*w*(3.-2.*w);return mix(mix(H(i),H(i+vec2(1,0)),w.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),w.x),w.y);}\nfloat B(float x){x=fract(x);return smoothstep(0.,.1,x)*(1.-smoothstep(.34,.46,x))+.55*smoothstep(.62,.7,x)*(1.-smoothstep(.72,.95,x));}\nvoid main(){vec2 u=(gl_FragCoord.xy*2.-r)/r.y;float L=r.x/r.y-1.;vec2 c=vec2(clamp(u.x,-L,L),0.);float d=1.-length(u-c);if(d<0.){gl_FragColor=vec4(0.);return;}\nfloat e=pow(1.-clamp(d,0.,1.),2.2);vec2 n=normalize(u-c+1e-4)*e;float w=N(u*.8+vec2(t*.25,-t*.17));\nfloat s=u.x*.2+u.y*.36-n.x*.55-n.y*.8+w*.55+t*.1+m.x*.5;vec3 o=vec3(B(s-.012-e*.03),B(s),B(s+.012+e*.03));o=mix(vec3(.36,.37,.41),vec3(1.,1.,1.02),o);o*=.8+.36*smoothstep(-1.,1.,u.y);\nfloat A=smoothstep(0.,3./r.y,d);gl_FragColor=vec4(clamp(o,0.,1.)*A,A);}",
            { dpr: 3 },
          );
      function max() {
        return w.clientWidth - k.offsetWidth - 8;
      }
      function put(v) {
        x = Math.max(0, Math.min(max(), v));
        w.style.setProperty("--x", x + "px");
        w.style.setProperty("--p", x / max());
        if (sh) sh.pointer((x / max()) * 2, 0);
      }
      function done() {
        busy = 1;
        w.classList.remove("is-back");
        w.classList.add("is-done");
        put(max());
        setTimeout(function () {
          w.classList.remove("is-done");
          w.classList.add("is-back");
          put(0);
          busy = 0;
        }, 2600);
      }
      function back() {
        w.classList.add("is-back");
        put(0);
      }
      k.addEventListener("pointerdown", function (e) {
        if (busy) return;
        w.classList.remove("is-back");
        k.setPointerCapture(e.pointerId);
        d = e.clientX - x;
      });
      k.addEventListener("pointermove", function (e) {
        if (d === null || busy) return;
        put(e.clientX - d);
        if (x > max() * 0.985) {
          d = null;
          done();
        }
      });
      ["pointerup", "pointercancel"].forEach(function (t) {
        k.addEventListener(t, function () {
          if (d === null) return;
          d = null;
          if (busy) return;
          x > max() * 0.9 ? done() : back();
        });
      });
      k.addEventListener("keydown", function (e) {
        if (busy) return;
        if (e.key === "ArrowRight" || e.key === "Enter") {
          e.preventDefault();
          w.classList.add("is-back");
          put(x + max() / 4);
          if (x > max() * 0.9) done();
        }
        if (e.key === "Escape") back();
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="SlideToConfirm" ref={root}>
      <div className="cf-mid" style={{ minHeight: "360px" }}>
        <div style={{ display: "grid", gap: "20px", justifyItems: "center", width: "100%" }}>
          <div className="cf-s2c" data-s2c="">
            <div className="cf-s2c__f" />
            <div className="cf-s2c__t">
              <span>Slide to send $120</span>
              <span>Sent to Maya</span>
            </div>
            <button
              data-part="slide-to-send"
              className="cf-s2c__k"
              type="button"
              aria-label="Slide to send $120"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.500L19 7.5" />
              </svg>
            </button>
          </div>
          <div className="cf-s2c cf-s2c--metal" data-s2c="">
            <div className="cf-s2c__f" />
            <div className="cf-s2c__t">
              <span>Slide to unlock</span>
              <span>Welcome back</span>
            </div>
            <button
              data-part="slide-to-unlock"
              className="cf-s2c__k"
              type="button"
              aria-label="Slide to unlock"
            >
              <canvas />
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m5 12.5 4.5 4.500L19 7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
