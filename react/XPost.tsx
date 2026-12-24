// @ts-nocheck
"use client";
/* XPost from Okkernoot, https://okkernoot.dev/lib/#/c/XPost. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function XPost() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query(".x-xp"),
      box = w.querySelector(".x-xp-r"),
      form = w.querySelector("form"),
      input = form.querySelector("input"),
      still = matchMedia("(prefers-reduced-motion: reduce)").matches,
      ease = "cubic-bezier(.2,.9,.25,1)";
    /* The number rolls up when it grows and down when it shrinks. */
    function count(b, by) {
      var s = b.querySelector("span"),
        old = s.firstElementChild,
        em = document.createElement("em");
      b.dataset.n = +b.dataset.n + by;
      em.textContent = (+b.dataset.n).toLocaleString("en-US");
      if (still) return void s.replaceChildren(em);
      s.replaceChildren(by > 0 ? old : em, by > 0 ? em : old);
      var y = ["translateY(0)", "translateY(-18px)"],
        f = by > 0 ? y : y.slice().reverse();
      [old, em].forEach(function (e) {
        e.animate({ transform: f }, { duration: 320, easing: ease, fill: "forwards" });
      });
      setTimeout(function () {
        em.getAnimations().forEach(function (a) {
          a.cancel();
        });
        s.replaceChildren(em);
      }, 330);
    }
    function burst(b) {
      for (var i = 0; i < 7; i++) {
        var d = document.createElement("i"),
          a = (i / 7) * 6.283 - 1.2,
          r = i % 2 ? 17 : 21;
        b.appendChild(d);
        d.animate(
          [
            { transform: "scale(0)" },
            { transform: "translate(" + Math.cos(a) * r + "px," + Math.sin(a) * r + "px) scale(1)", offset: 0.55 },
            { transform: "translate(" + Math.cos(a) * (r + 4) + "px," + Math.sin(a) * (r + 4) + "px) scale(0)" },
          ],
          { duration: 560, easing: "cubic-bezier(.1,.7,.3,1)" },
        ).onfinish = d.remove.bind(d);
      }
    }
    w.querySelectorAll(".x-xp-a [aria-pressed]").forEach(function (b) {
      b.onclick = function () {
        var on = b.getAttribute("aria-pressed") !== "true",
          svg = b.querySelector("svg"),
          a = b.dataset.a;
        b.setAttribute("aria-pressed", on);
        count(b, on ? 1 : -1);
        if (!on || still) return;
        if (a === "repost") svg.animate([{ rotate: "0deg" }, { rotate: "180deg" }], { duration: 460, easing: ease });
        else
          svg.animate([{ scale: 0.5 }, { scale: 1.25, offset: 0.45 }, { scale: 0.94, offset: 0.72 }, { scale: 1 }], {
            duration: 440,
            easing: "ease-out",
          });
        if (a === "like") burst(b);
      };
    });
    var follow = w.querySelector(".x-xp-f");
    follow.onclick = function () {
      var on = follow.getAttribute("aria-pressed") !== "true";
      follow.setAttribute("aria-pressed", on);
      follow.textContent = on ? "Following" : "Follow";
    };
    var reply = w.querySelector('[data-a="reply"]');
    reply.onclick = function () {
      var on = box.classList.toggle("is-open");
      reply.setAttribute("aria-expanded", on);
      if (on) input.focus({ preventScroll: true });
    };
    input.oninput = function () {
      form.querySelector("button").disabled = !input.value.trim();
    };
    form.onsubmit = function (e) {
      e.preventDefault();
      var t = input.value.trim();
      if (!t) return;
      var o = document.createElement("div"),
        p = document.createElement("div");
      o.className = "x-xp-o flex gap-2.5 px-0 pt-2.5 pb-2 text-[15px]/[21px] [&&_img]:size-8.5 [&_img]:rounded-full [&_img]:object-cover [&_b]:font-semibold [&_small]:text-[14px] [&_small]:text-(--ink-muted)";
      o.innerHTML = '<img src="https://okkernoot.dev/lib/media/photos/head-david.jpg" alt="">';
      p.innerHTML = "<b>You</b> <small>now</small><br>";
      p.append(t);
      o.append(p);
      form.after(o);
      if (!still)
        o.animate(
          [
            { opacity: 0, transform: "translateY(-8px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 320, easing: ease },
        );
      input.value = "";
      input.oninput();
      count(reply, 1);
    };
  }), []);
  return (
    <div className="okk" data-okk="XPost" ref={root}>
      <section className="cf-k cf-kd x-xp grid items-center justify-items-center w-full py-7 px-4">
        <article
          className="w-[min(500px,100%)] px-5 pt-5 pb-3 rounded-[28px] bg-(--surface-raised) text-[16px]/[23px] font-normal text-(--ink-strong) shadow-[0_1px_2px_#0a0a0b0a,0_24px_60px_-28px_#0a0a0b38] [font-feature-settings:normal]"
          aria-label="Post on X by Sanne Verhoef"
        >
          <header
            className="flex items-center gap-3 [&>img]:size-11.5 [&>img]:rounded-full [&>img]:object-cover"
          >
            <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" width="46" height="46" />
            <div
              className="flex-1 min-w-0 text-[15px]/[20px] [&_b]:gap-1 [&_b]:flex [&_b]:items-center [&_b]:font-semibold [&_b]:tracking-[-0.01em] [&_small]:gap-[5px] [&_small]:flex [&_small]:text-[14px] [&_small]:text-(--ink-muted) [&_small_span]:overflow-hidden [&_small_span]:text-ellipsis [&_small_span]:whitespace-nowrap"
            >
              <b>
                Sanne Verhoef{" "}<svg viewBox="0 0 24 24" width="17" height="17" role="img" aria-label="Verified">
                  <path
                    fill="#1d9bf0"
                    d="M12 1.6l2.6 2 3.300-.2 1 3.100 2.700 1.900-1 3.100 1 3.200-2.700 1.900-1 3.100-3.300-.2-2.600 2-2.600-2-3.300.2-1-3.100-2.700-1.900 1-3.200-1-3.100 2.700-1.900 1-3.100 3.300.2z"
                  />
                  <path
                    d="M8 11.700l2.700 2.700 5.300-5.500"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </b>{" "}
              <small>
                <span>@sanneverhoef</span>·<button
                  data-part="follow"
                  className="x-xp-f font-medium! text-[#1277c4]! aria-pressed:text-(--ink-muted)! [:is(.dark,[data-theme=dark])_&]:text-[#5cb8f7]!"
                  type="button"
                  aria-pressed="false"
                >
                  Follow
                </button>
              </small>
            </div>
            <svg
              className="size-5.5 mt-0 mr-1 mb-auto ml-0 text-(--ink-strong)"
              viewBox="0 0 24 24"
              role="img"
              aria-label="X"
            >
              <path
                fill="currentColor"
                d="M18.901 1.153h3.680l-8.040 9.190L24 22.846h-7.406l-5.800-7.584-6.638 7.584H.474l8.600-9.830L0 1.154h7.594l5.243 6.932ZM17.610 20.644h2.039L6.486 3.240H4.298Z"
              />
            </svg>
          </header>
          <p className="mx-0 mt-3.5 mb-0 text-pretty">
            Closed the laptop at four and took the long way home. Same route as every day, only now I looked up. Thanks for the tip,{" "}<a
              className="text-[#1277c4] [:is(.dark,[data-theme=dark])_&]:text-[#5cb8f7]!"
              data-part="profile"
              href="#joris"
            >
              @jorisbakker
            </a>.
          </p>
          <img
            className="block w-full aspect-[16/10] mt-3.5 rounded-[18px] object-cover object-[50%_62%]"
            src="https://okkernoot.dev/lib/media/photos/canal-bike.jpg"
            alt="Someone cycling along an Amsterdam canal in autumn light"
          />
          <p
            className="flex flex-wrap gap-y-0 gap-x-1.5 mx-0 mt-3.5 mb-1.5 text-[14px]/[20px] text-(--ink-muted) [&_b]:font-semibold [&_b]:text-(--ink-strong)"
          >
            <time dateTime="2026-11-12T16:24">4:24 PM · Nov 12, 2026</time>·<span><b>48.2K</b>{" "}views</span>
          </p>
          <div
            className="x-xp-a flex justify-between my-0 mx-[-9px] [&_button]:py-0 [&_button]:gap-[5px] [&_button]:rounded-full [&_button]:text-[13.5px]/[18px] [&_button]:[--c:29_155_240] [&_button]:relative [&_button]:flex [&_button]:items-center [&_button]:h-10 [&_button]:pr-2.5 [&_button]:pl-[9px] [&_button]:tabular-nums [&_button]:text-(--ink-muted) [&_button]:transition-[color,background-color] [&_button]:duration-200 [&_button]:ease-[ease] [&_svg]:overflow-visible [&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.7] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round] [&_i]:-m-0.5 [&_i]:size-1 [&_i]:rounded-full [&_i]:absolute [&_i]:left-[19px] [&_i]:top-5 [&_i]:bg-[rgb(var(--c))] [&_i]:pointer-events-none [&_span]:overflow-hidden [&_span]:inline-block [&_span]:h-4.5 [&_span_em]:block [&_span_em]:not-italic [&_[data-a=repost]]:[--c:0_150_100] [&_[data-a=like]]:[--c:224_36_94] [&_button:hover]:bg-[rgb(var(--c)_/_0.1)] [&_button:hover]:text-[rgb(var(--c))] [&_button[aria-pressed=true]]:text-[rgb(var(--c))]"
          >
            <button
              data-part="reply"
              type="button"
              data-a="reply"
              data-n="38"
              aria-expanded="false"
              aria-label="Reply"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="[[aria-pressed=true][data-a=like]_&]:fill-current [[aria-pressed=true][data-a=save]_&]:fill-current"
                  d="M12 4c4.700 0 8.500 3.200 8.500 7.300s-3.800 7.300-8.500 7.300c-.7 0-1.400-.1-2-.2L5.500 21v-4.300c-1.300-1.300-2-3.200-2-5.400C3.500 7.200 7.300 4 12 4z"
                />
              </svg>
              <span><em>38</em></span>
            </button>{" "}
            <button
              data-part="repost"
              type="button"
              data-a="repost"
              data-n="112"
              aria-pressed="false"
              aria-label="Repost"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="[[aria-pressed=true][data-a=like]_&]:fill-current [[aria-pressed=true][data-a=save]_&]:fill-current"
                  d="M3.500 9.500 7 6l3.500 3.500M7 6.500V15a3 3 0 0 0 3 3h3.500M20.500 14.500 17 18l-3.500-3.500M17 17.500V9a3 3 0 0 0-3-3h-3.500"
                />
              </svg>
              <span><em>112</em></span>
            </button>{" "}
            <button
              data-part="like"
              type="button"
              data-a="like"
              data-n="1904"
              aria-pressed="false"
              aria-label="Like"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="[[aria-pressed=true][data-a=like]_&]:fill-current [[aria-pressed=true][data-a=save]_&]:fill-current"
                  d="M12 20S4 15.300 4 9.700A4.300 4.300 0 0 1 12 7.400a4.300 4.300 0 0 1 8 2.300C20 15.300 12 20 12 20z"
                />
              </svg>
              <span><em>1,904</em></span>
            </button>{" "}
            <button
              data-part="bookmark"
              type="button"
              data-a="save"
              data-n="86"
              aria-pressed="false"
              aria-label="Bookmark"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="[[aria-pressed=true][data-a=like]_&]:fill-current [[aria-pressed=true][data-a=save]_&]:fill-current"
                  d="M6.500 4.500h11V20L12 16l-5.500 4z"
                />
              </svg>
              <span><em>86</em></span>
            </button>{" "}
            <button
              data-part="copy-link"
              type="button"
              data-a="share"
              data-do="copy:https://x.com/sanneverhoef/status/1"
              aria-label="Copy link"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  className="[[aria-pressed=true][data-a=like]_&]:fill-current [[aria-pressed=true][data-a=save]_&]:fill-current"
                  d="M12 15V4M8 7.500 12 3.500l4 4M5 13v4.500A2.500 2.500 0 0 0 7.500 20h9a2.500 2.500 0 0 0 2.500-2.500V13"
                />
              </svg>
            </button>
          </div>
          <div
            className="x-xp-r grid grid-rows-[0fr] transition-[grid-template-rows] duration-360 ease-(--ease-out) [&>div]:py-0 [&>div]:px-1 [&>div]:my-0 [&>div]:-mx-1 [&>div]:overflow-hidden [&>div]:min-h-0 [&_form]:py-[5px] [&_form]:my-2 [&_form]:mx-0 [&_form]:gap-2.5 [&_form]:rounded-full [&_form]:flex [&_form]:items-center [&_form]:pr-[5px] [&_form]:pl-4 [&_form]:bg-(--surface-sunk) [&_input]:border-0 [&_input]:text-[15px]/[20px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:h-9 [&_input]:bg-transparent [&_input]:bg-none [&_input]:font-normal [&_input]:text-(--ink-strong) [&_input]:outline-none [&_input]:[font-feature-settings:normal] [&_input]:placeholder:text-(--ink-muted) [&_form_button]:py-0 [&_form_button]:px-4 [&_form_button]:rounded-full [&_form_button]:h-9 [&_form_button]:bg-(--action) [&_form_button]:text-[14px] [&_form_button]:font-medium [&_form_button]:text-(--on-action) [&_form_button]:transition-opacity [&_form_button]:duration-200 [&_form_button]:ease-[ease] [&.is-open]:grid-rows-[1fr] [&_form_button:disabled]:opacity-35 [&_form_button:disabled]:cursor-default"
          >
            <div>
              <form data-part="form">
                <input
                  data-part="your-reply"
                  type="text"
                  aria-label="Your reply"
                  placeholder="Post your reply"
                  maxLength={280}
                  autoComplete="off"
                />
                <button data-part="reply" type="submit" disabled>Reply</button>
              </form>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
