// @ts-nocheck
"use client";
/* AvatarUpload from Okkernoot, https://okkernoot.dev/lib/#/c/AvatarUpload. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./AvatarUpload.css";

export function AvatarUpload() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#avu"),
      ph = w.querySelector(".cf-avup-ph"),
      img = ph.querySelector("img"),
      ring = ph.querySelector("circle"),
      f = w.querySelector("input"),
      s = query("#avs"),
      src = img.src;
    function pick() {
      f.click();
    }
    ph.onclick = pick;
    query("#avc").onclick = pick;
    function upload(url) {
      w.classList.add("is-busy");
      s.textContent = "Uploading";
      var t0 = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - t0) / 1400);
        ring.style.strokeDashoffset = 207 * (1 - k);
        if (k < 1) return requestAnimationFrame(step);
        img.src = url;
        ph.classList.remove("cf-av--g1");
        img.hidden = false;
        w.classList.remove("is-busy");
        ring.style.strokeDashoffset = 207;
        s.textContent = "Saved";
      })(t0);
    }
    f.addEventListener("change", function () {
      if (f.files[0]) upload(URL.createObjectURL(f.files[0]));
    });
    query("#avd").onclick = function () {
      img.hidden = true;
      ph.classList.add("cf-av--g1");
      s.textContent = "Photo deleted. JPG or PNG, up to 5 MB";
    };
    ph.addEventListener("dragover", function (e) {
      e.preventDefault();
    });
    ph.addEventListener("drop", function (e) {
      e.preventDefault();
      var x = e.dataTransfer.files[0];
      if (x) upload(URL.createObjectURL(x));
    });
  }), []);
  return (
    <div className="okk" data-okk="AvatarUpload" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "316px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-avup flex items-center gap-4" id="avu">
          <button
            data-part="change-photo"
            className="cf-avup-ph relative flex-none size-18 p-0 overflow-hidden rounded-full border-0 bg-(--surface-chip) cursor-pointer [&_img]:size-full [&_img]:object-cover [&_img]:block [&_img]:[transition:filter_var(--dur-base)] after:inset-0 after:absolute after:opacity-0 after:[transition:opacity_var(--dur-fast)] active:scale-97 hover:after:opacity-100 focus-visible:after:opacity-100 [.cf-avup.is-busy_&_img]:[filter:brightness(.55)]"
            type="button"
            aria-label="Change photo"
          >
            <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="Emma Jansen" />
            <svg
              className="absolute inset-0 pointer-events-none [&_circle]:fill-none [&_circle]:stroke-(--on-action) [&_circle]:stroke-1 [&_circle]:[stroke-linecap:round] [&_circle]:transform-[rotate(-90deg)] [&_circle]:origin-[center]"
              viewBox="0 0 72 72"
              aria-hidden="true"
            >
              <circle cx="36" cy="36" r="33" strokeDasharray="207" strokeDashoffset="207" />
            </svg>
          </button>
          <input data-part="file" type="file" accept="image/*" hidden />
          <div>
            <b
              className="block text-[14px]/[20px] font-medium text-(--ink-strong) [font-feature-settings:normal]"
            >
              Emma Jansen
            </b>
            <span
              className="text-[14px]/[20px] font-normal text-(--ink-muted) [font-feature-settings:normal]"
              id="avs"
            >
              JPG or PNG, up to 5 MB
            </span>
            <div className="flex gap-3 mt-1.5">
              <button
                data-part="change-photo"
                className="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                id="avc"
              >
                Change photo
              </button>
              <button
                data-part="delete"
                className="inline-flex items-center gap-(--space-2) h-auto py-0.5 px-0 rounded-(--radius-pill) border-0 bg-transparent bg-none text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--ink-strong) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-transparent hover:bg-none hover:[text-decoration:underline] hover:[text-underline-offset:3px] [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
                type="button"
                id="avd"
                style={{ color: "var(--ink-muted)" }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
