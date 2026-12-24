// @ts-nocheck
"use client";
/* Button from Okkernoot, https://okkernoot.dev/lib/#/c/Button. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Button.css";

export function Button() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query }) => {
    var w = query("#bt");
    w.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      if ("busy" in b.dataset) {
        var t = b.textContent;
        b.classList.add("is-busy");
        b.insertAdjacentHTML("beforeend", '<span class="cf-spin"></span>');
        setTimeout(function () {
          b.classList.remove("is-busy");
          b.textContent = "Sent";
          setTimeout(function () {
            b.textContent = t;
          }, 1500);
        }, 1400);
      } else if ("copy" in b.dataset) {
        var s = b.querySelector("span"),
          v = b.querySelector("svg"),
          o = v.outerHTML;
        s.textContent = "Copied";
        v.outerHTML =
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.500L19 7.5"/></svg>';
        setTimeout(function () {
          s.textContent = "Copy link";
          b.querySelector("svg").outerHTML = o;
        }, 1500);
      } else if ("sure" in b.dataset) {
        if (b.dataset.sure) {
          b.dataset.sure = "";
          b.textContent = "Delete account";
          ContentFirst.toast("Account deleted", "Undo", function () {});
        } else {
          b.dataset.sure = "1";
          b.textContent = "Yes, delete it";
          setTimeout(function () {
            if (b.dataset.sure) {
              b.dataset.sure = "";
              b.textContent = "Delete account";
            }
          }, 2600);
        }
      } else ContentFirst.toast(b.textContent.trim() || b.getAttribute("aria-label"));
    });
  }), []);
  return (
    <div className="okk" data-okk="Button" ref={root}>
      <div className="cf-shw" id="bt">
        <div className="cf-shw__r">
          Weight{" "}<div>
            <button data-part="save-changes" className="cf-b cf-b--main" type="button">Save changes</button>
            <button data-part="preview" className="cf-b cf-b--soft" type="button">Preview</button>
            <button data-part="share" className="cf-b cf-b--line" type="button">Share</button>
            <button data-part="cancel" className="cf-b cf-b--text" type="button">Cancel</button>
          </div>
        </div>
        <div className="cf-shw__r">
          Size{" "}<div>
            <button data-part="add" className="cf-b cf-b--main cf-b--s" type="button">Add</button>
            <button data-part="add-client" className="cf-b cf-b--main" type="button">Add client</button>
            <button data-part="add-first-client" className="cf-b cf-b--main cf-b--l" type="button">Add your first client</button>
          </div>
        </div>
        <div className="cf-shw__r">
          With an icon{" "}<div>
            <button data-part="new-booking" className="cf-b cf-b--main" type="button">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>New booking
            </button>
            <button data-part="continue" className="cf-b cf-b--soft" type="button">
              Continue<svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button data-part="share" className="cf-b cf-b--soft cf-b--i" type="button" aria-label="Share">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 14V4M8.5 7 12 3.5 15.5 7M7 11H6a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1h-1"
                />
              </svg>
            </button>
            <button data-part="like" className="cf-b cf-b--line cf-b--i" type="button" aria-label="Like">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d="M12 19.500S4.5 15 4.5 9.700A4 4 0 0 1 12 7.500a4 4 0 0 1 7.5 2.200C19.5 15 12 19.5 12 19.500z"
                />
              </svg>
            </button>
          </div>
        </div>
        <div className="cf-shw__r">
          State{" "}<div>
            <button data-part="send-invoice" className="cf-b cf-b--main" type="button" data-busy="">Send invoice</button>
            <button data-part="copy-link" className="cf-b cf-b--soft" type="button" data-copy="">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="12" height="12" rx="2.5" />
                <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
              </svg>
              <span>Copy link</span>
            </button>
            <button data-part="sold-out" className="cf-b cf-b--main" type="button" disabled>Sold out</button>
          </div>
        </div>
        <div className="cf-shw__r">
          Cannot be undone{" "}<div><button data-part="delete-account" className="cf-b cf-b--red" type="button" data-sure="">Delete account</button></div>
        </div>
      </div>
    </div>
  );
}
