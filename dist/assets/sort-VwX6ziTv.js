import{r as l,c as x,R as e}from"./client-BRi8ts5G.js";import{publishedWorks as C}from"./works-Bw0EJfA5.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),w=(...a)=>a.filter((r,c,s)=>!!r&&r.trim()!==""&&s.indexOf(r)===c).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var L={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=l.forwardRef(({color:a="currentColor",size:r=24,strokeWidth:c=2,absoluteStrokeWidth:s,className:d="",children:i,iconNode:p,...y},h)=>l.createElement("svg",{ref:h,...L,width:r,height:r,stroke:a,strokeWidth:s?Number(c)*24/Number(r):c,className:w("lucide",d),...y},[...p.map(([E,k])=>l.createElement(E,k)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=(a,r)=>{const c=l.forwardRef(({className:s,...d},i)=>l.createElement(j,{ref:i,iconNode:r,className:w(`lucide-${N(a)}`,s),...d}));return c.displayName=`${a}`,c};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=u("ArrowDownToLine",[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=u("ArrowUpToLine",[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=u("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=u("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=u("GripVertical",[["circle",{cx:"9",cy:"12",r:"1",key:"1vctgf"}],["circle",{cx:"9",cy:"5",r:"1",key:"hp0tcf"}],["circle",{cx:"9",cy:"19",r:"1",key:"fkjjf6"}],["circle",{cx:"15",cy:"12",r:"1",key:"1tmaij"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["circle",{cx:"15",cy:"19",r:"1",key:"f4zoj3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=u("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]),O=a=>a.replace("/optimized/works/","/optimized/works-preview/"),b=a=>decodeURIComponent(a.split("/").pop());function S(){const a=l.useMemo(()=>C,[]),[r,c]=l.useState(a),[s,d]=l.useState(null),[i,p]=l.useState(""),y=l.useMemo(()=>["# 每一行是一张作品文件名；网页会按这里从上到下展示。","# 你可以在 sort.html 可视化拖拽排序，然后把生成内容保存为 src/data/work-order.txt。","",...r.map(t=>b(t.image)),""].join(`
`),[r]),h=(t,n)=>{t===n||t<0||n<0||c(o=>{const m=[...o],[g]=m.splice(t,1);return m.splice(n,0,g),m})},E=(t,n)=>{const o=r.findIndex(g=>g.id===t),m=n==="top"?0:r.length-1;h(o,m)},k=async()=>{await navigator.clipboard.writeText(y),p("排序清单已复制")},f=()=>{const t=new Blob([y],{type:"text/plain;charset=utf-8"}),n=URL.createObjectURL(t),o=document.createElement("a");o.href=n,o.download="work-order.txt",o.click(),URL.revokeObjectURL(n),p("已下载 work-order.txt")},v=()=>{c(a),p("已恢复当前网页顺序")};return e.createElement("main",{className:"sort-page"},e.createElement("header",{className:"sort-header"},e.createElement("div",null,e.createElement("span",null,"Visual Sorter"),e.createElement("h1",null,"作品可视化排序"),e.createElement("p",null,"拖拽缩略图即可调整每一张作品的展示顺序。排序越靠前，越先显示在作品区。")),e.createElement("div",{className:"sort-actions"},e.createElement("a",{href:"/",className:"sort-button secondary"},"返回网站"),e.createElement("button",{type:"button",className:"sort-button secondary",onClick:v},e.createElement(I,{size:17}),"恢复"),e.createElement("button",{type:"button",className:"sort-button",onClick:k},e.createElement(M,{size:17}),"复制排序清单"),e.createElement("button",{type:"button",className:"sort-button",onClick:f},e.createElement(z,{size:17}),"下载排序文件"))),i?e.createElement("div",{className:"sort-message"},i):null,e.createElement("section",{className:"sort-grid","aria-label":"作品排序列表"},r.map((t,n)=>e.createElement("article",{className:`sort-card${s===t.id?" is-dragging":""}`,key:t.id,draggable:!0,onDragStart:()=>d(t.id),onDragEnd:()=>d(null),onDragOver:o=>o.preventDefault(),onDrop:o=>{o.preventDefault();const m=r.findIndex(g=>g.id===s);h(m,n),d(null)}},e.createElement("img",{src:O(t.image),alt:"",width:t.width,height:t.height,loading:n<24?"eager":"lazy",decoding:"async"}),e.createElement("div",{className:"sort-card-bar"},e.createElement("strong",null,String(n+1).padStart(3,"0")),e.createElement("span",null,b(t.image)),e.createElement(A,{size:16,"aria-hidden":"true"})),e.createElement("div",{className:"sort-card-tools"},e.createElement("button",{type:"button",onClick:()=>E(t.id,"top"),"aria-label":"移到最前"},e.createElement(D,{size:15})),e.createElement("button",{type:"button",onClick:()=>E(t.id,"bottom"),"aria-label":"移到最后"},e.createElement(R,{size:15})))))),e.createElement("aside",{className:"sort-output"},e.createElement("h2",null,"生成的排序清单"),e.createElement("p",null,"下载或复制后替换 [src/data/work-order.txt]，再运行同步和构建。"),e.createElement("textarea",{value:y,readOnly:!0,"aria-label":"排序清单内容"})))}x.createRoot(document.getElementById("sort-root")).render(e.createElement(S,null));
