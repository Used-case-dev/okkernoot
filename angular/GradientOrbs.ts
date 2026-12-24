// @ts-nocheck
/* GradientOrbs from Okkernoot, https://okkernoot.dev/lib/#/c/GradientOrbs. Text, data and pictures are samples: put in your own. */
import { Component, ElementRef, ViewEncapsulation, inject } from "@angular/core";
import { mount } from "./okkernoot.js";

@Component({
  selector: "okk-gradient-orbs",
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  host: { class: "okk", "data-okk": "GradientOrbs" },
  styleUrls: ["./okkernoot.css"],
  template: `
    <div class="x-go w-full max-w-225 my-0 mx-auto py-8 px-6 max-[600px]:py-5 max-[600px]:px-2" id="x-go">
      <div
        class="x-go-s relative w-full aspect-[3/2] touch-pan-y cursor-grab max-[600px]:aspect-[2/3] active:cursor-grabbing"
        data-part="marble"
        data-drag
        role="img"
        aria-label="Six glass marbles. Drag to roll one."
      >
        <canvas class="block size-full"></canvas>
      </div>
    </div>
  `,
})
export class GradientOrbs {
  root = inject(ElementRef).nativeElement;

  ngAfterViewInit() {
    this.stop = mount(this.root, ({ query, onPage }) => {
      /* Glass marbles: every pixel looks through the glass at the ribbons inside. Drag one and it rolls. */
      var w = query("#x-go"), s = w.querySelector(".x-go-s"), c = s.firstElementChild, g = c.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }), N = ["Cat's eye", "Oxblood", "Sea glass", "Beehive", "Milk", "Night"], calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      var F = "precision highp float;uniform vec2 res,off;uniform mat3 rot;uniform float kind,dark;" +
        "vec3 pal(float k,float i){vec3 a,b,d;if(k<.5){a=vec3(.98,.76,.12);b=vec3(.10,.46,.22);d=vec3(.93,.36,.10);}else if(k<1.5){a=vec3(.52,.05,.05);b=vec3(.96,.93,.86);d=vec3(.70,.12,.08);}else if(k<2.5){a=vec3(.90,.98,.95);b=vec3(.06,.52,.56);d=vec3(.02,.30,.44);}else if(k<3.5){a=vec3(.96,.66,.14);b=vec3(.13,.08,.05);d=vec3(.99,.86,.45);}else if(k<4.5){a=vec3(.97,.96,.94);b=vec3(.15,.33,.66);d=vec3(.86,.90,.95);}else{a=vec3(.88,.92,1.);b=vec3(.05,.07,.16);d=vec3(.34,.44,.76);}return i<.5?a:(i<1.5?b:d);}" +
        "float h3(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}" +
        "vec4 body(vec3 q){float k=kind,r=length(q.xz),tw=k<.5?1.1:(k<1.5?3.1:(k<2.5?2.2:(k<3.5?0.:(k<4.5?2.6:1.4)))),a=atan(q.z,q.x)+q.y*tw;float e=smoothstep(.93,.7,length(q));" +
        "if(k>2.5&&k<3.5){float b=sin(q.y*11.+sin(a*2.)*.5);float in_=smoothstep(.9,.84,length(q));return vec4(mix(pal(k,1.),mix(pal(k,0.),pal(k,2.),.5+.5*sin(a*3.)),smoothstep(-.15,.15,b)),in_*.55);}" +
        "if(k>3.5&&k<4.5){float b=sin(a*2.+sin(q.y*4.)*.8);float in_=smoothstep(.97,.9,length(q));return vec4(mix(pal(k,0.),pal(k,1.),smoothstep(.74,.93,b)),in_*.5);}" +
        "if(k>4.5){vec3 z=floor(q*15.);float st=step(.972,h3(z))*smoothstep(.45,.1,length(fract(q*15.)-.5));float ne=smoothstep(.34,.0,abs(q.y+.32*sin(a)))*smoothstep(.95,.3,r);return vec4(pal(k,1.)*1.1+pal(k,2.)*ne*.9+st*3.,.16+st*.8+ne*.08);}" +
        "float v=k<.5?1.5:(k<1.5?2.:1.5),ph=a*v,sheet=abs(sin(ph))*max(r,.05);float th=k<1.5&&k>.5?.105:.062;float lim=k<.5?.6:.72;float den=smoothstep(th,th*.35,sheet)*smoothstep(lim,lim-.12,r)*e;float side=mod(floor(ph/3.14159+.5),3.);return vec4(pal(k,side),den*.62);}" +
        "void main(){vec2 p=(gl_FragCoord.xy-off)/(res*.5);p.x*=res.x/res.y;p.y-=.12;p/=.74;float r2=dot(p,p),r=sqrt(r2),aa=2.7/res.y;vec4 o=vec4(0.);" +
        "vec2 sp=vec2(p.x*.86-.02,(p.y+1.02)*4.6);float sh=max(0.,exp(-dot(sp,sp)*1.9)-.03)*smoothstep(1.3,.8,abs(p.x));vec3 tint=mix(pal(kind,0.),pal(kind,2.),.5);vec2 cp=vec2(p.x*1.5-.1,(p.y+1.03)*7.);float ca=max(0.,exp(-dot(cp,cp)*2.2)-.02)*(kind>4.5?.12:.5);float sa=sh*mix(.34,.62,dark);o=vec4(tint*ca*.8,min(1.,sa+ca*.34));" +
        "if(r<1.+aa){float z=sqrt(max(0.,1.-r2));vec3 n=vec3(p,z);vec3 rd=refract(vec3(0.,0.,-1.),n,.667);float L=-2.*dot(n,rd);vec3 acc=vec3(0.);float al=0.;float j=h3(vec3(gl_FragCoord.xy,1.))*.6;for(int i=0;i<44;i++){vec3 q=n+rd*L*(float(i)+j)/44.;vec4 b=body(rot*q);float li=.72+.42*smoothstep(-.8,.9,dot(normalize(q+.001),vec3(-.35,.75,.55)));float d=b.a*.72*(1.-al);acc+=b.rgb*li*d;al+=d;}" +
        "vec3 ex=n+rd*L;float bg=smoothstep(-1.,.9,-ex.y);vec3 gl=mix(vec3(.80,.86,.84),vec3(1.),bg)*mix(1.,.62,dark);if(kind>1.5&&kind<2.5)gl*=vec3(.62,.93,.90);if(kind<.5)gl*=vec3(.90,.97,.90);if(kind>4.5)gl=vec3(.05,.06,.12);gl*=.76+.3*smoothstep(1.,.2,r);gl+=tint*pow(max(0.,dot(normalize(ex),normalize(vec3(.35,-.8,-.2)))),7.)*.55;vec3 col=acc+gl*(1.-al);" +
        "float fr=pow(1.-z,3.2);col=mix(col,vec3(1.)*mix(.96,.5,dark),fr*.42);col*=1.-.36*smoothstep(.8,1.,r)*smoothstep(.5,-.9,p.y+p.x*.3);vec3 rf=reflect(vec3(0.,0.,-1.),n);vec2 wq=vec2(rf.x+.52,rf.y-.60);wq=mat2(.94,.34,-.34,.94)*wq;float win=smoothstep(.25,.19,abs(wq.x))*smoothstep(.31,.25,abs(wq.y))*smoothstep(.0,.035,abs(wq.x))*smoothstep(.0,.03,abs(wq.y-.02));col+=win*vec3(1.,.99,.96)*.86;float bk=smoothstep(.62,.95,-rf.y-.2)*smoothstep(-.6,.6,rf.x)*.22;col+=bk;float m=1.-smoothstep(1.-aa,1.+aa,r);o=vec4(col*m+o.rgb*(1.-m),m+o.a*(1.-m));}gl_FragColor=o;}";
      if (!g) { s.style.background = "var(--surface-sunk)"; return; }
      function sh(t, x) { var q = g.createShader(t); g.shaderSource(q, x); g.compileShader(q); if (!g.getShaderParameter(q, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(q)); return q; }
      var P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")); g.attachShader(P, sh(g.FRAGMENT_SHADER, F)); g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(P, 0, "p"); var ap = g.getAttribLocation(P, "p"); g.enableVertexAttribArray(ap); g.vertexAttribPointer(ap, 2, g.FLOAT, false, 0, 0); var U = {}; ["res", "off", "rot", "kind", "dark"].forEach(function (u) { U[u] = g.getUniformLocation(P, u); });
      var C = 3, R = 2, M = N.map(function (n, i) { var e = document.createElement("span"); e.className = "x-go-n absolute w-[calc(100%_/_var(--c))] text-[14px]/[20px] text-center font-normal text-(--ink-muted) pointer-events-none [font-feature-settings:normal]"; e.textContent = n; s.append(e); var m = { e: e, r: [1, 0, 0, 0, 1, 0, 0, 0, 1], x: .1 + i * .02, y: .16 }; turn(m, i * .9, .5 + i * .37); return m; });
      function mul(a, b) { var o = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) o[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return o; }
      /* Rolls about the screen axes, kept as the inverse so the shader can look back. */
      function turn(m, dx, dy) { var a = Math.cos(dx), b = Math.sin(dx), e = Math.cos(dy), f = Math.sin(dy); m.r = mul(m.r, mul([a, 0, -b, 0, 1, 0, b, 0, a], [1, 0, 0, 0, e, f, 0, -f, e])); }
      function size() { C = innerWidth > 600 ? 3 : 2; R = 6 / C; var d = Math.min(1.75, devicePixelRatio || 1); c.width = s.clientWidth * d; c.height = s.clientHeight * d; s.style.setProperty("--c", C); M.forEach(function (m, i) { m.e.style.left = (i % C) * 100 / C + "%"; m.e.style.bottom = (R - 1 - (i / C | 0)) * 100 / R + "%"; }); }
      function draw() { var W = c.width / C, H = c.height / R, k = document.documentElement.getAttribute("data-theme"); g.uniform1f(U.dark, k === "dark" || k === "glass" ? 1 : 0); g.enable(g.SCISSOR_TEST); M.forEach(function (m, i) { var x = (i % C) * W, y = (R - 1 - (i / C | 0)) * H; g.viewport(x, y, W, H); g.scissor(x, y, W, H); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.uniform2f(U.res, W, H); g.uniform2f(U.off, x + W / 2, y + H / 2); g.uniform1f(U.kind, i); g.uniformMatrix3fv(U.rot, false, [m.r[0], m.r[3], m.r[6], m.r[1], m.r[4], m.r[7], m.r[2], m.r[5], m.r[8]]); g.drawArrays(g.TRIANGLES, 0, 3); }); }
      var hold = null, lx, ly, seen = true, raf = 0, last = 0;
      function go(t) { raf = 0; var d = Math.min(40, t - last) / 1000; last = t; M.forEach(function (m) { if (m === hold) return; turn(m, m.x * d, m.y * d); var f = Math.pow(.32, d); m.x = (m.x - .12) * f + .12; m.y = (m.y - .1) * f + .1; }); draw(); if (seen && !calm) raf = requestAnimationFrame(go); }
      s.onpointerdown = function (e) { var b = s.getBoundingClientRect(); hold = M[Math.min(5, ((e.clientY - b.top) / b.height * R | 0) * C + ((e.clientX - b.left) / b.width * C | 0))]; lx = e.clientX; ly = e.clientY; hold.x = hold.y = 0; s.setPointerCapture(e.pointerId); };
      s.onpointermove = function (e) { if (!hold) return; var q = 2.8 / (s.clientWidth / C), dx = (e.clientX - lx) * q, dy = (e.clientY - ly) * q; turn(hold, dx, dy); hold.x = hold.x * .6 + dx * 24; hold.y = hold.y * .6 + dy * 24; lx = e.clientX; ly = e.clientY; if (calm) draw(); }; s.onpointerup = s.onpointercancel = function () { hold = null; };
      size(); onPage(window, "resize", function () { size(); draw(); }); new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(go); } }).observe(s);
    });
  }

  ngOnDestroy() {
    this.stop?.();
  }
}
