/* MentionInput from Okkernoot, https://okkernoot.dev/lib/#/c/MentionInput. Text, data and pictures are samples: put in your own.
   An element of its own, for any site: WordPress, Webflow, Shopify, Laravel, Rails. Upload the files to one folder. */
import { mount, styles } from "./okkernoot.js";

const ready = styles(import.meta.url, "okkernoot.css", "MentionInput.css");

const HTML = `
  <div style="padding:28px;width:100%;max-width:480px;margin:0 auto;box-sizing:border-box">
    <div class="cf-mention" id="mn">
      <div
        data-part="comment"
        class="cf-mention__ed"
        contenteditable="true"
        role="textbox"
        aria-multiline="true"
        aria-label="Comment"
        data-ph="Write a comment, @ to mention someone"
      >Can you check the texts, <span data-part="text" class="cf-at" contenteditable="false">@Lina</span>? And @jo</div>
      <div class="cf-pop" role="listbox"></div>
    </div>
    <div style="display:flex;justify-content:flex-end;margin-top:12px">
      <button data-part="post" class="cf-btn cf-btn--primary" type="button" data-do="busy:Posted">Post</button>
    </div>
  </div>
`;

customElements.define("okk-mention-input", class extends HTMLElement {
  async connectedCallback() {
    this.classList.add("okk");
    this.dataset.okk = "MentionInput";
    if (!this.firstElementChild) this.innerHTML = HTML;
    this.style.visibility = "hidden";
    await ready;
    this.style.visibility = "";
    if (this.isConnected) this.stop = mount(this, ({ byId }) => {
      (function(){var M='https://okkernoot.dev/lib/media/photos/',P=[['Joris de Vries','Design','head-joris.jpg'],['Lina Bakker','Texts','head-lina.jpg'],['Sanne Visser','Customer care','head-sanne.jpg'],['Arjun Mehta','Backend','head-arjun.jpg'],['David Smit','Sales','head-david.jpg'],['Emma Jansen','Marketing','head-emma.jpg']];
      var w=byId('mn'),ed=w.querySelector('.cf-mention__ed'),pop=w.querySelector('.cf-pop'),hits=[],ai=0,at=null;
      function find(){var sel=getSelection(),node,off;if(sel.rangeCount&&ed.contains(sel.anchorNode)&&sel.anchorNode.nodeType===3){node=sel.anchorNode;off=sel.anchorOffset}else{node=ed.lastChild;if(!node||node.nodeType!==3)return null;off=node.length}
       var m=node.data.slice(0,off).match(/@(\w*)$/);return m?{node:node,end:off,start:off-m[0].length,q:m[1].toLowerCase()}:null}
      function render(){at=find();if(!at){pop.hidden=true;return}hits=P.filter(function(p){return p[0].toLowerCase().indexOf(at.q)===0||p[0].split(' ')[1].toLowerCase().indexOf(at.q)===0});if(!hits.length){pop.hidden=true;return}ai=Math.min(ai,hits.length-1);pop.hidden=false;
       pop.innerHTML=hits.map(function(p,i){return '<button data-part=option class="cf-listbox__o'+(i===ai?' is-active':'')+'" role="option" aria-selected="false" data-i="'+i+'"><img src="'+M+p[2]+'" alt="">'+p[0]+' <small>'+p[1]+'</small></button>'}).join('')}
      function pick(p){var t=at.node,after=t.splitText(at.start);after.data=after.data.slice(at.end-at.start);var s=document.createElement('span');s.className='cf-at';s.contentEditable='false';s.textContent='@'+p[0].split(' ')[0];t.parentNode.insertBefore(s,after);after.data='\u00a0'+after.data;var r=document.createRange();r.setStart(after,1);r.collapse(true);var sel=getSelection();sel.removeAllRanges();sel.addRange(r);ed.focus();pop.hidden=true}
      ed.addEventListener('input',function(){ai=0;render()});
      ed.addEventListener('keydown',function(e){if(pop.hidden)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ai=Math.max(0,Math.min(hits.length-1,ai+(e.key==='ArrowDown'?1:-1)));render()}else if(e.key==='Enter'){e.preventDefault();pick(hits[ai])}else if(e.key==='Escape')pop.hidden=true});
      pop.addEventListener('mousedown',function(e){var o=e.target.closest('[role=option]');if(o){e.preventDefault();at=at||find();pick(hits[+o.dataset.i])}});
      render();})();
    });
  }

  disconnectedCallback() {
    this.stop?.();
  }
});
