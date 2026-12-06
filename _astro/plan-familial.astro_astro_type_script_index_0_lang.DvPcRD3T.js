import{l,b as m}from"./stockage.CTqU4Sd5.js";import{i as f,p as u}from"./natif.LgGZo0mP.js";import"./preload-helper.BlTxHScW.js";import"./plateforme.CDmbF3aI.js";const o="plan-familial",r=document.getElementById("form-plan"),i=document.querySelector("[data-pf-etat]"),d=document.querySelector("[data-pf-resume]"),c=e=>e.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),b=l(o,{});for(const[e,t]of Object.entries(b)){const n=r.elements.namedItem(e);n&&(n.value=t)}function a(){const e={};for(const[t,n]of new FormData(r).entries())String(n).trim()&&(e[t]=String(n).trim());return e}function p(e){return r.querySelector(`label[for="pf-${e}"]`)?.textContent??e}function s(){const e=a();d.innerHTML=Object.entries(e).map(([t,n])=>`<p><b>${c(p(t))} :</b><br>${c(n).replace(/\n/g,"<br>")}</p>`).join("")||'<p class="vide">Plan vide.</p>'}const g=()=>{const e=a();return`NOTRE PLAN FAMILIAL (Survivia)

`+Object.entries(e).map(([t,n])=>`${p(t)} :
${n}`).join(`

`)+`

Numéros : 112, 15, 17, 18, SMS 114.`};r.addEventListener("submit",e=>{e.preventDefault(),m(o,a()),s(),i.textContent="Plan enregistré sur cet appareil."});r.addEventListener("input",()=>{i.textContent="Modifications non enregistrées."});document.addEventListener("click",async e=>{const t=e.target.closest("[data-pf]");if(t&&(m(o,a()),s(),i.textContent="Plan enregistré sur cet appareil.",t.dataset.pf==="imprimer"&&f({titre:"Notre plan familial"}),t.dataset.pf==="partager")){const n=g();try{await u({texte:n})||(location.href=`sms:?&body=${encodeURIComponent(n)}`)}catch{}}});s();
