// @ts-nocheck
"use client";
/* PageSettings from Okkernoot, https://okkernoot.dev/lib/#/c/PageSettings. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./PageSettings.css";

export function PageSettings() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var w = query("#st"),
      nv = w.querySelector(".cf-pset__n"),
      fd = nv.querySelector("input"),
      S = [].slice.call(w.querySelectorAll("section")),
      bar = w.querySelector(".cf-savebar"),
      bb = bar.querySelectorAll("button"),
      F = [].slice.call(w.querySelectorAll(".cf-srow > input")),
      W = [].slice.call(w.querySelectorAll(".cf-sw2")),
      K = [].slice.call(w.querySelectorAll(".cf-looks button")),
      base;
    S.forEach(function (s, i) {
      nv.insertAdjacentHTML(
        "beforeend",
        '<a data-part=link href="#' + s.id + '" class="' + (i ? "" : "on") + '">' + s.dataset.t + "</a>",
      );
    });
    var A = [].slice.call(nv.querySelectorAll("a")),
      hold = 0;
    A.forEach(function (a, i) {
      a.onclick = function (e) {
        e.preventDefault();
        hold = Date.now() + 900;
        on(i);
        S[i].scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });
    function on(i) {
      A.forEach(function (a, j) {
        a.classList.toggle("on", i === j);
      });
    }
    onPage(window, 
      "scroll",
      function () {
        if (Date.now() < hold) return;
        var k = 0;
        S.forEach(function (s, i) {
          if (s.getBoundingClientRect().top < innerHeight * 0.35) k = i;
        });
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = S.length - 1;
        on(k);
      },
      { passive: true },
    );
    function snap() {
      return F.map(function (f) {
        return f.value;
      }).concat(
        W.map(function (x) {
          return x.getAttribute("aria-checked");
        }),
        K.map(function (x) {
          return x.getAttribute("aria-checked");
        }).indexOf("true"),
      );
    }
    function chk() {
      var n = snap().filter(function (x, i) {
        return x !== base[i];
      }).length;
      bar.classList.toggle("is-on", n > 0);
      if (n) bar.querySelector("span").textContent = n === 1 ? "One change" : n + " changes";
    }
    F.forEach(function (f) {
      f.oninput = chk;
    });
    W.forEach(function (x) {
      x.onclick = function () {
        x.setAttribute("aria-checked", x.getAttribute("aria-checked") !== "true");
        chk();
      };
    });
    K.forEach(function (k) {
      k.onclick = function () {
        K.forEach(function (q) {
          q.setAttribute("aria-checked", q === k);
        });
        chk();
      };
    });
    bb[0].onclick = function () {
      F.forEach(function (f, i) {
        f.value = base[i];
      });
      W.forEach(function (x, i) {
        x.setAttribute("aria-checked", base[F.length + i]);
      });
      K.forEach(function (k, i) {
        k.setAttribute("aria-checked", i === base[base.length - 1]);
      });
      chk();
    };
    bb[1].onclick = function () {
      base = snap();
      chk();
      ContentFirst.toast("Saved");
    };
    [].forEach.call(w.querySelectorAll("[data-con]"), function (b) {
      b.onclick = function () {
        var c = b.textContent === "Connect";
        b.textContent = c ? "Disconnect" : "Connect";
        b.classList.toggle("cf-b--main", !c);
        b.classList.toggle("cf-b--soft", c);
        ContentFirst.toast(c ? "Connected" : "Disconnected", "Undo", function () {
          b.click();
        });
      };
    });
    fd.oninput = function () {
      var q = fd.value.trim().toLowerCase(),
        any = 0;
      S.forEach(function (s, i) {
        var t = !q || s.dataset.t.toLowerCase().indexOf(q) >= 0,
          hit = 0;
        [].forEach.call(s.querySelectorAll(".cf-srow"), function (r) {
          var o = t || r.textContent.toLowerCase().indexOf(q) >= 0;
          r.hidden = !o;
          r.style.display = o ? "" : "none";
          if (o) hit = 1;
        });
        var lk = s.querySelector(".cf-looks");
        if (lk) {
          var l = t || lk.textContent.toLowerCase().indexOf(q) >= 0;
          lk.style.display = l ? "" : "none";
          if (l) hit = 1;
        }
        s.hidden = !hit;
        A[i].style.display = hit ? "" : "none";
        if (hit) any = 1;
      });
      w.querySelector("[data-none]").hidden = !!any;
    };
    w.querySelector("form").onsubmit = function (e) {
      e.preventDefault();
    };
    base = snap();
  }), []);
  return (
    <div className="okk" data-okk="PageSettings" ref={root}>
      <div className="cf-desk" id="st">
        <nav className="cf-desk__r" aria-label="Main">
          <img src="https://okkernoot.dev/lib/media/brand/tijd.svg" alt="Tijd" />
          <button data-part="today" type="button" aria-label="Today" data-do="toast:Today">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />
            </svg>
          </button>
          <button data-part="calendar" type="button" aria-label="Calendar" data-do="toast:Calendar">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="5.5" width="16" height="14" rx="2.5" />
              <path d="M8 3.500v4M16 3.500v4M4 10h16" />
            </svg>
          </button>
          <button data-part="team" type="button" aria-label="Team" data-do="toast:Team">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="8.5" r="3.2" />
              <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
              <path d="M16 5.600a3 3 0 0 1 0 5.800M17.5 14.400c1.7.7 2.7 2.3 3 4.6" />
            </svg>
          </button>
          <button data-part="files" type="button" aria-label="Files" data-do="toast:Files">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path
                d="M4 7a1.5 1.5 0 0 1 1.5-1.500h4L11.5 8h7A1.5 1.5 0 0 1 20 9.500v8a1.5 1.5 0 0 1-1.5 1.500h-13A1.5 1.5 0 0 1 4 17.500z"
              />
            </svg>
          </button>
          <button data-part="settings" type="button" aria-label="Settings" aria-current="page">
            <svg
              viewBox="0 0 24 24"
              width="21"
              height="21"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
              />
            </svg>
          </button>
          <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="Sanne" /></span>
        </nav>
        <main className="cf-desk__m">
          <div className="cf-pset">
            <nav className="cf-pset__n" aria-label="Settings">
              <input
                data-part="find-setting"
                type="search"
                placeholder="Find a setting"
                aria-label="Find a setting"
              />
            </nav>
            <form data-part="form">
              <section id="st-you" data-t="You">
                <h2>You</h2>
                <div className="cf-srow">
                  <span className="cf-face" style={{ "--s": "64px", flex: "none" }}>
                    <img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" />
                  </span>
                  <span><b>Photo</b>Square, at least 400 pixels</span>
                  <button
                    data-part="change"
                    className="cf-b cf-b--soft cf-b--s"
                    type="button"
                    data-do="toast:Choose a photo"
                  >
                    Change
                  </button>
                </div>
                <label className="cf-srow is-field">
                  <span><b>Name</b></span>
                  <input data-part="name" name="name" defaultValue="Sanne Visser" />
                </label>
                <label className="cf-srow is-field">
                  <span><b>Mail</b>This is where receipts go</span>
                  <input data-part="mail" name="mail" type="email" defaultValue="sanne@studionorth.com" />
                </label>
              </section>
              <section id="st-look" data-t="Look">
                <h2>Look</h2>
                <div className="cf-looks" role="radiogroup" aria-label="Look">
                  <button
                    data-part="look"
                    type="button"
                    role="radio"
                    aria-checked="true"
                    style={{ "--a": "#fff", "--b": "#ececee", "--c": "#18181b" }}
                  >
                    <i><span /></i>Light
                  </button>
                  <button
                    data-part="look"
                    type="button"
                    role="radio"
                    aria-checked="false"
                    style={{ "--a": "#18181b", "--b": "#2c2c31", "--c": "#fff" }}
                  >
                    <i><span /></i>Dark
                  </button>
                  <button
                    data-part="look"
                    type="button"
                    role="radio"
                    aria-checked="false"
                    style={{ "--a": "linear-gradient(105deg, #fff 50%, #18181b 50.2%)", "--b": "#a9a9b0", "--c": "#77777f" }}
                  >
                    <i><span /></i>Same as your device
                  </button>
                </div>
                <div className="cf-srow">
                  <span><b>Move less</b>Things appear without sliding in</span>
                  <button
                    data-part="option"
                    className="cf-sw2"
                    type="button"
                    role="switch"
                    aria-checked="false"
                    aria-label="Move less"
                  />
                </div>
              </section>
              <section id="st-news" data-t="Messages">
                <h2>Messages</h2>
                <div className="cf-srow">
                  <span><b>Someone books</b>Right away, on your phone</span>
                  <button
                    data-part="option"
                    className="cf-sw2"
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-label="Someone books"
                  />
                </div>
                <div className="cf-srow">
                  <span><b>Someone cancels</b>Right away, on your phone</span>
                  <button
                    data-part="option"
                    className="cf-sw2"
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-label="Someone cancels"
                  />
                </div>
                <div className="cf-srow">
                  <span><b>Your week</b>One mail on Monday at 8:00</span>
                  <button
                    data-part="option"
                    className="cf-sw2"
                    type="button"
                    role="switch"
                    aria-checked="false"
                    aria-label="Your week"
                  />
                </div>
              </section>
              <section id="st-con" data-t="Connected">
                <h2>Connected</h2>
                <div className="cf-srow">
                  <img src="https://okkernoot.dev/lib/media/brands-color/googlecalendar.svg" alt="" />
                  <span><b>Google Calendar</b>Both ways, last time a minute ago</span>
                  <button data-part="disconnect" className="cf-b cf-b--soft cf-b--s" type="button" data-con="">Disconnect</button>
                </div>
                <div className="cf-srow">
                  <img src="https://okkernoot.dev/lib/media/brands-color/stripe.svg" alt="" />
                  <span><b>Stripe</b>Your bookings can be paid</span>
                  <button data-part="disconnect" className="cf-b cf-b--soft cf-b--s" type="button" data-con="">Disconnect</button>
                </div>
                <div className="cf-srow">
                  <img src="https://okkernoot.dev/lib/media/brands-color/slack.svg" alt="" />
                  <span><b>Slack</b>New bookings in one channel</span>
                  <button data-part="connect" className="cf-b cf-b--main cf-b--s" type="button" data-con="">Connect</button>
                </div>
              </section>
              <section id="st-end" data-t="Leave">
                <h2>Leave</h2>
                <div className="cf-srow">
                  <span><b>Take everything with you</b>Bookings, people and invoices as CSV</span>
                  <button
                    data-part="download"
                    className="cf-b cf-b--soft cf-b--s"
                    type="button"
                    data-do="busy:Sent to your mail"
                  >
                    Download
                  </button>
                </div>
                <div className="cf-srow">
                  <span><b>Delete this account</b>You have thirty days to come back</span>
                  <button
                    data-part="delete"
                    className="cf-b cf-b--soft cf-b--s"
                    type="button"
                    style={{ color: "var(--danger)" }}
                    data-do="toast:Type your name to be sure"
                  >
                    Delete
                  </button>
                </div>
              </section>
              <p
                data-none=""
                hidden
                style={{ font: "400 17px/26px var(--font-sans)", color: "var(--ink-strong)" }}
              >
                Nothing is called that. Try mail, look or Slack.
              </p>
            </form>
          </div>
          <div className="cf-savebar" role="status">
            <span />
            <button data-part="put-back" className="cf-b" type="button">Put back</button>
            <button data-part="save" className="cf-b" type="button">Save</button>
          </div>
        </main>
      </div>
    </div>
  );
}
