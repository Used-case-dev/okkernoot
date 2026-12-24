// @ts-nocheck
"use client";
/* Carousel from Okkernoot, https://okkernoot.dev/lib/#/c/Carousel. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Carousel.css";

export function Carousel() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var c = query("#car"),
      t = c.querySelector(".cf-carousel__track"),
      items = t.children,
      dots = c.querySelector(".cf-carousel__dots"),
      bs = c.querySelectorAll("[data-m]");
    for (var i = 0; i < items.length; i++) dots.appendChild(document.createElement("i"));
    function cur() {
      var x = t.scrollLeft,
        best = 0;
      for (var i = 0; i < items.length; i++)
        if (Math.abs(items[i].offsetLeft - t.offsetLeft - x) < Math.abs(items[best].offsetLeft - t.offsetLeft - x))
          best = i;
      return best;
    }
    function draw() {
      var k = cur();
      dots.querySelectorAll("i").forEach(function (d, i) {
        d.classList.toggle("on", i === k);
      });
      bs[0].disabled = t.scrollLeft < 4;
      bs[1].disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    }
    c.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m]");
      if (!b) return;
      var k = Math.max(0, Math.min(items.length - 1, cur() + +b.dataset.m));
      t.scrollLeft = items[k].offsetLeft - t.offsetLeft;
    });
    t.addEventListener("scroll", function () {
      requestAnimationFrame(draw);
    });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        bs[e.key === "ArrowRight" ? 1 : 0].click();
      }
    });
    draw();
  }), []);
  return (
    <div className="okk" data-okk="Carousel" ref={root}>
      <div style={{ padding: "24px 28px" }}>
        <div className="cf-carousel" id="car">
          <div className="cf-carousel__head">
            <div className="cf-h1">New in</div>
            <button
              data-part="previous"
              className="cf-ib"
              type="button"
              data-tip="Previous"
              aria-label="Previous"
              data-m="-1"
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m14 6-6 6 6 6" />
              </svg>
            </button>
            <button
              data-part="next"
              className="cf-ib"
              type="button"
              data-tip="Next"
              data-tip-align="end"
              aria-label="Next"
              data-m="1"
            >
              <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m10 6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <div className="cf-carousel__track" tabIndex={0} aria-label="Products">
            <div className="cf-carousel__item">
              <img src="https://okkernoot.dev/lib/media/products/chair.jpg" alt="Oak chair" />
              <b>Oak chair</b>
              <span>$289</span>
            </div>
            <div className="cf-carousel__item">
              <img src="https://okkernoot.dev/lib/media/products/vase.jpg" alt="Clay vase" />
              <b>Clay vase</b>
              <span>$64</span>
            </div>
            <div className="cf-carousel__item">
              <img src="https://okkernoot.dev/lib/media/products/headphones.jpg" alt="Headphones" />
              <b>Headphones</b>
              <span>$179</span>
            </div>
            <div className="cf-carousel__item">
              <img src="https://okkernoot.dev/lib/media/products/plant.jpg" alt="Potted plant" />
              <b>Potted plant</b>
              <span>$38</span>
            </div>
            <div className="cf-carousel__item">
              <img src="https://okkernoot.dev/lib/media/products/backpack.jpg" alt="Backpack" />
              <b>Canvas backpack</b>
              <span>$119</span>
            </div>
            <div className="cf-carousel__item">
              <img src="https://okkernoot.dev/lib/media/products/sneaker.jpg" alt="Sneaker" />
              <b>White sneaker</b>
              <span>$139</span>
            </div>
          </div>
          <div className="cf-carousel__dots" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
