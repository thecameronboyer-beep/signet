import"./signetNav-BrkCOfon.js";var e=96,t=180,n=12e4,r=new Set([`image/png`,`image/jpeg`,`image/webp`]),i=new Set([`text/plain`,`text/markdown`,`text/html`,`application/json`]),a=new Set([`.txt`,`.md`,`.markdown`,`.html`,`.htm`,`.json`]),o=new Set([...r,...i]);function s(e){let t=globalThis.crypto;return t?.randomUUID?`${e}-${t.randomUUID()}`:`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function ee(e){return c(e)||l(e)}function c(e){return r.has(e.type)||[`.png`,`.jpg`,`.jpeg`,`.webp`].includes(he(e.name))}function l(e){return i.has(e.type)||a.has(he(e.name))}function u(){return[...r,...i,...a].join(`,`)}function d(e){return e.replace(/\.[^.]+$/,``).trim().toLowerCase()}function f(){return new Date().toISOString()}function p(e,n,i=``,a=f()){return{id:s(`quill-page`),title:me(e.name),sourceFilename:D(e.name,t,`Imported page`),mimeType:r.has(e.type)?e.type:`image/png`,width:Math.max(0,Math.round(n.width)),height:Math.max(0,Math.round(n.height)),textContent:O(i),importedAt:a}}function te(e,n,r=f()){return{id:s(`quill-page`),title:me(e.name),sourceFilename:D(e.name,t,`Imported page`),mimeType:e.type||`text/plain`,width:850,height:1100,textContent:O(n),importedAt:r}}function ne(t,n=t.title){return{id:s(`book-page`),importedPageId:t.id,title:D(n,e,t.title||`Imported Page`),addedAt:f()}}function m(t=`Chapter 1`){return{id:s(`chapter`),title:D(t,e,`Chapter`),pages:[]}}function re(t=`Section 1`){return{id:s(`section`),title:D(t,e,`Section`),chapters:[m()]}}function h(t=`Journal Book`){let n=f();return{id:s(`book`),title:D(t,e,`Journal Book`),createdAt:n,updatedAt:n,sections:[re()]}}function g(){let e=h(),t=e.sections[0],n=t?.chapters[0];return{app:`journal-lab`,schemaVersion:1,activeBookId:e.id,activeSectionId:t?.id??``,activeChapterId:n?.id??``,activePlacementId:``,activeImportedPageId:``,books:[e],importedPages:[]}}function _(t){let n=g(),r=j(t)?t:{},i=ce(r.importedPages),a=le(r.books);return se({app:`journal-lab`,schemaVersion:1,activeBookId:D(r.activeBookId,e,a[0]?.id??n.activeBookId),activeSectionId:D(r.activeSectionId,e,``),activeChapterId:D(r.activeChapterId,e,``),activePlacementId:D(r.activePlacementId,e,``),activeImportedPageId:D(r.activeImportedPageId,e,i[0]?.id??``),books:a.length?a:n.books,importedPages:i})}function ie(t){if(!j(t)||!j(t.journal))return null;let n=Array.isArray(t.journal.books)?t.journal.books:t.journal.book?[t.journal.book]:[];if(!n.length)return null;let r=[];return _({app:`journal-lab`,schemaVersion:1,books:n.map((t,n)=>{let i=j(t)?t:{},a=h(D(i.title,e,`Journal Book ${n+1}`)),o=Array.isArray(i.parts)?i.parts:[],ee=Array.isArray(i.chapters)?i.chapters:[],c=Array.isArray(i.pages)?i.pages:[],l=o.length?o.map((t,n)=>{let r=j(t)?t:{};return{id:s(`section`),title:D(r.title,e,`Section ${n+1}`),chapters:[]}}):[re(`Section 1`)],u=new Map;o.forEach((e,t)=>{if(j(e)&&typeof e.id==`string`){let n=l[t];n&&u.set(e.id,n)}});let d=ee.length?ee:[{title:`Chapter 1`,id:`legacy-chapter`}],p=new Map;for(let[t,n]of d.entries()){let r=j(n)?n:{},i=typeof r.partId==`string`?u.get(r.partId)??l[0]:l[0],a={id:s(`chapter`),title:D(r.title,e,`Chapter ${t+1}`),pages:[]};i?.chapters.push(a),typeof r.id==`string`&&p.set(r.id,a)}for(let e of l)e.chapters.length||e.chapters.push(m());for(let[t,n]of c.entries()){let i=j(n)?n:{},a=D(i.title,e,`Page ${t+1}`),o={id:s(`legacy-page`),title:a,sourceFilename:`Legacy page; reimport from Quill`,mimeType:`image/png`,width:0,height:0,textContent:ge(i),importedAt:f()};r.push(o),(typeof i.chapterId==`string`?p.get(i.chapterId)??l[0]?.chapters[0]:l[0]?.chapters[0])?.pages.push(ne(o,a))}return{...a,sections:l}}),importedPages:r})}function v(e,t=e.activeBookId){return e.books.find(e=>e.id===t)??null}function y(e,t=e.activeSectionId,n=e.activeBookId){let r=v(e,n);if(!r)return null;let i=r.sections.findIndex(e=>e.id===t),a=i>=0?r.sections[i]:null;return a?{book:r,section:a,sectionIndex:i}:null}function b(e,t=e.activeChapterId,n=e.activeBookId){let r=v(e,n);if(!r)return null;for(let[e,n]of r.sections.entries()){let i=n.chapters.findIndex(e=>e.id===t),a=i>=0?n.chapters[i]:null;if(a)return{book:r,section:n,chapter:a,sectionIndex:e,chapterIndex:i}}return null}function x(e,t=e.activePlacementId,n=e.activeBookId){let r=v(e,n);if(!r)return null;for(let[e,n]of r.sections.entries())for(let[i,a]of n.chapters.entries()){let o=a.pages.findIndex(e=>e.id===t),s=o>=0?a.pages[o]:null;if(s)return{book:r,section:n,chapter:a,placement:s,sectionIndex:e,chapterIndex:i,placementIndex:o}}return null}function S(e){return e.sections.flatMap(e=>e.chapters.flatMap(e=>e.pages))}function C(e,t){return e.importedPages.find(e=>e.id===t)??null}function ae(e,t){return e.books.reduce((e,n)=>e+S(n).filter(e=>e.importedPageId===t).length,0)}function w(e,t,n){if(t<0||t>=e.length||n<0||n>=e.length||t===n)return e;let r=[...e],[i]=r.splice(t,1);return i===void 0?e:(r.splice(n,0,i),r)}function oe(e,t){return e.map(e=>({...e,sections:e.sections.map(e=>({...e,chapters:e.chapters.map(e=>({...e,pages:e.pages.filter(e=>e.importedPageId!==t)}))}))}))}function T(t,n){let r=D(t,e,`Untitled`),i=new Set(n.map(e=>e.toLowerCase())),a=r,o=2;for(;i.has(a.toLowerCase());)a=`${r} ${o}`,o+=1;return a}function E(t,n=`Untitled`){return D(t,e,n)}function se(e){let t=v(e)??e.books[0];if(!t)return g();let n=x({...e,activeBookId:t.id},e.activePlacementId,t.id),r=(n?{book:t,section:n.section,sectionIndex:n.sectionIndex}:y({...e,activeBookId:t.id},e.activeSectionId,t.id))?.section??t.sections[0],i=(n?{book:t,section:n.section,chapter:n.chapter,sectionIndex:n.sectionIndex,chapterIndex:n.chapterIndex}:b({...e,activeBookId:t.id},e.activeChapterId,t.id))?.chapter??r?.chapters[0],a=S(t)[0]??null,o=e.importedPages.some(t=>t.id===e.activeImportedPageId);return{...e,activeBookId:t.id,activeSectionId:n?.section.id??r?.id??``,activeChapterId:n?.chapter.id??i?.id??``,activePlacementId:n?.placement.id??a?.id??``,activeImportedPageId:o?e.activeImportedPageId:e.importedPages[0]?.id??``}}function ce(n){if(!Array.isArray(n))return[];let r=new Set,i=[];for(let a of n){if(!j(a))continue;let n=A(D(a.id,e,s(`quill-page`)),r);r.add(n),i.push({id:n,title:D(a.title,e,`Imported Page`),sourceFilename:D(a.sourceFilename,t,`Imported page`),mimeType:o.has(String(a.mimeType))?String(a.mimeType):`image/png`,width:pe(a.width),height:pe(a.height),textContent:O(a.textContent),importedAt:k(a.importedAt)})}return i}function le(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!j(t))return[];let i=A(D(t.id,e,s(`book`)),n);n.add(i);let a=h(`Journal Book ${r+1}`),o=ue(t.sections);return[{id:i,title:D(t.title,e,a.title),createdAt:k(t.createdAt),updatedAt:k(t.updatedAt),sections:o.length?o:a.sections}]})}function ue(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!j(t))return[];let i=A(D(t.id,e,s(`section`)),n);n.add(i);let a=de(t.chapters);return[{id:i,title:D(t.title,e,`Section ${r+1}`),chapters:a.length?a:[m()]}]})}function de(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!j(t))return[];let i=A(D(t.id,e,s(`chapter`)),n);return n.add(i),[{id:i,title:D(t.title,e,`Chapter ${r+1}`),pages:fe(t.pages)}]})}function fe(t){if(!Array.isArray(t))return[];let n=new Set;return t.flatMap((t,r)=>{if(!j(t))return[];let i=D(t.importedPageId,e,``);if(!i)return[];let a=A(D(t.id,e,s(`book-page`)),n);return n.add(a),[{id:a,importedPageId:i,title:D(t.title,e,`Page ${r+1}`),addedAt:k(t.addedAt)}]})}function D(e,t,n){return((typeof e==`string`?e.trim().replace(/\s+/g,` `):``)||n).slice(0,t)}function O(e){return typeof e==`string`?e.replace(/\r\n?/g,`
`).trim().slice(0,n):``}function pe(e){return typeof e==`number`&&Number.isFinite(e)&&e>0?Math.round(e):0}function k(e){if(typeof e!=`string`)return f();let t=new Date(e);return Number.isNaN(t.getTime())?f():t.toISOString()}function A(e,t){let n=e,r=2;for(;t.has(n);)n=`${e}-${r}`,r+=1;return n}function me(t){return D(t.replace(/\.[^.]+$/,``).replace(/[-_]+/g,` `).replace(/\s+/g,` `).trim(),e,`Imported Page`)}function j(e){return!!e&&typeof e==`object`}function he(e){return e.toLowerCase().match(/\.[^.]+$/)?.[0]??``}function ge(e){for(let t of[`textContent`,`plainText`,`text`,`body`,`content`]){let n=e[t];if(typeof n==`string`&&n.trim())return O(n)}return``}var _e=`journal-lab.book-builder.v1`,ve=`idle-town.inventory-lab.draft.v1`,ye=`journal-lab-book-builder`,M=`quill-page-images`,be=1;function xe(){let e=Oe(_e);if(e)return{migrated:!1,state:_(e)};let t=Oe(ve),n=t?ie(t):null;return n?{migrated:!0,state:n}:{migrated:!1,state:g()}}function Se(e){window.localStorage.setItem(_e,JSON.stringify(_(e)))}async function Ce(e){let t=[],n=e.filter(c),r=e.filter(l),i=new Map;for(let e of r){let t=await Ae(e);t&&i.set(d(e.name),{filename:e.name,text:t})}for(let e of n){if(!ee(e))continue;let n=p(e,await ke(e),i.get(d(e.name))?.text??``);await Te(n.id,e),t.push(n),i.delete(d(e.name))}for(let e of i.values())t.push(te({name:e.filename,type:Me(e.filename)},e.text));return t}async function we(e){let t=await P();return new Promise((n,r)=>{let i=t.transaction(M,`readonly`).objectStore(M).get(e);i.onerror=()=>r(i.error??Error(`Could not load page image.`)),i.onsuccess=()=>{let e=i.result;n(e?.blob??null)}})}async function Te(e,t){let n=await P();await new Promise((r,i)=>{let a=n.transaction(M,`readwrite`).objectStore(M).put({id:e,blob:t,mimeType:t.type||`image/png`,storedAt:new Date().toISOString()});a.onerror=()=>i(a.error??Error(`Could not save page image.`)),a.onsuccess=()=>r()})}async function Ee(e){let t=await P();await new Promise((n,r)=>{let i=t.transaction(M,`readwrite`).objectStore(M).delete(e);i.onerror=()=>r(i.error??Error(`Could not delete page image.`)),i.onsuccess=()=>n()})}async function De(e){let t=await P();await new Promise((n,r)=>{let i=t.transaction(M,`readwrite`).objectStore(M).openCursor();i.onerror=()=>r(i.error??Error(`Could not clean page images.`)),i.onsuccess=()=>{let t=i.result;if(!t){n();return}e.has(String(t.key))||t.delete(),t.continue()}})}function Oe(e){let t=window.localStorage.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}}async function ke(e){if(`createImageBitmap`in window)try{let t=await createImageBitmap(e),n={width:t.width,height:t.height};return t.close(),n}catch{}let t=URL.createObjectURL(e);try{let e=await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>n(Error(`Could not read image dimensions.`)),r.src=t});return{width:e.naturalWidth,height:e.naturalHeight}}finally{URL.revokeObjectURL(t)}}async function Ae(e){let t=await e.text(),n=e.name.toLowerCase(),r=e.type.toLowerCase();return n.endsWith(`.json`)||r===`application/json`?je(t):n.endsWith(`.html`)||n.endsWith(`.htm`)||r===`text/html`?new DOMParser().parseFromString(t,`text/html`).body.textContent?.replace(/\n{3,}/g,`

`).trim()??``:t.trim()}function je(e){try{return N(JSON.parse(e)).replace(/\n{3,}/g,`

`).trim()}catch{return e.trim()}}function N(e){if(typeof e==`string`)return e;if(Array.isArray(e))return e.map(N).filter(Boolean).join(``);if(!e||typeof e!=`object`)return``;let t=e;if(Array.isArray(t.ops))return t.ops.map(e=>{if(!e||typeof e!=`object`)return``;let t=e.insert;return typeof t==`string`?t:``}).join(``);for(let e of[`plainText`,`textContent`,`text`,`body`,`content`]){let n=t[e];if(typeof n==`string`&&n.trim())return n}return Object.values(t).map(N).filter(Boolean).join(`
`)}function Me(e){let t=e.toLowerCase();return t.endsWith(`.json`)?`application/json`:t.endsWith(`.html`)||t.endsWith(`.htm`)?`text/html`:t.endsWith(`.md`)||t.endsWith(`.markdown`)?`text/markdown`:`text/plain`}function P(){return new Promise((e,t)=>{let n=indexedDB.open(ye,be);n.onerror=()=>t(n.error??Error(`Could not open Journal Lab image storage.`)),n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(M)||e.createObjectStore(M,{keyPath:`id`})},n.onsuccess=()=>e(n.result)})}var Ne=document.querySelector(`#journal-lab-root`);if(!Ne)throw Error(`Journal Lab root was not found.`);var F=Ne,I=[45,60,75,90,100,125,150,175],Pe=4,L=xe().state,R=new Map,z=`Ready`,B=!1,V=Pe,H=``,U=wt();Fe(),F.addEventListener(`click`,Ze),F.addEventListener(`change`,e=>{Qe(e)}),F.addEventListener(`input`,$e),F.addEventListener(`dragstart`,et),F.addEventListener(`dragover`,tt),F.addEventListener(`dragleave`,nt),F.addEventListener(`drop`,e=>{rt(e)}),window.addEventListener(`keydown`,it);async function Fe(){let e=xe();L=e.state,z=e.migrated?`Legacy journal titles migrated. Reimport Quill pages for page images.`:`Ready`,Tt(),Se(L),await Xe(),W()}function W(){let e=Q(),t=y(L)?.section??null,n=b(L)?.chapter??null,r=It(),i=r?C(L,r.importedPageId):Lt();F.innerHTML=`
    <main class="journal-app ${B?`reader-open`:``}">
      <header class="journal-topbar">
        <div class="journal-mark" aria-hidden="true">JL</div>
        <strong>${$(r?`Page`:`Book`)}</strong>
        <div class="topbar-actions">
          <label class="import-button">
            <input type="file" multiple accept="${u()}" data-import-quill-pages />
            <span>Import</span>
          </label>
          <button type="button" data-action="open-reader" ${r?``:`disabled`}>Reader</button>
        </div>
      </header>

      <section class="book-title-card">
        <label class="topbar-select">
          <span>Book</span>
          <select data-active-book aria-label="Active book">
            ${L.books.map(e=>`<option value="${$(e.id)}" ${e.id===L.activeBookId?`selected`:``}>${$(e.title)}</option>`).join(``)}
          </select>
        </label>
        <div class="book-counts" aria-live="polite">
          <span>${L.importedPages.length} imported</span>
          <span>${e?S(e).length:0} placed</span>
        </div>
      </section>

      ${Ie(e,r,i)}
      ${Le()}
      ${Re(e,t,n,r,i)}

      ${B?Ye(e,r,i):``}
    </main>
  `}function Ie(e,t,n){let r=t?x(L,t.id):null,i=e&&t?S(e).findIndex(e=>e.id===t.id)+1:0,a=e?S(e).length:0;return`
    <section class="canvas-panel" aria-label="Book canvas">
      <header class="canvas-header">
        <div>
          <span>${$(r?.chapter.title??Be())}</span>
          <strong>${$(t?.title??n?.title??`Import a Quill page`)}</strong>
        </div>
        <span>${i||0} / ${a}</span>
      </header>
      <div class="page-viewport" style="--page-zoom: ${I[V]}%;">
        ${Ge(t,n)}
      </div>
      <div class="canvas-actions">
        <button type="button" data-action="copy-active-page-text" ${n?.textContent?``:`disabled`}>Copy Text</button>
        <button type="button" data-action="previous-page" ${J(-1)?``:`disabled`}>Previous</button>
        <button type="button" data-action="next-page" ${J(1)?``:`disabled`}>Next</button>
      </div>
      ${Ke(n)}
      <div class="zoom-controls">
        <button type="button" data-action="zoom-out" ${V<=0?`disabled`:``}>-</button>
        <span>${I[V]}%</span>
        <button type="button" data-action="zoom-in" ${V>=I.length-1?`disabled`:``}>+</button>
        <button type="button" data-action="fit-page">Fit</button>
      </div>
      <p class="journal-status" aria-live="polite">${$(z)}</p>
    </section>
  `}function Le(){return`
    <nav class="tool-dock" aria-label="Book builder tools">
      ${G(`compilation`,`Compile`)}
      ${G(`pages`,`Pages`)}
      ${G(`book`,`Book`)}
    </nav>
  `}function G(e,t){return`
    <button type="button" data-action="select-tool" data-tool="${e}" class="${U===e?`active`:``}">
      ${t}
    </button>
  `}function Re(e,t,n,r,i){return e?U===`pages`?`
      <section class="tool-sheet" aria-label="Imported pages">
        <header class="sheet-heading">
          <div>
            <span>Pages</span>
            <strong>Imported Quill Pages</strong>
          </div>
          <label class="import-button sheet-import">
            <input type="file" multiple accept="${u()}" data-import-quill-pages />
            <span>Add</span>
          </label>
        </header>
        <div class="imported-page-tray">
          ${L.importedPages.length?L.importedPages.map(We).join(``):`<p class="empty-state">Import Quill-rendered page images with optional matching text sidecars.</p>`}
        </div>
      </section>
    `:U===`book`?`
      <section class="tool-sheet" aria-label="Book controls">
        <header class="sheet-heading">
          <div>
            <span>Book</span>
            <strong>${$(e.title)}</strong>
          </div>
          <button type="button" data-action="add-book">New</button>
        </header>
        ${ze(e,t,n,r,i)}
      </section>
    `:`
    <section class="tool-sheet" aria-label="Book compilation">
      <header class="sheet-heading">
        <div>
          <span>Compilation</span>
          <strong>${$(e.title)}</strong>
        </div>
        <div class="sheet-actions">
          <button type="button" data-action="add-section">Section</button>
          <button type="button" data-action="add-chapter">Chapter</button>
        </div>
      </header>
      <div class="outline-tree">
        ${e.sections.map((e,t)=>Ve(e,t)).join(``)}
      </div>
    </section>
  `:`<section class="tool-sheet"><p class="empty-state">No book found.</p></section>`}function ze(e,t,n,r,i){return`
    <label class="field">
      <span>Book title</span>
      <input type="text" maxlength="96" value="${$(e.title)}" data-edit-book-title />
    </label>
    <div class="sheet-grid">
      <button type="button" data-action="add-section">Add Section</button>
      <button type="button" data-action="add-chapter">Add Chapter</button>
    </div>
    <article class="tool-card">
      <div class="sheet-heading compact">
        <div>
          <span>Selected</span>
          <strong>${$(Rt(t,n,r,i))}</strong>
        </div>
      </div>
      ${qe(t,n,r)}
    </article>
    <article class="tool-card">
      <div class="sheet-heading compact">
        <div>
          <span>Import</span>
          <strong>${$(i?.title??`None`)}</strong>
        </div>
      </div>
      ${Je(i)}
    </article>
    <button class="danger-button" type="button" data-action="delete-book" ${L.books.length<=1?`disabled`:``}>Delete Book</button>
  `}function Be(){return U===`pages`?`Imported pages`:U===`book`?`Book controls`:`Compilation`}function Ve(e,t){return`
    <article class="outline-group ${e.id===L.activeSectionId&&!L.activePlacementId?`active`:``}">
      <div class="outline-row section-row">
        <button type="button" data-action="select-section" data-section-id="${$(e.id)}">
          <span>Section ${t+1}</span>
          <strong>${$(e.title)}</strong>
        </button>
        <div class="row-actions">
          <button type="button" data-action="move-section" data-section-id="${$(e.id)}" data-direction="-1" ${t<=0?`disabled`:``} aria-label="Move section up">Up</button>
          <button type="button" data-action="move-section" data-section-id="${$(e.id)}" data-direction="1" ${t>=Ft().length-1?`disabled`:``} aria-label="Move section down">Down</button>
        </div>
      </div>
      <div class="chapter-list">
        ${e.chapters.map((t,n)=>He(e,t,n)).join(``)}
      </div>
    </article>
  `}function He(e,t,n){let r=t.id===L.activeChapterId&&!L.activePlacementId,i=e.chapters.length;return`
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
        ${t.pages.length?t.pages.map((e,n)=>Ue(t,e,n)).join(``):`<p class="empty-state compact">Drop imported pages here.</p>`}
      </div>
    </article>
  `}function Ue(e,t,n){let r=C(L,t.importedPageId);return`
    <div class="outline-row page-row ${t.id===L.activePlacementId?`active`:``}">
      <button type="button" data-action="select-placement" data-placement-id="${$(t.id)}">
        <span>Page ${n+1}</span>
        <strong>${$(t.title||r?.title||`Missing page`)}</strong>
      </button>
      <div class="row-actions">
        <button type="button" data-action="move-placement" data-placement-id="${$(t.id)}" data-direction="-1" ${n<=0?`disabled`:``} aria-label="Move page up">Up</button>
        <button type="button" data-action="move-placement" data-placement-id="${$(t.id)}" data-direction="1" ${n>=e.pages.length-1?`disabled`:``} aria-label="Move page down">Down</button>
      </div>
    </div>
  `}function We(e){let t=e.id===L.activeImportedPageId,n=R.get(e.id),r=ae(L,e.id);return`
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
  `}function Ge(e,t){if(!e||!t)return`
      <div class="empty-page">
        <strong>No placed page selected</strong>
        <span>Import pages from Quill, then place one into the compilation.</span>
      </div>
    `;let n=R.get(t.id);return`
    <article class="quill-page" style="aspect-ratio: ${t.width>0&&t.height>0?`${t.width} / ${t.height}`:`8.5 / 11`};" aria-label="${$(e.title)}">
      ${n?`<img src="${$(n)}" alt="${$(e.title)}" />`:t.textContent?`<div class="text-only-page"><pre>${$(t.textContent)}</pre></div>`:`<div class="missing-page-image"><strong>Missing page image</strong><span>Reimport this page from Quill.</span></div>`}
    </article>
  `}function Ke(e){return e?.textContent?`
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
    `}function qe(e,t,n){return n?`
      <label class="field">
        <span>Page title</span>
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
    `:`<p class="empty-state">Select a section, chapter, or placed page.</p>`}function Je(e){return e?`
    <dl class="page-details">
      <div><dt>Source</dt><dd>${$(e.sourceFilename)}</dd></div>
      <div><dt>Size</dt><dd>${e.width&&e.height?`${e.width} x ${e.height}`:`Unknown`}</dd></div>
      <div><dt>Text</dt><dd>${e.textContent?`${e.textContent.length} chars`:`None`}</dd></div>
      <div><dt>Placed</dt><dd>${ae(L,e.id)}</dd></div>
    </dl>
    <div class="button-grid">
      <button type="button" data-action="place-imported-page" data-imported-page-id="${$(e.id)}">Place In Active Chapter</button>
      <button class="danger-button" type="button" data-action="delete-imported-page" data-imported-page-id="${$(e.id)}">Delete Import</button>
    </div>
  `:`<p class="empty-state">Select an imported page to place or delete it.</p>`}function Ye(e,t,n){let r=e&&t?S(e).findIndex(e=>e.id===t.id)+1:0,i=e?S(e).length:0;return`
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
        <button class="reader-turn previous" type="button" data-action="previous-page" ${J(-1)?``:`disabled`} aria-label="Previous page">&lt;</button>
        <div class="reader-page-wrap">
          ${Ge(t,n)}
        </div>
        <button class="reader-turn next" type="button" data-action="next-page" ${J(1)?``:`disabled`} aria-label="Next page">&gt;</button>
      </div>
    </section>
  `}async function Xe(){for(let e of R.values())URL.revokeObjectURL(e);let e=new Map;for(let t of L.importedPages){let n=await we(t.id).catch(()=>null);n&&e.set(t.id,URL.createObjectURL(n))}R=e}function Ze(e){let t=zt(e.target);if(!t)return;let n=t.dataset.action;if(n)switch(e.preventDefault(),n){case`select-tool`:kt(t.dataset.tool??``);return;case`add-book`:st();return;case`delete-book`:ct();return;case`add-section`:lt();return;case`add-chapter`:ut();return;case`select-section`:bt(t.dataset.sectionId??``);return;case`select-chapter`:xt(t.dataset.chapterId??``);return;case`select-placement`:St(t.dataset.placementId??``);return;case`select-imported-page`:Ct(t.dataset.importedPageId??``);return;case`place-imported-page`:dt(t.dataset.importedPageId??``,L.activeChapterId);return;case`delete-imported-page`:ft(t.dataset.importedPageId??``);return;case`delete-section`:pt(t.dataset.sectionId??``);return;case`delete-chapter`:mt(t.dataset.chapterId??``);return;case`delete-placement`:ht(t.dataset.placementId??``);return;case`move-section`:gt(t.dataset.sectionId??``,Number(t.dataset.direction));return;case`move-chapter`:_t(t.dataset.chapterId??``,Number(t.dataset.direction));return;case`move-placement`:vt(t.dataset.placementId??``,Number(t.dataset.direction));return;case`previous-page`:q(-1);return;case`next-page`:q(1);return;case`zoom-out`:Pt(V-1);return;case`zoom-in`:Pt(V+1);return;case`fit-page`:Pt(Pe);return;case`open-reader`:B=!0,Z(`Reader open.`),W();return;case`copy-active-page-text`:ot();return;case`close-reader`:B=!1,Z(`Reader closed.`),W();return;default:return}}async function Qe(e){let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLSelectElement){if(t instanceof HTMLInputElement&&t.matches(`[data-import-quill-pages]`)){await at(t.files),t.value=``;return}t instanceof HTMLSelectElement&&t.matches(`[data-active-book]`)&&yt(t.value)}}function $e(e){let t=e.target;t instanceof HTMLInputElement&&(t.matches(`[data-edit-book-title]`)?At(t.value):t.matches(`[data-edit-section-title]`)?jt(t.dataset.sectionId??``,t.value):t.matches(`[data-edit-chapter-title]`)?Mt(t.dataset.chapterId??``,t.value):t.matches(`[data-edit-placement-title]`)&&Nt(t.dataset.placementId??``,t.value))}function et(e){let t=e.target instanceof HTMLElement?e.target.closest(`[data-imported-page-id]`):null;t&&(H=t.dataset.importedPageId??``,e.dataTransfer?.setData(`text/plain`,H),e.dataTransfer?.setData(`application/x-journal-lab-page`,H),e.dataTransfer?.setDragImage(t,16,16))}function tt(e){let t=Bt(e.target);!t||!H||(e.preventDefault(),t.classList.add(`drop-target`))}function nt(e){Bt(e.target)?.classList.remove(`drop-target`)}async function rt(e){let t=Bt(e.target);if(!t)return;e.preventDefault(),t.classList.remove(`drop-target`);let n=e.dataTransfer?.getData(`application/x-journal-lab-page`)||H;H=``,dt(n,t.dataset.chapterDropTarget??``)}function it(e){e.key===`Escape`&&B?(B=!1,Z(`Reader closed.`),W()):e.key===`ArrowLeft`&&B?(e.preventDefault(),q(-1)):e.key===`ArrowRight`&&B&&(e.preventDefault(),q(1))}async function at(e){let t=e?Array.from(e):[];if(!t.length)return;Z(`Importing Quill pages...`),W();let n=[];try{n=await Ce(t)}catch{Z(`Could not import those Quill page files.`),W();return}if(!n.length){Z(`No supported Quill page files found.`),W();return}X({...L,importedPages:[...L.importedPages,...n],activeImportedPageId:n[0]?.id??L.activeImportedPageId},`Imported ${n.length} Quill page${n.length===1?``:`s`}.`),await Xe(),W()}async function ot(){let e=It(),t=(e?C(L,e.importedPageId):Lt())?.textContent??``;if(!t){Z(`No imported text for the selected page.`),W();return}try{await navigator.clipboard.writeText(t),Z(`Copied page text.`)}catch{Z(`Select the page text manually to copy it.`)}W()}function st(){let e=h(T(`Journal Book`,L.books.map(e=>e.title)));X({...L,books:[...L.books,e],activeBookId:e.id,activeSectionId:e.sections[0]?.id??``,activeChapterId:e.sections[0]?.chapters[0]?.id??``,activePlacementId:``},`Created ${e.title}.`)}function ct(){if(L.books.length<=1){Z(`Keep at least one book.`),W();return}let e=Q(),t=L.books.filter(e=>e.id!==L.activeBookId),n=t[0];X({...L,books:t,activeBookId:n?.id??``,activeSectionId:n?.sections[0]?.id??``,activeChapterId:n?.sections[0]?.chapters[0]?.id??``,activePlacementId:S(n??h())[0]?.id??``},`Deleted ${e?.title??`book`}.`)}function lt(){let e=Q();if(!e)return;let t=re(T(`Section`,e.sections.map(e=>e.title)));Y({...e,sections:[...e.sections,t]},{activeSectionId:t.id,activeChapterId:t.chapters[0]?.id??``,activePlacementId:``},`Added ${t.title}.`)}function ut(){let e=y(L)??y(L,Q()?.sections[0]?.id??``);if(!e)return;let t=m(T(`Chapter`,e.section.chapters.map(e=>e.title)));Y({...e.book,sections:e.book.sections.map(n=>n.id===e.section.id?{...n,chapters:[...n.chapters,t]}:n)},{activeSectionId:e.section.id,activeChapterId:t.id,activePlacementId:``},`Added ${t.title}.`)}function dt(e,t){let n=C(L,e),r=b(L,t)??b(L);if(!n||!r){Z(`Select an imported page and chapter first.`),W();return}let i=ne(n);Y({...r.book,sections:r.book.sections.map(e=>e.id===r.section.id?{...e,chapters:e.chapters.map(e=>e.id===r.chapter.id?{...e,pages:[...e.pages,i]}:e)}:e)},{activeSectionId:r.section.id,activeChapterId:r.chapter.id,activePlacementId:i.id,activeImportedPageId:n.id},`Placed ${n.title}.`)}async function ft(e){let t=C(L,e);if(!t){Z(`Unknown imported page.`),W();return}await Ee(t.id).catch(()=>void 0),URL.revokeObjectURL(R.get(t.id)??``),R.delete(t.id);let n=L.importedPages.filter(e=>e.id!==t.id);X({...L,importedPages:n,books:oe(L.books,t.id),activeImportedPageId:n[0]?.id??``,activePlacementId:``},`Deleted ${t.title}.`),await De(new Set(n.map(e=>e.id))).catch(()=>void 0),await Xe(),W()}function pt(e){let t=Q(),n=t?.sections.find(t=>t.id===e);if(!t||!n)return;if(t.sections.length<=1){Z(`Keep at least one section.`),W();return}let r=t.sections.filter(e=>e.id!==n.id);Y({...t,sections:r},{activeSectionId:r[0]?.id??``,activeChapterId:r[0]?.chapters[0]?.id??``,activePlacementId:``},`Deleted ${n.title}.`)}function mt(e){let t=b(L,e);if(!t)return;if(t.section.chapters.length<=1){Z(`Keep at least one chapter in the section.`),W();return}let n=t.section.chapters.filter(t=>t.id!==e);Y({...t.book,sections:t.book.sections.map(e=>e.id===t.section.id?{...e,chapters:n}:e)},{activeSectionId:t.section.id,activeChapterId:n[0]?.id??``,activePlacementId:``},`Deleted ${t.chapter.title}.`)}function ht(e){let t=x(L,e);if(!t)return;let n=t.chapter.pages.filter(t=>t.id!==e);Y({...t.book,sections:t.book.sections.map(e=>e.id===t.section.id?{...e,chapters:e.chapters.map(e=>e.id===t.chapter.id?{...e,pages:n}:e)}:e)},{activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:n[t.placementIndex]?.id??n[t.placementIndex-1]?.id??``},`Removed ${t.placement.title} from the book.`)}function gt(e,t){let n=Q();if(!n||!t)return;let r=n.sections.findIndex(t=>t.id===e),i=w(n.sections,r,r+t);Y({...n,sections:i},{activeSectionId:e,activePlacementId:``},`Section moved.`)}function _t(e,t){let n=b(L,e);if(!n||!t)return;let r=w(n.section.chapters,n.chapterIndex,n.chapterIndex+t);Y({...n.book,sections:n.book.sections.map(e=>e.id===n.section.id?{...e,chapters:r}:e)},{activeSectionId:n.section.id,activeChapterId:e,activePlacementId:``},`Chapter moved.`)}function vt(e,t){let n=x(L,e);if(!n||!t)return;let r=w(n.chapter.pages,n.placementIndex,n.placementIndex+t);Y({...n.book,sections:n.book.sections.map(e=>e.id===n.section.id?{...e,chapters:e.chapters.map(e=>e.id===n.chapter.id?{...e,pages:r}:e)}:e)},{activeSectionId:n.section.id,activeChapterId:n.chapter.id,activePlacementId:e},`Page moved.`)}function yt(e){let t=v(L,e);if(!t)return;let n=S(t)[0];X({...L,activeBookId:t.id,activeSectionId:t.sections[0]?.id??``,activeChapterId:t.sections[0]?.chapters[0]?.id??``,activePlacementId:n?.id??``},`${t.title} selected.`)}function bt(e){let t=y(L,e);t&&X({...L,activeSectionId:e,activeChapterId:t.section.chapters[0]?.id??``,activePlacementId:``},`${t.section.title} selected.`)}function xt(e){let t=b(L,e);t&&X({...L,activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:``},`${t.chapter.title} selected.`)}function St(e){let t=x(L,e);t&&X({...L,activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:t.placement.id,activeImportedPageId:t.placement.importedPageId},`${t.placement.title} selected.`)}function Ct(e){let t=C(L,e);t&&X({...L,activeImportedPageId:t.id},`${t.title} selected.`)}function wt(){let e=new URLSearchParams(window.location.search);return K(e.get(`tool`)??e.get(`view`))??`compilation`}function Tt(){let e=new URLSearchParams(window.location.search),t=K(e.get(`tool`)??e.get(`view`));t&&(U=t);let n=e.get(`placementId`)??e.get(`placement`);if(n&&Et(n))return;let r=e.get(`importedPageId`)??e.get(`pageId`)??e.get(`page`);r&&Dt(r)||t===`compilation`&&Z(`Compilation ready.`)}function K(e){switch(e?.trim().toLowerCase()){case`book`:return`book`;case`page`:case`pages`:return`pages`;case`compile`:case`compilation`:case`outline`:return`compilation`;default:return null}}function Et(e){let t=x(L,e);return t?(L=_({...L,activeBookId:t.book.id,activeSectionId:t.section.id,activeChapterId:t.chapter.id,activePlacementId:t.placement.id,activeImportedPageId:t.placement.importedPageId}),U=`compilation`,Z(`${t.placement.title} opened in Compilation.`),!0):!1}function Dt(e){let t=Ot(e);if(t)return Et(t.placement.id);let n=C(L,e);return n?(L=_({...L,activeImportedPageId:n.id,activePlacementId:``}),U=`compilation`,Z(`${n.title} selected. Place it into the book to compile it.`),!0):!1}function Ot(e){for(let t of L.books)for(let n of t.sections)for(let t of n.chapters){let n=t.pages.find(t=>t.importedPageId===e);if(n)return x(L,n.id)}return null}function kt(e){let t=K(e);t&&(U=t,W())}function At(e){let t=Q();t&&Y({...t,title:E(e,t.title)},{},`Book title updated.`,!1)}function jt(e,t){let n=Q();n&&Y({...n,sections:n.sections.map(n=>n.id===e?{...n,title:E(t,n.title)}:n)},{activeSectionId:e,activePlacementId:``},`Section title updated.`,!1)}function Mt(e,t){let n=b(L,e);n&&Y({...n.book,sections:n.book.sections.map(r=>r.id===n.section.id?{...r,chapters:r.chapters.map(n=>n.id===e?{...n,title:E(t,n.title)}:n)}:r)},{activeSectionId:n.section.id,activeChapterId:e,activePlacementId:``},`Chapter title updated.`,!1)}function Nt(e,t){let n=x(L,e);n&&Y({...n.book,sections:n.book.sections.map(r=>r.id===n.section.id?{...r,chapters:r.chapters.map(r=>r.id===n.chapter.id?{...r,pages:r.pages.map(n=>n.id===e?{...n,title:E(t,n.title)}:n)}:r)}:r)},{activeSectionId:n.section.id,activeChapterId:n.chapter.id,activePlacementId:e},`Page title updated.`,!1)}function q(e){let t=Q();if(!t)return;let n=S(t),r=n[n.findIndex(e=>e.id===L.activePlacementId)+e];if(!r){Z(e>0?`Last page.`:`First page.`),W();return}St(r.id)}function J(e){let t=Q();if(!t)return!1;let n=S(t),r=n.findIndex(e=>e.id===L.activePlacementId);return r>=0&&!!n[r+e]}function Pt(e){V=Math.max(0,Math.min(I.length-1,e)),Z(`Page zoom ${I[V]}%.`),W()}function Y(e,t,n,r=!0){X({...L,...t,books:L.books.map(t=>t.id===e.id?{...e,updatedAt:new Date().toISOString()}:t)},n,r)}function X(e,t,n=!0){L=_(e),Se(L),Z(t),n&&W()}function Z(e){z=e}function Q(){return v(L)}function Ft(){return Q()?.sections??[]}function It(){return x(L)?.placement??null}function Lt(){return C(L,L.activeImportedPageId)}function Rt(e,t,n,r){return n?n.title||r?.title||`Placed page`:t?t.title:e?e.title:`Nothing selected`}function zt(e){return e instanceof Element?e.closest(`[data-action]`):null}function Bt(e){return e instanceof Element?e.closest(`[data-chapter-drop-target]`):null}function $(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}