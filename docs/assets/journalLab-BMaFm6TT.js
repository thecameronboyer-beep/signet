import"./modulepreload-polyfill-Dezn_h7o.js";var e=96,t=180,n=12e4,r=new Set([`image/png`,`image/jpeg`,`image/webp`]),i=new Set([`text/plain`,`text/markdown`,`text/html`,`application/json`]),a=new Set([`.txt`,`.md`,`.markdown`,`.html`,`.htm`,`.json`]),o=new Set([...r,...i]);function s(e){let t=globalThis.crypto;return t?.randomUUID?`${e}-${t.randomUUID()}`:`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function c(e){return ee(e)||l(e)}function ee(e){return r.has(e.type)||[`.png`,`.jpg`,`.jpeg`,`.webp`].includes(me(e.name))}function l(e){return i.has(e.type)||a.has(me(e.name))}function u(){return[...r,...i,...a].join(`,`)}function d(e){return e.replace(/\.[^.]+$/,``).trim().toLowerCase()}function f(){return new Date().toISOString()}function p(e,n,i=``,a=f()){return{id:s(`quill-page`),title:pe(e.name),sourceFilename:O(e.name,t,`Imported page`),mimeType:r.has(e.type)?e.type:`image/png`,width:Math.max(0,Math.round(n.width)),height:Math.max(0,Math.round(n.height)),textContent:k(i),importedAt:a}}function te(e,n,r=f()){return{id:s(`quill-page`),title:pe(e.name),sourceFilename:O(e.name,t,`Imported page`),mimeType:e.type||`text/plain`,width:850,height:1100,textContent:k(n),importedAt:r}}function ne(t,n=t.title){return{id:s(`book-page`),importedPageId:t.id,title:O(n,e,t.title||`Imported Page`),addedAt:f()}}function m(t=`Chapter 1`){return{id:s(`chapter`),title:O(t,e,`Chapter`),pages:[]}}function h(t=`Section 1`){return{id:s(`section`),title:O(t,e,`Section`),chapters:[m()]}}function g(t=`Journal Book`){let n=f();return{id:s(`book`),title:O(t,e,`Journal Book`),createdAt:n,updatedAt:n,sections:[h()]}}function _(){let e=g(),t=e.sections[0],n=t?.chapters[0];return{app:`journal-lab`,schemaVersion:1,activeBookId:e.id,activeSectionId:t?.id??``,activeChapterId:n?.id??``,activePlacementId:``,activeImportedPageId:``,books:[e],importedPages:[]}}function v(t){let n=_(),r=M(t)?t:{},i=se(r.importedPages),a=ce(r.books);return oe({app:`journal-lab`,schemaVersion:1,activeBookId:O(r.activeBookId,e,a[0]?.id??n.activeBookId),activeSectionId:O(r.activeSectionId,e,``),activeChapterId:O(r.activeChapterId,e,``),activePlacementId:O(r.activePlacementId,e,``),activeImportedPageId:O(r.activeImportedPageId,e,i[0]?.id??``),books:a.length?a:n.books,importedPages:i})}function re(t){if(!M(t)||!M(t.journal))return null;let n=Array.isArray(t.journal.books)?t.journal.books:t.journal.book?[t.journal.book]:[];if(!n.length)return null;let r=[];return v({app:`journal-lab`,schemaVersion:1,books:n.map((t,n)=>{let i=M(t)?t:{},a=g(O(i.title,e,`Journal Book ${n+1}`)),o=Array.isArray(i.parts)?i.parts:[],c=Array.isArray(i.chapters)?i.chapters:[],ee=Array.isArray(i.pages)?i.pages:[],l=o.length?o.map((t,n)=>{let r=M(t)?t:{};return{id:s(`section`),title:O(r.title,e,`Section ${n+1}`),chapters:[]}}):[h(`Section 1`)],u=new Map;o.forEach((e,t)=>{if(M(e)&&typeof e.id==`string`){let n=l[t];n&&u.set(e.id,n)}});let d=c.length?c:[{title:`Chapter 1`,id:`legacy-chapter`}],p=new Map;for(let[t,n]of d.entries()){let r=M(n)?n:{},i=typeof r.partId==`string`?u.get(r.partId)??l[0]:l[0],a={id:s(`chapter`),title:O(r.title,e,`Chapter ${t+1}`),pages:[]};i?.chapters.push(a),typeof r.id==`string`&&p.set(r.id,a)}for(let e of l)e.chapters.length||e.chapters.push(m());for(let[t,n]of ee.entries()){let i=M(n)?n:{},a=O(i.title,e,`Page ${t+1}`),o={id:s(`legacy-page`),title:a,sourceFilename:`Legacy page; reimport from Quill`,mimeType:`image/png`,width:0,height:0,textContent:he(i),importedAt:f()};r.push(o),(typeof i.chapterId==`string`?p.get(i.chapterId)??l[0]?.chapters[0]:l[0]?.chapters[0])?.pages.push(ne(o,a))}return{...a,sections:l}}),importedPages:r})}function y(e,t=e.activeBookId){return e.books.find(e=>e.id===t)??null}function b(e,t=e.activeSectionId,n=e.activeBookId){let r=y(e,n);if(!r)return null;let i=r.sections.findIndex(e=>e.id===t),a=i>=0?r.sections[i]:null;return a?{book:r,section:a,sectionIndex:i}:null}function x(e,t=e.activeChapterId,n=e.activeBookId){let r=y(e,n);if(!r)return null;for(let[e,n]of r.sections.entries()){let i=n.chapters.findIndex(e=>e.id===t),a=i>=0?n.chapters[i]:null;if(a)return{book:r,section:n,chapter:a,sectionIndex:e,chapterIndex:i}}return null}function S(e,t=e.activePlacementId,n=e.activeBookId){let r=y(e,n);if(!r)return null;for(let[e,n]of r.sections.entries())for(let[i,a]of n.chapters.entries()){let o=a.pages.findIndex(e=>e.id===t),s=o>=0?a.pages[o]:null;if(s)return{book:r,section:n,chapter:a,placement:s,sectionIndex:e,chapterIndex:i,placementIndex:o}}return null}function C(e){return e.sections.flatMap(e=>e.chapters.flatMap(e=>e.pages))}function w(e,t){return e.importedPages.find(e=>e.id===t)??null}function ie(e,t){return e.books.reduce((e,n)=>e+C(n).filter(e=>e.importedPageId===t).length,0)}function T(e,t,n){if(t<0||t>=e.length||n<0||n>=e.length||t===n)return e;let r=[...e],[i]=r.splice(t,1);return i===void 0?e:(r.splice(n,0,i),r)}function ae(e,t){return e.map(e=>({...e,sections:e.sections.map(e=>({...e,chapters:e.chapters.map(e=>({...e,pages:e.pages.filter(e=>e.importedPageId!==t)}))}))}))}function E(t,n){let r=O(t,e,`Untitled`),i=new Set(n.map(e=>e.toLowerCase())),a=r,o=2;for(;i.has(a.toLowerCase());)a=`${r} ${o}`,o+=1;return a}function D(t,n=`Untitled`){return O(t,e,n)}function oe(e){let t=y(e)??e.books[0];if(!t)return _();let n=S({...e,activeBookId:t.id},e.activePlacementId,t.id),r=(n?{book:t,section:n.section,sectionIndex:n.sectionIndex}:b({...e,activeBookId:t.id},e.activeSectionId,t.id))?.section??t.sections[0],i=(n?{book:t,section:n.section,chapter:n.chapter,sectionIndex:n.sectionIndex,chapterIndex:n.chapterIndex}:x({...e,activeBookId:t.id},e.activeChapterId,t.id))?.chapter??r?.chapters[0],a=C(t)[0]??null,o=e.importedPages.some(t=>t.id===e.activeImportedPageId);return{...e,activeBookId:t.id,activeSectionId:n?.section.id??r?.id??``,activeChapterId:n?.chapter.id??i?.id??``,activePlacementId:n?.placement.id??a?.id??``,activeImportedPageId:o?e.activeImportedPageId:e.importedPages[0]?.id??``}}function se(n){if(!Array.isArray(n))return[];let r=new Set,i=[];for(let a of n){if(!M(a))continue;let n=j(O(a.id,e,s(`quill-page`)),r);r.add(n),i.push({id:n,title:O(a.title,e,`Imported Page`),sourceFilename:O(a.sourceFilename,t,`Imported page`),mimeType:o.has(String(a.mimeType))?String(a.mimeType):`image/png`,width:fe(a.width),height:fe(a.height),textContent:k(a.textContent),importedAt:A(a.importedAt)})}return i}function ce(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!M(t))return[];let i=j(O(t.id,e,s(`book`)),n);n.add(i);let a=g(`Journal Book ${r+1}`),o=le(t.sections);return[{id:i,title:O(t.title,e,a.title),createdAt:A(t.createdAt),updatedAt:A(t.updatedAt),sections:o.length?o:a.sections}]})}function le(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!M(t))return[];let i=j(O(t.id,e,s(`section`)),n);n.add(i);let a=ue(t.chapters);return[{id:i,title:O(t.title,e,`Section ${r+1}`),chapters:a.length?a:[m()]}]})}function ue(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!M(t))return[];let i=j(O(t.id,e,s(`chapter`)),n);return n.add(i),[{id:i,title:O(t.title,e,`Chapter ${r+1}`),pages:de(t.pages)}]})}function de(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!M(t))return[];let i=O(t.importedPageId,e,``);if(!i)return[];let a=j(O(t.id,e,s(`book-page`)),n);return n.add(a),[{id:a,importedPageId:i,title:O(t.title,e,`Page ${r+1}`),addedAt:A(t.addedAt)}]})}function O(e,t,n){return((typeof e==`string`?e.trim().replace(/\s+/g,` `):``)||n).slice(0,t)}function k(e){return typeof e==`string`?e.replace(/\r\n?/g,`
`).trim().slice(0,n):``}function fe(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?Math.round(e):0}function A(e){if(typeof e!=`string`)return f();let t=new Date(e);return Number.isNaN(t.getTime())?f():t.toISOString()}function j(e,t){let n=e,r=2;for(;t.has(n);)n=`${e}-${r}`,r+=1;return n}function pe(t){return O(t.replace(/\.[^.]+$/,``).replace(/[-_]+/g,` `).replace(/\s+/g,` `).trim(),e,`Imported Page`)}function M(e){return!!e&&typeof e==`object`}function me(e){return e.toLowerCase().match(/\.[^.]+$/)?.[0]??``}function he(e){for(let t of[`textContent`,`plainText`,`text`,`body`,`content`]){let n=e[t];if(typeof n==`string`&&n.trim())return k(n)}return``}var ge=`journal-lab.book-builder.v1`,_e=`idle-town.inventory-lab.draft.v1`,ve=`journal-lab-book-builder`,N=`quill-page-images`,ye=1;function be(){let e=De(ge);if(e)return{migrated:!1,state:v(e)};let t=De(_e),n=t?re(t):null;return n?{migrated:!0,state:n}:{migrated:!1,state:_()}}function xe(e){window.localStorage.setItem(ge,JSON.stringify(v(e)))}async function Se(e){let t=[],n=e.filter(ee),r=e.filter(l),i=new Map;for(let e of r){let t=await ke(e);t&&i.set(d(e.name),{filename:e.name,text:t})}for(let e of n){if(!c(e))continue;let n=p(e,await Oe(e),i.get(d(e.name))?.text??``);await we(n.id,e),t.push(n),i.delete(d(e.name))}for(let e of i.values())t.push(te({name:e.filename,type:je(e.filename)},e.text));return t}async function Ce(e){let t=await F();return new Promise((n,r)=>{let i=t.transaction(N,`readonly`).objectStore(N).get(e);i.onerror=()=>r(i.error??Error(`Could not load page image.`)),i.onsuccess=()=>{let e=i.result;n(e?.blob??null)}})}async function we(e,t){let n=await F();await new Promise((r,i)=>{let a=n.transaction(N,`readwrite`).objectStore(N).put({id:e,blob:t,mimeType:t.type||`image/png`,storedAt:new Date().toISOString()});a.onerror=()=>i(a.error??Error(`Could not save page image.`)),a.onsuccess=()=>r()})}async function Te(e){let t=await F();await new Promise((n,r)=>{let i=t.transaction(N,`readwrite`).objectStore(N).delete(e);i.onerror=()=>r(i.error??Error(`Could not delete page image.`)),i.onsuccess=()=>n()})}async function Ee(e){let t=await F();await new Promise((n,r)=>{let i=t.transaction(N,`readwrite`).objectStore(N).openCursor();i.onerror=()=>r(i.error??Error(`Could not clean page images.`)),i.onsuccess=()=>{let t=i.result;if(!t){n();return}e.has(String(t.key))||t.delete(),t.continue()}})}function De(e){let t=window.localStorage.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}}async function Oe(e){if(`createImageBitmap`in window)try{let t=await createImageBitmap(e),n={width:t.width,height:t.height};return t.close(),n}catch{}let t=URL.createObjectURL(e);try{let e=await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>n(Error(`Could not read image dimensions.`)),r.src=t});return{width:e.naturalWidth,height:e.naturalHeight}}finally{URL.revokeObjectURL(t)}}async function ke(e){let t=await e.text(),n=e.name.toLowerCase(),r=e.type.toLowerCase();return n.endsWith(`.json`)||r===`application/json`?Ae(t):n.endsWith(`.html`)||n.endsWith(`.htm`)||r===`text/html`?new DOMParser().parseFromString(t,`text/html`).body.textContent?.replace(/\n{3,}/g,`

`).trim()??``:t.trim()}function Ae(e){try{return P(JSON.parse(e)).replace(/\n{3,}/g,`

`).trim()}catch{return e.trim()}}function P(e){if(typeof e==`string`)return e;if(Array.isArray(e))return e.map(P).filter(Boolean).join(``);if(!e||typeof e!=`object`)return``;let t=e;if(Array.isArray(t.ops))return t.ops.map(e=>{if(!e||typeof e!=`object`)return``;let t=e.insert;return typeof t==`string`?t:``}).join(``);for(let e of[`plainText`,`textContent`,`text`,`body`,`content`]){let n=t[e];if(typeof n==`string`&&n.trim())return n}return Object.values(t).map(P).filter(Boolean).join(`
`)}function je(e){let t=e.toLowerCase();return t.endsWith(`.json`)?`application/json`:t.endsWith(`.html`)||t.endsWith(`.htm`)?`text/html`:t.endsWith(`.md`)||t.endsWith(`.markdown`)?`text/markdown`:`text/plain`}function F(){return new Promise((e,t)=>{let n=indexedDB.open(ve,ye);n.onerror=()=>t(n.error??Error(`Could not open Journal Lab image storage.`)),n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(N)||e.createObjectStore(N,{keyPath:`id`})},n.onsuccess=()=>e(n.result)})}var Me=document.querySelector(`#journal-lab-root`);if(!Me)throw Error(`Journal Lab root was not found.`);var I=Me,L=[45,60,75,90,100,125,150,175],Ne=4,R=be().state,z=new Map,B=`Ready`,V=!1,H=Ne,U=``;Pe(),I.addEventListener(`click`,qe),I.addEventListener(`change`,e=>{Je(e)}),I.addEventListener(`input`,Ye),I.addEventListener(`dragstart`,Xe),I.addEventListener(`dragover`,Ze),I.addEventListener(`dragleave`,Qe),I.addEventListener(`drop`,e=>{$e(e)}),window.addEventListener(`keydown`,et);async function Pe(){let e=be();R=e.state,xe(R),B=e.migrated?`Legacy journal titles migrated. Reimport Quill pages for page images.`:`Ready`,await G(),W()}function W(){let e=Q(),t=b(R)?.section??null,n=x(R)?.chapter??null,r=Tt(),i=r?w(R,r.importedPageId):Et();I.innerHTML=`
    <main class="journal-app ${V?`reader-open`:``}">
      <header class="journal-topbar">
        <div class="journal-brand">
          <span>JL</span>
          <div>
            <p>Book Builder</p>
            <h1>Journal Lab</h1>
          </div>
        </div>
        <label class="topbar-select">
          <span>Book</span>
          <select data-active-book aria-label="Active book">
            ${R.books.map(e=>`<option value="${$(e.id)}" ${e.id===R.activeBookId?`selected`:``}>${$(e.title)}</option>`).join(``)}
          </select>
        </label>
        <div class="topbar-actions">
          <label class="import-button">
            <input type="file" multiple accept="${u()}" data-import-quill-pages />
            <span>Import Quill Pages</span>
          </label>
          <button type="button" data-action="open-reader" ${r?``:`disabled`}>Reader</button>
        </div>
      </header>

      <section class="journal-status" aria-live="polite">
        <strong>${$(B)}</strong>
        <span>${R.importedPages.length} imported pages</span>
        <span>${e?C(e).length:0} placed pages</span>
      </section>

      <section class="journal-workspace" aria-label="Journal book builder">
        ${Fe(e)}
        ${Be(e,r,i)}
        ${Ue(e,t,n,r,i)}
      </section>

      ${V?Ke(e,r,i):``}
    </main>
  `}function Fe(e){return e?`
    <aside class="panel outline-panel" aria-label="Book outline">
      <div class="panel-heading">
        <div>
          <span>Outline</span>
          <strong>${$(e.title)}</strong>
        </div>
        <button type="button" data-action="add-book">New</button>
      </div>
      <div class="outline-tree">
        ${e.sections.map((e,t)=>Ie(e,t)).join(``)}
      </div>
      <div class="imported-page-tray">
        <div class="tray-heading">
          <span>Imported Pages</span>
          <strong>${R.importedPages.length}</strong>
        </div>
        ${R.importedPages.length?R.importedPages.map(ze).join(``):`<p class="empty-state">Import Quill-rendered page images with optional matching text sidecars.</p>`}
      </div>
    </aside>
  `:`<aside class="panel outline-panel"><p class="empty-state">No book found.</p></aside>`}function Ie(e,t){return`
    <article class="outline-group ${e.id===R.activeSectionId&&!R.activePlacementId?`active`:``}">
      <div class="outline-row section-row">
        <button type="button" data-action="select-section" data-section-id="${$(e.id)}">
          <span>Section ${t+1}</span>
          <strong>${$(e.title)}</strong>
        </button>
        <div class="row-actions">
          <button type="button" data-action="move-section" data-section-id="${$(e.id)}" data-direction="-1" ${t<=0?`disabled`:``} aria-label="Move section up">Up</button>
          <button type="button" data-action="move-section" data-section-id="${$(e.id)}" data-direction="1" ${t>=wt().length-1?`disabled`:``} aria-label="Move section down">Down</button>
        </div>
      </div>
      <div class="chapter-list">
        ${e.chapters.map((t,n)=>Le(e,t,n)).join(``)}
      </div>
    </article>
  `}function Le(e,t,n){let r=t.id===R.activeChapterId&&!R.activePlacementId,i=e.chapters.length;return`
    <article class="outline-group nested ${r?`active`:``}" data-chapter-drop-target="${$(t.id)}">
      <div class="outline-row chapter-row">
        <button type="button" data-action="select-chapter" data-chapter-id="${$(t.id)}">
          <span>Chapter ${n+1}</span>
          <strong>${$(t.title)}</strong>
        </button>
        <div class="row-actions">
          <button type="button" data-action="move-chapter" data-chapter-id="${$(t.id)}" data-direction="-1" ${n<=0?`disabled`:``} aria-label="Move chapter up">Up</button>
          <button type="button" data-action="move-chapter" data-chapter-id="${$(t.id)}" data-direction="1" ${n>=i-1?`disabled`:``} aria-label="Move chapter down">Down</button>
        </div>
      </div>
      <div class="page-list">
        ${t.pages.length?t.pages.map((e,n)=>Re(t,e,n)).join(``):`<p class="empty-state compact">Drop imported pages here.</p>`}
      </div>
    </article>
  `}function Re(e,t,n){let r=w(R,t.importedPageId);return`
    <div class="outline-row page-row ${t.id===R.activePlacementId?`active`:``}">
      <button type="button" data-action="select-placement" data-placement-id="${$(t.id)}">
        <span>Page ${n+1}</span>
        <strong>${$(t.title||r?.title||`Missing page`)}</strong>
      </button>
      <div class="row-actions">
        <button type="button" data-action="move-placement" data-placement-id="${$(t.id)}" data-direction="-1" ${n<=0?`disabled`:``} aria-label="Move page up">Up</button>
        <button type="button" data-action="move-placement" data-placement-id="${$(t.id)}" data-direction="1" ${n>=e.pages.length-1?`disabled`:``} aria-label="Move page down">Down</button>
      </div>
    </div>
  `}function ze(e){let t=e.id===R.activeImportedPageId,n=z.get(e.id),r=ie(R,e.id);return`
    <article
      class="imported-page-card ${t?`active`:``}"
      draggable="true"
      data-imported-page-id="${$(e.id)}"
    >
      <button type="button" data-action="select-imported-page" data-imported-page-id="${$(e.id)}">
        <span class="page-thumb">${n?`<img src="${$(n)}" alt="" />`:``}</span>
        <span>
          <strong>${$(e.title)}</strong>
          <small>${$(e.sourceFilename)} - ${r} placed - ${e.textContent?`text`:`no text`}</small>
        </span>
      </button>
      <div class="imported-page-actions">
        <button type="button" data-action="place-imported-page" data-imported-page-id="${$(e.id)}">Place</button>
        <button type="button" data-action="delete-imported-page" data-imported-page-id="${$(e.id)}">Delete</button>
      </div>
    </article>
  `}function Be(e,t,n){let r=t?S(R,t.id):null,i=e&&t?C(e).findIndex(e=>e.id===t.id)+1:0,a=e?C(e).length:0;return`
    <section class="viewer-panel" aria-label="Book viewer">
      <div class="viewer-toolbar">
        <div class="viewer-title">
          <span>${$(r?.chapter.title??`No page selected`)}</span>
          <strong>${$(t?.title??n?.title??`Import a Quill page`)}</strong>
        </div>
        <div class="viewer-controls">
          <button type="button" data-action="copy-active-page-text" ${n?.textContent?``:`disabled`}>Copy Text</button>
          <button type="button" data-action="previous-page" ${q(-1)?``:`disabled`}>Previous</button>
          <span>${i||0} / ${a}</span>
          <button type="button" data-action="next-page" ${q(1)?``:`disabled`}>Next</button>
        </div>
      </div>
      <div class="page-viewport" style="--page-zoom: ${L[H]}%;">
        ${Ve(t,n)}
      </div>
      ${He(n)}
      <div class="zoom-controls">
        <button type="button" data-action="zoom-out" ${H<=0?`disabled`:``}>-</button>
        <span>${L[H]}%</span>
        <button type="button" data-action="zoom-in" ${H>=L.length-1?`disabled`:``}>+</button>
        <button type="button" data-action="fit-page">Fit</button>
      </div>
    </section>
  `}function Ve(e,t){if(!e||!t)return`
      <div class="empty-page">
        <strong>No placed page selected</strong>
        <span>Import pages from Quill, then place one into the outline.</span>
      </div>
    `;let n=z.get(t.id);return`
    <article class="quill-page" style="aspect-ratio: ${t.width>0&&t.height>0?`${t.width} / ${t.height}`:`8.5 / 11`};" aria-label="${$(e.title)}">
      ${n?`<img src="${$(n)}" alt="${$(e.title)}" />`:t.textContent?`<div class="text-only-page"><pre>${$(t.textContent)}</pre></div>`:`<div class="missing-page-image"><strong>Missing page image</strong><span>Reimport this page from Quill.</span></div>`}
    </article>
  `}function He(e){return e?.textContent?`
    <section class="page-text-panel" aria-label="Selectable page text">
      <header>
        <span>Selectable Text</span>
        <button type="button" data-action="copy-active-page-text">Copy</button>
      </header>
      <pre tabindex="0">${$(e.textContent)}</pre>
    </section>
  `:`
      <section class="page-text-panel empty" aria-label="Selectable page text">
        <span>No imported text for this page.</span>
      </section>
    `}function Ue(e,t,n,r,i){return`
    <aside class="panel inspector-panel" aria-label="Structure controls">
      <article class="inspector-card">
        <div class="panel-heading">
          <div>
            <span>Book</span>
            <strong>${$(e?.title??`No book`)}</strong>
          </div>
          <button type="button" data-action="delete-book" ${R.books.length<=1?`disabled`:``}>Delete</button>
        </div>
        <label class="field">
          <span>Book title</span>
          <input type="text" maxlength="96" value="${$(e?.title??``)}" data-edit-book-title />
        </label>
        <div class="button-grid">
          <button type="button" data-action="add-section">Add Section</button>
          <button type="button" data-action="add-chapter">Add Chapter</button>
        </div>
      </article>

      <article class="inspector-card">
        <div class="panel-heading">
          <div>
            <span>Selected Structure</span>
            <strong>${$(Dt(t,n,r,i))}</strong>
          </div>
        </div>
        ${We(t,n,r)}
      </article>

      <article class="inspector-card">
        <div class="panel-heading">
          <div>
            <span>Selected Import</span>
            <strong>${$(i?.title??`None`)}</strong>
          </div>
        </div>
        ${Ge(i)}
      </article>
    </aside>
  `}function We(e,t,n){return n?`
      <label class="field">
        <span>Outline page title</span>
        <input type="text" maxlength="96" value="${$(n.title)}" data-edit-placement-title data-placement-id="${$(n.id)}" />
      </label>
      <button class="danger-button" type="button" data-action="delete-placement" data-placement-id="${$(n.id)}">Remove From Book</button>
    `:t?`
      <label class="field">
        <span>Chapter title</span>
        <input type="text" maxlength="96" value="${$(t.title)}" data-edit-chapter-title data-chapter-id="${$(t.id)}" />
      </label>
      <button class="danger-button" type="button" data-action="delete-chapter" data-chapter-id="${$(t.id)}">Delete Chapter</button>
    `:e?`
      <label class="field">
        <span>Section title</span>
        <input type="text" maxlength="96" value="${$(e.title)}" data-edit-section-title data-section-id="${$(e.id)}" />
      </label>
      <button class="danger-button" type="button" data-action="delete-section" data-section-id="${$(e.id)}">Delete Section</button>
    `:`<p class="empty-state">Select a section, chapter, or placed page.</p>`}function Ge(e){return e?`
    <dl class="page-details">
      <div><dt>Source</dt><dd>${$(e.sourceFilename)}</dd></div>
      <div><dt>Size</dt><dd>${e.width&&e.height?`${e.width} x ${e.height}`:`Unknown`}</dd></div>
      <div><dt>Text</dt><dd>${e.textContent?`${e.textContent.length} chars`:`None`}</dd></div>
      <div><dt>Placed</dt><dd>${ie(R,e.id)}</dd></div>
    </dl>
    <div class="button-grid">
      <button type="button" data-action="place-imported-page" data-imported-page-id="${$(e.id)}">Place In Active Chapter</button>
      <button class="danger-button" type="button" data-action="delete-imported-page" data-imported-page-id="${$(e.id)}">Delete Import</button>
    </div>
  `:`<p class="empty-state">Select an imported page to place or delete it.</p>`}function Ke(e,t,n){let r=e&&t?C(e).findIndex(e=>e.id===t.id)+1:0,i=e?C(e).length:0;return`
    <section class="reader-shell" role="dialog" aria-modal="true" aria-label="Journal reader">
      <header class="reader-bar">
        <div>
          <span>${$(e?.title??`Journal`)}</span>
          <strong>${$(t?.title??`No page selected`)}</strong>
        </div>
        <span>${r} / ${i}</span>
        <button type="button" data-action="close-reader" aria-label="Close reader">Close</button>
      </header>
      <div class="reader-stage">
        <button class="reader-turn previous" type="button" data-action="previous-page" ${q(-1)?``:`disabled`} aria-label="Previous page">&lt;</button>
        <div class="reader-page-wrap">
          ${Ve(t,n)}
        </div>
        <button class="reader-turn next" type="button" data-action="next-page" ${q(1)?``:`disabled`} aria-label="Next page">&gt;</button>
      </div>
    </section>
  `}async function G(){for(let e of z.values())URL.revokeObjectURL(e);let e=new Map;for(let t of R.importedPages){let n=await Ce(t.id).catch(()=>null);n&&e.set(t.id,URL.createObjectURL(n))}z=e}function qe(e){let t=Ot(e.target);if(!t)return;let n=t.dataset.action;if(n)switch(e.preventDefault(),n){case`add-book`:rt();return;case`delete-book`:it();return;case`add-section`:at();return;case`add-chapter`:ot();return;case`select-section`:gt(t.dataset.sectionId??``);return;case`select-chapter`:_t(t.dataset.chapterId??``);return;case`select-placement`:vt(t.dataset.placementId??``);return;case`select-imported-page`:yt(t.dataset.importedPageId??``);return;case`place-imported-page`:st(t.dataset.importedPageId??``,R.activeChapterId);return;case`delete-imported-page`:ct(t.dataset.importedPageId??``);return;case`delete-section`:lt(t.dataset.sectionId??``);return;case`delete-chapter`:ut(t.dataset.chapterId??``);return;case`delete-placement`:dt(t.dataset.placementId??``);return;case`move-section`:ft(t.dataset.sectionId??``,Number(t.dataset.direction));return;case`move-chapter`:pt(t.dataset.chapterId??``,Number(t.dataset.direction));return;case`move-placement`:mt(t.dataset.placementId??``,Number(t.dataset.direction));return;case`previous-page`:K(-1);return;case`next-page`:K(1);return;case`zoom-out`:J(H-1);return;case`zoom-in`:J(H+1);return;case`fit-page`:J(Ne);return;case`open-reader`:V=!0,Z(`Reader open.`),W();return;case`copy-active-page-text`:nt();return;case`close-reader`:V=!1,Z(`Reader closed.`),W();return;default:return}}async function Je(e){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLSelectElement){if(t instanceof HTMLInputElement&&t.matches(`[data-import-quill-pages]`)){await tt(t.files),t.value=``;return}t instanceof HTMLSelectElement&&t.matches(`[data-active-book]`)&&ht(t.value)}}function Ye(e){let t=e.target;t instanceof HTMLInputElement&&(t.matches(`[data-edit-book-title]`)?bt(t.value):t.matches(`[data-edit-section-title]`)?xt(t.dataset.sectionId??``,t.value):t.matches(`[data-edit-chapter-title]`)?St(t.dataset.chapterId??``,t.value):t.matches(`[data-edit-placement-title]`)&&Ct(t.dataset.placementId??``,t.value))}function Xe(e){let t=e.target instanceof HTMLElement?e.target.closest(`[data-imported-page-id]`):null;t&&(U=t.dataset.importedPageId??``,e.dataTransfer?.setData(`text/plain`,U),e.dataTransfer?.setData(`application/x-journal-lab-page`,U),e.dataTransfer?.setDragImage(t,16,16))}function Ze(e){let t=kt(e.target);!t||!U||(e.preventDefault(),t.classList.add(`drop-target`))}function Qe(e){kt(e.target)?.classList.remove(`drop-target`)}async function $e(e){let t=kt(e.target);if(!t)return;e.preventDefault(),t.classList.remove(`drop-target`);let n=e.dataTransfer?.getData(`application/x-journal-lab-page`)||U;U=``,st(n,t.dataset.chapterDropTarget??``)}function et(e){e.key===`Escape`&&V?(V=!1,Z(`Reader closed.`),W()):e.key===`ArrowLeft`&&V?(e.preventDefault(),K(-1)):e.key===`ArrowRight`&&V&&(e.preventDefault(),K(1))}async function tt(e){let t=e?Array.from(e):[];if(!t.length)return;Z(`Importing Quill pages...`),W();let n=[];try{n=await Se(t)}catch{Z(`Could not import those Quill page files.`),W();return}if(!n.length){Z(`No supported Quill page files found.`),W();return}X({...R,importedPages:[...R.importedPages,...n],activeImportedPageId:n[0]?.id??R.activeImportedPageId},`Imported ${n.length} Quill page${n.length===1?``:`s`}.`),await G(),W()}async function nt(){let e=Tt(),t=(e?w(R,e.importedPageId):Et())?.textContent??``;if(!t){Z(`No imported text for the selected page.`),W();return}try{await navigator.clipboard.writeText(t),Z(`Copied page text.`)}catch{Z(`Select the page text manually to copy it.`)}W()}function rt(){let e=g(E(`Journal Book`,R.books.map(e=>e.title)));X({...R,books:[...R.books,e],activeBookId:e.id,activeSectionId:e.sections[0]?.id??``,activeChapterId:e.sections[0]?.chapters[0]?.id??``,activePlacementId:``},`Created ${e.title}.`)}function it(){if(R.books.length<=1){Z(`Keep at least one book.`),W();return}let e=Q(),t=R.books.filter(e=>e.id!==R.activeBookId),n=t[0];X({...R,books:t,activeBookId:n?.id??``,activeSectionId:n?.sections[0]?.id??``,activeChapterId:n?.sections[0]?.chapters[0]?.id??``,activePlacementId:C(n??g())[0]?.id??``},`Deleted ${e?.title??`book`}.`)}function at(){let e=Q();if(!e)return;let t=h(E(`Section`,e.sections.map(e=>e.title)));Y({...e,sections:[...e.sections,t]},{activeSectionId:t.id,activeChapterId:t.chapters[0]?.id??``,activePlacementId:``},`Added ${t.title}.`)}function ot(){let e=b(R)??b(R,Q()?.sections[0]?.id??``);if(!e)return;let t=m(E(`Chapter`,e.section.chapters.map(e=>e.title)));Y({...e.book,sections:e.book.sections.map(n=>n.id===e.section.id?{...n,chapters:[...n.chapters,t]}:n)},{activeSectionId:e.section.id,activeChapterId:t.id,activePlacementId:``},`Added ${t.title}.`)}function st(e,t){let n=w(R,e),r=x(R,t)??x(R);if(!n||!r){Z(`Select an imported page and chapter first.`),W();return}let i=ne(n);Y({...r.book,sections:r.book.sections.map(e=>e.id===r.section.id?{...e,chapters:e.chapters.map(e=>e.id===r.chapter.id?{...e,pages:[...e.pages,i]}:e)}:e)},{activeSectionId:r.section.id,activeChapterId:r.chapter.id,activePlacementId:i.id,activeImportedPageId:n.id},`Placed ${n.title}.`)}async function ct(e){let t=w(R,e);if(!t){Z(`Unknown imported page.`),W();return}await Te(t.id).catch(()=>void 0),URL.revokeObjectURL(z.get(t.id)??``),z.delete(t.id);let n=R.importedPages.filter(e=>e.id!==t.id);X({...R,importedPages:n,books:ae(R.books,t.id),activeImportedPageId:n[0]?.id??``,activePlacementId:``},`Deleted ${t.title}.`),await Ee(new Set(n.map(e=>e.id))).catch(()=>void 0),await G(),W()}function lt(e){let t=Q(),n=t?.sections.find(t=>t.id===e);if(!t||!n)return;if(t.sections.length<=1){Z(`Keep at least one section.`),W();return}let r=t.sections.filter(e=>e.id!==n.id);Y({...t,sections:r},{activeSectionId:r[0]?.id??``,activeChapterId:r[0]?.chapters[0]?.id??``,activePlacementId:``},`Deleted ${n.title}.`)}function ut(e){let t=x(R,e);if(!t)return;if(t.section.chapters.length<=1){Z(`Keep at least one chapter in the section.`),W();return}let n=t.section.chapters.filter(t=>t.id!==e);Y({...t.book,sections:t.book.sections.map(e=>e.id===t.section.id?{...e,chapters:n}:e)},{activeSectionId:t.section.id,activeChapterId:n[0]?.id??``,activePlacementId:``},`Deleted ${t.chapter.title}.`)}function dt(e){let t=S(R,e);if(!t)return;let n=t.chapter.pages.filter(t=>t.id!==e);Y({...t.book,sections:t.book.sections.map(e=>e.id===t.section.id?{...e,chapters:e.chapters.map(e=>e.id===t.chapter.id?{...e,pages:n}:e)}:e)},{activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:n[t.placementIndex]?.id??n[t.placementIndex-1]?.id??``},`Removed ${t.placement.title} from the book.`)}function ft(e,t){let n=Q();if(!n||!t)return;let r=n.sections.findIndex(t=>t.id===e),i=T(n.sections,r,r+t);Y({...n,sections:i},{activeSectionId:e,activePlacementId:``},`Section moved.`)}function pt(e,t){let n=x(R,e);if(!n||!t)return;let r=T(n.section.chapters,n.chapterIndex,n.chapterIndex+t);Y({...n.book,sections:n.book.sections.map(e=>e.id===n.section.id?{...e,chapters:r}:e)},{activeSectionId:n.section.id,activeChapterId:e,activePlacementId:``},`Chapter moved.`)}function mt(e,t){let n=S(R,e);if(!n||!t)return;let r=T(n.chapter.pages,n.placementIndex,n.placementIndex+t);Y({...n.book,sections:n.book.sections.map(e=>e.id===n.section.id?{...e,chapters:e.chapters.map(e=>e.id===n.chapter.id?{...e,pages:r}:e)}:e)},{activeSectionId:n.section.id,activeChapterId:n.chapter.id,activePlacementId:e},`Page moved.`)}function ht(e){let t=y(R,e);if(!t)return;let n=C(t)[0];X({...R,activeBookId:t.id,activeSectionId:t.sections[0]?.id??``,activeChapterId:t.sections[0]?.chapters[0]?.id??``,activePlacementId:n?.id??``},`${t.title} selected.`)}function gt(e){let t=b(R,e);t&&X({...R,activeSectionId:e,activeChapterId:t.section.chapters[0]?.id??``,activePlacementId:``},`${t.section.title} selected.`)}function _t(e){let t=x(R,e);t&&X({...R,activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:``},`${t.chapter.title} selected.`)}function vt(e){let t=S(R,e);t&&X({...R,activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:t.placement.id,activeImportedPageId:t.placement.importedPageId},`${t.placement.title} selected.`)}function yt(e){let t=w(R,e);t&&X({...R,activeImportedPageId:t.id},`${t.title} selected.`)}function bt(e){let t=Q();t&&Y({...t,title:D(e,t.title)},{},`Book title updated.`,!1)}function xt(e,t){let n=Q();n&&Y({...n,sections:n.sections.map(n=>n.id===e?{...n,title:D(t,n.title)}:n)},{activeSectionId:e,activePlacementId:``},`Section title updated.`,!1)}function St(e,t){let n=x(R,e);n&&Y({...n.book,sections:n.book.sections.map(r=>r.id===n.section.id?{...r,chapters:r.chapters.map(n=>n.id===e?{...n,title:D(t,n.title)}:n)}:r)},{activeSectionId:n.section.id,activeChapterId:e,activePlacementId:``},`Chapter title updated.`,!1)}function Ct(e,t){let n=S(R,e);n&&Y({...n.book,sections:n.book.sections.map(r=>r.id===n.section.id?{...r,chapters:r.chapters.map(r=>r.id===n.chapter.id?{...r,pages:r.pages.map(n=>n.id===e?{...n,title:D(t,n.title)}:n)}:r)}:r)},{activeSectionId:n.section.id,activeChapterId:n.chapter.id,activePlacementId:e},`Page title updated.`,!1)}function K(e){let t=Q();if(!t)return;let n=C(t),r=n[n.findIndex(e=>e.id===R.activePlacementId)+e];if(!r){Z(e>0?`Last page.`:`First page.`),W();return}vt(r.id)}function q(e){let t=Q();if(!t)return!1;let n=C(t),r=n.findIndex(e=>e.id===R.activePlacementId);return r>=0&&!!n[r+e]}function J(e){H=Math.max(0,Math.min(L.length-1,e)),Z(`Page zoom ${L[H]}%.`),W()}function Y(e,t,n,r=!0){X({...R,...t,books:R.books.map(t=>t.id===e.id?{...e,updatedAt:new Date().toISOString()}:t)},n,r)}function X(e,t,n=!0){R=v(e),xe(R),Z(t),n&&W()}function Z(e){B=e}function Q(){return y(R)}function wt(){return Q()?.sections??[]}function Tt(){return S(R)?.placement??null}function Et(){return w(R,R.activeImportedPageId)}function Dt(e,t,n,r){return n?n.title||r?.title||`Placed page`:t?t.title:e?e.title:`Nothing selected`}function Ot(e){return e instanceof Element?e.closest(`[data-action]`):null}function kt(e){return e instanceof Element?e.closest(`[data-chapter-drop-target]`):null}function $(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}