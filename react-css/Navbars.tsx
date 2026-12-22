// @ts-nocheck
"use client";
/* Navbars from Okkernoot, https://okkernoot.dev/lib/#/c/Navbars. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./Navbars.css";

export function Navbars() {
  return (
    <div className="okk">
      <div className="cf-nvs">
        <div>
          <b>Studio North</b>
          <a href="#" aria-current="page" data-do="toast:Work">Work</a>
          <a href="#" data-do="toast:Prices">Prices</a>
          <a href="#" data-do="toast:About">About</a>
          <span className="g" />
          <button className="cf-b cf-b--text" type="button" data-do="toast:Opens sign in">Sign in</button>
          <button className="cf-b cf-b--main" type="button" data-do="toast:Your free studio is ready">Start for free</button>
        </div>
        <div className="mid">
          <span>
            <a href="#" data-do="toast:Lamps">Lamps</a>
            <a href="#" data-do="toast:Chairs">Chairs</a>
            <a href="#" data-do="toast:Journal">Journal</a>
          </span>
          <b>GLOBE</b>
          <span>
            <button className="cf-b cf-b--i" type="button" aria-label="Search" data-do="toast:Opens search">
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
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-4-4" />
              </svg>
            </button>
            <button
              className="cf-b cf-b--soft cf-b--i"
              type="button"
              aria-label="Bag"
              data-do="toast:Your bag is empty"
            >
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
                <path d="M6 8h12l1 12H5z" />
                <path d="M9 10V7a3 3 0 0 1 6 0v3" />
              </svg>
            </button>
          </span>
        </div>
        <div>
          <b>Harbor</b>
          <label className="srch">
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
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4-4" />
            </svg>
            <input type="search" placeholder="Bikes, parts and repairs" aria-label="Search" />
          </label>
          <button className="cf-b cf-b--i" type="button" aria-label="Messages" data-do="toast:Nothing new">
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
              <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
              <path d="M10 20.500h4" />
            </svg>
          </button>
          <span className="cf-face"><img src="https://okkernoot.dev/lib/media/photos/head-joris.jpg" alt="Joris" /></span>
        </div>
        <div className="k">
          <b>north</b>
          <a href="#" data-do="toast:Trips">Trips</a>
          <a href="#" data-do="toast:Boats">Boats</a>
          <a href="#" data-do="toast:Stories">Stories</a>
          <span className="g" />
          <button className="cf-b cf-b--main" type="button" data-do="toast:Opens the calendar">Book</button>
        </div>
      </div>
    </div>
  );
}
