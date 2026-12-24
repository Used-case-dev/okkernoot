// @ts-nocheck
"use client";
/* Todo from Okkernoot, https://okkernoot.dev/lib/#/c/Todo. Text, data and pictures are samples: put in your own. */
import "./okkernoot.css";
import "./Todo.css";

export function Todo() {
  return (
    <div className="okk" data-okk="Todo">
      <div
        className="cf-col"
        style={{ width: "100%", maxWidth: "294px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <label className="cf-todo">
          <input data-part="option" type="checkbox" defaultChecked />
          <span>Write down the page framework</span>
        </label>
        <label className="cf-todo">
          <input data-part="option" type="checkbox" />
          <span>Build components</span>
        </label>
        <label className="cf-todo">
          <input data-part="option" type="checkbox" />
          <span>Choose animations</span>
        </label>
      </div>
    </div>
  );
}
