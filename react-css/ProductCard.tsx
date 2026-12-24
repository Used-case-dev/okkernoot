// @ts-nocheck
"use client";
/* ProductCard from Okkernoot, https://okkernoot.dev/lib/#/c/ProductCard. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./ProductCard.css";

export function ProductCard() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var D = [
        ["headphones", "Calm headphones", "$229", "30 hours on one charge", ["#d8cdbd", "#1c1c1e", "#8a8f98"], "New"],
        ["chair", "Oak lounge chair", "$749", "Linen, washable cover", ["#d9cfbf", "#5b4636"]],
        ["backpack", "Field backpack", "$149", "Fits a 16 inch laptop", ["#3b4234", "#1c1c1e", "#a08a68"], "Was $189"],
        ["sneaker", "Runner Air", "$139", "240 grams a shoe", ["#f1f1f1", "#1c1c1e"]],
      ],
      g = query("#pc");
    g.innerHTML = D.map(function (d, i) {
      return (
        '<article class="cf-pcs2"><div class="cf-pcs2__i"><img src="https://okkernoot.dev/lib/media/products/' +
        d[0] +
        '.jpg" alt="' +
        d[1] +
        '">' +
        (d[5] ? "<span>" + d[5] + "</span>" : "") +
        '<button data-part=put type="button" aria-label="Put ' +
        d[1] +
        ' in the bag"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg></button></div><div class="cf-pcs2__t"><span>' +
        d[1] +
        "</span><span>" +
        d[2] +
        "</span></div><small>" +
        d[3] +
        '</small><div class="cf-pcs2__c" role="radiogroup" aria-label="Color">' +
        d[4]
          .map(function (c, k) {
            return (
              '<button data-part=color type="button" role="radio" aria-checked="' +
              (k === 0) +
              '" aria-label="Color ' +
              (k + 1) +
              '" style="--c:' +
              c +
              '"></button>'
            );
          })
          .join("") +
        "</div></article>"
      );
    }).join("");
    var n = 0;
    g.addEventListener("click", function (e) {
      var b = e.target.closest(".cf-pcs2__i button"),
        c = e.target.closest(".cf-pcs2__c button");
      if (b && !b.classList.contains("is-in")) {
        b.classList.add("is-in");
        n++;
        setTimeout(function () {
          b.classList.remove("is-in");
        }, 1600);
      }
      if (c)
        [].forEach.call(c.parentNode.children, function (x) {
          x.setAttribute("aria-checked", x === c);
        });
    });
  }), []);
  return (
    <div className="okk" data-okk="ProductCard" ref={root}>
      <div className="cf-pg"><div className="cf-pcs" id="pc" /></div>
    </div>
  );
}
