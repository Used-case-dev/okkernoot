// @ts-nocheck
"use client";
/* EditableField from Okkernoot, https://okkernoot.dev/lib/#/c/EditableField. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./EditableField.css";

export function EditableField() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll }) => {
    queryAll(".cf-edit").forEach(function (ed) {
      var v = ed.querySelector(".cf-edit__value"),
        f = ed.querySelector(".cf-edit__field"),
        pen = ed.querySelector(".cf-edit__pen"),
        t;
      function open() {
        f.value = v.textContent;
        ed.classList.add("is-editing");
        ed.classList.remove("is-saved");
        f.focus();
        if (f.select) f.select();
      }
      function close(save) {
        if (!ed.classList.contains("is-editing")) return;
        var changed = save && f.value.trim() !== v.textContent;
        if (save) v.textContent = f.value.trim();
        ed.classList.remove("is-editing");
        if (changed) {
          ed.classList.add("is-saved");
          clearTimeout(t);
          t = setTimeout(function () {
            ed.classList.remove("is-saved");
          }, 1600);
        }
        pen.focus();
      }
      pen.addEventListener("click", function () {
        ContentFirst.smooth(open, ".cf-edit");
      });
      f.addEventListener("blur", function () {
        close(true);
      });
      f.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          e.preventDefault();
          close(false);
        }
        if (e.key === "Enter" && (f.tagName !== "TEXTAREA" || e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          close(true);
        }
      });
    });
  }), []);
  return (
    <div className="okk" data-okk="EditableField" ref={root}>
      <div
        className="cf-edits"
        style={{ padding: "28px", width: "100%", maxWidth: "560px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="cf-edit">
          <span className="cf-meta">Name</span>
          <div className="cf-edit__row">
            <span className="cf-edit__value" data-empty="Still empty">Light Room</span>
            <input data-part="name" className="cf-input cf-edit__field" type="text" aria-label="Name" />
            <button
              data-part="edit-name"
              type="button"
              className="cf-ib cf-edit__pen"
              data-tip="Edit"
              aria-label="Edit name"
            >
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
                <path d="M4 20h4L19 9l-4-4L4 16z" />
                <path d="m13.5 6.5 4 4" />
              </svg>
            </button>
            <span className="cf-edit__ok" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>
            </span>
          </div>
        </div>
        <div className="cf-edit">
          <span className="cf-meta">Mail</span>
          <div className="cf-edit__row">
            <span className="cf-edit__value" data-empty="Still empty">hello@lightroom.com</span>
            <input data-part="mail" className="cf-input cf-edit__field" type="email" aria-label="Mail" />
            <button
              data-part="edit-mail"
              type="button"
              className="cf-ib cf-edit__pen"
              data-tip="Edit"
              aria-label="Edit mail"
            >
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
                <path d="M4 20h4L19 9l-4-4L4 16z" />
                <path d="m13.5 6.5 4 4" />
              </svg>
            </button>
            <span className="cf-edit__ok" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>
            </span>
          </div>
        </div>
        <div className="cf-edit">
          <span className="cf-meta">About the studio</span>
          <div className="cf-edit__row">
            <span className="cf-edit__value" data-empty="Still empty">
              Yoga and meditation in Utrecht. Classes in the morning and the evening.
            </span>
            <textarea
              data-part="about-the-studio"
              className="cf-input cf-edit__field"
              aria-label="About the studio"
              rows={3}
            />
            <button
              data-part="edit-about-studio"
              type="button"
              className="cf-ib cf-edit__pen"
              data-tip="Edit"
              aria-label="Edit about the studio"
            >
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
                <path d="M4 20h4L19 9l-4-4L4 16z" />
                <path d="m13.5 6.5 4 4" />
              </svg>
            </button>
            <span className="cf-edit__ok" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 4 4 10-10" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
