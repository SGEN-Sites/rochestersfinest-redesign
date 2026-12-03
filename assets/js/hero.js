/* hero.js: High Falls at dusk, alive. One WebGL layer over the still picture, plus a thin mist layer in front of the headline.
   Everything runs on continuous noise or a two-phase crossfade, so nothing ever visibly restarts.
   - water runs down the falls inside its mask and fades out at the lip; ripples and glints on the river
   - the sky drifts, cloud shadows cross the buildings, a few gulls cross the gorge
   - a freight train crosses the deck every 27 seconds, hidden by the depth map wherever something is nearer
   - real windows in the photo turn gold near the cursor and fade after it; how many are lit follows Rochester time
   Reduced motion, no WebGL, or a lost context: the still picture stays. */
(function () {
  'use strict';
  var d = document, W = window, hero = d.querySelector('[data-hero]'); if (!hero) return;
  var cv = hero.querySelector('.hero__gl'), mv = hero.querySelector('.hero__mist'), still = hero.querySelector('.hero__still');
  if (!cv || (W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var A = 2688 / 1520, ZOOM = 1.05, phone = W.matchMedia('(max-width:480px)').matches, lite = W.innerWidth < 900 || (navigator.maxTouchPoints > 0 && W.innerWidth < 1100);
  var dir = hero.dataset.dir, bg = hero.querySelector('.hero__bg'), FX = W.innerWidth < 701 ? .5263 : .5, FY = .4;

  var VS = 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}';
  var NOISE = 'uniform sampler2D N;float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(N,(i+f+.5)/256.).r;}' +
    'float fb(vec2 p){float s=0.,a=.5;for(int k=0;k<OCT;k++){s+=a*n(p);p=p*2.03+17.3;a*=.5;}return s;}';
  var FS = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n' +
    '#define OCT ' + (lite ? 3 : 5) + '\nvarying vec2 v;uniform sampler2D I,M,D,T;uniform float t,sc,amp,win,px,hov;uniform vec2 cam,mo;uniform vec4 vw,cr;uniform vec3 tr[6];\n' + NOISE + '\n' +
    'const vec2 AS=vec2(1.7684,1.);\n' +
    'vec3 im(vec2 z){return texture2D(I,(z-cr.xy)/cr.zw).rgb;}\n' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n' +
    // a gull: two wings on one flapping curve, and a small body
    'float gull(vec2 p,float s,float fl,float bk){p/=s;p.y-=p.x*bk;float x=abs(p.x);if(x>1.15||abs(p.y)>1.)return 0.;float e=px*1.2/s;' +
    'float w=-(.12+.46*fl)*sin(min(x,1.)*2.25)*(1.-.2*x)+.2*x*x;float th=.1*pow(max(0.,1.-x),.55)+.014;' +
    'float a=(1.-smoothstep(th-e,th+e,abs(p.y-w)))*(1.-smoothstep(1.-e,1.+e,x));' +
    'float b=1.-smoothstep(1.-e*5.,1.+e*5.,length(vec2(p.x/.27,(p.y-.02)/.095)));return clamp(max(a,b),0.,1.);}\n' +
    'void main(){vec2 uv=vw.xy+v*vw.zw;vec2 z0=(uv-.5)/' + ZOOM.toFixed(3) + '+.5;float d0=texture2D(D,z0).r;' +
    // camera: the cursor and the scroll move near things more than far ones
    'vec2 cm=cam*vec2(.019,.012)*amp;vec2 z=z0+cm*(1.-d0);z.y+=sc*.040*(1.-d0)-sc*.012*d0;' +
    'vec3 m=texture2D(M,z).rgb;vec3 dw=texture2D(D,z).rgb;float dp=dw.r;vec3 c=im(z);\n' +
    // sky: the clouds drift by a two-phase crossfade, the light breathes
    'vec2 dr=vec2(.020,-.0016)*amp;float s0=fract(t*.011),s1=fract(t*.011+.5);vec2 za=z-dr*(s0-.5),zb=z-dr*(s1-.5);' +
    'vec3 ka=mix(c,im(za),texture2D(M,za).b),kb=mix(c,im(zb),texture2D(M,zb).b);c=mix(c,mix(ka,kb,abs(1.-2.*s0)),m.b);' +
    'if(m.b>.01){float cl=fb(vec2(z.x*2.6-t*.014,z.y*7.));c+=vec3(1.,.76,.5)*(cl-.48)*.2*m.b*amp;}\n' +
    // cloud shadows over the city and the cliffs, never over the near trees
    (lite ? '' : 'float cs=fb(vec2(z.x*1.9-t*.018,z.y*2.2)+3.1);float sh=(1.-m.b)*smoothstep(.12,.34,dp)*amp;c*=1.-.34*smoothstep(.47,.7,cs)*sh;c*=1.+vec3(.2,.13,.05)*smoothstep(.44,.26,cs)*sh;\n') +
    // river: ripples and low sun glints
    'vec2 rd=vec2(0.);if(m.g>.01)rd=vec2(fb(vec2(z.x*18.,z.y*70.-t*.35))-.5,fb(vec2(z.x*22.+7.,z.y*55.+t*.28))-.5)*.0074*amp;' +
    'vec3 rv=im(z+rd);if(m.g>.01){float gl=n(vec2(z.x*230.+rd.x*900.,z.y*330.-t*.8))*n(vec2(z.x*170.-t*.5,z.y*250.+t*.3));rv+=vec3(1.,.78,.46)*smoothstep(.5,.86,gl)*(.1+dot(rv,vec3(.5)))*amp;}' +
    'c=mix(c,rv,m.g*(1.-m.r));\n' +
    // the falls: two phases of the same flow, faded out at the lip so nothing above bleeds in
    'float L=.045*smoothstep(.2,.95,texture2D(M,z-vec2(0.,.045)).r)*amp,p0=fract(t*.52),p1=fract(t*.52+.5);vec2 jx=vec2(0.);if(m.r>.01)jx.x=(n(vec2(z.x*90.,t*1.7))-.5)*.0025*amp;' +
    'vec3 fa=im(z+jx-vec2(0.,L*p0)),fz=im(z+jx-vec2(0.,L*p1));vec3 fl=mix(fa,fz,abs(1.-2.*p0));' +
    'if(m.r>.01){float sk=fb(vec2(z.x*74.,z.y*5.-t*2.7)),s2=fb(vec2(z.x*150.+4.,z.y*9.-t*3.6));fl+=vec3(1.,.95,.86)*(smoothstep(.54,.82,sk)*.18+smoothstep(.6,.85,s2)*.12)*amp;c=mix(c,fl,m.r);}\n' +
    // mist rising from the base
    'vec2 mc=(z-vec2(.47,.655))*vec2(1.,1.85);float rg=1.-smoothstep(0.,.31,length(mc));if(rg>0.){float mi=fb(z*vec2(5.,8.)+vec2(t*.045,t*.11))*.65+fb(z*vec2(11.,15.)+vec2(-t*.08,t*.2))*.35;c=mix(c,vec3(1.,.93,.83),smoothstep(.42,.86,mi)*rg*.6*amp*(1.-dw.b));}\n' +
    // the freight train, rigid on the deck, behind anything nearer
    'float cy=mod(t+3.,27.),fx=1.08-cy/20.*1.42;vec2 zt=z0+cm*.7;zt.y+=sc*.024;vec2 tu=vec2((zt.x-fx)/.232,(zt.y-.3368)/.0273);vec4 tt=texture2D(T,clamp(tu,0.,1.));' +
    'float vis=tt.a*step(0.,tu.x)*step(tu.x,1.)*step(0.,tu.y)*step(tu.y,1.)*smoothstep(.262,.292,dp)*smoothstep(.17,.215,zt.x)*(1.-smoothstep(.755,.80,zt.x));c=mix(c,tt.rgb*vec3(1.,.93,.85)*.92,vis);\n' +
    // windows: each pane has its own threshold, so they come on one by one
    'float halo=texture2D(D,z,3.4).g;if(halo>.004){float nr=0.;for(int k=0;k<6;k++){nr=max(nr,tr[k].z*(1.-smoothstep(.02,.17,distance(z*AS,tr[k].xy*AS))));}' +
    'float id=h(floor(z*vec2(176.,96.)));float on=smoothstep(id-.05,id+.05,win)*(.82+.18*sin(t*.5+id*40.));float lit=max(on*.82,nr*1.15)*(1.-vis);' +
    'c=mix(c,vec3(1.,.74,.3)*1.18,clamp(dw.g*lit,0.,1.));c+=vec3(1.,.62,.22)*halo*(nr*.95+on*.2);}\n' +
    // the last ray of sun follows the cursor
    'vec2 q=(z-mo)*AS;c*=1.+vec3(.36,.23,.09)*exp(-dot(q,q)*24.)*hov;\n' +
    (lite ? '' : 'float ga=0.;for(int k=0;k<6;k++){float f=float(k);float sp=.0105+.0032*mod(f*1.7,3.);float gx=fract(t*sp+f*.231+.12)*1.3-.15;float rt=mod(f,2.);gx=mix(gx,1.-gx,rt);' +
      'float gy=mix(.50,.235,step(3.5,f))+.045*sin(f*2.4)+.028*sin(t*.21+f*1.9)+.010*sin(t*.63+f);float gs=mix(.0215,.0125,step(3.5,f))*(.8+.35*h(vec2(f,3.)));' +
      'float fp=sin(t*(6.4+f*.5)+f*2.)*smoothstep(-.15,.45,sin(t*.5+f*2.3));vec2 gp=(zt-vec2(gx,gy))*AS;ga=max(ga,gull(gp,gs,fp,.18*cos(t*.21+f*1.9)*(1.-2.*rt)));}' +
      'ga*=(1.-smoothstep(.3,.7,dw.b));c=mix(c,mix(vec3(1.,.93,.82)*(.75+.25*c.r),vec3(.20,.19,.22),smoothstep(.3,.8,m.b)),ga*.92);\n') +
    'c+=(h(gl_FragCoord.xy*.37+fract(t)*61.)-.5)*.018;gl_FragColor=vec4(c,1.);}';
  // the layer in front of the headline: wisps lift off the base of the falls and drift left across the letters, and thin out before the layer ends
  var MS = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n#define OCT 4\nvarying vec2 v;uniform float t,amp;uniform vec4 vw;uniform vec2 cam;\n' + NOISE +
    'void main(){vec2 uv=vw.xy+v*vw.zw+cam*.03;vec2 q=(uv-vec2(.40,.735))*vec2(1.25,2.5);float env=exp(-dot(q,q)*2.6);vec2 p=vec2(uv.x*3.1+t*.042,uv.y*4.6+t*.06);' +
    'float w=fb(p+vec2(fb(p*1.6-vec2(t*.03,0.)),fb(p*1.3+9.+vec2(0.,t*.025)))*1.15);float a=smoothstep(.5,.98,w)*env*.62*amp*(1.-smoothstep(.72,.985,v.y));gl_FragColor=vec4(vec3(1.,.95,.88)*a,a);}';

  function ctx(c, o) { return c.getContext('webgl2', o) || c.getContext('webgl', o); }
  function prog(g, fs) {
    function sh(ty, src) { var s = g.createShader(ty); g.shaderSource(s, src); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(s)); return s; }
    var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    g.useProgram(p); var b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    var u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var nm = g.getActiveUniform(p, i).name; u[nm.replace('[0]', '')] = g.getUniformLocation(p, nm); } return u;
  }
  function tex(g, unit, src, mip) {
    var two = W.WebGL2RenderingContext && g instanceof W.WebGL2RenderingContext, tx = g.createTexture(); g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, tx);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    if (mip && two) { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); var ex = g.getExtension('EXT_texture_filter_anisotropic'); if (ex) g.texParameteri(g.TEXTURE_2D, ex.TEXTURE_MAX_ANISOTROPY_EXT, 4); } else g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
  }
  var noise = (function () { var s = 20241, a = new Uint8Array(256 * 256 * 4); for (var i = 0; i < a.length; i += 4) { s = (s * 16807) % 2147483647; a[i] = a[i + 1] = a[i + 2] = s % 256; a[i + 3] = 255; } return a; })();
  function noiseTex(g, unit) { var tx = g.createTexture(); g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, tx); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 256, 256, 0, g.RGBA, g.UNSIGNED_BYTE, noise); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); }
  function load(src) {
    if (W.createImageBitmap && W.fetch) return fetch(src).then(function (r) { if (!r.ok) throw new Error(src + ' ' + r.status); return r.blob(); }).then(function (b) { return createImageBitmap(b, { premultiplyAlpha: 'none' }).catch(function () { return createImageBitmap(b); }); });
    return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
  }

  var box = { w: 1, h: 1 }, vw = [0, 0, 1, 1], dpr = Math.min(W.devicePixelRatio || 1, lite ? 1.5 : 2), scale = 1, top = 0;
  function measure() {
    var r = bg.getBoundingClientRect(); box.w = r.width; box.h = r.height; top = r.top + W.scrollY; FX = W.innerWidth < 701 ? .5263 : .5;
    var sw = Math.max(box.w, box.h * A), sh = sw / A; vw = [(sw - box.w) * FX / sw, (sh - box.h) * FY / sh, box.w / sw, box.h / sh]; size();
  }
  var g = null, u = null, g2 = null, u2 = null;
  function size() { if (!g) return; var w = Math.round(box.w * dpr * scale), h = Math.round(box.h * dpr * scale); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; g.viewport(0, 0, w, h); } if (g2) { var a = Math.max(160, Math.round(box.w / 4)), b = Math.max(120, Math.round(box.h / 4)); if (mv.width !== a || mv.height !== b) { mv.width = a; mv.height = b; g2.viewport(0, 0, a, b); } } }

  /* pointer: parallax, the warm ray, and a short trail so windows stay lit for a moment after the cursor has passed */
  var P = { x: .5, y: .5, tx: .5, ty: .5, hov: 0, th: 0 }, trail = [], lastDrop = 0;
  hero.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; var r = hero.getBoundingClientRect(); P.tx = (e.clientX - r.left) / r.width; P.ty = (e.clientY - r.top) / r.height; P.th = 1; }, { passive: true });
  hero.addEventListener('pointerleave', function () { P.th = 0; P.tx = .5; P.ty = .5; });
  function winLevel() { var h = W.RF && RF.ny ? RF.ny().getHours() : 19; return h >= 17 && h < 23 ? .62 : h >= 23 || h < 6 ? .3 : h < 9 ? .34 : h >= 15 ? .4 : .2; }

  var running = false, seen = true, raf = 0, t0 = 0, last = 0, acc = [], T = 0, amp = 0, win = 0, WL = winLevel(), ready = false;
  function frame(now) {
    raf = requestAnimationFrame(frame); var dt = Math.min(60, now - last); last = now; if (now - t0 < 0) t0 = now; T += dt / 1000; if (!ready) return;
    amp += (1 - amp) * Math.min(1, dt / 900); if (d.documentElement.classList.contains('entered')) win += (WL - win) * Math.min(1, dt / 1800);
    var k = 1 - Math.pow(.94, dt / 16.7); P.x += (P.tx - P.x) * k; P.y += (P.ty - P.y) * k; P.hov += (P.th - P.hov) * k;
    var fine = P.th > 0 || P.hov > .05, mx, my;
    if (fine) { mx = vw[0] + P.x * vw[2]; my = vw[1] + P.y * vw[3]; } else { mx = .5 + .36 * Math.sin(T * .16); my = .27 + .07 * Math.sin(T * .23 + 1); }
    if (now - lastDrop > 260) { lastDrop = now; trail.unshift({ x: mx, y: my, at: now }); if (trail.length > 5) trail.pop(); }
    var tr = [mx, my, fine ? 1 : .62]; for (var i = 0; i < 5; i++) { var q = trail[i]; tr.push(q ? q.x : 0, q ? q.y : 0, q ? Math.max(0, 1 - (now - q.at) / 1700) * (fine ? .9 : .5) : 0); }
    var sc = Math.max(0, Math.min(1, (W.scrollY - top) / box.h)), cx = (P.x - .5), cy = (P.y - .5);
    g.uniform1f(u.t, T); g.uniform1f(u.sc, sc); g.uniform1f(u.amp, amp); g.uniform1f(u.win, win); g.uniform1f(u.px, vw[2] * A / cv.width); g.uniform1f(u.hov, P.hov); g.uniform2f(u.cam, cx, cy); g.uniform2f(u.mo, mx, my); g.uniform4f(u.vw, vw[0], vw[1], vw[2], vw[3]); g.uniform3fv(u.tr, tr);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    if (g2) { g2.uniform1f(u2.t, T); g2.uniform1f(u2.amp, amp); g2.uniform4f(u2.vw, vw[0], vw[1], vw[2], vw[3]); g2.uniform2f(u2.cam, cx, cy); g2.drawArrays(g2.TRIANGLE_STRIP, 0, 4); }
    if (!cv.classList.contains('is-on')) { cv.classList.add('is-on'); if (mv) mv.classList.add('is-on'); }
    /* keep it smooth: drop the resolution on slow machines, raise it on fast ones */
    acc.push(dt); if (acc.length >= 45) { var s = acc.slice().sort(function (a, b) { return a - b; })[22]; acc = []; if (s > 21 && scale > .5) { scale = Math.max(.5, scale * .8); size(); } else if (s < 17.6 && scale < 1 && !frame.up) { frame.up = scale < .99; scale = Math.min(1, scale * 1.18); size(); } }
  }
  function play() { if (running || !ready || !seen || d.hidden) return; running = true; last = performance.now(); acc = []; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function start() {
    try {
      g = ctx(cv, { alpha: false, antialias: false, powerPreference: 'high-performance', desynchronized: false }); if (!g) return; u = prog(g, FS);
      if (mv) { g2 = ctx(mv, { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); if (g2) { u2 = prog(g2, MS); noiseTex(g2, 0); g2.uniform1i(u2.N, 0); } }
    } catch (e) { if (W.console) console.warn('hero: still picture only.', e.message); return; }
    measure(); var need = Math.max(box.w, box.h * A) * Math.min(dpr, 2), big = phone ? 'falls-phone-1080' : navigator.connection && navigator.connection.saveData ? 'falls-1344' : need > 2000 ? 'falls-2688' : need > 1400 ? 'falls-1920' : 'falls-1344';
    if (box.w * box.h * dpr * dpr > 2.7e6) scale = Math.sqrt(2.7e6 / (box.w * box.h * dpr * dpr));
    Promise.all([load(dir + big + '.webp'), load(dir + 'masks.webp'), load(dir + 'depth.webp'), load(dir + 'train.webp')]).then(function (im) {
      g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); tex(g, 0, im[0], true); tex(g, 1, im[1], false); tex(g, 2, im[2], true); tex(g, 3, im[3], true); noiseTex(g, 4);
      g.uniform1i(u.I, 0); g.uniform1i(u.M, 1); g.uniform1i(u.D, 2); g.uniform1i(u.T, 3); g.uniform1i(u.N, 4); if (phone) g.uniform4f(u.cr, .28274, 0, .45238, 1); else g.uniform4f(u.cr, 0, 0, 1, 1);
      size(); ready = true; hero.dataset.live = big; play();
    }).catch(function (e) { if (W.console) console.warn('hero: still picture only.', e.message); });
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); ready = false; stop(); cv.classList.remove('is-on'); if (mv) mv.classList.remove('is-on'); });
    if ('IntersectionObserver' in W) new IntersectionObserver(function (en) { seen = en[0].isIntersecting; seen ? play() : stop(); }, { rootMargin: '80px' }).observe(hero);
    d.addEventListener('visibilitychange', function () { d.hidden ? stop() : play(); });
    if ('ResizeObserver' in W) new ResizeObserver(measure).observe(bg); else W.addEventListener('resize', measure);
  }
  /* the picture paints first; the moving layer starts once the page has finished loading */
  function soon() { (W.requestIdleCallback || function (f) { setTimeout(f, 60); })(start, { timeout: 700 }); }
  if (d.readyState === 'complete') soon(); else W.addEventListener('load', soon);
})();
