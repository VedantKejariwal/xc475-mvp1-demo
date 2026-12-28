import{t as e}from"./campusConfig-U88Oed94.js";import{y as t}from"./regionTiles-Dl6BiENX.js";var n=[{id:`cds`,file:`cds.json`,dressing:{wallOf:e=>e.role===`cap`?5:e.role===`top`?4:e.role===`podium`?e.minHeight<.01?3:2:1,roofOf:(e,t)=>t||e.tags[`roof:colour`]===`white`?2:+(e.roofMaterial===`grass`),liteColour:e=>e.role===`cap`?`#F2F2EE`:e.role===`top`?`#CBD3D6`:e.role===`podium`?e.minHeight<.01?`#7FA3B8`:`#9DB9C8`:`#A2644B`,paint:`
{
  float surf = vLmMeta.x, style = vLmMeta.y, seed = vLmMeta.z, block = vLmMeta.w;
  float u = vLmUv.x, v = vLmUv.y, len = vLmUv.z, H = vLmUv.w;
  // Estimated colours (by eye, from the published descriptions).
  vec3 rust = vec3(0.82, 0.37, 0.20), rustDeep = vec3(0.66, 0.27, 0.14);
  vec3 metal = vec3(0.90, 0.90, 0.88), dark = vec3(0.22, 0.25, 0.29);
  vec3 glassLo = vec3(0.22, 0.38, 0.54), glassHi = vec3(0.58, 0.79, 0.93);
  vec3 col = metal;
  if (surf < 0.5) {
    float px = max(fwidth(u), fwidth(v));
    // Thin things (posts, floor lines) are drawn only while a pixel is finer than they are.
    float sharp = 1.0 - smoothstep(0.3, 1.2, px);
    if (style < 1.5) {
      float floors = max(1.0, floor(H / 4.4 + 0.5)), floorH = H / floors;
      float bays = max(1.0, floor(len / 6.8 + 0.5)), bayW = len / bays;
      vec2 g = vec2(u / bayW, v / floorH), id = floor(g), f = fract(g);
      vec3 glass = mix(glassLo, glassHi, f.y);
      float lean = mod(block, 2.0) < 0.5 ? 1.0 : -1.0;
      float fins = step(0.76, lmHash(vec2(id.x + seed * 31.0, block + 2.0)));
      // Diagonal louvres: stripes along u + v (about 45 degrees), 2.1 m apart (chunky on purpose). Upright fins: stripes along u, 1.4 m apart.
      float d = mix((u + lean * v) / 2.1, u / 1.4, fins);
      float s = abs(fract(d) - 0.5) * 2.0;
      float cover = mix(0.62, 0.36, fins);
      float aa = clamp(fwidth(d) * 2.0, 0.001, 1.0);
      float stripe = 1.0 - smoothstep(cover - aa, cover + aa, s);
      float fade = 1.0 - smoothstep(0.16, 0.5, fwidth(d));
      vec3 slat = mix(mix(rust, rustDeep, step(0.5, fract(d * 0.5))), vec3(0.80, 0.86, 0.90), fins);
      vec3 near = mix(glass, slat, stripe);
      // Far away the tower reads as one warm red-brown stack (bolder than the true average, so it can be found at city zoom).
      vec3 far = mix(glass, mix(rust, vec3(0.80, 0.86, 0.90), fins), mix(0.9, 0.4, fins * sharp));
      col = mix(far, near, fade);
      // A thin dark line at each floor inside the block, a pale mullion at each bay edge.
      float line = (1.0 - smoothstep(0.10, 0.10 + px, abs(f.y - 0.5) * floorH - (floorH * 0.5 - 0.16))) * step(0.5, id.y);
      col = mix(col, dark, line * 0.55 * fade * sharp);
      float post = 1.0 - smoothstep(0.09, 0.09 + px, min(f.x, 1.0 - f.x) * bayW);
      col = mix(col, metal, post * 0.7 * fade * sharp);
      // The slab edges: a pale band at the foot and the head of every block.
      float band = max(lmBand(v, 0.0, 0.6, px), lmBand(v, H - 0.5, H, px));
      // Night: a share of the bays glow warm between the louvres.
      float r = lmHash(id + seed * 91.0);
      float litAt = fract(lmHash(vec2(seed * 17.0, 3.0)) + id.x * 0.7548777 + id.y * 0.5698403 + (r - 0.5) * 0.28);
      float lit = step(litAt, uLmNight * uLmLit);
      lmEmissive = mix(vec3(1.0, 0.76, 0.42), vec3(1.0, 0.9, 0.68), fract(r * 7.0)) * lit * (1.0 - band) * mix(0.62, 1.0 - 0.72 * stripe, fade);
      col = mix(col, metal, band);
    } else if (style < 2.5) {
      float floors = max(1.0, floor(H / 4.2 + 0.5)), floorH = H / floors;
      float bays = max(1.0, floor(len / 4.5 + 0.5)), bayW = len / bays;
      vec2 g = vec2(u / bayW, v / floorH), id = floor(g), f = fract(g);
      vec3 glass = mix(vec3(0.30, 0.46, 0.58), vec3(0.70, 0.86, 0.94), f.y);
      float louvred = step(0.72, lmHash(vec2(id.x + seed * 13.0, floor(id.y * 0.5))));
      float d = (u - v) / 2.1;
      float aa = clamp(fwidth(d) * 2.0, 0.001, 1.0);
      float stripe = (1.0 - smoothstep(0.5 - aa, 0.5 + aa, abs(fract(d) - 0.5) * 2.0)) * louvred;
      float fade = 1.0 - smoothstep(0.16, 0.5, fwidth(d));
      col = mix(mix(glass, rust, louvred * 0.6), mix(glass, rust, stripe), fade);
      float post = 1.0 - smoothstep(0.07, 0.07 + px, min(fract(g.x * 3.0), 1.0 - fract(g.x * 3.0)) * bayW / 3.0);
      float slab = 1.0 - smoothstep(0.16, 0.16 + px, min(f.y, 1.0 - f.y) * floorH);
      col = mix(col, metal, max(post * 0.8, slab) * fade * sharp);
      col = mix(col, metal, lmBand(v, H - 0.8, H, px));
      float r = lmHash(id + seed * 57.0);
      float litAt = fract(lmHash(vec2(seed * 17.0, 3.0)) + id.x * 0.7548777 + id.y * 0.5698403 + (r - 0.5) * 0.28);
      lmEmissive = vec3(1.0, 0.86, 0.6) * step(litAt, uLmNight * uLmLit) * (1.0 - max(post, slab) * sharp) * (1.0 - stripe * 0.7) * 0.9;
    } else if (style < 3.5) {
      float bayW = len / max(1.0, floor(len / 2.4 + 0.5));
      float fx = fract(u / bayW);
      vec3 glass = mix(vec3(0.20, 0.30, 0.38), vec3(0.58, 0.76, 0.86), clamp(v / max(H, 0.1), 0.0, 1.0));
      float post = 1.0 - smoothstep(0.06, 0.06 + px, min(fx, 1.0 - fx) * bayW);
      col = mix(glass, metal, post * 0.85 * sharp);
      col = mix(col, dark, lmBand(v, 0.0, 0.25, px));
      col = mix(col, metal, lmBand(v, H - 0.45, H, px));
      lmEmissive = vec3(1.0, 0.88, 0.64) * uLmNight * 0.55 * (1.0 - post * sharp) * step(0.3, v) * (1.0 - step(H - 0.45, v));
    } else if (style < 4.5) {
      // Estimated: the lowest 4.6 m of the top block is the 17th-floor room, in clear glass.
      float room = 4.6;
      float bayW = len / max(1.0, floor(len / 3.4 + 0.5));
      float fx = fract(u / bayW);
      float post = 1.0 - smoothstep(0.08, 0.08 + px, min(fx, 1.0 - fx) * bayW);
      vec3 clear = mix(vec3(0.52, 0.72, 0.86), vec3(0.84, 0.94, 0.98), clamp(v / room, 0.0, 1.0));
      vec3 glassBand = mix(clear, metal, max(post * 0.9 * sharp, lmBand(v, room - 0.35, room, px)));
      vec3 screen = mix(vec3(0.86, 0.88, 0.89), vec3(0.70, 0.73, 0.76), lmLines(v, 0.7, 0.16));
      col = mix(glassBand, screen, step(room, v));
      col = mix(col, metal, lmBand(v, 0.0, 0.3, px));
      lmEmissive = vec3(1.0, 0.9, 0.7) * uLmNight * 0.8 * (1.0 - post * sharp) * step(0.3, v) * (1.0 - step(room - 0.35, v));
    } else {
      col = vec3(0.95, 0.95, 0.93);
    }
    col *= mix(0.93, 1.05, clamp(v / max(H, 1.0), 0.0, 1.0));
  } else if (surf < 1.5) {
    if (style > 0.5 && style < 1.5) {
      // A planted terrace: greens in soft patches with pale paved strips.
      vec2 w = vLmWorld.xz;
      vec3 green = mix(vec3(0.33, 0.58, 0.29), vec3(0.52, 0.73, 0.36), lmHash(floor(w / 2.6)));
      col = mix(green, vec3(0.82, 0.80, 0.74), lmLines(w.x * 0.8 + w.y * 0.6, 8.5, 1.3) * 0.85);
    } else if (style > 1.5) col = vec3(0.94, 0.94, 0.92);
    else col = vec3(0.72, 0.72, 0.70);
    col = mix(col, vec3(0.93, 0.95, 0.98), uLmSnow * 0.85);
  } else {
    col = vec3(0.80, 0.85, 0.89);
  }
  diffuseColor.rgb = col;
}`,litShare:.45,shrubs:!0}}],r={show:12.9,detail:15.2},i=e=>`landmark:`+e,a=e=>typeof e==`string`&&e.startsWith(`landmark:`),o=e=>n.find(t=>t.id===e)?.dressing??null,s=5,c=e=>e.filter(e=>e.minHeight<s),l=e=>new URL(`/landmarks/`+e,window.location.href).href,u=e=>(e+180)/360,d=e=>(1-Math.log(Math.tan(Math.PI/4+e*Math.PI/360))/Math.PI)/2,f=[],p=null,m=0,h=new Set,g=()=>m,_=e=>(h.add(e),()=>void h.delete(e)),v=()=>f;function y(e,t){let n=1/(40075016.68*Math.cos(t.center[1]*Math.PI/180)),r=t.parts.map(e=>{let t=new Float64Array(e.ring.length*2),r=1/0,i=1/0,a=-1/0,o=-1/0;return e.ring.forEach(([e,n],s)=>{let c=t[s*2]=u(e),l=t[s*2+1]=d(n);r=Math.min(r,c),a=Math.max(a,c),i=Math.min(i,l),o=Math.max(o,l)}),{ring:t,lo:e.minHeight*n,hi:e.height*n,box:[r,i,a,o]}}),a=t.parts.reduce((e,t)=>t.height>e.height?t:e,t.parts[0]),o=a.ring.map(e=>e[0]),s=a.ring.map(e=>e[1]),l=i(e),f=c(t.parts).map(t=>({type:`Feature`,id:l,properties:{id:l,height:t.height,landmark:e},geometry:{type:`Polygon`,coordinates:[t.ring]}}));return{id:l,key:e,data:t,anchor:[(Math.min(...o)+Math.max(...o))/2,(Math.min(...s)+Math.max(...s))/2],prisms:r,ground:f}}var b=e=>!!(e&&Array.isArray(e.parts)&&e.parts.length>0&&Array.isArray(e.outline?.ring)&&e.parts.every(e=>Array.isArray(e.ring)&&e.ring.length>=4&&e.height>e.minHeight)),x=new Set,S=e=>x.has(e);function C(){return p??=Promise.all(n.map(e=>fetch(l(e.file),{signal:AbortSignal.timeout(2e4)}).then(e=>e.ok?e.json():null).then(t=>b(t)?y(e.id,t):null).catch(()=>null).then(t=>(t||x.add(e.id),t)))).then(e=>(f=e.filter(e=>e!==null),t(f.length?j:null),m++,h.forEach(e=>e()),f)),p}var w=(e,t,n)=>{let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r},T=e=>a(e)?f.find(t=>t.id===e)??null:null;function E(e,t){for(let n of f){let[r,i,a,o]=n.data.bbox;if(e>=r&&e<=a&&t>=i&&t<=o&&w(e,t,n.data.outline.ring))return n}return null}function D(e,t){for(let n of f){let[r,i,a,o]=n.data.bbox;if(e>=r-3e-4&&e<=a+3e-4&&t>=i-22e-5&&t<=o+22e-5)return n.id}return null}function O(e){if(!e||!f.length)return e;let t=k(e.features);return t.size?{...e,features:e.features.filter(e=>!t.has(e))}:e}function k(e){let t=new Set;if(!f.length)return t;for(let n of e){if(n.properties?.landmark)continue;let e=n.geometry,r=e.type===`Polygon`?[e.coordinates]:e.type===`MultiPolygon`?e.coordinates:[],i=180,a=90,o=-180,s=-90;for(let e of r)for(let[t,n]of e[0]??[])t<i&&(i=t),t>o&&(o=t),n<a&&(a=n),n>s&&(s=n);i<=o&&E((i+o)/2,(a+s)/2)&&t.add(n)}return t}var A=()=>f.map(e=>e.data.outline.ring.flatMap(([e,t])=>[u(e),d(t)]));function j(e,t){return f.length?E(e*360-180,Math.atan(Math.sinh(Math.PI*(1-2*t)))*180/Math.PI)!==null:!1}var M=()=>f.flatMap(e=>e.ground);function N(e){let[t,n,r]=e.from,i=e.to[0]-t,a=e.to[1]-n,o=e.to[2]-r;if(Math.abs(o)<1e-18)return null;let s=null,c=1/0;for(let e of f)for(let l of e.prisms){let u=(l.hi-r)/o,d=(l.lo-r)/o,f=Math.max(0,Math.min(u,d)),p=Math.min(1,Math.max(u,d));if(f>p||f>=c)continue;let m=t+i*f,h=n+a*f,g=t+i*p,_=n+a*p;if(Math.max(m,g)<l.box[0]||Math.min(m,g)>l.box[2]||Math.max(h,_)<l.box[1]||Math.min(h,_)>l.box[3])continue;let v=l.ring.length/2,y=!1;for(let e=0,t=v-1;e<v;t=e++){let n=l.ring[e*2],r=l.ring[e*2+1],i=l.ring[t*2],a=l.ring[t*2+1];r>h!=a>h&&m<(i-n)*(h-r)/(a-r)+n&&(y=!y)}let b=y?0:1/0;if(!y){let e=g-m,t=_-h;for(let n=0,r=v-1;n<v;r=n++){let i=l.ring[r*2],a=l.ring[r*2+1],o=l.ring[n*2]-i,s=l.ring[n*2+1]-a,c=e*s-t*o;if(Math.abs(c)<1e-30)continue;let u=((i-m)*s-(a-h)*o)/c,d=((i-m)*t-(a-h)*e)/c;u>=0&&u<=1&&d>=0&&d<=1&&u<b&&(b=u)}}if(b===1/0)continue;let x=f+b*(p-f);x<c&&(c=x,s=e.id)}return s===null?null:{id:s,t:c}}var P=new Map;function F(t,n=!1){let r=T(t);if(!r)return null;let i=r.id+(n?`+c`:``),a=P.get(i);if(a)return a;let o=r.data,s=n&&o.campus?e(o.campus):null,c=e=>typeof e==`number`?e:null,l=e=>typeof e==`string`?e:null,u={footprintId:r.id,height:o.heightM,heightSource:`osm-height`,anchor:r.anchor,parcels:[],homes:[],region:{town:`Boston`,areaId:``,areaName:``,noRecords:!1,state:`ready`,name:{text:o.name.full,source:o.owner+` (`+(o.name.source??`its own website`)+`)`},address:{text:o.address,source:o.owner+` and OpenStreetMap contributors`},campus:s&&o.campus?{id:o.campus,name:s.name,short:s.short,colour:s.colour,reason:`It is the school's own building: `+o.name.full+`.`,source:o.owner+` (`+(o.sources[1]?.url??``)+`)`}:null,parcelCount:0,heightM:o.heightM},landmark:{key:r.key,name:o.name.full,short:o.name.short,address:o.address,owner:o.owner,heightM:o.heightM,storeys:c(o.facts.storeys),opened:l(o.facts.opened),architect:l(o.facts.architect),credit:o.credit,observedAt:o.observedAt,sources:o.sources.map(({name:e,url:t,readOn:n})=>({name:e,url:t,readOn:n})),estimated:o.estimated}};return P.set(i,u),u}function I(e,t){return{areaId:e.areaId,buildings:{has:t=>a(t)?T(t)!==null:e.buildings.has(t),get:n=>a(n)?F(n,t)??void 0:e.buildings.get(n),values:function*(){for(let e of f){let n=F(e.id,t);n&&(yield n)}yield*e.buildings.values()}},get byParcel(){return e.byParcel},counts:e.counts}}export{a as _,D as a,g as c,_ as d,k as f,o as g,r as h,A as i,C as l,O as m,F as n,M as o,I as p,S as r,v as s,E as t,N as u};