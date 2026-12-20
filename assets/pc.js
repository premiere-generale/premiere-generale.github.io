/* ===== Espace physique-chimie (Seconde + Première spécialité) ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=window.PCDATA||[];
const G=()=>window.PG;
const LS={get(k,d){try{const v=localStorage.getItem('pg_pc_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('pg_pc_'+k,JSON.stringify(v))}catch(e){}}};
const ph=(id,w=900,h=0)=>`https://images.unsplash.com/photo-${id}?w=${w}${h?'&h='+h+'&fit=crop':''}&q=65&auto=format`;
const bg=(id,w)=>`background-image:url(${ph(id,w)}),linear-gradient(135deg,#b9531c,#1f6f8b)`;
const NIV={'2de':{n:'Seconde',img:'1694230155228-cdde50083573',txt:'Les bases : matière, mouvements, ondes et signaux. 17 chapitres.'},'1re':{n:'Première spécialité',img:'1554475901-4538ddfbccc2',txt:'Le programme de spécialité : mole, oxydoréduction, champs, énergie, ondes, lumière. 18 chapitres.'}};
const chById=id=>D.find(c=>c.id===id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>a.slice().sort(()=>Math.random()-.5);
const txt=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()};
/* --- progression --- */
const ansKey=(c,i)=>'ans_'+c+'_'+i;
function actDone(c,i){return !!LS.get(ansKey(c,i),{})._done}
function chProg(c){const n=c.acts.length;const d=c.acts.filter((a,i)=>actDone(c.id,i)).length;const q=LS.get('qbest_'+c.id,null);return {n,d,pc:Math.round(100*(d+(q!=null?1:0))/(n+1)),q}}
function aideOn(){return !!LS.get('aide',false)}
function applyAide(){document.body.classList.toggle('pcaid',aideOn())}
/* --- PDF : remplace les caractères absents des polices du PDF --- */
const GR={'–':' - ','—':' - ','α':'alpha','β':'beta','γ':'gamma','δ':'delta','ε':'epsilon','η':'eta','θ':'theta','λ':'lambda','µ':'µ','μ':'µ','ν':'nu','π':'pi','ρ':'rho','σ':'sigma','τ':'tau','φ':'phi','χ':'khi','ω':'omega','Ω':'Ohm','Δ':'Delta','Σ':'Somme','ℓ':'l','≡':'(triple)','↔':'<->','⇔':'<=>','⟶':'->','≈':'~','✔':'OK','∝':'proportionnel à','√':'racine de ','×':'x','·':'.','′':"'",'²':'²','³':'³','¹':'¹','⁰':'^0','⁴':'^4','⁵':'^5','⁶':'^6','⁷':'^7','⁸':'^8','⁹':'^9','⁻':'^-','⁺':'^+','₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n'};
const pdfh=h=>String(h).replace(/[–—α-ωΑ-Ωℓ≡↔⇔⟶≈✔∝√′⁰-⁹⁻⁺₀-₉ₙμ]/g,c=>GR[c]!=null?GR[c]:c);
/* --- cadres --- */
function hero(c,extra){return `<section class="pchero" style="${bg(c.img,1600)};min-height:230px"><span class="emo">${c.emo}</span><div class="in"><span class="lv">${c.niv==='2de'?'Seconde':'Première spécialité'} · Chapitre ${c.num}</span><h1>${c.titre}</h1><p>${c.hook}</p>${extra||''}</div></section>`}
const TABS=[['cours','📘 Cours'],['act','✍️ Activités'],['corr','✅ Corrigé'],['aide','💡 Conseils & aide'],['quiz','🎯 Quiz'],['cartes','🃏 Flashcards'],['pdf','📄 PDF & mail']];
function tabs(c,cur){return `<nav class="pctabs">${TABS.map(t=>`<a href="#/pc/ch/${c.id}/${t[0]}" class="${t[0]===cur?'on':''}">${t[1]}</a>`).join('')}</nav>`}
function aideBar(){return `<div class="pcaide"><label><input type="checkbox" id="pcaid" ${aideOn()?'checked':''}> 🧭 Mode « pas à pas »</label><span class="note">Pour les élèves en difficulté : affiche des annotations dans le cours et ouvre automatiquement les cases méthode.</span></div>`}
function wireAide(re){const b=$('#pcaid');if(b)b.onchange=()=>{LS.set('aide',b.checked);applyAide();if(re)re()}}
function nav(c){const L=D.filter(x=>x.niv===c.niv);const i=L.indexOf(c);return `<div style="display:flex;justify-content:space-between;gap:10px;margin:26px 0 10px;flex-wrap:wrap">${i>0?`<a class="btn lite" href="#/pc/ch/${L[i-1].id}/cours">← Ch. ${L[i-1].num} · ${L[i-1].titre}</a>`:'<span></span>'}${i<L.length-1?`<a class="btn pc" href="#/pc/ch/${L[i+1].id}/cours">Ch. ${L[i+1].num} · ${L[i+1].titre} →</a>`:''}</div>`}
function crumbs(c,last){return G().crumbs(`<a href="#/pc">Physique-chimie</a>`,`<a href="#/pc/${c.niv}">${NIV[c.niv].n}</a>`,last)}
/* --- accueil --- */
function vHome(){const all=D.length,nd=D.reduce((s,c)=>s+chProg(c).d,0),na=D.reduce((s,c)=>s+c.acts.length,0);
 G().page(`<section class="pchero" style="${bg('1602052577122-f73b9710adba',1800)};min-height:300px"><span class="emo">⚛️</span><div class="in"><h1>Espace physique-chimie</h1><p>Tous les cours de <b>Seconde</b> et de <b>Première spécialité</b>, chapitre par chapitre : cours illustré, activités à faire en ligne avec une case méthode, corrigés, conseils, quiz, flashcards et PDF à recevoir par mail.</p></div></section>
 <div class="spaces">${['2de','1re'].map(n=>`<a class="space" href="#/pc/${n}" style="--c:${n==='2de'?'#d9822b':'#1f6f8b'};background-image:linear-gradient(rgba(40,15,0,.45),rgba(40,15,0,.85)),url(${ph(NIV[n].img,900)})"><h2>${NIV[n].n}</h2><p>${NIV[n].txt}</p><span>Entrer ➜</span></a>`).join('')}</div>
 <div class="kpi" style="margin-top:16px"><div><span class="note">Chapitres</span><b>${all}</b></div><div><span class="note">Activités en ligne</span><b>${na}</b></div><div><span class="note">Activités terminées</span><b>${nd}</b></div><div><span class="note">Questions de quiz</span><b>${D.reduce((s,c)=>s+c.quiz.length,0)}</b></div></div>
 <div class="sec"><h2>En images</h2><span class="note">la physique-chimie est partout autour de toi</span></div>
 <div class="pcband">${shuffle(D).slice(0,12).map(c=>`<a href="#/pc/ch/${c.id}/cours"><div style="${bg(c.img,500)}"><span>${c.emo} ${txt(c.titre)}</span></div></a>`).join('')}</div>
 <div class="sec"><h2>Outils</h2></div><div class="grid">
 <a class="card" href="#/pc/quiz/2de"><div class="ph" style="${bg('1573655349936-de6bed86f839',600)}"></div><div class="bd"><span class="tag pc">Quiz</span><h3>Quiz mélangé – Seconde</h3><p>10 questions tirées de tous les chapitres de Seconde.</p></div></a>
 <a class="card" href="#/pc/quiz/1re"><div class="ph" style="${bg('1429552077091-836152271555',600)}"></div><div class="bd"><span class="tag pcb">Quiz</span><h3>Quiz mélangé – Première</h3><p>10 questions tirées de tous les chapitres de Première spécialité.</p></div></a>
 <a class="card" href="#/pdf"><div class="ph" style="${bg('1554475900-0a0350e3fc7b',600)}"></div><div class="bd"><span class="tag ok">PDF</span><h3>Générateur de PDF</h3><p>Coche plusieurs chapitres (cours, activités, corrigés) et reçois un seul PDF.</p></div></a></div>
 <div class="box tip"><b>🧭 Comment travailler un chapitre ?</b> 1) Lis le cours en t’arrêtant sur les encadrés verts « À retenir ». 2) Fais les activités en ligne : la <b>case méthode</b> t’aide si tu bloques. 3) Vérifie avec le corrigé. 4) Termine par le quiz et les flashcards. 5) Télécharge ou envoie-toi le PDF du chapitre. Pour tous les calculs, utilise la <b>méthode des 5C</b> : je Cherche, je Connais, je Calcule, je Convertis, je Conclus.</div>`)}
function vNiv(n){const L=D.filter(c=>c.niv===n);
 G().page(G().crumbs(`<a href="#/pc">Physique-chimie</a>`,NIV[n].n)+`<section class="pchero" style="${bg(NIV[n].img,1600)}"><span class="emo">${n==='2de'?'🧪':'🔬'}</span><div class="in"><h1>Physique-chimie · ${NIV[n].n}</h1><p>${NIV[n].txt} Pour chaque chapitre : cours, activités en ligne, corrigé, conseils, quiz, flashcards et PDF.</p></div></section>
 <div class="grid" style="margin-top:18px">${L.map(c=>{const p=chProg(c);return `<a class="card pcch" href="#/pc/ch/${c.id}/cours"><div class="ph" style="${bg(c.img,600)}"><span>Chapitre ${c.num}</span></div><div class="bd"><div style="display:flex;gap:8px;align-items:center"><span class="pcemo">${c.emo}</span>${p.d===p.n&&p.n?'<span class="tag ok">✔ Activités terminées</span>':p.d?`<span class="tag pc">${p.d}/${p.n} activités</span>`:`<span class="tag">${p.n} activités</span>`}${p.q!=null?`<span class="tag pcb">Quiz ${p.q}/5</span>`:''}</div><h3>${c.titre}</h3><p>${c.hook}</p><div class="pcprog"><i style="width:${p.pc}%"></i></div></div></a>`}).join('')}</div>
 <p style="margin-top:18px"><a class="btn pc" href="#/pc/quiz/${n}">🎯 Quiz mélangé ${NIV[n].n}</a> <a class="btn lite" href="#/pdf">📄 Générateur de PDF</a></p>`)}
/* --- cours --- */
function vCours(c){
 const notes=c.aide.slice();let k=0;
 const cours=c.cours.replace(/<h3>/g,m=>{const n=notes[k++];return (n?`<div class="pcnote">${n}</div>`:'')+m});
 G().page(crumbs(c,'Chapitre '+c.num)+hero(c)+tabs(c,'cours')+aideBar()+
 `<div class="pcb obj"><div class="pcbh">🎯 Ce que tu sauras faire à la fin du chapitre</div>${c.obj}</div>
 <div class="pccours">${cours}${notes.slice(k).map(n=>`<div class="pcnote">${n}</div>`).join('')}</div>
 <div class="box tip" style="margin-top:22px"><b>Et maintenant ?</b> Passe aux <a href="#/pc/ch/${c.id}/act">activités en ligne</a> (${c.acts.length}), puis teste-toi avec le <a href="#/pc/ch/${c.id}/quiz">quiz</a>.</div>`+nav(c));
 wireAide(()=>{})}
/* --- activités --- */
function actHtml(c,a,i){const st=LS.get(ansKey(c.id,i),{});const qs=a.qs.length?a.qs:['Réalise le travail demandé ci-dessus (tableau, schéma, réponse rédigée) dans la case réponse.'];
 const aides=a.aides.length?a.aides:[{type:'Méthode',t:'',h:'<p>Relis l’encadré « À retenir » du cours correspondant, puis applique la méthode des 5C : je Cherche, je Connais, je Calcule (en lettres), je Convertis, je Conclus avec l’unité.</p>'}];
 const meth=`<details class="pcmeth" ${aideOn()?'open':''}><summary>💡 Case méthode</summary>${aides.map(x=>`<div class="pcb ${x.type==='Méthode'?'meth':'pouce'}"><div class="pcbh">${x.type}${x.t?' – '+x.t:''}</div>${x.h}</div>`).join('')}</details>`;
 return `<details class="pcact" data-i="${i}" ${st._open?'open':''}><summary><span class="n">${i+1}</span>${a.t}<span class="pcst" id="st${i}">${st._done?'✔ terminée':''}</span></summary><div class="bdy">
  ${a.en?`<div class="pcen">${a.en}</div>`:''}${meth}
  ${qs.map((q,j)=>`<div class="pcq"><div class="qt"><span class="num">${j+1}.</span>${q}</div><textarea data-a="${i}" data-q="${j}" placeholder="Ta réponse…">${esc(st['q'+j]||'')}</textarea><div class="qb"><button class="btn sm lite" data-sc="${i}-${j}">👀 Voir la correction de cette question</button></div><div class="corr ${st._done?'show':''}" id="cr${i}-${j}">${(a.ans[j]||'')||a.extra||'Voir le corrigé complet ci-dessous.'}</div></div>`).join('')}
  ${a.extra&&a.ans.some(x=>x)?`<div class="corr ${st._done?'show':''}" id="cx${i}"><b>Compléments :</b> ${a.extra}</div>`:''}
  <div class="qb" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn ok" data-fin="${i}">${st._done?'✔ Corrigé affiché':'J’ai terminé : voir tout le corrigé'}</button><button class="btn lite" data-rz="${i}">↺ Recommencer</button></div></div></details>`}
function vAct(c){
 G().page(crumbs(c,'Activités')+hero(c)+tabs(c,'act')+aideBar()+
 `<div class="box tip">✍️ <b>Fais les activités en ligne</b> : tes réponses sont enregistrées automatiquement sur cet appareil. Bloqué(e) ? Ouvre la <b>💡 case méthode</b>. Quand tu as cherché, affiche la correction question par question ou tout le corrigé.</div>
 ${c.acts.map((a,i)=>actHtml(c,a,i)).join('')}`+nav(c));
 wireAide(()=>vAct(c));
 $$('.pcact').forEach(d=>d.addEventListener('toggle',()=>{const i=d.dataset.i;const st=LS.get(ansKey(c.id,i),{});st._open=d.open;LS.set(ansKey(c.id,i),st)}));
 $$('textarea[data-a]').forEach(t=>t.oninput=()=>{const k=ansKey(c.id,t.dataset.a);const st=LS.get(k,{});st['q'+t.dataset.q]=t.value;LS.set(k,st)});
 $$('[data-sc]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.sc.split('-');const t=$(`textarea[data-a="${i}"][data-q="${j}"]`);if(!t.value.trim()&&!confirm('Tu n’as encore rien écrit. Cherche d’abord un peu ! Afficher quand même la correction ?'))return;$('#cr'+i+'-'+j).classList.add('show')});
 $$('[data-fin]').forEach(b=>b.onclick=()=>{const i=b.dataset.fin;const k=ansKey(c.id,i);const st=LS.get(k,{});const a=c.acts[i];const nq=Math.max(1,a.qs.length);const n=Object.keys(st).filter(x=>/^q\d/.test(x)&&String(st[x]).trim()).length;
  if(!st._done&&n<nq&&!confirm(`Tu as répondu à ${n} question(s) sur ${nq}. Afficher quand même tout le corrigé ?`))return;st._done=1;LS.set(k,st);
  $$(`[id^="cr${i}-"]`).forEach(x=>x.classList.add('show'));const cx=$('#cx'+i);if(cx)cx.classList.add('show');$('#st'+i).textContent='✔ terminée';b.textContent='✔ Corrigé affiché';G().markDone&&G().markDone('pc-'+c.id+'-'+i)});
 $$('[data-rz]').forEach(b=>b.onclick=()=>{if(confirm('Effacer tes réponses pour cette activité ?')){localStorage.removeItem('pg_pc_'+ansKey(c.id,b.dataset.rz));vAct(c)}})}
/* --- corrigé --- */
function corrHtml(c){return c.acts.map((a,i)=>`<div class="pcact" style="padding:4px 18px 14px"><h3 style="color:#2e7d4f">Activité ${i+1} – ${a.t}</h3>${a.qs.length?a.qs.map((q,j)=>`<div class="pcq"><div class="qt"><span class="num">${j+1}.</span>${q}</div><div class="corr show">${a.ans[j]||'—'}</div></div>`).join(''):''}${a.extra?`<div class="corr show">${a.extra}</div>`:''}</div>`).join('')}
function vCorr(c){const ok=LS.get('corrok_'+c.id,false);
 G().page(crumbs(c,'Corrigé')+hero(c)+tabs(c,'corr')+(ok?`<div class="box tip">✅ Voici le corrigé complet des ${c.acts.length} activités. Compare avec tes réponses, puis refais les questions ratées dans quelques jours.</div>${corrHtml(c)}`:
 `<div class="pclock"><div style="font-size:48px">🔒</div><h2>Le corrigé, c’est après avoir cherché !</h2><p>On retient beaucoup mieux quand on a d’abord essayé seul(e). As-tu fait les activités du chapitre ?</p><p><a class="btn pc" href="#/pc/ch/${c.id}/act">Non, je fais d’abord les activités</a> <button class="btn ok" id="unl">Oui, afficher le corrigé</button></p></div>`)+nav(c));
 const u=$('#unl');if(u)u.onclick=()=>{LS.set('corrok_'+c.id,true);vCorr(c)}}
/* --- conseils & aide --- */
function vAideP(c){
 G().page(crumbs(c,'Conseils')+hero(c)+tabs(c,'aide')+`<div class="pccoach">
 <div class="c"><h3>🏆 Conseils pour réussir</h3><ul>${c.conseils.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="c b"><h3>🧭 Si c’est difficile (pas à pas)</h3><ul>${c.aide.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="c g"><h3>🧮 La méthode des 5C</h3><ol><li><b>Je Cherche</b> : ce qu’on me demande (symbole).</li><li><b>Je Connais</b> : les données, avec leurs unités.</li><li><b>Je Calcule</b> : la formule en lettres, l’inconnue isolée.</li><li><b>Je Convertis</b> : des unités compatibles.</li><li><b>Je Conclus</b> : le calcul, le résultat encadré, l’unité, une phrase.</li></ol></div></div>
 <div class="sec"><h2>Les points essentiels du chapitre</h2><span class="note">les encadrés « À retenir », « Définition » et « Loi » du cours</span></div>
 ${c.cards.map(k=>`<div class="pcb ret"><div class="pcbh">${k.f}</div>${k.b}</div>`).join('')}
 <div class="box tip">💬 <b>Méthode de travail</b> : 20 minutes de cours, 10 minutes de pause, puis les activités. Le lendemain : le quiz et les flashcards (la répétition espacée est la meilleure façon de retenir).</div>`+nav(c))}
/* --- quiz --- */
function qlist(arr){return arr.map(x=>{const o=shuffle(x.o);return {q:x.q,o,r:o.indexOf(x.o[0]),e:x.e}})}
function vQuizCh(c){const list=qlist(c.quiz);const key='pc_'+c.id+'_'+Date.now();
 const b=G().qcmBlock(list,key,{onScore:(g,n,t)=>{$('#qsc').innerHTML=`<span class="score">${g} / ${t}</span>`;if(n===t){const best=LS.get('qbest_'+c.id,0);if(g>=best)LS.set('qbest_'+c.id,g);$('#qend').style.display='block';$('#qend').innerHTML=g===t?'🏆 Parfait ! Tu maîtrises ce chapitre.':g>=3?'👍 Bien ! Relis les explications des erreurs.':'💪 Relis le cours (encadrés verts) et recommence.'}}});
 G().page(crumbs(c,'Quiz')+hero(c)+tabs(c,'quiz')+`<div class="box"><div id="qsc"></div><div id="qend" style="display:none;font-weight:700;margin:6px 0"></div><button class="btn sm pc" id="qnew">🔀 Nouvelle partie (ordre mélangé)</button> <span class="note">Meilleur score : ${LS.get('qbest_'+c.id,'–')} / 5</span></div>`+b.h+nav(c));b.wire($('#app'));$('#qnew').onclick=()=>vQuizCh(c)}
function vQuizNiv(n){const pool=D.filter(c=>c.niv===n).flatMap(c=>c.quiz.map(q=>Object.assign({},q,{q:`<span class="tag pc">Ch. ${c.num}</span> `+q.q})));const list=qlist(shuffle(pool).slice(0,10));const key='pcn_'+n+Date.now();
 const b=G().qcmBlock(list,key,{onScore:(g,m,t)=>{$('#qsc').innerHTML=`<span class="score">${g} / ${t}</span>`;if(m===t){const best=LS.get('qbn_'+n,0);if(g>best)LS.set('qbn_'+n,g);$('#qend').style.display='block';$('#qend').innerHTML=g>=8?'🎉 Excellent !':g>=5?'👍 Bien, continue !':'💪 Repère les chapitres des erreurs et revois-les.'}}});
 G().page(G().crumbs(`<a href="#/pc">Physique-chimie</a>`,`<a href="#/pc/${n}">${NIV[n].n}</a>`,'Quiz mélangé')+`<section class="pchero" style="${bg(n==='2de'?'1573655349936-de6bed86f839':'1429552077091-836152271555',1600)};min-height:180px"><span class="emo">🎯</span><div class="in"><h1>Quiz mélangé · ${NIV[n].n}</h1><p>10 questions tirées au hasard dans tous les chapitres.</p></div></section><div class="box"><div id="qsc"></div><div id="qend" style="display:none;font-weight:700"></div><button class="btn sm pc" id="qnew">🔀 Nouvelle partie</button> <span class="note">Meilleur score : ${LS.get('qbn_'+n,'–')} / 10</span></div>`+b.h);b.wire($('#app'));$('#qnew').onclick=()=>vQuizNiv(n)}
/* --- flashcards --- */
function vCartes(c){const known=LS.get('known_'+c.id,{});
 G().page(crumbs(c,'Flashcards')+hero(c)+tabs(c,'cartes')+`<div class="box tip">🃏 Clique sur une carte pour la retourner. Coche « je sais » quand tu la connais par cœur : <b id="kn">${Object.keys(known).length}</b> / ${c.cards.length} maîtrisées.</div>
 <div class="pccards">${c.cards.map((k,i)=>`<div class="pccard" data-i="${i}"><div class="in"><div class="fa">${k.f}<small>${known[i]?'✔ je sais':'clique pour voir la réponse'}</small></div><div class="fb2">${k.b}<label style="display:block;margin-top:8px;font-weight:700"><input type="checkbox" data-k="${i}" ${known[i]?'checked':''}> je sais</label></div></div></div>`).join('')}</div>`+nav(c));
 $$('.pccard').forEach(el=>el.onclick=e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='LABEL')return;el.classList.toggle('flip')});
 $$('[data-k]').forEach(i=>i.onchange=()=>{if(i.checked)known[i.dataset.k]=1;else delete known[i.dataset.k];LS.set('known_'+c.id,known);$('#kn').textContent=Object.keys(known).length})}
/* --- PDF & mail --- */
function docs(c,sel){const t=(c.niv==='2de'?'Seconde':'Première spé')+' – Ch. '+c.num+' – '+txt(c.titre);const out=[];
 if(sel.cours)out.push({title:pdfh(t),sub:'Physique-chimie – Cours',blocks:[{h:'Objectifs'},{html:pdfh(c.obj)},{html:pdfh(c.cours)}]});
 if(sel.act)out.push({title:pdfh(t),sub:'Activités',blocks:c.acts.flatMap((a,i)=>[{h:'Activité '+(i+1)+' – '+pdfh(txt(a.t))},...(a.en?[{html:pdfh(a.en)}]:[]),...a.qs.map((q,j)=>({html:'<p><b>'+(j+1)+'.</b> '+pdfh(q)+'</p>'})),...a.aides.map(x=>({html:'<p><b>'+x.type+(x.t?' – '+pdfh(x.t):'')+' :</b></p>'+pdfh(x.h)}))])});
 if(sel.rep)out.push({title:pdfh(t),sub:'Mes réponses',blocks:c.acts.flatMap((a,i)=>{const st=LS.get(ansKey(c.id,i),{});const qs=a.qs.length?a.qs:['Travail demandé'];return [{h:'Activité '+(i+1)+' – '+pdfh(txt(a.t))},...qs.map((q,j)=>({q:pdfh(q),a:pdfh(st['q'+j]||'(pas de réponse)'),c:sel.corr?pdfh(a.ans[j]||''):''}))]})});
 if(sel.corr)out.push({title:pdfh(t),sub:'Corrigé des activités',blocks:c.acts.flatMap((a,i)=>[{h:'Activité '+(i+1)+' – '+pdfh(txt(a.t))},...a.ans.map((x,j)=>({html:'<p><b>'+(j+1)+'.</b> '+pdfh(x)+'</p>'})),...(a.extra?[{html:pdfh(a.extra)}]:[])])});
 if(sel.aide)out.push({title:pdfh(t),sub:'Conseils, aide pas à pas et essentiel du cours',blocks:[{h:'Conseils pour réussir'},{html:'<ul>'+c.conseils.map(x=>'<li>'+pdfh(x)+'</li>').join('')+'</ul>'},{h:'Si c’est difficile'},{html:'<ul>'+c.aide.map(x=>'<li>'+pdfh(x)+'</li>').join('')+'</ul>'},{h:'L’essentiel'},...c.cards.map(k=>({html:'<p><b>'+pdfh(k.f)+'</b></p>'+pdfh(k.b)}))]});
 if(sel.quiz)out.push({title:pdfh(t),sub:'Quiz (réponse en gras après chaque question)',blocks:c.quiz.map((x,i)=>({html:'<p><b>'+(i+1)+'. '+pdfh(x.q)+'</b><br>'+x.o.map((o,j)=>'abcd'[j]+'. '+pdfh(o)).join('   ')+'<br>Réponse : '+pdfh(x.o[0])+' – '+pdfh(x.e)+'</p>'}))});
 return out}
function vPdfCh(c){const S=[['cours','📘 Le cours complet',1],['act','✍️ Les énoncés des activités (avec les cases méthode)',1],['rep','📝 Mes réponses',0],['corr','✅ Le corrigé',1],['aide','💡 Conseils, aide pas à pas et essentiel',1],['quiz','🎯 Le quiz avec les réponses',0]];
 G().page(crumbs(c,'PDF')+hero(c)+tabs(c,'pdf')+`<div class="box"><h2 style="margin-top:0">📄 Mon PDF du chapitre</h2><p>Coche ce que tu veux mettre dans le PDF : tu peux le <b>télécharger</b> ou te l’<b>envoyer par e-mail</b> (en pièce jointe).</p>
 ${S.map(s=>`<label class="chk"><input type="checkbox" value="${s[0]}" ${s[2]?'checked':''}> ${s[1]}</label>`).join('')}
 <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn ok" id="pdl">⬇️ Télécharger le PDF</button><button class="btn pc" id="pml">✉️ M’envoyer le PDF par mail</button><button class="btn lite" id="pall">Tout cocher</button></p></div>
 <div class="box tip">Astuce : pour réviser sur papier, imprime le cours et les activités ; garde le corrigé à part pour te corriger après.</div>`+nav(c));
 const sel=()=>{const o={};$$('.chk input:checked').forEach(i=>o[i.value]=1);return o};
 const title=(c.niv==='2de'?'PC 2nde':'PC 1re')+' Ch'+c.num+' '+txt(c.titre).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 $('#pall').onclick=()=>$$('.chk input').forEach(i=>i.checked=true);
 $('#pdl').onclick=()=>{const d=docs(c,sel());if(!d.length)return alert('Coche au moins un élément.');G().makePDF(d,title)};
 $('#pml').onclick=()=>{const d=docs(c,sel());if(!d.length)return alert('Coche au moins un élément.');G().mailDialog(d,'Physique-chimie – '+(c.niv==='2de'?'Seconde':'Première spécialité'),title)}}
/* --- catalogue pour le générateur de PDF général --- */
window.PCCAT=()=>['2de','1re'].map(n=>({g:'Physique-chimie – '+NIV[n].n,items:D.filter(c=>c.niv===n).flatMap(c=>[{id:'pc-c-'+c.id,t:'Ch. '+c.num+' – '+txt(c.titre)+' (cours)',make:()=>docs(c,{cours:1})[0]},{id:'pc-a-'+c.id,t:'Ch. '+c.num+' – activités',make:()=>docs(c,{act:1})[0]},{id:'pc-k-'+c.id,t:'Ch. '+c.num+' – corrigé',make:()=>docs(c,{corr:1})[0]}])}));
/* --- routeur --- */
window.PCV=function(p){applyAide();
 if(p[1]==='2de'||p[1]==='1re')return vNiv(p[1]);
 if(p[1]==='quiz'&&NIV[p[2]])return vQuizNiv(p[2]);
 if(p[1]==='ch'){const c=chById(p[2]);if(!c)return vHome();const t=p[3]||'cours';
  return ({cours:vCours,act:vAct,corr:vCorr,aide:vAideP,quiz:vQuizCh,cartes:vCartes,pdf:vPdfCh}[t]||vCours)(c)}
 return vHome()};
})();
