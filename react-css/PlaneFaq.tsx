// @ts-nocheck
"use client";
/* PlaneFaq from Okkernoot, https://okkernoot.dev/lib/#/c/PlaneFaq. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./PlaneFaq.css";

export function PlaneFaq() {
  return (
    <div className="okk" data-okk="PlaneFaq">
      <section className="x-pf" id="pf">
        <div>
          <h2>What shops ask{" "}<span>before the first round</span></h2>
          <a className="pill" href="#talk" data-part="ask-something-else">Ask something else</a>
        </div>
        <div>
          <details name="pf" open>
            <summary data-part="how-many-stops">From how many stops does it pay?<i /></summary>
            <p>From about eight a day. With fewer you see the shortest round yourself, and then a list on paper is faster.</p>
          </details>
          <details name="pf">
            <summary data-part="does-the-driver-need-an-app">Does the driver need an app?<i /></summary>
            <p>No. He gets a link by text message and opens it on his own phone. It also works in a street without a signal.</p>
          </details>
          <details name="pf">
            <summary data-part="can-i-change-the-round">Can I still change the round myself?<i /></summary>
            <p>Always. Drag a stop to another place, and the times of everyone behind it change along.</p>
          </details>
          <details name="pf">
            <summary data-part="nobody-home">What if nobody is home?<i /></summary>
            <p>You choose that per customer: to the neighbours, in a safe place with a photo, or back in the van for tomorrow.</p>
          </details>
          <details name="pf">
            <summary data-part="who-sees-the-addresses">Who gets to see the addresses?<i /></summary>
            <p>You and the driver of that day. Three months after the delivery the name and the house number are erased.</p>
          </details>
        </div>
      </section>
    </div>
  );
}
