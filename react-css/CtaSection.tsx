// @ts-nocheck
"use client";
/* CtaSection from Okkernoot, https://okkernoot.dev/lib/#/c/CtaSection. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./CtaSection.css";

export function CtaSection() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    (function () { var w = query("#x-ct"), b = w.querySelector("button"); b.onpointerenter = b.onfocus = function () { w.classList.add("go"); }; b.onpointerleave = b.onblur = function () { w.classList.remove("go"); }; })();
  }), []);
  return (
    <div className="okk" data-okk="CtaSection" ref={root}>
      <section className="x-ct" id="x-ct">
        <h2>
          Your shop{" "}<span className="s"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/storefront.webp" alt="" /></span>{" "}can be open in four minutes{" "}<span className="c"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/alarm-clock.webp" alt="" /></span>{" "}and the key{" "}<span className="k"><img src="https://okkernoot.dev/lib/media/emoji3d/realistic/key.webp" alt="" /></span>{" "}is yours
        </h2>
        <div>
          <button data-part="open-my-shop" className="cf-b cf-b--main" type="button">Open my shop</button>
          <span>Free until your tenth order</span>
        </div>
      </section>
    </div>
  );
}
