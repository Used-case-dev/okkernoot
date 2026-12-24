// @ts-nocheck
"use client";
/* ButtonKinds from Okkernoot, https://okkernoot.dev/lib/#/c/ButtonKinds. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./ButtonKinds.css";

export function ButtonKinds() {
  return (
    <div className="okk" data-okk="ButtonKinds">
      <div className="x-bk">
        <button data-part="save-changes" type="button">Save changes</button>{" "}
        <button data-part="preview" type="button" className="soft">Preview</button>{" "}
        <button data-part="share" type="button" className="line">Share</button>{" "}
        <button data-part="read-the-rest" type="button" className="text">Read the rest</button>{" "}
        <button data-part="press-me" type="button" className="key">Press me</button>{" "}
        <button data-part="turn" type="button" className="rim">Turn it on</button>{" "}
        <button data-part="order-now" type="button" className="sq">Order now</button>{" "}
        <button data-part="get-ticket" type="button" className="cut">Get a ticket</button>{" "}
        <button data-part="start" type="button" className="ico">
          Start<i>
            <svg
              className="ok-arrow-right"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              overflow="visible"
              aria-hidden="true"
            >
              <path d="M4 12h15M13 6l6 6-6 6" className="o" style={{ "--m": "3px 0" }} />
            </svg>
          </i>
        </button>{" "}
        <button data-part="book-table-tonight" type="button" className="two">Book a table<small>Tonight at 19:30</small></button>{" "}
        <button data-part="call" type="button" className="face">
          <img src="https://okkernoot.dev/lib/media/photos/head-emma.jpg" alt="" />Call Emma
        </button>{" "}
        <button data-part="begin" type="button" className="big">Begin</button>
      </div>
    </div>
  );
}
