// @ts-nocheck
"use client";
/* Breadcrumb from Okkernoot, https://okkernoot.dev/lib/#/c/Breadcrumb. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";
import "./Breadcrumb.css";

export function Breadcrumb() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ queryAll, onPage }) => {
    queryAll('.cf-bc .cf-dd').forEach(function(dd){var b=dd.querySelector('button'),p=dd.querySelector('.cf-pop');
     b.addEventListener('click',function(e){e.preventDefault();var o=p.hidden;queryAll('.cf-bc .cf-pop').forEach(function(x){x.hidden=true});p.hidden=!o;b.setAttribute('aria-expanded',o)});
     p.addEventListener('click',function(e){var o=e.target.closest('.cf-listbox__o');if(!o)return;if(o.hasAttribute('aria-selected')){p.querySelectorAll('.cf-listbox__o').forEach(function(x){x.setAttribute('aria-selected',x===o)});var t=b.childNodes;for(var i=0;i<t.length;i++)if(t[i].nodeType===3&&t[i].data.trim()){t[i].data=o.textContent;break}}p.hidden=true;b.setAttribute('aria-expanded',false)})});
    onPage(document, 'click',function(e){if(!e.target.closest('.cf-bc .cf-dd'))queryAll('.cf-bc .cf-pop').forEach(function(x){x.hidden=true})});
    queryAll('.cf-bc a[href]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
  }), []);
  return (
    <div className="okk" data-okk="Breadcrumb" ref={root}>
      <div
        style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "22px", width: "100%", maxWidth: "508px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <nav className="cf-bc" aria-label="Breadcrumb">
          <a data-part="level" href="#">Projects</a>
          <span className="cf-bc__sep">/</span>
          <a data-part="level" href="#">Light Room</a>
          <span className="cf-bc__sep">/</span>
          <a data-part="level" aria-current="page">Schedule January</a>
        </nav>
        <nav className="cf-bc" aria-label="Breadcrumb">
          <a data-part="level" href="#">Studio North</a>
          <span className="cf-bc__sep">/</span>
          <span className="cf-dd" id="bcm">
            <button data-part="more-levels" type="button" aria-label="More levels" aria-expanded="false">…</button>
            <div className="cf-pop" hidden style={{ minWidth: "180px" }}>
              <button data-part="level" className="cf-listbox__o" type="button">Customers</button>
              <button data-part="level" className="cf-listbox__o" type="button">Garden Works Hoorn</button>
            </div>
          </span>
          <span className="cf-bc__sep">/</span>
          <a data-part="level" href="#">Campaigns</a>
          <span className="cf-bc__sep">/</span>
          <a data-part="level" aria-current="page">Spring 2027</a>
        </nav>
        <nav className="cf-bc" aria-label="Breadcrumb">
          <span className="cf-dd" id="bcw">
            <button data-part="level" type="button" aria-expanded="false">
              <span className="cf-bc__ws"><img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" /></span>Studio North<svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m7 10 5-5 5 5M7 14l5 5 5-5" />
              </svg>
            </button>
            <div className="cf-pop" hidden style={{ minWidth: "200px" }}>
              <button data-part="level" className="cf-listbox__o" type="button" aria-selected="true">
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Studio North
              </button>
              <button data-part="level" className="cf-listbox__o" type="button" aria-selected="false">
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Light Room
              </button>
            </div>
          </span>
          <span className="cf-bc__sep">/</span>
          <span className="cf-dd" id="bcp">
            <button
              data-part="level"
              type="button"
              aria-expanded="false"
              aria-current="page"
              style={{ color: "var(--ink-strong)", cursor: "pointer" }}
            >
              Website<svg
                viewBox="0 0 24 24"
                width="13"
                height="13"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m7 10 5-5 5 5M7 14l5 5 5-5" />
              </svg>
            </button>
            <div className="cf-pop" hidden style={{ minWidth: "200px" }}>
              <button data-part="level" className="cf-listbox__o" type="button" aria-selected="true">
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Website
              </button>
              <button data-part="level" className="cf-listbox__o" type="button" aria-selected="false">
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Schedule
              </button>
              <button data-part="level" className="cf-listbox__o" type="button" aria-selected="false">
                <svg
                  className="ck"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 12 4 4 10-10" />
                </svg>Invoices
              </button>
            </div>
          </span>
        </nav>
      </div>
    </div>
  );
}
