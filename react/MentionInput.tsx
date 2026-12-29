// @ts-nocheck
"use client";
/* MentionInput from Okkernoot, https://okkernoot.dev/lib/#/c/MentionInput. Text, data and pictures are samples: put in your own. */
import { useEffect, useRef } from "react";
import { mount } from "./okkernoot.js";
import "./okkernoot.css";

export function MentionInput() {
  const root = useRef(null);
  useEffect(() => mount(root.current, ({ byId }) => {
    (function(){var M='https://okkernoot.dev/lib/media/photos/',P=[['Joris de Vries','Design','head-joris.jpg'],['Lina Bakker','Texts','head-lina.jpg'],['Sanne Visser','Customer care','head-sanne.jpg'],['Arjun Mehta','Backend','head-arjun.jpg'],['David Smit','Sales','head-david.jpg'],['Emma Jansen','Marketing','head-emma.jpg']];
    var w=byId('mn'),ed=w.querySelector('.cf-mention-ed'),pop=w.querySelector('.cf-pop'),hits=[],ai=0,at=null;
    function find(){var sel=getSelection(),node,off;if(sel.rangeCount&&ed.contains(sel.anchorNode)&&sel.anchorNode.nodeType===3){node=sel.anchorNode;off=sel.anchorOffset}else{node=ed.lastChild;if(!node||node.nodeType!==3)return null;off=node.length}
     var m=node.data.slice(0,off).match(/@(\w*)$/);return m?{node:node,end:off,start:off-m[0].length,q:m[1].toLowerCase()}:null}
    function render(){at=find();if(!at){pop.hidden=true;return}hits=P.filter(function(p){return p[0].toLowerCase().indexOf(at.q)===0||p[0].split(' ')[1].toLowerCase().indexOf(at.q)===0});if(!hits.length){pop.hidden=true;return}ai=Math.min(ai,hits.length-1);pop.hidden=false;
     pop.innerHTML=hits.map(function(p,i){return '<button data-part=option class="cf-listbox__o flex items-center gap-2 w-full h-9 py-0 pr-3 pl-2 rounded-(--radius-md) border-0 bg-transparent bg-none text-[14px]/[20px] font-normal text-(--ink) text-left cursor-pointer [transition:background-color_var(--dur-fast),opacity_.2s] [font-feature-settings:normal] [&_small]:text-[12px]/[16px] [&_small]:font-normal [&_small]:text-(--ink-faint) [&_small]:[font-feature-settings:normal] [&_img]:size-5 [&_img]:rounded-full [&_img]:object-cover active:opacity-72 hover:bg-(--surface-hover) [&.is-active]:bg-(--surface-hover) aria-selected:text-(--ink-strong)'+(i===ai?' is-active':'')+'" role="option" aria-selected="false" data-i="'+i+'"><img src="'+M+p[2]+'" alt="">'+p[0]+' <small>'+p[1]+'</small></button>'}).join('')}
    function pick(p){var t=at.node,after=t.splitText(at.start);after.data=after.data.slice(at.end-at.start);var s=document.createElement('span');s.className='cf-at py-0 px-0.5 rounded-[4px] bg-(--accent-soft) text-(--accent-ink)';s.contentEditable='false';s.textContent='@'+p[0].split(' ')[0];t.parentNode.insertBefore(s,after);after.data='\u00a0'+after.data;var r=document.createRange();r.setStart(after,1);r.collapse(true);var sel=getSelection();sel.removeAllRanges();sel.addRange(r);ed.focus();pop.hidden=true}
    ed.addEventListener('input',function(){ai=0;render()});
    ed.addEventListener('keydown',function(e){if(pop.hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ai=Math.max(0,Math.min(hits.length-1,ai+(e.key==='ArrowDown'?1:-1)));render()}else if(e.key==='Enter'){e.preventDefault();pick(hits[ai])}else if(e.key==='Escape')pop.hidden=true});
    pop.addEventListener('mousedown',function(e){var o=e.target.closest('[role=option]');if(o){e.preventDefault();at=at||find();pick(hits[+o.dataset.i])}});
    render();})();
  }), []);
  return (
    <div className="okk" data-okk="MentionInput" ref={root}>
      <div
        style={{ padding: "28px", width: "100%", maxWidth: "480px", margin: "0 auto", boxSizing: "border-box" }}
      >
        <div className="relative" id="mn">
          <div
            data-part="comment"
            className="cf-mention-ed min-h-24 py-2 px-3 rounded-(--radius-md) bg-(--surface-chip) text-[14px]/[24px] font-normal text-(--ink) outline-none [transition:background-color_var(--dur-fast),box-shadow_var(--dur-fast)] [font-feature-settings:normal] focus:bg-(--surface-raised) focus:shadow-[0_0_0_1px_var(--control-line)] empty:before:content-[attr(data-ph)] empty:before:text-(--ink-faint)"
            contentEditable suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label="Comment"
            data-ph="Write a comment, @ to mention someone"
          >
            Can you check the texts,{" "}<span
              data-part="text"
              className="cf-at py-0 px-0.5 rounded-[4px] bg-(--accent-soft) text-(--accent-ink)"
              contentEditable suppressContentEditableWarning
            >
              @Lina
            </span>? And @jo
          </div>
          <div
            className="cf-pop absolute top-[calc(100%_+_6px)] left-3 z-20 min-w-60 p-1.5 rounded-(--radius-lg) bg-(--surface-raised) shadow-(--shadow-pop) animate-[cf-pop-in_var(--dur-base)_var(--ease-out)_backwards] origin-[top_left] [transition:opacity_.18s_var(--ease-out),translate_.42s_var(--spring),display_.18s_allow-discrete] [&[hidden]]:hidden [&[hidden]]:opacity-0 [&[hidden]]:pointer-events-none [&[hidden]]:[translate:0_-4px]"
            role="listbox"
          />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "12px" }}>
          <button
            data-part="post"
            className="inline-flex items-center gap-(--space-2) h-(--control-height) py-0 px-4 rounded-(--radius-pill) border-0 bg-(--action) text-[14px]/[20px] font-medium whitespace-nowrap no-underline text-(--on-action) cursor-pointer [transition:background-color_.2s_var(--ease-out),opacity_.2s_var(--ease-out),transform_.45s_var(--spring)] [font-feature-settings:normal] active:transform-[scale(.98)] disabled:opacity-40 disabled:pointer-events-none hover:bg-(--action) [&&]:hover:opacity-88 [&[hidden]]:hidden active:[transition-duration:.09s] focus-visible:outline-none focus-visible:shadow-[0_0_0_1px_var(--ink-strong)]"
            type="button"
            data-do="busy:Posted"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
