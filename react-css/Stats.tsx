// @ts-nocheck
"use client";
/* Stats from Okkernoot, https://okkernoot.dev/lib/#/c/Stats. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Stats.css";

export function Stats() {
  return (
    <div className="okk">
      <div
        style={{ padding: "28px 24px", width: "100%", maxWidth: "786px", margin: "0 auto", boxSizing: "border-box" }}
        className="cf-stats cf-stagger"
      >
        <div className="cf-stat">
          <span className="cf-meta">Users</span>
          <span className="cf-stat__value">1,764</span>
          <span className="cf-stat__delta">+12% this month</span>
        </div>
        <div className="cf-stat">
          <span className="cf-meta">Paying</span>
          <span className="cf-stat__value">57<small>%</small></span>
          <span className="cf-stat__delta">+3%</span>
        </div>
        <div className="cf-stat">
          <span className="cf-meta">Revenue</span>
          <span className="cf-stat__value">$6,856</span>
          <div className="cf-spark">
            <i className="" style={{ height: "30%" }} />
            <i className="" style={{ height: "42%" }} />
            <i className="" style={{ height: "38%" }} />
            <i className="" style={{ height: "50%" }} />
            <i className="" style={{ height: "46%" }} />
            <i className="" style={{ height: "58%" }} />
            <i className="" style={{ height: "40%" }} />
            <i className="" style={{ height: "52%" }} />
            <i className="" style={{ height: "61%" }} />
            <i className="" style={{ height: "48%" }} />
            <i className="" style={{ height: "55%" }} />
            <i className="on" style={{ height: "70%" }} />
            <i className="on" style={{ height: "64%" }} />
            <i className="on" style={{ height: "80%" }} />
            <i className="on" style={{ height: "72%" }} />
            <i className="on" style={{ height: "95%" }} />
          </div>
        </div>
        <div className="cf-stat">
          <span className="cf-meta">Churn</span>
          <span className="cf-stat__value">2.1<small>%</small></span>
          <span className="cf-stat__delta is-down">+0.4%</span>
        </div>
      </div>
    </div>
  );
}
