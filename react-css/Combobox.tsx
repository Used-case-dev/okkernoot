// @ts-nocheck
"use client";
/* Combobox from Okkernoot, https://okkernoot.dev/lib/#/c/Combobox. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Combobox.css";

export function Combobox() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ query, onPage }) => {
    var P = [
      "Amsterdam",
      "Rotterdam",
      "Utrecht",
      "The Hague",
      "Eindhoven",
      "Groningen",
      "Haarlem",
      "Arnhem",
      "Nijmegen",
      "Leiden",
      "Maastricht",
      "Zwolle",
      "Breda",
      "Delft",
      "Edam",
      "Zaandam",
      "Schiedam",
      "Tilburg",
      "Amersfoort",
      "Apeldoorn",
    ];
    var wrap = query("#combo"),
      inp = query("#cbi"),
      pop = wrap.querySelector(".cf-pop"),
      list = pop.querySelector(".cf-pop__scroll"),
      hits = [],
      ai = 0;
    var CK =
      '<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
    function esc(s) {
      return s.replace(/[&<>]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c];
      });
    }
    function render() {
      var q = inp.value.trim().toLowerCase();
      hits = P.filter(function (p) {
        return p.toLowerCase().indexOf(q) > -1;
      }).slice(0, 7);
      ai = 0;
      if (!hits.length) {
        list.innerHTML = '<div class="cf-listbox__none">No city with "' + esc(inp.value) + '". Enter adds it.</div>';
        return;
      }
      list.innerHTML = hits
        .map(function (p, i) {
          var k = p.toLowerCase().indexOf(q);
          var t = q
            ? esc(p.slice(0, k)) + "<mark>" + esc(p.slice(k, k + q.length)) + "</mark>" + esc(p.slice(k + q.length))
            : esc(p);
          return (
            '<button data-part=option class="cf-listbox__o' +
            (i === ai ? " is-active" : "") +
            '" role="option" aria-selected="false" data-v="' +
            p +
            '">' +
            CK +
            "<span>" +
            t +
            "</span></button>"
          );
        })
        .join("");
    }
    function open(o) {
      pop.hidden = !o;
      inp.setAttribute("aria-expanded", o);
    }
    function pick(v) {
      if (P.indexOf(v) < 0) P.push(v);
      inp.value = v;
      open(false);
    }
    inp.addEventListener("input", function () {
      render();
      open(true);
    });
    inp.addEventListener("focus", function () {
      render();
      open(true);
    });
    inp.addEventListener("keydown", function (e) {
      var os = list.querySelectorAll("[role=option]");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (pop.hidden) {
          open(true);
          return;
        }
        ai = Math.max(0, Math.min(os.length - 1, ai + (e.key === "ArrowDown" ? 1 : -1)));
        os.forEach(function (o, i) {
          o.classList.toggle("is-active", i === ai);
        });
        if (os[ai]) os[ai].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (hits[ai]) pick(hits[ai]);
        else if (inp.value.trim()) pick(inp.value.trim());
      } else if (e.key === "Escape") open(false);
    });
    list.addEventListener("mousedown", function (e) {
      var o = e.target.closest("[role=option]");
      if (o) {
        e.preventDefault();
        pick(o.dataset.v);
      }
    });
    onPage(document, "click", function (e) {
      if (!wrap.contains(e.target)) open(false);
    });
    render();
  }), []);
  return (
    <div className="okk" data-okk="Combobox" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "340px", margin: "0 auto", boxSizing: "border-box", minHeight: "294px" }}
      >
        <div className="cf-field">
          <label htmlFor="cbi">Location</label>
          <div className="cf-dd cf-combo" id="combo">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              data-part="search-city"
              className="cf-input"
              id="cbi"
              role="combobox"
              aria-expanded="true"
              aria-controls="cbl"
              aria-autocomplete="list"
              autoComplete="off"
              placeholder="Search a city"
              defaultValue="dam"
            />
            <div className="cf-pop" role="listbox" id="cbl"><div className="cf-pop__scroll" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
