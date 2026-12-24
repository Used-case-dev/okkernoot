// @ts-nocheck
"use client";
/* StackPicker from Okkernoot, https://okkernoot.dev/lib/#/c/StackPicker. Text, data and pictures are samples: put in your own. */
import "./okkernoot.js";
import "./okkernoot.css";
import "./StackPicker.css";

export function StackPicker() {
  return (
    <div className="okk" data-okk="StackPicker">
      <section className="cf-fan">
        <h2>Design partner for<span>people who build</span></h2>
        <div className="cf-fan__r">
          <a data-part="work" href="#" data-do="toast:Opens the work">
            <img src="https://okkernoot.dev/lib/media/work/wallet.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/work/schedule.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/work/pass.jpg" alt="" />Work
          </a>
          <a data-part="prints" href="#" data-do="toast:Opens the prints">
            <img src="https://okkernoot.dev/lib/media/art/moire.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/art/field.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/art/halftone.jpg" alt="" />Prints
          </a>
          <a data-part="people" href="#" data-do="toast:Opens about us">
            <img src="https://okkernoot.dev/lib/media/photos/head-arjun.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/photos/head-lina.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/photos/head-sanne.jpg" alt="" />People
          </a>
          <a data-part="clients" href="#" data-do="toast:Opens the clients">
            <img src="https://okkernoot.dev/lib/media/photos/bread.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/photos/barber.jpg" alt="" /><img src="https://okkernoot.dev/lib/media/photos/bike-shop.jpg" alt="" />Clients
          </a>
        </div>
        <div className="cf-row2">
          <button data-part="plan-call" className="cf-lbtn" type="button" data-do="toast:Opens the calendar">Plan a call</button>
          <button
            data-part="copy-mail-address"
            className="cf-lbtn cf-lbtn--soft"
            type="button"
            data-do="copy:hello@studionorth.com"
          >
            Copy mail address
          </button>
        </div>
      </section>
    </div>
  );
}
