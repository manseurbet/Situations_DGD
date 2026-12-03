/* © 2026 Manseur BET – Situations_DGD – Tous droits réservés. Toute reproduction, copie ou diffusion sans autorisation écrite est interdite. */
function demoTop(){const a=document.getElementById("demoTop");if(!a)return;if(!S.mode){a.style.display="none";return}const e=S.mode=="entreprise";a.href="/demo/demo-situation-dgd-"+(e?"entreprise":"bureau")+"-pc.html";a.textContent=e?"Voir la démo Entreprise":"Voir la démo Bureau d’architecture";a.style.display="inline-block"}
/* ================================================================
   ACCUEIL — blocs affichés sur l’accueil (contact)
   ================================================================ */
const ctc=()=>`<div class="card np" style="text-align:center;font-size:13px"><b>Une question, une suggestion ?</b><div class="row" style="justify-content:center;margin-top:8px"><a href="https://wa.me/213556751401" target="_blank" rel="noopener" style="color:var(--ac);font-weight:600">💬 WhatsApp : +213 556 75 14 01</a><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=manseur.bet@gmail.com" target="_blank" rel="noopener" style="color:var(--ac);font-weight:600">✉️ manseur.bet@gmail.com</a></div></div>`;
const dsc=()=>{const dl=[...new Set(S.projects.map(x=>x.grp).filter(Boolean))].filter(g=>S.projects.filter(x=>x.grp===g).length>1);if(!dl.length)return"";return`<div class="card np"><b>📂 Projets à plusieurs devis</b>${dl.map(g=>{const n=S.projects.filter(x=>x.grp===g).length;return`<div class="row" style="margin-top:8px;flex-wrap:nowrap"><span style="flex:1">📂 ${esc(g)} <small style="color:var(--mut)">(${n} devis)</small></span><button onclick="opd(${JSON.stringify(g).replace(/"/g,"&quot;")})">📑 Récapitulatives générales</button></div>`}).join("")}</div>`};

/* ================================================================
   PROJETS — créer, renommer, supprimer un projet et ses devis
   ================================================================ */
const PJ=p=>p.ent?`<div>Nom : ${esc(p.ent)}</div>`:"";
function mg(){S.eg=(S.eg||[]).filter(g=>!S.projects.some(x=>x.grp===g));if(S.mode=="entreprise"||!S.mode)return;const used=new Set(S.projects.map(x=>x.grp).filter(Boolean));S.projects.forEach(x=>{if(x.grp)return;let g=x.name||"Projet",c=g,n=1;while(used.has(c))c=g+" ("+(++n)+")";x.grp=c;used.add(c)})}
function npj(){const e=S.mode=="entreprise";if(e&&S.projects.length){opn(S.projects[0].id);return}if(!licGate())return;if(e&&S.entUsed){S.bm="Un seul dossier.";go();return}S.nw=true;S.nwm="";go("projets");setTimeout(()=>{const x=document.getElementById("nwn");if(x)x.focus()},80)}
function cpj(v){v=(v||"").trim();if(!v){S.nwm="Nom ?";go();setTimeout(()=>{const x=document.getElementById("nwn");if(x)x.focus()},80);return}if(!licGate())return;mg();const e=S.mode=="entreprise";if(!e&&(S.projects.some(x=>x.grp===v)||(S.eg||[]).includes(v))){S.nwm="Nom déjà pris.";go();return}licCnt("projet-cree","Projet créé");const p=mk(e?v:"Devis 1");p.id=Date.now()+Math.floor(Math.random()*1000);if(e)S.entUsed=true;else{licCnt("devis-cree","Devis créé");p.grp=v}S.projects.push(p);S.cur=p.id;S.nw=false;S.nwm="";S.del=null;go("devis")}
function lgt(g){S.lg=S.lg===g?null:g;go();rfo()}
function rpj(g,v){v=(v||"").trim();if(v&&v!==g){if(S.projects.some(x=>x.grp===v)||(S.eg||[]).includes(v))S.bm="Un projet porte déjà ce nom.";else{S.projects.forEach(x=>{if(x.grp===g)x.grp=v});S.eg=(S.eg||[]).map(x=>x===g?v:x);S.bm=""}}S.lg=null;go()}
function dpj(g){if(S.dg===g){S.projects=S.projects.filter(x=>x.grp!==g);S.eg=(S.eg||[]).filter(x=>x!==g);if(S.cur&&!S.projects.some(x=>x.id==S.cur))S.cur=null;S.dg=null;S.lg=null}else S.dg=g;go()}

/* ================================================================
   ACCUEIL — page principale (choix du mode, + Nouveau projet, Ouvrir)
   ================================================================ */
function vProj(){return mg(),vProj1()}
function licW(h){if(!S.mode)return h+ctc();if(S.mode=="entreprise"){const k=licSt().k;return(k=="none"||k=="essai"?licCard()+h:h)+ctc()}return(["actif","essai"].includes(licSt().k)?h+licCard():licCard()+h)+ctc()}
function vProj1(){return licW(vProj0())}
function vProj0(){demoTop();if(!OK&&licSt().k=="none"&&!S.projects.length&&!(S.eg||[]).length)return `<div class="card bad">⚠️ Le navigateur bloque l’enregistrement : vos projets seront perdus à la fermeture.</div>`;if(!S.mode)return`<div class="card" style="text-align:center"><div style="font-size:42px">🏗️</div><div style="margin:4px 0 12px">Vous êtes :</div><button class="pri" style="width:100%;font-size:17px;padding:14px" onclick="setMode('bureau')">🏛️ Bureau d’architecture<br><small>Plusieurs projets</small></button><button style="width:100%;font-size:17px;padding:14px;margin-top:10px" onclick="setMode('entreprise')">👷 Entreprise de réalisation<br><small>Un seul projet</small></button></div>`;if(S.mode=="entreprise")return entHome();return`<div class="card" style="text-align:center"><div style="font-size:42px">🏗️</div><div style="display:flex;flex-direction:column;gap:12px;margin-top:14px"><button class="pri" style="font-size:18px;padding:16px" onclick="npj()">${S.mode=='entreprise'?(S.projects.length?"📁 Mon projet":"+ Nouveau projet"):(S.projects.length?"+ Un nouveau projet":"+ Nouveau projet")}</button>${S.nw?`<div class="row" style="flex-wrap:nowrap"><input id="nwn" style="flex:1;font-size:16px;padding:12px" placeholder="Nom du projet" onkeydown="if(event.key=='Enter')cpj(this.value)"><button class="pri" style="font-size:16px;padding:12px" onclick="cpj(document.getElementById('nwn').value)">Créer</button><button style="padding:12px" onclick="S.nw=false;go()">✕</button></div>${S.nwm?`<p class="bad" style="margin:0">${esc(S.nwm)}</p>`:""}`:""}<button style="font-size:18px;padding:16px" onclick="go('ouvrir')">📂 Ouvrir</button>${RSB}</div>${S.bm?`<p class="bad">${esc(S.bm)}</p>`:""}</div>${OK?"":`<div class="card bad">⚠️ Le navigateur bloque l’enregistrement : vos projets seront perdus à la fermeture.</div>`}`}

/* ================================================================
   OUVRIR — actions : ouvrir un devis, supprimer, ajouter un devis dans un projet
   ================================================================ */
function opn(id){S.cur=id;S.del=null;const q=P();go(q.lt||(q.items.length?"attachement":"devis"))}
function dq(id){if(S.del==id){if(S.mode=="entreprise"){const q=S.projects.find(x=>x.id==id),f=mk(q.name);["ent","adr","rc","nif","nis","art","rib","bq","tva"].forEach(k=>f[k]=q[k]);f.id=Date.now()+Math.floor(Math.random()*1000);if(S.cur==q.id)S.cur=f.id;S.projects[S.projects.indexOf(q)]=f;S.del=null;S.bm="✅ Projet réinitialisé : le devis et les attachements sont effacés, les informations de l’entreprise sont conservées."}else{S.projects=S.projects.filter(x=>x.id!=id);S.del=null;if(S.cur==id)S.cur=null}}else S.del=id;go()}
function svw(v){S.vw=v;go()}
function opd(g){const q=S.projects.find(x=>x.grp===g);if(q){S.cur=q.id;go("recapg")}}
function ndd(g){if(!licGate())return;licCnt("devis-cree","Devis créé");const r=S.projects.find(x=>x.grp===g),p=mk(r?"Nouveau devis":"Devis 1");S.eg=(S.eg||[]).filter(x=>x!==g);p.id=Date.now()+Math.floor(Math.random()*1000);p.grp=g;if(r)["moa","ent","gar","contrat","objet","doit","adr","rc","nif","nis","art","rib","bq","tva","ret"].forEach(k=>p[k]=r[k]);S.projects.push(p);S.cur=p.id;S.tab="devis";S.del=null;go()}

/* ================================================================
   PAGE OUVRIR — liste des projets et de leurs devis
   ================================================================ */
function vOuvrir(){mg();const bm=S.bm?`<p class="${/^✅/.test(S.bm)?"":"bad"}" style="font-weight:600">${esc(S.bm)}</p>`:"";
if(!S.projects.length&&!(S.eg||[]).length)return licW(`<div class="card">Aucun projet.${bm}<div style="margin-top:10px"><button class="pri" style="width:100%;font-size:16px;padding:14px" onclick="npj()">+ Nouveau projet</button></div></div>`);
const ent=S.mode=="entreprise",dl=[...new Set([...S.projects.map(x=>x.grp).filter(Boolean),...(S.eg||[])])];
const rw=q=>`<div class="row" style="margin-top:8px;flex-wrap:nowrap"><button style="flex:1;text-align:left" onclick="opn(${q.id})">${ent?"📁":"📄"} ${esc(q.name)}</button>${ent?"":`<button title="Renommer le devis" onclick="lkt(${q.id})">✏️</button>`}${ent?(q.items.length||q.dos?envBtn(q):""):`<button ${EXPORT_ON?`title="Exporter en Excel (lecture seule)" onclick="exportX(${q.id})"`:`title="Bientôt disponible" disabled style="opacity:.45"`}>📤 Excel</button>`}<button onclick="dq(${q.id})">${S.del==q.id?(ent?"Confirmer la réinitialisation":"Confirmer la suppression"):(ent?"↺ Réinitialiser":"🗑")}</button></div>${S.lk==q.id?`<div style="margin-top:4px"><input style="width:100%" placeholder="Nom du devis" value="${esc(q.name)}" onkeydown="if(event.key=='Enter'){event.preventDefault();rn(${q.id},this.value)}else if(event.key=='Escape'){this.onchange=null;S.lk=null;go()}" onchange="rn(${q.id},this.value)"></div>`:""}`;
let list;
if(ent)list=S.projects.map(rw).join("");
else list=dl.map(g=>{const ms=S.projects.filter(x=>x.grp===g),ga=JSON.stringify(g).replace(/"/g,"&quot;");return`<div style="margin-top:14px;padding-top:8px;border-top:1px solid var(--ln)"><div class="row" style="flex-wrap:nowrap"><b style="flex:1">📂 ${esc(g)} <small style="color:var(--mut)">(${ms.length?ms.length+" devis":"aucun devis"})</small></b><button title="Renommer le projet" onclick="lgt(${ga})">✏️</button><button onclick="dpj(${ga})">${S.dg===g?"Confirmer : supprimer le projet et ses devis":"🗑"}</button></div>${S.lg===g?`<input style="width:100%;margin-top:6px" placeholder="Nom du projet" value="${esc(ms.length||!/^Nouveau projet( \d+)?$/.test(g)?g:"")}" onkeydown="if(event.key=='Enter'){event.preventDefault();rpj(${ga},this.value)}else if(event.key=='Escape'){this.onchange=null;S.lg=null;go()}" onchange="rpj(${ga},this.value)">`:""}${ms.length?"":`<div style="font-size:12px;color:var(--mut);margin-top:6px">Aucun devis : touchez « ➕ Devis » pour créer le premier.</div>`}${ms.map(rw).join("")}<div class="row" style="margin-top:8px">${ms.some(x=>x.rs)?"":`<button onclick="ndd(${ga})">➕ Devis</button>`}${ms.length>1?`<button onclick="opd(${ga})">📑 Récapitulatives générales</button>`:""}</div></div>`}).join("");
return licW(`<div class="card"><b>Projets enregistrés</b>${bm}${list}</div>`)}


/* ================================================================
   ENREGISTRER / IMPRIMER — passage par le formulaire entrepreneur
   ================================================================ */
function fin(a){const p=P();if(!p.ent&&!p.skip){S.back={tab:S.tab,act:a};go("infos");return}act(a)}
function finSend(id){const p=S.projects.find(x=>x.id==id);if(!p)return;S.cur=id;if(!p.ent&&!p.skip){S.back={tab:S.tab,act:"send"};go("infos");return}dosSend(id)}
function act(a){const p=P();if(a=="send"){dosSend(p.id);return}if(a=="print"){licCnt("impression","Impression");window.print()}else{p.saved=p.saved||{};p.saved[(p.sd&&S.tab=="situation")?"D":p.sit]=new Date().toLocaleDateString("fr-FR");go()}}
function cont(){const b=S.back;S.back=null;if(b){S.tab=b.tab;go();act(b.act)}else go(S.prev&&S.prev!="infos"?S.prev:"projets")}
function p0(){P().skip=true;cont()}

/* ================================================================
   PAGE INFOS — Entrepreneur et contrat
   ================================================================ */
const EL=()=>{const m=new Map();S.projects.forEach(q=>{const k=(q.ent||"").trim().toLowerCase();if(k&&q.id!==S.cur&&!m.has(k))m.set(k,q)});return[...m.values()]};
function pick(v){if(v==="")return;const q=EL()[+v],p=P();if(q){["ent","adr","rc","nif","nis","art","rib","bq"].forEach(k=>p[k]=q[k]||"")}go()}
function vInfos(p){const f=(l,k,t)=>`<label>${l}<input type="${t||"text"}" ${t=="number"?'step="any"':""} value="${esc(p[k]==null?"":p[k])}" onchange="set('${k}',${t=="number"?"+this.value":"this.value"})"></label>`;
return`<div class="card"><b>Entrepreneur et contrat</b><div style="color:var(--mut);font-size:12px;margin-top:4px">${S.back?"Complétez ces informations avant "+(S.back.act=="print"?"d’imprimer":S.back.act=="send"?"d’envoyer":"d’enregistrer")+". Elles apparaissent sur les documents.":"Ces informations apparaissent sur les documents imprimés. Elles ne sont pas nécessaires pour un simple essai."}</div></div>
<div class="card"><b>Formulaire de l’entrepreneur</b>${S.mode=="bureau"&&EL().length?`<label style="margin-top:8px">Entreprise déjà enregistrée<select onchange="pick(this.value)"><option value="">— Choisir dans la liste —</option>${EL().map((q,i)=>`<option value="${i}">${esc(q.ent)}</option>`).join("")}</select></label>`:""}<div class="grid" style="margin-top:8px">${f("Nom : ETB / TCE …","ent")}${f("Adresse","adr")}${f("RC (numéro, date et lieu)","rc")}${f("NIF","nif")}${f("NIS","nis")}${f("N° d’article","art")}${f("N° de compte (agence, banque)","rib")}</div></div>
<div class="card"><b>Contrat</b><div class="grid" style="margin-top:8px">${f("Nom du devis","name")}${f("Contrat n°","contrat")}${f("Objet du contrat","objet")}${f("Montant du contrat (DA TTC)","montant","number")}${f("Doit à (ex. Monsieur le directeur de …)","doit")}${f("Maître d’ouvrage","moa")}${f("TVA (%)","tva","number")}${f("Taux de garantie (%)","ret","number")}<label>Garantie<select onchange="set('gar',this.value)"><option value="caution" ${(p.gar||"retenue")=="caution"?"selected":""}>Caution bancaire (sans retenue)</option><option value="retenue" ${(p.gar||"retenue")=="retenue"?"selected":""}>Retenue sur les paiements</option></select></label></div></div>
<div class="card row np"><button class="pri" onclick="cont()">${S.back?"Valider et continuer":"Valider"}</button>${S.back?`<button onclick="p0()">Continuer sans remplir</button>`:""}</div>`}

/* ================================================================
   OUTILS COMMUNS DES TABLEAUX — formats des quantités (m³), sous-totaux par lot
   ================================================================ */
/* Quantités et montants : voir « PRÉCISION » dans core.js (jamais d'arrondi, on coupe) */
const qs=(it,x)=>{const d=isM3(it.u)?3:2;return tr(x,d).toLocaleString("fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d})};
const Q=(it,x)=>`<td class="r">${qs(it,x)}</td>`,qv=(it,x)=>tr(x,isM3(it.u)?3:2).toFixed(isM3(it.u)?3:2);
const isP=l=>/^\s*(s\/|sous)/i.test(l),sv2=(p,i,f,lb)=>{const it=p.items[i],part=isP(lb);let a=0;for(let j=i;j>=0;j--){const x=p.items[j];if(x.lot!==it.lot)break;if(j<i&&x.sub&&(part||x.sub.some(l=>!isP(l))))break;a=ta(a+f(x))}return a};
const sbr=(p,i,k,fs,bl)=>(p.items[i].sub||[]).map(lb=>`<tr class="tot"><td colspan="${k}">${esc(lb)}</td>${fs.map((f,j)=>{const v=sv2(p,i,f,lb);return`<td class="r">${fp(v)}</td>`}).join("")}</tr>`).join("");
const hd=(p,i,w)=>{const it=p.items[i];if(it.pre)return it.pre.map(h=>h.l?`<tr><td colspan="${w}"><b>${esc(h.t)}</b></td></tr>`:`<tr><td class="s1">${esc(h.k||"")}</td><td class="s2"><div class="dz"><i>${esc(h.t)}</i></div></td>${"<td></td>".repeat(Math.max(w-2,0))}</tr>`).join("");
const q=p.items[i-1]||{},o=[];
if(it.lot&&it.lot!==q.lot)o.push(`<tr><td colspan="${w}"><b>${esc(it.lot)}</b></td></tr>`);
if(it.par&&(it.par!==q.par||it.lot!==q.lot))o.push(`<tr><td>${esc(it.pk||"")}</td><td colspan="${w-1}"><i>${esc(it.par)}</i></td></tr>`);
return o.join("")};

/* ================================================================
   PAGE DEVIS — tableau du devis, « Importer un devis »
   ================================================================ */
function chkBox(){const rec=c=>/devis|init/i.test(c.nm),tol=c=>1+c.it.length*0.01,
rv=(c,i)=>{const w=c.it.w||[],ck=c.it.chk,eq=ck&&Math.abs(ck.mS-ck.mN)<=tol(c),bd=w.length||(ck&&!eq);
return`<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--ln)">${CAND.length>1?`<b>Onglet « ${esc(c.nm)} »${rec(c)?" (conseillé)":""}</b><br>`:""}${c.it.length} articles lus · total HT calculé : <b>${fmt(c.t)} DA</b>${ck?`<br>Total des montants du fichier : <b>${fmt(ck.mS)} DA</b> ${eq?"✅ identique":"⚠️ écart de "+fmt(Math.abs(ck.mS-ck.mN))+" DA"}`:`<br><span style="color:var(--mut)">Aucun montant n’est indiqué dans les données : le total ne peut pas être contrôlé automatiquement. Comparez-le vous-même avec votre devis.</span>`}${w.length?`<div class="bad" style="margin-top:6px"><b>⚠️ ${w.length} point(s) à vérifier :</b><ul style="margin:4px 0 0 18px;padding:0">${w.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div style="margin-top:8px;font-weight:600">👉 Veuillez procéder à ces corrections dans votre fichier, puis ré-importer le fichier.</div></div>`:`<div style="margin-top:6px">✅ Aucune anomalie détectée.</div>`}<div class="row" style="margin-top:8px"><button class="${bd?"":"pri"}" onclick="use(${i})">${bd?"Importer quand même":"✅ Valider l’import"}</button></div></div>`},
ch=CAND.length?`<div class="card" style="border-color:var(--ac)"><b>Contrôle avant import</b><div style="color:var(--mut);font-size:12px;margin:4px 0">Rien n’est importé ni modifié tant que vous n’avez pas validé. Comparez avec votre devis ; en cas de doute, annulez, corrigez le fichier et rechargez-le.${CAND[0]&&CAND[0].nm=="Texte collé"?"<br>Les numéros de ligne correspondent au texte collé (sans en-tête).":""}</div>${CAND.map(rv).join("")}<div class="row" style="margin-top:10px"><button onclick="cn()">↩️ Annuler</button></div></div>`:"";
return ch}
function vDevis(p){return bandVerr(p)+vDevis0(p)}function vDevis0(p){const r=calc(p),lo=p.lock;
const rows=p.items.map((it,i)=>`${hd(p,i,lo?6:7)}<tr>`+(lo?`<td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${Q(it,it.q)}<td class="r">${fmt(it.pu)}</td>`:`<td><input value="${esc(it.n||"")}" style="min-width:64px" onchange="si(${i},'n',this.value)"></td><td class="d"><input value="${esc(it.d)}" onchange="si(${i},'d',this.value)"></td><td><input value="${esc(it.u)}" style="min-width:48px" onchange="si(${i},'u',this.value)"></td><td><input type="number" step="any" value="${qv(it,it.q)}" onchange="si(${i},'q',+this.value)"></td><td><input type="number" step="any" value="${ta(it.pu).toFixed(2)}" onchange="si(${i},'pu',+this.value)"></td>`)+`<td class="r">${fmt(Mt(it,it.q))}</td>`+(lo?"":`<td><button onclick="di(${i})">×</button></td>`)+`</tr>`+sbr(p,i,5,[it=>Mt(it,it.q)]).replace(/<\/tr>/g,lo?"</tr>":"<td></td></tr>")).join("");
const ch=CM?"":chkBox();
const nc=lo?6:7,pzr="";
return ch+`<div class="card">
<div class="np" style="margin:8px 0">${IMPORT_FILE_ON?`<label class="btn pri">📄 Importer un devis<input type="file" accept=".xlsx,.xls,.csv" style="display:none" onchange="imp(this)"></label>`:`<button disabled title="Bientôt disponible" style="opacity:.45">📄 Importer un devis</button>`}${p.items.length?"":` <span style="font-size:12px;color:var(--mut)">Fichier Excel (.xlsx, .xls) ou CSV </span>`}</div>${S.msg?`<p class="${/^\d/.test(S.msg)?"":"bad"}" style="font-weight:600">${esc(S.msg)}</p>`:""}
${lo?`<p>🔒 Devis importé : quantités, prix et montants non modifiables.</p>`:""}
${p.items.length?`<b>DEVIS INITIAL</b><div class="sc"><table><tr><th class="s1">Code</th><th class="s2">Désignation</th><th>U</th><th>Quantité</th><th>P-U</th><th class="r">Montant</th>${lo?"":"<th></th>"}</tr>${pzr}${rows}<tr class="tot"><td colspan="5">Total du devis HT (DA)</td><td class="r">${fmt(r.mi)}</td>${lo?"":"<td></td>"}</tr><tr class="tot"><td colspan="5">TVA ${p.tva} %</td><td class="r">${fmt(TVx(r.mi,p.tva))}</td>${lo?"":"<td></td>"}</tr><tr class="tot"><td colspan="5">Total du devis TTC (DA)</td><td class="r">${fmt(TT(r.mi,p.tva))}</td>${lo?"":"<td></td>"}</tr></table></div><p>Arrêté le montant du devis à la somme de (en TTC) :<br><b>${lettres(TT(r.mi,p.tva),1)}</b></p>`:""}</div>${entNext(p)}`}
function val(){const p=P();if(finAtt(p))return;p.val=p.val||{};p.val[p.sit]=new Date().toLocaleDateString("fr-FR");go()}

/* ================================================================
   PAGE ATTACHEMENT
   ================================================================ */
function vAtt(p){return bandVerr(p)+vAtt0(p)}function vAtt0(p){calc(p);const n=p.sit,vd=!!(p.val&&p.val[n]),pvt=p.items.reduce((a,it)=>ta(a+Mt(it,Math.max(it.raw-it.qm,0))),0);
const rows=p.items.map((it,i)=>{if(gone(it))return"";const pv=Math.max(it.raw-it.qm,0);return`${hd(p,i,8)}<tr><td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${Q(it,it.qm)}${Q(it,it.rawp)}<td><input type="number" step="any" inputmode="decimal" ${vd?"disabled":""} value="${qv(it,it.mr||0)}" onwheel="this.blur()" onchange="sm(${i},+this.value)"></td>${Q(it,it.raw)}<td class="r ${pv>1e-9?"bad":""}">${qs(it,pv)}</td></tr>`}).join("");
return selS(p,"Attachement")+`<div class="land"><div class="card sc ${vd?"off":""}">${hdr(p)}<b>Attachement n° ${n}</b><table><tr><th class="s1">Code</th><th class="s2">Désignation</th><th>U</th><th class="r">${mLbl(p)}</th><th class="r">Précédent</th><th>Mois</th><th class="r">Cumulé</th><th class="r">Plus-value</th></tr>${rows}</table></div></div>
<div class="card np">${vd?`🔒 Attachement n° ${n} validé le ${p.val[n]} : il n’est plus modifiable.`:`Le passage à l’attachement suivant n’est possible qu’après la validation de celui-ci.`}<div class="row" style="margin-top:8px">${vd&&!finAtt(p)?(n<4?`<button class="pri" onclick="nx()">➡️ Passer à l’attachement n° ${n+1}</button>`:""):`<button class="pri" onclick="val()">✅ Valider l’attachement n° ${n}</button>`}${ENT()?`<button onclick="go('infos')">👷 Entrepreneur et contrat</button>`:`<button onclick="fin('print')">🖨️ Imprimer</button>`}${entSend(p)}</div></div>`}
const U0=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize","dix-sept","dix-huit","dix-neuf"],D0=["","","vingt","trente","quarante","cinquante","soixante"];
const f99=(n,s)=>{if(n<20)return U0[n];const t=Math.floor(n/10),u=n%10;if(t==7||t==9)return(t==7?"soixante":"quatre-vingt")+(t==7&&u==1?" et ":"-")+U0[10+u];if(t==8)return u?"quatre-vingt-"+U0[u]:s?"quatre-vingts":"quatre-vingt";return D0[t]+(u==1?" et un":u?"-"+U0[u]:"")};
const f3=(n,s)=>{const h=Math.floor(n/100),r=n%100;return(h?(h==1?"cent":U0[h]+" cent")+(h>1&&!r&&s?"s":""):"")+(h&&r?" ":"")+(r?f99(r,s):"")};
const fr=n=>{if(!n)return"zéro";const m=Math.floor(n/1e6),k=Math.floor(n%1e6/1e3),r=n%1e3,o=[];if(m)o.push(m==1?"un million":f3(m,1)+" millions");if(k)o.push(k==1?"mille":f3(k,0)+" mille");if(r)o.push(f3(r,1));return o.join(" ")};
const lettres=(x,w)=>{x=ta(x);let e=Math.floor(x+1e-7),c=Math.round((x-e)*100);if(c==100){e++;c=0}return(fr(e)+(e==1?" dinar":" dinars")+(c?" et "+(w?fr(c):c)+(c==1?" centime":" centimes"):"")).toUpperCase()};

/* ================================================================
   EN-TÊTE COMMUN des documents imprimés
   ================================================================ */
const lockMsg=p=>{const L=lockSit(p);return L&&p.sit<=L?'<div class="bad np-prt" style="margin-bottom:6px">🔒 Période verrouillée : DGD validé</div>':''};
const hdr=p=>`${lockMsg(p)}<div style="font-size:12px;line-height:1.5">${PJ(p)}${p.adr?"<div>Adresse : "+esc(p.adr)+"</div>":""}${p.objet?"<div>Objet : "+esc(p.objet)+"</div>":""}${p.moa?"<div>Maître d’ouvrage : "+esc(p.moa)+"</div>":""}</div>`;

/* ================================================================
   PAGE DÉCOMPTE
   ================================================================ */
const noVal=p=>`<div class="card np"><p>Validez l’attachement n° ${p.sit} pour générer ce document.</p></div>`;
function vDec(p){if(!(p.val&&p.val[p.sit]))return selS(p,"Décompte")+noVal(p);const r=calc(p),g={},C=x=>`<td class="r">${fp(x)}</td>`;
const rows=p.items.map((it,i)=>{if(gone(it))return"";const k=it.lot||"Sans lot",o=g[k]=g[k]||[0,0,0,0];o[0]=ta(o[0]+Mq(it));o[1]=ta(o[1]+Mp(it));o[2]=ta(o[2]+Mm(it));o[3]=ta(o[3]+Mc(it));
return hd(p,i,12)+`<tr><td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${Q(it,it.qm)}${Q(it,it.pr)}${Q(it,it.mo)}${Q(it,it.cu)}<td class="r">${fmt(it.pu)}</td>${C(Mq(it))}${C(Mp(it))}${C(Mm(it))}${C(Mc(it))}</tr>`+sbr(p,i,8,[Mq,Mp,Mm,Mc])}).join("");
const tv=[r.mm,r.prev,r.mois,r.cum],T3=["TOTAL EN HT","TVA "+p.tva+" %","TOTAL EN TTC"].map((l,k)=>`<tr class="tot"><td colspan="8">${l}</td>${D4(tv,p.tva)[k].map(C).join("")}</tr>`).join("");
const rec=Object.entries(g).map(([k,o])=>{const m=k.match(/^(LOT\s*\d+\s*\)?)\s*(.*)$/i);return`<tr><td>${esc(m?m[1]:"")}</td><td>${esc(m?m[2]:k)}</td>${o.map(C).join("")}</tr>`}).join(""),ct=[0,1,2,3].map(i=>Object.values(g).reduce((a,o)=>ta(a+o[i]),0));
const R3=["TOTAL GÉNÉRAL en H.T","T.V.A "+p.tva+" %","TOTAL GÉNÉRAL en T.T.C"].map((l,k)=>`<tr class="tot"><td colspan="2">${l}</td>${D4(ct,p.tva)[k].map(C).join("")}</tr>`).join("");
const ce=`style="text-align:center"`;
return selS(p,"Décompte")+`<div class="land"><div class="card sc">${hdr(p)}<b>DÉCOMPTE N° ${p.sit}</b><table style="margin-top:6px"><tr><th rowspan="2" class="s1">CODE</th><th rowspan="2" class="s2">DÉSIGNATION DES OUVRAGES</th><th rowspan="2">U</th><th colspan="4" ${ce}>Quantité</th><th rowspan="2" class="r">P-U</th><th colspan="4" ${ce}>Montant</th></tr><tr><th class="r">${mLbl(p)}</th><th class="r">Précédent</th><th class="r">Mois</th><th class="r">Cumulé</th><th class="r">${mLbl(p)}</th><th class="r">Précédent</th><th class="r">Mois</th><th class="r">Cumulé</th></tr>${rows}${T3}</table><p>Arrêté le montant du présent décompte (cumulé) à la somme de (en TTC) :<br><b>${lettres(D4(tv,p.tva)[2][3],1)}</b></p></div>
<div class="card sc pgb">${hdr(p)}<b>RÉCAPITULATIF DU DÉCOMPTE N° ${p.sit}</b><table style="margin-top:6px"><tr><th>N°</th><th>Désignation des ouvrages</th><th class="r">${mLbl(p)}</th><th class="r">Précédent</th><th class="r">Mois</th><th class="r">Cumul</th></tr>${rec}${R3}</table><p>Arrêté le montant du présent décompte (cumulé) à la somme de (en TTC) :<br><b>${lettres(D4(ct,p.tva)[2][3],1)}</b></p></div></div>
<div class="row np">${PB()}</div>`}

/* ================================================================
   PAGE SITUATION
   ================================================================ */
/* ===== NOUVEAU DEVIS (lecture seule) : quantités réalisées du DGD + travaux complémentaires de tous les avenants ===== */
const ndC=p=>{const n=p.avn||1,dv=p.dgdv||{};return Object.keys(p.cp||{}).filter(k=>+k<=n&&(+k===n||!dv[k])).sort().flatMap(k=>p.cp[k])};
const ndT=p=>{calc(p);const a=p.items.filter(it=>it.origin!==(p.avn||1)).reduce((s,it)=>ta(s+Mt(it,it.tot)),0),b=ndC(p).reduce((s,c)=>ta(s+cpM(c)),0);return{a,b,t:ta(a+b)}};
function ndCard(p){const T=ndT(p),C=ndC(p),th=`<tr><th class="s1">CODE</th><th class="s2">DÉSIGNATION DES OUVRAGES</th><th>U</th><th class="r">Quantité</th><th class="r">P-U</th><th class="r">Montant</th></tr>`,
ln=(it,q)=>`<tr><td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${Q(it,q)}<td class="r">${fmt(it.pu)}</td><td class="r">${fp(Mt(it,q))}</td></tr>`,
F=(l,v)=>`<tr class="tot"><td colspan="5">${l}</td><td class="r">${fp(v)}</td></tr>`;
return`<div class="card sc pgb">${hdr(p)}<b>NOUVEAU DEVIS</b><table style="margin-top:6px">${th}${p.items.map((it,i)=>it.tot&&it.origin!==(p.avn||1)?hd(p,i,6)+ln(it,it.tot):"").join("")}${C.length?`<tr><td colspan="6"><b>TRAVAUX COMPLÉMENTAIRES</b></td></tr>`+C.map((c,i)=>cpH(C,i,6)+ln(c,c.q)).join(""):""}${F("TOTAL EN HT",T.t)}${F("TVA "+p.tva+" %",TVx(T.t,p.tva))}${F("TOTAL EN TTC",TT(T.t,p.tva))}</table><p>Arrêté le montant du nouveau devis à la somme de (en TTC) :<br><b>${lettres(TT(T.t,p.tva),1)}</b></p></div>`}
/* Situation définitive : cumul = montant du nouveau devis ; déjà réalisé = cumul de la situation n° 4 ; avances reportées telles qu’à la situation n° 4 */
const sdR=p=>{const s0=p.sit;const kv=Math.max(0,...Object.keys(p.val||{}).map(Number).filter(k=>p.val[k]));p.sit=kv||1;const rk=calc(p);p.sit=4;const r4=calc(p);p.sit=s0;calc(p);const T=ndT(p);const ks=Object.keys(p.dgdv||{}).map(Number);if(!ks.length)return Object.assign({},r4,{cum:T.t,prev:rk.cum,mm:T.t});const L=Math.max(...ks);const real=p.items.reduce((s,it)=>{const sn=it.snap&&it.snap[L];return s+(sn?Mt(it,sn.tot):0)},0);const cum=ta(ta(real)+cpT(p,L));return Object.assign({},r4,{cum,prev:rk.cum,mm:cum})};
const selSD=p=>`<div class="card row np"><label style="width:200px">Situation<select onchange="gsd(this.value)">${[...Array(4)].map((_,i)=>`<option value="${i+1}" ${!p.sd&&i+1==p.sit?"selected":""} ${okTo(p,i+1)?"":"disabled"}>${i+1}${p.val&&p.val[i+1]?" ✓":""}</option>`).join("")}<option value="D" ${p.sd?"selected":""} ${projLocked(p)?"":"disabled"}>Situation définitive</option></select></label>${S.sm?`<span class="bad">${esc(S.sm)}</span>`:""}</div>`;
function gsd(x){const p=P();if(x==="D"){p.sd=true;S.sm="";go()}else gs(+x)}
function vSit(p){if(p.sd&&!projLocked(p))return selSD(p)+`<div class="card np"><p>Validez le DGD pour générer la situation définitive.</p></div>`;if(!p.sd&&!(p.val&&p.val[p.sit]))return selSD(p)+noVal(p);const r0=calc(p),D=!!p.sd,n=D?5:p.sit,sk=D?"D":p.sit,Z={af:0,aa:0,ao:0,rf:0,ra:0,ro:0,pen:0},A=k=>{const o=Object.assign({},Z,p.adj[k]||{});if(o.av&&!o.rf)o.rf=o.av;return o},b=n>1?A(n-1):Z,a=D?Object.assign({},A(5),{af:b.af,aa:b.aa,ao:b.ao}):A(n),r=D?sdR(p):r0;
const {T1,T2,br,T4,ht,tva,ttc,ret,rt,net,cau}=sitCalc(r,a,b,p);
const Rw=(l,v,c)=>`<tr class="${c||""}"><td>${l}</td><td class="r">${v}</td></tr>`,Ri=(l,k)=>`<tr><td>${l}</td><td class="r">${fp(a[k])}</td></tr>`;
return selSD(p)+`<div class="card sitp">${idBlock(p)}<h3 style="margin:8px 0 4px">${D?"SITUATION DÉFINITIVE":"SITUATION N° "+n}</h3>
<table style="width:100%;min-width:0"><tr><th>SITUATION ARRÊTÉE AU …</th><th class="r">MONTANT en DA</th></tr>${Rw("Montant des travaux cumulés ( H.T )",fp(r.cum))}${Ri("Avance forfaitaire totale ( H.T )","af")}${Ri("Avance sur approvisionnement totale ( H.T )","aa")}${Ri("Autres :","ao")}${Rw("TOTAL (1) ( H.T )",fp(T1),"tot")}
<tr><td><i>Déduire</i></td><td></td></tr>${Rw("Montant des travaux réalisés précédemment",fp(r.prev))}${Rw("Avance forfaitaire totale ( H.T )",fp(b.af))}${Rw("Avance sur approvisionnement totale ( H.T )",fp(b.aa))}${Rw("Autres :",fp(b.ao))}${Rw("TOTAL (2) ( H.T )",fp(T2),"tot")}
${Rw("Montant brut de la situation TOTAL (3) = (1) − (2)",fp(br),"tot")}<tr><td><i>Remboursement à effectuer :</i></td><td></td></tr>${Ri("Avance forfaitaire","rf")}${Ri("Avance sur approvisionnement","ra")}${Ri("Autres ( à préciser ) :","ro")}${Rw("TOTAL (4) ( H.T )",fp(T4),"tot")}
${Rw("Montant HT de la situation (5) = (3) − (4)",fp(ht),"tot")}${Rw("T.V.A (6) "+p.tva+" %",fp(tva))}${Rw("Montant de la situation en TTC (7) = (5) + (6)",fp(ttc),"tot")}${ret?Rw("Retenue de garantie "+p.ret+" %","− "+fp(rt)):""}${Ri("Pénalités de retard","pen")}${Rw("NET À PAYER ( en toutes taxes )",fp(net),"net")}</table>
${ret?"":`<div style="color:var(--mut);font-size:12px;margin-top:6px">Caution de garantie (${p.ret} %) : ${fmt(cau)} DA</div>`}
<p>Le montant net à payer par la présente situation s’élève à la somme de ( en toutes taxes ) :<br><b>${lettres(net,0)}</b></p>
<div style="margin-top:8px">Fait à …………… le ……………</div>
<div class="row np" style="margin-top:10px">${PB("pri")}<button onclick="go('infos')">👷 Entrepreneur et contrat</button></div></div>`}
const selA=p=>{const dv=p.dgdv||{};return `<div class="card np"><label style="width:200px">Avenant<select onchange="set('avn',+this.value)">${[...Array(5)].map((_,i)=>{const k=i+1,ok=isClot(p,k)||!!dv[k];return `<option value="${k}" ${k==(p.avn||1)?"selected":""} ${ok?"":"disabled"}>${isClot(p,k)?"Avenant de clôture":k+(dv[k]?" ✓":"")}</option>`}).join("")}</select></label></div>`};
function sq(i,v){const p=P(),it=p.items[i],n=p.avn||1;if(projLocked(p))return;IT(it);it.av[n-1]=Math.round((v-it.q-it.av.slice(0,n-1).reduce((a,b)=>a+b,0))*1e6)/1e6;go()}

/* ================================================================
   PAGE AVENANTS
   ================================================================ */
/* ================================================================
   TRAVAUX COMPLÉMENTAIRES — par avenant : p.cp[n] = [{n,d,u,q,pu}] (saisie « + Ligne » ou import d’un fichier)
   ================================================================ */
const isClot=(p,n)=>!!p&&(p.fin?n==(p.finN||5):n==5);const AVL=(n,c)=>c?"AVENANT DE CLÔTURE":"AVENANT D’AJUSTEMENT N° "+n;
const cpL=(p,n)=>(p.cp&&p.cp[n])||[],cpM=c=>Mt(c,c.q),cpT=(p,n)=>cpL(p,n).reduce((a,c)=>ta(a+cpM(c)),0),cpP=(p,n)=>Object.keys(p.cp||{}).reduce((a,k)=>+k<n?ta(a+cpT(p,+k)):a,0);
function cpH(cc,i,w){const c=cc[i];if(c.pre&&c.pre.length){const nl=c.pre.map((h,k)=>h.l?-1:k).filter(k=>k>=0),last=nl.length?nl[nl.length-1]:-1;let G=null;if(false){let j=i,q=0,mt=0,same=true,u=null;while(j<cc.length&&(j==i||(!(cc[j].pre&&cc[j].pre.length)&&!cc[j].n))){const x=cc[j];if(j==i)u=x.u;else if(x.u!==u)same=false;q=ta(q+(x.q||0));mt=ta(mt+cpM(x));j++}G={q,mt,same}}
return c.pre.map((h,k)=>h.l?`<tr><td colspan="${w}"><b>${esc(h.t)}</b></td></tr>`:`<tr><td class="s1">${esc(h.k||"")}</td><td class="s2"><div class="dz"><i>${esc(h.t)}</i></div></td>${k==last&&G?`<td></td>${G.same?Q(c,G.q):"<td></td>"}<td></td><td class="r">${fp(G.mt)}</td>${"<td></td>".repeat(Math.max(w-6,0))}`:"<td></td>".repeat(Math.max(w-2,0))}</tr>`).join("")}const q=cc[i-1]||{};return c.lot&&c.lot!==q.lot?`<tr><td colspan="${w}"><b>${esc(c.lot)}</b></td></tr>`:""}
function cpA(){const p=P(),n=p.avn||1;if((p.cpImp&&p.cpImp[n])||dgdOk(p)||finAtt(p))return;p.cp=p.cp||{};(p.cp[n]=p.cp[n]||[]).push({n:"",d:"",u:"m²",q:0,pu:0});go()}
function cpS(i,k,v){const p=P();if((p.cpImp&&p.cpImp[p.avn||1])||dgdOk(p)||finAtt(p))return;cpL(p,p.avn||1)[i][k]=v;go()}
function cpD(i){const p=P();if((p.cpImp&&p.cpImp[p.avn||1])||dgdOk(p)||finAtt(p))return;cpL(p,p.avn||1).splice(i,1);go()}
function cpUnlock(){const p=P(),n=p.avn||1;if(dgdOk(p))return;if(p.cp)delete p.cp[n];if(p.cpImp)delete p.cpImp[n];S.msg="";go()}
function vAv(p){if(isClot(p,p.avn||1))return selA(p)+clotCard(p);if(!(p.dgdv&&p.dgdv[p.avn||1]))return selA(p)+`<div class="card np"><p>Validez le DGD n° ${p.avn||1} pour générer l’avenant n° ${p.avn||1}.</p></div>`;const r=calc(p),n=p.avn||1,ln=Math.max(0,...p.items.flatMap(it=>it.av.map((x,k)=>x?k+1:0))),au=n==Math.max(n,ln),R6=x=>Math.round(x*1e6)/1e6;
let prT=0;const L=p.items.map((it,i)=>{const t=x=>tz(it,x),{pr,nq}=avPN(it,n,au);prT=ta(prT+Mt(it,pr));return{it,i,d:t(nq-pr),v:ta(Mt(it,nq)-Mt(it,pr))}});
const pg=sg=>{const ls=L.filter(x=>sg*x.d>1e-9),sl=lot=>ls.filter(y=>y.it.lot===lot).reduce((a,y)=>ta(a+sg*y.v),0);let T=0;
const rows=ls.map((x,j)=>{const it=x.it,q=sg*x.d,m=sg*x.v,pv=ls[j-1],nx=ls[j+1];T=ta(T+m);
return(it.lot&&(!pv||pv.it.lot!==it.lot)?`<tr><td colspan="6"><b>${esc(it.lot)}</b></td></tr>`:"")+`<tr><td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${Q(it,q)}<td class="r">${fmt(it.pu)}</td><td class="r">${fp(m)}</td></tr>`+(it.lot&&(!nx||nx.it.lot!==it.lot)?`<tr class="tot"><td colspan="5">TOTAL ${esc(it.lot)}</td><td class="r">${fp(sl(it.lot))}</td></tr>`:"")}).join("")||`<tr><td colspan="6"><i>Aucun article.</i></td></tr>`;
return{rows,T}};
const A=pg(1),B=pg(-1),F=(l,v)=>`<tr class="tot"><td colspan="5">${l}</td><td class="r">${fp(v)}</td></tr>`,
th=`<tr><th class="s1">CODE</th><th class="s2">DÉSIGNATION DES OUVRAGES</th><th>U</th><th class="r">Quantité</th><th class="r">P-U</th><th class="r">Montant</th></tr>`,
hh=t=>`${hdr(p)}<b>${AVL(n,isClot(p,n))} : ${t}</b>`,
nv=ta(prT+A.T+cpT(p,n)-B.T),Rc=(l,v,c)=>`<tr class="${c||""}"><td>${l}</td><td class="r">${fp(v)}</td></tr>`;
const cc=cpL(p,n),CT=cpT(p,n),
ccard=(CM?chkBox():"")+cpBlock(p,n,"Travaux complémentaires"),
cpg=`<div class="card sc pgb">${hh("TRAVAUX COMPLÉMENTAIRES")}<table style="margin-top:6px">${th}${cc.map((c,i)=>cpH(cc,i,6)+`<tr><td class="s1">${esc(c.n||"")}</td><td class="ds s2"><div class="dz">${esc(c.d)}</div></td><td>${esc(c.u)}</td>${Q(c,c.q)}<td class="r">${fmt(c.pu)}</td><td class="r">${fp(cpM(c))}</td></tr>`).join("")||`<tr><td colspan="6"><i>Aucun article.</i></td></tr>`}${F("TOTAL EN HT",CT)}${F("TVA "+p.tva+" %",TVx(CT,p.tva))}${F("TOTAL EN TTC",TT(CT,p.tva))}</table><p>Arrêté le montant des travaux complémentaires à la somme de (en TTC) :<br><b>${lettres(TT(CT,p.tva),1)}</b></p></div>`;
return selA(p)+`<div class="card np"><label style="flex-direction:row;align-items:center;gap:8px;font-size:14px;color:var(--tx)"><input type="checkbox" style="width:auto" ${p.done?"checked":""} onchange="set('done',this.checked)"> Travaux terminés</label><div style="font-size:12px;color:var(--mut);margin-top:4px">Cochée : les quantités non réalisées passent en moins-value (page « Travaux en Diminution »).</div></div>
<div class="card sc">${hh("TRAVAUX SUPPLÉMENTAIRES")}<table style="margin-top:6px">${th}${A.rows}${F("TOTAL EN HT",A.T)}${F("TVA "+p.tva+" %",TVx(A.T,p.tva))}${F("TOTAL EN TTC",TT(A.T,p.tva))}</table><p>Arrêté le montant des travaux supplémentaires à la somme de (en TTC) :<br><b>${lettres(TT(A.T,p.tva),1)}</b></p></div>
<div class="card sc pgb">${hh("TRAVAUX EN DIMINUTION")}<table style="margin-top:6px">${th}${B.rows}${F("TOTAL EN HT",B.T)}${F("TVA "+p.tva+" %",TVx(B.T,p.tva))}${F("TOTAL EN TTC",TT(B.T,p.tva))}</table><p>Arrêté le montant des travaux en diminution à la somme de (en TTC) :<br><b>${lettres(TT(B.T,p.tva),1)}</b></p></div>
${cpg}
<div class="card sc pgb">${hh("RÉCAPITULATIF")}<table style="margin-top:6px">${Rc("MONTANT DU MARCHÉ INITIAL EN HT",r.mi)}${n>1?Rc((isClot(p,n)?"Montant du marché avant l’avenant de clôture":"Montant + avenant n°"+String(n-1).padStart(2,"0"))+" ( HT )",ta(prT)):""}${Rc("+ Travaux supplémentaires ( HT )",A.T)}${Rc("+ Travaux complémentaires ( HT )",cpT(p,n))}${Rc("− Travaux en diminution ( HT )",B.T)}${Rc("NOUVEAU MONTANT DU MARCHÉ EN HT",nv,"tot")}${Rc("TVA "+p.tva+" %",TVx(nv,p.tva))}${Rc("NOUVEAU MONTANT DU MARCHÉ EN TTC",TT(nv,p.tva),"tot")}</table><p>Arrêté le nouveau montant du marché à la somme de (en TTC) :<br><b>${lettres(TT(nv,p.tva),1)}</b></p></div>
${ndCard(p)}
<div class="row np">${PB()}</div>`}
function aa(){P().items.push({n:"",d:"Nouvel article (avenant)",u:"u",q:0,pu:0,lot:"",m:Array(12).fill(0),av:[0,0,0]});go()}

/* ================================================================
   PAGE DGD — décompte général définitif
   ================================================================ */
/* Valider le DGD : verrouille la page (case « Travaux terminés » et travaux complémentaires), impression et export restent possibles */
const dgdOk=p=>!!(p&&p.dgdv&&p.dgdv[p.avn||1]);
function dgdV(p){return dgdOk(p)?`<span style="font-size:13px">🔒 DGD validé le ${p.dgdv[p.avn||1]} : non modifiable.</span>`:`<button class="pri" onclick="dgdVal()">✅ Valider</button>`}
function freezeAv(p,n){calc(p);p.items.forEach(it=>{it.fz=it.fz||{};it.fz[n]=it.au;it.snap=it.snap||{};it.snap[n]={qm:it.qm,tot:it.tot}});p.dgdSit=p.dgdSit||{};p.dgdSit[n]=p.sit;cpL(p,n).forEach(c=>p.items.push({d:c.d,u:c.u,q:c.q,pu:c.pu,lot:c.lot||"",n:c.n||"",m:Array(12).fill(0),av:[],fz:{},origin:n,rz:{from:p.sit,q:c.q}}));p.dgdv=p.dgdv||{};p.dgdv[n]=new Date().toLocaleDateString("fr-FR")}
function unfreezeAv(p,n){if(!p.dgdv||!p.dgdv[n])return;delete p.dgdv[n];if(p.dgdSit)delete p.dgdSit[n];p.items=p.items.filter(it=>it.origin!==n);p.items.forEach(it=>{if(it.fz)delete it.fz[n];if(it.snap)delete it.snap[n]})}
/* Avenant sans aucune plus-value, moins-value ni complément : le projet est terminé, cet avenant devient l’avenant de clôture */
function closeIfZero(p,n){if(!p||n>=5)return;const zero=p.items.every(it=>Math.abs(((it.fz&&it.fz[n])||0))<1e-9)&&!(cpL(p,n).length);if(zero){p.fin=true;p.finN=n}}
function dgdVal(){const p=P();if(!p||dgdOk(p))return;const n=p.avn||1;freezeAv(p,n);if(n<5)p.avs=Math.max(p.avs||0,n);closeIfZero(p,n);save();go()}
function selD(p){const n=p.avn||1,dv=p.dgdv||{};return `<div class="card row np"><label style="width:200px">DGD n°<select onchange="gdn(+this.value)">${[1,2,3,4].map(i=>`<option value="${i}" ${i==n?"selected":""} ${i==1||dv[i-1]||i==n?"":"disabled"}>${i}${dv[i]?" ✓":""}</option>`).join("")}</select></label></div>`}
function gdn(v){const p=P();p.avn=v;S.msg="";CM=false;CAND=[];go()}
/* En-tête de la colonne de base d’un DGD n : « Marché + avenant (n-1) » ; DGD 1 = marché initial */
function dgdLbl(p){const n=p.avn||1;return n<=1?"Marché initial":"Marché + avenant n°"+String(n-1).padStart(2,"0")}
function vDgd(p){const i=p.avn||1;if(i>1&&!(p.val&&p.val[i-1]))return selD(p)+`<div class="card np"><p>Validez d’abord l’attachement n° ${i-1}.</p></div>`;return vDgd0(p)}function vDgd0(p){calc(p);const T=[0,0,0,0],G={};
const DI=p.items.filter(it=>it.origin!==(p.avn||1)).map(it=>{const n=p.avn||1;return dgdOk(p)&&it.snap&&it.snap[n]?Object.assign({},it,{qm:it.snap[n].qm,tot:it.snap[n].tot}):it});const rows=DI.map((it,i)=>{const q=[it.qm,it.tot,Math.max(it.tot-it.qm,0),p.done?Math.max(it.qm-it.tot,0):0],v=DV(it);if(!p.done)v[3]=0;v.forEach((x,j)=>T[j]=ta(T[j]+x));const gk=it.lot||"Sans lot",g2=G[gk]=G[gk]||[0,0,0,0];v.forEach((x,j)=>g2[j]=ta(g2[j]+x));
return hd(p,i,12)+`<tr><td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${q.map(x=>Q(it,x)).join("")}<td class="r">${fmt(it.pu)}</td>${v.map(x=>`<td class="r">${fp(x)}</td>`).join("")}</tr>`+sbr(p,i,8,[it=>DV(it)[0],it=>DV(it)[1],it=>DV(it)[2],it=>DV(it)[3]],[0,0,1,1])}).join("");
const CMG={};const CC=ndC(p),crows=CC.length?`<tr><td colspan="12"><b>TRAVAUX COMPLÉMENTAIRES</b></td></tr>`+CC.map(c=>{const v=[0,cpM(c),0,0];v.forEach((x,j)=>{if(j!=2)T[j]=ta(T[j]+x)});const CMk=c.lot||"Sans lot",g2=G[CMk]=G[CMk]||[0,0,0,0];v.forEach((x,j)=>{if(j!=2)g2[j]=ta(g2[j]+x)});CMG[CMk]=ta((CMG[CMk]||0)+cpM(c));return`<tr><td class="s1">${esc(c.n||"")}</td><td class="ds s2"><div class="dz">${esc(c.d)}</div></td><td>${esc(c.u)}</td>${[0,c.q,0,0].map(x=>Q(c,x)).join("")}<td class="r">${fmt(c.pu)}</td>${v.map(x=>`<td class="r">${fp(x)}</td>`).join("")}</tr>`}).join(""):"";
const CMT=ta(Object.values(CMG).reduce((a,b)=>ta(a+b),0));
const g4=G4(T,p.tva),tv=g4[1],tt=g4[2],F=(l,a)=>`<tr class="tot"><td colspan="8">${l}</td>${a.map((x,j)=>`<td class="r">${fp(x)}</td>`).join("")}</tr>`,ce=`style="text-align:center"`;
return`${selD(p)}<div class="card np"><label style="flex-direction:row;align-items:center;gap:8px;font-size:14px;color:var(--tx)"><input type="checkbox" style="width:auto" ${p.done?"checked":""} ${dgdOk(p)?"disabled":""} onchange="set('done',this.checked)"> Travaux terminés</label></div>${CM?chkBox():""}${cpBlock(p,p.avn||1,"Travaux complémentaires (facultatif)")}
<div class="land"><div class="card sc">${hdr(p)}<b>DÉCOMPTE GÉNÉRAL DÉFINITIF</b><table style="margin-top:6px"><tr><th rowspan="2" class="s1">N°</th><th rowspan="2" class="s2">Désignation</th><th rowspan="2">U</th><th colspan="4" ${ce}>Quantité</th><th rowspan="2" class="r">P.U.</th><th colspan="4" ${ce}>Montant</th></tr><tr><th class="r">${dgdLbl(p)}</th><th class="r">Réalisé</th><th class="r">Plus-value</th><th class="r">Moins-value</th><th class="r">${dgdLbl(p)}</th><th class="r">Réalisé</th><th class="r">Plus-value</th><th class="r">Moins-value</th></tr>${rows}${crows}${CC.length?F("Total travaux complémentaires HT",[0,CMT,0,0]):""}${F("TOTAL EN HT",T)}${F("TVA "+p.tva+"%",tv)}${F("TOTAL EN TTC",tt)}</table>
<p>Arrêté le montant du présent DGD à la somme de (en TTC) :<br><b>${lettres(tt[1],1)}</b></p>
</div>
<div class="card sc pgb">${hdr(p)}<b>RÉCAPITULATION DU DÉCOMPTE GÉNÉRAL DÉFINITIF</b> (DA)<table style="margin-top:6px"><tr><th>N°</th><th class="r">${dgdLbl(p)}</th><th class="r">Réalisé</th><th class="r">Plus-value</th><th class="r">Moins-value</th><th class="r">Travaux complémentaires</th></tr>${[["TOTAL GÉNÉRAL en H.T",T,CMT],["T.V.A "+p.tva+" %",tv,TVx(CMT,p.tva)],["TOTAL GÉNÉRAL en T.T.C",tt,TT(CMT,p.tva)]].map(([l,a,c])=>`<tr class="tot"><td>${l}</td>${a.map((x,j)=>`<td class="r">${fp(x)}</td>`).join("")}<td class="r">${fp(c)}</td></tr>`).join("")}</table><p>Arrêté le montant du présent DGD à la somme de (en TTC) :<br><b>${lettres(tt[1],1)}</b></p></div></div><div class="row np" style="margin-top:8px">${dgdV(p)}${PB()}</div>`}

/* ================================================================
   MENU DU BAS — liste des onglets
   ================================================================ */
const TABS=[["projets","🏠","Accueil"],["devis","📄","Devis"],["attachement","📎","Attachement"],["decompte","🧮","Décompte"],["situation","🧾","Situation"],["dgd","🏁","DGD"],["avenants","➕","Avenants"]];

/* ================================================================
   RÉCAPITULATIVES GÉNÉRALES — outils (devis d’un même projet, calculs communs)
   ================================================================ */
const GM=p=>p&&p.grp?S.projects.filter(x=>x.grp&&x.grp===p.grp):[];
function rn(id,v){const q=S.projects.find(x=>x.id==id);v=(v||"").trim();if(q&&v)q.name=v;S.lk=null;go()}
function sg(id,v){const q=S.projects.find(x=>x.id==id);if(q)q.grp=(v||"").trim();go()}
function rfo(){setTimeout(()=>{const x=document.querySelector('#v input[placeholder^="Nom du"]');if(x){x.focus();x.select()}},60)}
function lkt(id){S.lk=S.lk==id?null:id;go();rfo()}
const sitNums=(q,n)=>{const s0=q.sit;q.sit=n;try{const r=calc(q),Z={af:0,aa:0,ao:0,rf:0,ra:0,ro:0,pen:0},A=k=>{const o=Object.assign({},Z,(q.adj||{})[k]||{});if(o.av&&!o.rf)o.rf=o.av;return o},a=A(n),b=n>1?A(n-1):Z,
S0=sitCalc(r,a,b,q),{T1,T2,br,T4,ht,tva,ttc,ret,rt,net}=S0,cau=ret?0:S0.cau,g={};
q.items.forEach(it=>{const k=it.lot||"Sans lot",o=g[k]=g[k]||[0,0,0,0];o[0]=ta(o[0]+Mq(it));o[1]=ta(o[1]+Mp(it));o[2]=ta(o[2]+Mm(it));o[3]=ta(o[3]+Mc(it))});
return{cum:r.cum,prev:r.prev,g,T1,T2,br,T4,ht,tva,ttc,rt,pen:S0.pen,net,cau,ret}}finally{q.sit=s0;calc(q)}};
const gnav=c=>`<div class="row np" style="margin:0 0 8px">${[["g","Décompte","recapg"],["s","Situation","recaps"],["a","Avenants","recapa"],["d","DGD","recapd"]].map(([k,l,t])=>`<button class="${k==c?"pri":""}" onclick="go('${t}')">${l}</button>`).join("")}</div>`;
const avNums=(q,n)=>{calc(q);const ln=Math.max(0,...q.items.flatMap(it=>it.av.map((x,k)=>x?k+1:0))),au=n==Math.max(n,ln),A={},B={};let TA=0,TB=0,prT=0;
q.items.forEach(it=>{const t=x=>tz(it,x),{pr,nq}=avPN(it,n,au),d=t(nq-pr),k=it.lot||"Sans lot";prT=ta(prT+Mt(it,pr));if(d>1e-9){const m=ta(Mt(it,nq)-Mt(it,pr));A[k]=ta((A[k]||0)+m);TA=ta(TA+m)}else if(d<-1e-9){const m=ta(Mt(it,pr)-Mt(it,nq));B[k]=ta((B[k]||0)+m);TB=ta(TB+m)}});
const C={};cpL(q,n).forEach(c=>{const k=(c.n?c.n+" – ":"")+c.d,m=cpM(c);C[k]=ta((C[k]||0)+m)});return{A,B,C,TA,TB,TC:cpT(q,n),prT:ta(prT+cpP(q,n))}};

/* ================================================================
   RÉCAPITULATIVE GÉNÉRALE — AVENANTS
   ================================================================ */
function vRecA(p){const ms=GM(p),n=p.avn||1;

const C=x=>`<td class="r">${fp(x)}</td>`,N=ms.map(q=>({q,s:avNums(q,n),mi:calc(q).mi})),same=ms.every(q=>q.tva==ms[0].tva),tl=(l)=>l+(same?" "+ms[0].tva+" %":"");
const pg=(key,tk,ttl,sg)=>{const tot=N.reduce((a,x)=>ta(a+x.s[tk]),0),tv=N.reduce((a,x)=>ta(a+TVx(x.s[tk],x.q.tva)),0),rows=N.map(({q,s})=>`<tr><td colspan="3"><b>${esc(q.name)}</b></td></tr>`+(Object.keys(s[key]).length?Object.entries(s[key]).map(([k,v])=>{const m=k.match(/^(LOT\s*\d+\s*\)?)\s*(.*)$/i);return`<tr><td>${esc(m?m[1]:"")}</td><td>${esc(m?m[2]:k)}</td>${C(v)}</tr>`}).join(""):`<tr><td colspan="3"><i>Aucun article.</i></td></tr>`)+`<tr class="tot"><td colspan="2">TOTAL ${esc(q.name)} ( H.T )</td>${C(s[tk])}</tr>`).join("");
return`<div class="card sc${sg?" pgb":""}">${hdr(p)}<b>RÉCAPITULATIVE GÉNÉRALE – ${AVL(n,isClot(p,n))} : ${ttl}</b> (DA)<table style="margin-top:6px"><tr><th>N°</th><th>Désignation des ouvrages</th><th class="r">Montant</th></tr>${rows}<tr class="tot"><td colspan="2">TOTAL GÉNÉRAL en H.T</td>${C(tot)}</tr><tr class="tot"><td colspan="2">${tl("T.V.A")}</td>${C(tv)}</tr><tr class="tot"><td colspan="2">TOTAL GÉNÉRAL en T.T.C</td>${C(ta(tot+tv))}</tr></table><p>Arrêté le montant à la somme de (en TTC) :<br><b>${lettres(ta(tot+tv),1)}</b></p></div>`};
const rc=N.map(({q,s,mi})=>`<tr><td>${esc(q.name)}</td>${[mi,s.prT,s.TA,s.TC,s.TB,ta(s.prT+s.TA+s.TC-s.TB)].map(C).join("")}</tr>`).join(""),sm=f=>N.reduce((a,x)=>ta(a+f(x)),0),nv=sm(x=>ta(x.s.prT+x.s.TA+x.s.TC-x.s.TB)),nvt=sm(x=>TVx(x.s.prT+x.s.TA+x.s.TC-x.s.TB,x.q.tva));
return `<div class="land">`+selA(p)+gnav("a")+pg("A","TA","TRAVAUX SUPPLÉMENTAIRES",false)+"\n"+pg("C","TC","TRAVAUX COMPLÉMENTAIRES",true)+"\n"+pg("B","TB","TRAVAUX EN DIMINUTION",true)+`
<div class="card sc pgb">${hdr(p)}<b>RÉCAPITULATIF GÉNÉRAL – ${AVL(n,isClot(p,n))}</b> (DA)<table style="margin-top:6px"><tr><th>Devis</th><th class="r">Marché initial</th><th class="r">Avant avenant</th><th class="r">+ Supplémentaires</th><th class="r">+ Complémentaires</th><th class="r">− Diminution</th><th class="r">Nouveau marché</th></tr>${rc}<tr class="tot"><td>TOTAL GÉNÉRAL en H.T</td>${[sm(x=>x.mi),sm(x=>x.s.prT),sm(x=>x.s.TA),sm(x=>x.s.TC),sm(x=>x.s.TB),nv].map(C).join("")}</tr><tr class="tot"><td colspan="6">${tl("T.V.A")}</td>${C(nvt)}</tr><tr class="tot"><td colspan="6">NOUVEAU MONTANT DU MARCHÉ EN T.T.C</td>${C(ta(nv+nvt))}</tr></table></div>
<div class="row np">${PB()}</div></div>`}

/* ================================================================
   RÉCAPITULATIVE GÉNÉRALE — DGD
   ================================================================ */
function vRecD(p){const ms=GM(p);

const C=(x,j)=>`<td class="r">${fp(x)}</td>`,N=ms.map(q=>{calc(q);const G={},T=[0,0,0,0];q.items.forEach(it=>{const v=DV(it),k=it.lot||"Sans lot",o=G[k]=G[k]||[0,0,0,0];v.forEach((x,j)=>{o[j]=ta(o[j]+x);T[j]=ta(T[j]+x)})});return{q,G,T}}),
tot=[0,1,2,3].map(j=>N.reduce((a,x)=>ta(a+x.T[j]),0)),tvc=[0,1,2,3].map(j=>N.reduce((a,x)=>ta(a+G4(x.T,x.q.tva)[1][j]),0)),same=ms.every(q=>q.tva==ms[0].tva);
const rows=N.map(({q,G,T})=>`<tr><td colspan="6"><b>${esc(q.name)}</b></td></tr>`+Object.entries(G).map(([k,o])=>{const m=k.match(/^(LOT\s*\d+\s*\)?)\s*(.*)$/i);return`<tr><td>${esc(m?m[1]:"")}</td><td>${esc(m?m[2]:k)}</td>${o.map(C).join("")}</tr>`}).join("")+`<tr class="tot"><td colspan="2">TOTAL ${esc(q.name)} ( H.T )</td>${T.map(C).join("")}</tr>`).join("");
const R3=[["TOTAL GÉNÉRAL en H.T",tot],["T.V.A"+(same?" "+ms[0].tva+" %":""),tvc],["TOTAL GÉNÉRAL en T.T.C",tot.map((x,j)=>ta(x+tvc[j]))]].map(([l,a])=>`<tr class="tot"><td colspan="2">${l}</td>${a.map(C).join("")}</tr>`).join(""),ttc=ta(tot[1]+tvc[1]);
return gnav("d")+`<div class="land"><div class="card sc">${hdr(p)}<b>RÉCAPITULATIVE GÉNÉRALE – DÉCOMPTE GÉNÉRAL DÉFINITIF</b> (DA)<div style="font-size:12px;color:var(--mut)">Devis réunis : ${ms.map(q=>esc(q.name)).join(" · ")}</div><table style="margin-top:6px"><tr><th>N°</th><th>Désignation des ouvrages</th><th class="r">${mLbl(p)}</th><th class="r">Réalisé</th><th class="r">Plus-value</th><th class="r">Moins-value</th></tr>${rows}${R3}</table>
<p>Arrêté le montant du présent DGD à la somme de (en TTC) :<br><b>${lettres(ttc,1)}</b></p><div class="row np" style="margin-top:8px">${PB()}</div></div></div>`}

/* ================================================================
   RÉCAPITULATIVE GÉNÉRALE — DÉCOMPTE et SITUATION
   ================================================================ */
function vRecG(p){return vRecGen(p,"g")}
function vRecS(p){return vRecGen(p,"s")}
function vRecGen(p,part){const n=p.sit,ms=GM(p);

const C=x=>`<td class="r">${fp(x)}</td>`,N=ms.map(q=>({q,s:sitNums(q,n)})),cs=s=>[0,1,2,3].map(i=>Object.values(s.g).reduce((a,o)=>ta(a+o[i]),0)),
sm=f=>N.reduce((a,x)=>ta(a+f(x.s,x.q)),0),same=ms.every(q=>q.tva==ms[0].tva);
const rows=N.map(({q,s})=>`<tr><td colspan="6"><b>${esc(q.name)}</b></td></tr>`+Object.entries(s.g).map(([k,o])=>{const m=k.match(/^(LOT\s*\d+\s*\)?)\s*(.*)$/i);return`<tr><td>${esc(m?m[1]:"")}</td><td>${esc(m?m[2]:k)}</td>${o.map(C).join("")}</tr>`}).join("")+`<tr class="tot"><td colspan="2">TOTAL ${esc(q.name)} ( H.T )</td>${cs(s).map(C).join("")}</tr>`).join("");
const ct=[0,1,2,3].map(i=>N.reduce((a,x)=>ta(a+cs(x.s)[i]),0)),tvc=[0,1,2,3].map(i=>N.reduce((a,x)=>ta(a+D4(cs(x.s),x.q.tva)[1][i]),0));
const R3=["TOTAL GÉNÉRAL en H.T","T.V.A"+(same?" "+ms[0].tva+" %":""),"TOTAL GÉNÉRAL en T.T.C"].map((l,k)=>`<tr class="tot"><td colspan="2">${l}</td>${ct.map((v,i)=>C([v,tvc[i],ta(v+tvc[i])][k])).join("")}</tr>`).join("");
const Rw=(l,v,c)=>`<tr class="${c||""}"><td>${l}</td><td class="r">${v}</td></tr>`,anyRet=N.some(x=>x.s.ret),cau=sm(s=>s.cau),net=sm(s=>s.net);
const det=N.map(({q,s})=>`<tr><td>${esc(q.name)}</td>${[s.ht,s.tva,s.ttc,s.rt,s.pen,s.net].map(C).join("")}</tr>`).join(""),
dt=`<tr class="tot"><td>TOTAL</td>${[sm(s=>s.ht),sm(s=>s.tva),sm(s=>s.ttc),sm(s=>s.rt),sm(s=>s.pen),net].map(C).join("")}</tr>`;
const c1=`<div class="card sc">${hdr(p)}<b>RÉCAPITULATIVE GÉNÉRALE – DÉCOMPTE N° ${n}</b> (DA)<div style="font-size:12px;color:var(--mut)">Devis réunis : ${ms.map(q=>esc(q.name)).join(" · ")}</div><table style="margin-top:6px"><tr><th>N°</th><th>Désignation des ouvrages</th><th class="r">${mLbl(p)}</th><th class="r">Précédent</th><th class="r">Mois</th><th class="r">Cumul</th></tr>${rows}${R3}</table></div>`,
c2=`<div class="card sitp">${hdr(p)}<h3 style="margin:8px 0 4px">SITUATION GÉNÉRALE N° ${n}</h3>
<table style="width:100%;min-width:0"><tr><th>SITUATION ARRÊTÉE AU …</th><th class="r">MONTANT en DA</th></tr>${Rw("Montant des travaux cumulés ( H.T )",fp(sm(s=>s.cum)))}${Rw("TOTAL (1) ( H.T )",fp(sm(s=>s.T1)),"tot")}${Rw("Montant des travaux réalisés précédemment",fp(sm(s=>s.prev)))}${Rw("TOTAL (2) ( H.T )",fp(sm(s=>s.T2)),"tot")}${Rw("Montant brut de la situation TOTAL (3) = (1) − (2)",fp(sm(s=>s.br)),"tot")}${Rw("TOTAL (4) remboursements ( H.T )",fp(sm(s=>s.T4)),"tot")}${Rw("Montant HT de la situation (5) = (3) − (4)",fp(sm(s=>s.ht)),"tot")}${Rw("T.V.A (6)"+(same?" "+ms[0].tva+" %":""),fp(sm(s=>s.tva)))}${Rw("Montant de la situation en TTC (7) = (5) + (6)",fp(sm(s=>s.ttc)),"tot")}${anyRet?Rw("Retenue de garantie","− "+fp(sm(s=>s.rt))):""}${Rw("Pénalités de retard",fp(sm(s=>s.pen)))}${Rw("NET À PAYER ( en toutes taxes )",fp(net),"net")}</table>
${cau>0?`<div style="color:var(--mut);font-size:12px;margin-top:6px">Caution de garantie : ${fmt(cau)} DA</div>`:""}
<p>Le montant net à payer par la présente situation s’élève à la somme de ( en toutes taxes ) :<br><b>${lettres(net,0)}</b></p>
<b style="display:block;margin-top:10px">Détail par devis</b><table style="margin-top:6px"><tr><th>Devis</th><th class="r">Montant HT</th><th class="r">T.V.A</th><th class="r">TTC</th><th class="r">Retenue</th><th class="r">Pénalités</th><th class="r">Net à payer</th></tr>${det}${dt}</table>
<div style="margin-top:8px">Fait à …………… le ……………</div></div>`;
return selS(p,part=="s"?"Situation":"Décompte")+gnav(part)+(part=="s"?c2+`<div class="row np">${PB()}</div>`:`<div class="land">`+c1+`<div class="row np">${PB()}</div></div>`)}

/* ================================================================
   AFFICHAGE — table des pages (VW) et render()
   ================================================================ */
const VW={recapa:vRecA,recaps:vRecS,recapd:vRecD,recapg:vRecG,devis:vDevis,infos:vInfos,attachement:vAtt,decompte:vDec,situation:vSit,avenants:vAv,dgd:vDgd,paiement:vPaie};
function render(){const p=P();if(S.mode=="entreprise"&&!["projets","devis","attachement","infos","avent","paiement"].includes(S.tab))S.tab="projets";if(!VW[S.tab]&&S.tab!="projets"&&S.tab!="ouvrir")S.tab="projets";if(LT!==null&&S.tab!==LT){LA=false;LM="";LG=""}LT=S.tab;const lk=S.mode!="entreprise"&&licSt().k=="fin";
$("#pn").textContent=lk?"":p?(p.grp&&S.mode!="entreprise"?p.grp+" › ":"")+p.name:"";
$("#nav").style.display=S.mode=="entreprise"?"none":"";$("#nav").innerHTML=S.mode=="entreprise"?"":TABS.map(([k,i,l])=>`<button class="${S.tab==k||(k=="projets"&&(S.tab=="infos"||S.tab=="ouvrir"))?"on":""}" ${lk||(k!="projets"&&!p)?"disabled":""} onclick="go('${k}')"><span>${i}</span>${l}</button>`).join("");
{const dm=document.getElementById("demoTop");if(dm&&S.tab!="projets")dm.style.display="none"}
$("#v").innerHTML=(lk?licW(""):S.tab=="ouvrir"?vOuvrir():S.tab=="projets"||!p?vProj():VW[S.tab](p))+CPY;{const ap=document.getElementById("apropos");if(ap)ap.hidden=S.tab!="projets"}document.body.classList.toggle("wm",S.mode!="entreprise"&&licSt().wm);document.body.classList.toggle("noprt",S.mode=="entreprise")}

/* ================================================================
   LICENCE — carte d’état (essai / active), saisie du code d’activation, mention © en bas de page
   ================================================================ */
const CPY=`<div class="np np-prt" style="text-align:center;font-size:11px;color:var(--mut);margin:8px 0 14px">© 2026 Manseur BET · situation-dgd.com · Tous droits réservés</div>`;
let LA=false,LM="",LN="",LC="",LG="",LT=null;
const licDt=ms=>new Date(ms).toLocaleDateString("fr-FR");
const LWA="https://wa.me/213556751401?text="+encodeURIComponent("Bonjour, je souhaite recevoir un code pour situation-dgd.com.\nNom / cabinet : ");
function licCard(){const s=licSt(),wa=LWA;let h;
if(s.k=="actif")h=`✅ <b>Licence active</b> – ${esc(s.name)} · ${s.exp?"valable jusqu’au "+licDt(s.exp):"sans limite de durée"}`;
else if(s.k=="essai")h=`🕒 <b>Essai</b> : ${s.left} jour${s.left>1?"s":""}`;
else if(s.k=="none")h=`🔒 <b>Essai gratuit de 30 jours sur demande</b>`;
else h=`⚠️ <b>${s.k=="exp"?"Licence expirée":"Essai terminé"}</b>`;
const form=LA&&s.k!="actif"?`<div style="margin-top:8px;display:flex;flex-direction:column;gap:6px;text-align:left"><input id="ln" placeholder="Nom du titulaire (tel que communiqué)" value="${esc(LN)}"><input id="lc" placeholder="Code (XXX-XXXX-XXXX) ou lien d’activation" value="${esc(LC)}" autocapitalize="characters" autocomplete="off"><button class="pri" onclick="licAct()">Activer</button>${LM?`<span style="color:var(--bad);font-size:12px">${esc(LM)}</span>`:""}</div>`:"";
const btns=s.k=="actif"||ENT()?"":`<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">${s.k=="essai"?"":`<a class="btn" href="${wa}" target="_blank" rel="noopener" onclick="licCnt('demande-code','Demande de code d’essai')" style="display:flex;justify-content:center;width:100%;box-sizing:border-box;text-decoration:none;background:var(--ac);color:#fff;border-color:var(--ac);font-weight:700;font-size:18px;padding:16px">💬 Demander un code</a>`}<button onclick="licTg()">🔑 J’ai un code</button></div>`;
if(s.k=="none")return`<div class="card np" id="lic" style="text-align:center"><button class="pri" style="width:100%;font-size:18px;padding:16px;font-weight:700" onclick="licEssai()">🚀 Essayer · 30 jours gratuit</button><div style="height:8px"></div><button style="width:100%" onclick="licTg()">🔑 J’ai un code</button>${LG?`<div style="color:var(--bad);font-weight:700;margin-top:8px">${esc(LG)}</div>`:""}${form}</div>`;
return`<div class="card np" id="lic" style="font-size:13px;text-align:center">${h}${LG&&s.k!="actif"?`<div style="color:var(--bad);font-weight:700;margin-top:8px">${esc(LG)}</div>`:""}${btns}${form}</div>`}
/* barrière : refuse la création d’un projet, d’un devis ou la restauration tant qu’aucune licence n’est active */
function licGate(){if(S.mode=="entreprise"||["actif","essai"].includes(licSt().k))return true;LA=false;LM="";LG="🔒 Code requis.";go();setTimeout(()=>{const e=document.getElementById("lic");if(e)e.scrollIntoView({block:"center"})},60);return false}
/* événement GoatCounter : si le compteur n'est pas encore chargé (activation par lien dès l'ouverture), on réessaie pendant quelques secondes */
function licCnt(p,t){if(/\/TEST(\/|$)/.test(location.pathname))return;try{gtag("event",String(p).replace(/-/g,"_"),{event_title:t})}catch(e){}const go1=()=>{try{goatcounter.count({path:p,title:t,event:true})}catch(e){}};
if(window.goatcounter&&goatcounter.count){go1();return}let n=0;const iv=setInterval(()=>{if(window.goatcounter&&goatcounter.count){clearInterval(iv);go1()}else if(++n>40)clearInterval(iv)},250)}
function licEssai(){if(!LIC.ts){LIC.ts=Date.now();licSave();licCnt("essai-demarre","Essai démarré")}LG="";go("projets")}
/* export Excel : code obligatoire — fenêtre avec seulement « Demander un code » et « J’ai un code » ; après activation, l’export part tout seul */
function xmClose(){const d=document.getElementById("xm");if(d)d.remove()}
function xmShow(id){xmClose();const d=document.createElement("div");d.id="xm";d.className="np";d.dataset.id=id;d.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:10000;display:flex;align-items:center;justify-content:center;padding:20px";
d.innerHTML=`<div style="background:#fff;color:#111;border-radius:14px;padding:18px;width:100%;max-width:360px;display:flex;flex-direction:column;gap:10px;position:relative"><button onclick="xmClose()" style="position:absolute;top:2px;right:2px;border:0;background:none;font-size:20px;padding:8px 12px">✕</button><a class="btn" href="${LWA}" target="_blank" rel="noopener" onclick="licCnt('demande-code','Demande de code')" style="display:flex;justify-content:center;box-sizing:border-box;text-decoration:none;background:var(--ac);color:#fff;border-color:var(--ac);font-weight:700;font-size:18px;padding:16px;margin-top:18px">💬 Demander un code</a><button onclick="xmTg()">🔑 J’ai un code</button><div id="xmf"></div></div>`;
d.addEventListener("click",e=>{if(e.target===d)xmClose()});document.body.appendChild(d)}
function xmTg(){const f=document.getElementById("xmf");if(!f)return;f.innerHTML=`<div style="display:flex;flex-direction:column;gap:6px"><input id="xn" placeholder="Nom"><input id="xc" placeholder="Code ou lien" autocapitalize="characters" autocomplete="off"><button class="pri" onclick="xmAct()">Activer</button><span id="xmm" style="color:var(--bad);font-size:12px"></span></div>`;document.getElementById("xn").focus()}
function xmAct(){let n=document.getElementById("xn").value,c=document.getElementById("xc").value;const q=licParse(c);if(q.n&&q.c){n=q.n;c=q.c}const m=licTry(n,c);if(m){document.getElementById("xmm").textContent=m;return}const id=document.getElementById("xm").dataset.id;xmClose();go();dosGo(id)}
function licTg(){LA=!LA;LM="";LG="";go()}
function licTry(n,c){const v=licCheck(n,c);if(!v)return"Nom ou code incorrect. Saisissez le nom exactement comme il vous a été communiqué.";if(v.exp&&Date.now()>v.exp+LIC_DAY)return"Ce code a expiré le "+licDt(v.exp)+".";LIC.name=String(n).trim();LIC.code=String(c).trim();licSave();licCnt("activation-licence","Activation de licence");LG="";return""}
function licAct(){LN=$("#ln").value;LC=$("#lc").value;const q=licParse(LC);if(q.n&&q.c){LN=q.n;LC=q.c}LM=licTry(LN,LC);if(!LM){LA=false;LN=LC=""}go()}
/* lit un message WhatsApp collé en entier (lignes « Titulaire : … » et « Code : … ») ou un lien d’activation (#act=nom~code) */
function licParse(t){t=String(t||"");let n="",c="";const m=t.match(/#act=([^\s~]+)~([A-Za-z0-9\-]+)/);
if(m){try{n=decodeURIComponent(m[1])}catch(e){n=m[1]}c=m[2]}
else{const a=t.match(/Titulaire\s*:\s*(.+)/i),b=t.match(/\bCode\s*:\s*([A-Za-z0-9][A-Za-z0-9\- ]{8,14}[A-Za-z0-9])/);if(a)n=a[1].trim();if(b)c=b[1].trim()}return{n,c}}
/* lien d’activation : https://…/#act=nom~code → active sans rien copier ni saisir */
function licLien(){if(!/^#act=/.test(location.hash))return false;const p=licParse(location.hash);try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
S.tab="projets";if(!p.n||!p.c)LM="Lien d’activation incomplet : demandez-en un nouveau.";else LM=licTry(p.n,p.c);LA=!!LM;return true}
licLien();addEventListener("hashchange",()=>{if(licLien())go()});


/* ================================================================
   MODE ENTREPRISE — « Envoyer » → WhatsApp de l'entrepreneur (dossier à préparer) ; l'architecte corrige sur la page imprimée, puis renvoie le OK → « Mon dossier » (Excel)
   Imprimer reste disponible seulement sur l'attachement (à faire signer avec le maître d'œuvre).
   ================================================================ */
const WAN="213556751401";
/* DOSSIER_AUTO=true : « Envoyer » télécharge le dossier tout de suite (sans OK) ; false : il faut le lien d'OK de l'architecte. DOSSIER_NOTIF=true : WhatsApp s'ouvre ensuite avec le message pour vous prévenir. */
const DOSSIER_AUTO=true,DOSSIER_NOTIF=false;let DM="";
const ENT=()=>S.mode=="entreprise";
function envBtn(p){return`<button class="pri" onclick="finSend(${p.id})">📤 Envoyer</button>${p.sent?`<span style="font-size:13px;align-self:center">✅ Envoyé · dossier sous 24 h</span>`:""}`}
function PB(c){if(!ENT())return`<button${c?` class="${c}"`:""} onclick="fin('print')">🖨️ Imprimer</button>`;const p=P();return entSend(p)}
const maxVal=p=>Math.max(0,...Object.keys(p.val||{}).filter(k=>p.val[k]).map(Number));
const entSend=p=>ENT()&&maxVal(p)>(p.ds||0)?envBtn(p):"";
const entNext=p=>ENT()&&p.items.length&&!(typeof CAND!=="undefined"&&CAND.length)?`<div class="card np"><div class="row" style="gap:10px;flex-wrap:nowrap">${!p.hid&&!p.dn&&!p.sent&&!maxVal(p)?`<button style="flex:1;font-size:18px;padding:14px" onclick="entAnnuler()">Annuler</button>`:""}<button class="pri" style="flex:2;font-size:18px;padding:14px" onclick="go('attachement')">Continuer</button></div></div>`:"";
const ENT_KEYS=["ent","adr","rc","nif","nis","art","rib","bq","tva"];
const dosRef=p=>p.id+"-"+((p.dn||0)+1);
/* accueil Entreprise : « Importer devis » (aucun projet), « Mon projet » (en cours) ou, après un dossier livré, « Attachement suivant » (le projet et son cumul restent cachés dans l'appareil) */
function entHome(){const p=S.projects[0];if(p&&S.avPrev!=null&&!S.av)avDrop(p);const m=DM?`<p style="color:#070;font-weight:700;margin:0">${esc(DM)}</p>`:"",bm=S.bm&&!/^✅/.test(S.bm)?`<p class="bad" style="margin:0">${esc(S.bm)}</p>`:"";let h;
const imp=(t,c)=>`<label class="btn${c?" pri":""}" style="font-size:18px;padding:16px;display:block">${t}<input type="file" accept=".xlsx,.xls,.csv" style="display:none" onchange="entImp(this)"></label>`;
if(S.nd&&p&&p.hid)h=`<p style="margin:0;font-weight:700">⚠️ Remplacer le projet actuel ?</p>`+imp("📄 Importer un devis",1)+`<button style="padding:8px" onclick="ndCancel()">✕ Annuler</button>`;
else if(p&&p.hid&&S.av)h=avChoice(p);
else if(p&&p.hid&&p.clos)h=`<button class="pri" style="font-size:18px;padding:16px" onclick="ndAsk()">📄 Nouveau projet</button>`;
else if(p&&p.hid){const more=!finAtt(p)&&(p.sit<4||!(p.val&&p.val[p.sit]));h=avPend(p)+(more?`<button class="pri" style="font-size:18px;padding:16px" onclick="entSuite()">➕ Attachement suivant</button>`:"")+avBtn(p)+(`<button${!more?` class="pri"`:""} style="font-size:18px;padding:16px" onclick="ndAsk()">📄 Nouveau projet</button>`)}
else if(!p||!p.items.length)h=licSt().k=="none"?`<button disabled style="font-size:18px;padding:16px;opacity:.45">📄 Importer le devis Excel</button>`:imp("📄 Importer le devis Excel",1);
else h=`<button class="pri" style="font-size:18px;padding:16px" onclick="opn(${p.id})">📁 Mon projet</button>${p.sent?`<p style="margin:0;font-size:13px">✅ Envoyé · dossier sous 24 h</p>`:""}`;
return`<div class="card" style="text-align:center"><div style="font-size:42px">🏗️</div><div style="display:flex;flex-direction:column;gap:12px;margin-top:14px">${m}${h}</div>${bm}</div>`}
/* import du devis : le projet se crée tout seul (le projet précédent, déjà livré, est remplacé), avec les informations d'entreprise déjà saisies */
function entImp(inp){if(!inp.files||!inp.files[0])return;DM="";S.bm="";S.nd=false;let p=S.projects[0];
if(!p||p.hid){S.projects=[];p=mk("Mon projet");p.id=Date.now()+Math.floor(Math.random()*1000);ENT_KEYS.forEach(k=>{if(S.entInfo&&S.entInfo[k]!=null&&S.entInfo[k]!=="")p[k]=S.entInfo[k]});licCnt("projet-cree","Projet créé");S.entUsed=true;S.projects.push(p)}
S.cur=p.id;S.tab="devis";imp(inp)}
/* « Attachement suivant » : le projet livré reprend là où il en était, avec son cumul */
function ndAsk(){S.nd=true;go()}
function ndCancel(){S.nd=false;go()}
function entSuite(){S.nd=false;const p=S.projects[0];if(!p||!p.hid||finAtt(p))return;p.hid=false;if(p.val&&p.val[p.sit]&&p.sit<4)p.sit++;S.cur=p.id;DM="";save();go("attachement")}
function dosSend(id){const p=S.projects.find(x=>x.id==id);if(!p)return;let ht=0;try{ht=calc(p).mi}catch(e){}const att=Array.from({length:Math.max(0,maxVal(p)-(p.ds||0))},(_,i)=>(p.ds||0)+1+i).join(", ");
const m=(DOSSIER_AUTO?"Dossier téléchargé":"Dossier à préparer")+" – situation-dgd.com\nEntrepreneur : "+(p.ent||"—")+"\nProjet : "+p.name+"\nDossier : "+((p.dn||0)+1)+(att?"\nAttachements : "+att:"")+(p.avReq?"\nAvenant : "+avS(p.avReq,isClot(p,p.avReq))+(cpL(p,p.avReq).length?"\nTravaux complémentaires : "+cpL(p,p.avReq).length+" article(s) · HT "+fmt(cpT(p,p.avReq))+" DA":""):"")+"\nDevis HT : "+fmt(ht)+" DA\nRéf : "+dosRef(p);
if(DOSSIER_AUTO){if(ENT()&&!["essai","actif"].includes(licSt().k)){p.sent=Date.now();S.payP=p.id;S.payMsg=m.replace("Dossier téléchargé","Demande de paiement");save();go("paiement");return}dosDirect(p,m);return}
p.sent=Date.now();save();licCnt("envoi-dossier","Envoi du dossier");DM="";
const a=document.createElement("a");a.href="https://wa.me/"+WAN+"?text="+encodeURIComponent(m);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();go()}
/* Envoyer sans OK : l'Excel se télécharge tout de suite (dans le geste de l'utilisateur), le dossier est compté, puis WhatsApp s'ouvre pour prévenir l'architecte */
function dosDirect(p,m){const k=(p.dn||0)+1,kind=p.avReq?"full":"att";licCnt("envoi-dossier","Envoi du dossier");licCnt("dossier-telecharge","Dossier téléchargé");
p.dos={t:Date.now(),k};S.cur=p.id;DM="";
try{exportX(p.id,true,kind=="att"?"att":undefined)}catch(e){delete p.dos;DM="Téléchargement impossible : réessayez.";save();go("projets");return}
p.dk=kind;dosWipe(p,k);
if(DOSSIER_NOTIF)setTimeout(()=>{const a=document.createElement("a");a.href="https://wa.me/"+WAN+"?text="+encodeURIComponent(m);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()},900);
go("projets")}
/* dossier livré : l'écran redevient vide, le projet reste caché ; l'OK de ce dossier ne sert plus ensuite */
function dosWipe(p,k){delete p.dos;p.hid=true;p.dn=k;p.ds=maxVal(p);if(p.avReq){if(isClot(p,p.avReq))p.clos=true;else p.avs=p.avReq;delete p.avReq}p.sent=0;S.entInfo={};ENT_KEYS.forEach(x=>S.entInfo[x]=p[x]);S.cur=null;S.tab="projets";S.bm="";DM="✅ Dossier téléchargé.";save()}
function dosAuto(id,k){setTimeout(()=>{const p=S.projects.find(x=>x.id==id);if(!p||!p.dos)return;p.dos.k=k;save();licCnt("dossier-telecharge","Dossier téléchargé");const again=k===(p.dn||0)&&p.hid,kind=again?(p.dk||"full"):(p.avReq?"full":"att");try{exportX(id,true,kind=="att"?"att":undefined)}catch(e){delete p.dos;DM="Téléchargement impossible : touchez « Pas reçu ? » ou écrivez-nous.";go();return}setTimeout(()=>{if(!again)p.dk=kind;dosWipe(p,k);go("projets")},1500)},700)}
/* après l'activation du code : télécharge, puis cache le projet si c'était un dossier en attente */
function dosGo(id){const p=S.projects.find(x=>x.id==id);exportX(id);if(p&&p.dos){const k=p.dos.k;setTimeout(()=>{dosWipe(p,k);go("projets")},1500)}}
function dosRe(){const p=S.projects[0];if(!p||!p.hid)return;p.dos={t:Date.now()};S.cur=p.id;DM="";save();dosAuto(p.id,p.dn||0)}
/* lien d'OK : https://…/#dossier=PROJET-N°~CODE → télécharge ce dossier-là seulement ; un OK déjà utilisé est refusé */
function dosLien(){const m=location.hash.match(/^#dossier=(\d+)(?:-(\d+))?~([A-Za-z0-9\-]+)/);if(!m)return false;try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
S.tab="projets";DM="";S.bm="";
if(!ENT()){S.bm="Lien pour le mode Entreprise.";return true}
const p=S.projects.find(x=>String(x.id)===m[1]);const k=m[2]?+m[2]:(p?(p.hid?(p.dn||0):(p.dn||0)+1):0),R=m[1]+"-"+k;
if(!p)S.bm="Projet introuvable sur cet appareil.";
else if(!dosCheck(R,m[3]))S.bm="Lien incorrect.";
else if(k===(p.dn||0)+1&&(!p.hid||p.avReq)){p.dos={t:Date.now()};S.cur=p.id;save();licCnt("dossier-ok","Dossier prêt");DM="⏳ Téléchargement…";dosAuto(p.id,k)}
else if(k===p.dn&&p.hid){p.dos={t:Date.now()};S.cur=p.id;save();DM="⏳ Téléchargement…";dosAuto(p.id,k)}
else S.bm=k<(p.dn||0)+1?"Lien déjà utilisé.":"Lien incorrect.";
return true}
if(dosLien())go();addEventListener("hashchange",()=>{if(dosLien())go()});
/* ===== Demander un avenant (Entreprise) : n°01, n°02… ou de clôture ; même chemin qu'un attachement (Envoyer → OK → téléchargement) ===== */
function avS(n,c){return c?"de clôture":"n°"+String(n).padStart(2,"0")}function avL(n,c){return"Avenant "+avS(n,c)}
function avBtn(p){return!p.clos&&!p.avReq?`<button style="font-size:18px;padding:16px" onclick="avOpen()">📑 Demander un avenant</button>`:""}
function avPend(p){return p.avReq?`<p style="margin:0;font-size:13px">✅ ${avL(p.avReq,isClot(p,p.avReq))} · envoyé · dossier sous 24 h</p><div class="row" style="justify-content:center"><button style="font-size:13px;padding:8px" onclick="dosSend(${p.id})">📤 Renvoyer</button><button style="font-size:13px;padding:8px" onclick="avCancelReq(${p.id})">✕ Annuler la demande</button></div>`:""}
function avChoice(p){const k=(p.avs||0)+1;return(k<=4?`<button class="pri" style="font-size:18px;padding:16px" onclick="avAsk(${p.id},${k})">${avL(k)}</button>`:"")+`<button${k>4?` class="pri"`:""} style="font-size:18px;padding:16px" onclick="avAsk(${p.id},5)">${avL(5,true)}</button><button style="padding:8px" onclick="avCancel()">✕ Annuler</button>`}
function avOpen(){const p=P()||S.projects[0];if(finAtt(p))return;S.av=true;S.nd=false;go()}
function avCancel(){S.av=false;go()}
function avAsk(id,n){const p=S.projects.find(x=>x.id==id);if(!p||p.clos||finAtt(p))return;S.av=false;S.avPrev=p.avn||1;p.avn=n;S.cur=p.id;S.msg="";CM=false;CAND=[];S.tab="avent";if(S.mode=="entreprise"&&isClot(p,n)){avSend(p.id);return}go()}
function avCancelReq(id){const p=S.projects.find(x=>x.id==id);if(!p)return;const n=p.avReq;if(n)unfreezeAv(p,n);delete p.avReq;if(n&&p.cp)delete p.cp[n];p.sent=0;save();go()}
/* écran de l'avenant (Entreprise) : import facultatif du devis des travaux complémentaires (même import que le mode Bureau), sans modification possible */
function cpBlock(p,n,title){return bandVerr(p)+cpBlock0(p,n,title)}function cpBlock0(p,n,title){const cc=cpL(p,n),CT=cpT(p,n),LK=dgdOk(p),ro=!!(p.cpImp&&p.cpImp[n])||LK;
const rows=cc.map((c,i)=>cpH(cc,i,7)+(ro?`<tr><td class="s1">${esc(c.n||"")}</td><td class="ds s2"><div class="dz">${esc(c.d)}</div></td><td>${esc(c.u)}</td>${Q(c,c.q)}<td class="r">${fmt(c.pu)}</td><td class="r">${fmt(cpM(c))}</td><td></td></tr>`:`<tr><td><input value="${esc(c.n||"")}" style="min-width:64px" onchange="cpS(${i},'n',this.value)"></td><td class="d"><input value="${esc(c.d)}" onchange="cpS(${i},'d',this.value)"></td><td><input value="${esc(c.u)}" style="min-width:48px" onchange="cpS(${i},'u',this.value)"></td><td><input type="number" step="any" value="${qv(c,c.q)}" onchange="cpS(${i},'q',+this.value)"></td><td><input type="number" step="any" value="${ta(c.pu).toFixed(2)}" onchange="cpS(${i},'pu',+this.value)"></td><td class="r">${fmt(cpM(c))}</td><td><button onclick="cpD(${i})">×</button></td></tr>`)).join("");
const top=ro?`<div class="row" style="margin:8px 0"><span style="font-size:12px;color:var(--mut)">${LK?"DGD validé : non modifiable.":"Devis complémentaire importé : non modifiable."}</span>${LK?"":"<button onclick=\"cpUnlock()\">↺ Supprimer l'import</button>"}</div>`:`<div class="row" style="margin:8px 0;align-items:center">${IMPORT_FILE_ON?`<label class="btn pri">📄 Importer devis complémentaires<input type="file" accept=".xlsx,.xls,.csv" style="display:none" onchange="imp(this,1)"></label>`:""}<span style="font-size:12px;color:var(--mut)">ou saisie manuelle ci-dessous</span></div>`;
return`<div class="card np np-prt"><b>${title}</b>${top}${S.msg?`<p class="${/^\d/.test(S.msg)?"":"bad"}" style="font-weight:600">${esc(S.msg)}</p>`:""}<div class="sc"><table><tr><th class="s1">Code</th><th class="s2">Désignation</th><th>U</th><th>Quantité</th><th>P-U</th><th class="r">Montant</th><th></th></tr>${rows}<tr class="tot"><td colspan="5">Total HT (DA)</td><td class="r">${fmt(CT)}</td><td></td></tr></table></div>${ro?"":`<div style="margin-top:8px"><button onclick="cpA()">+ Ligne</button></div>`}</div>`}
function clotCard(p){calc(p);const avN=Math.max(0,...[1,2,3,4].filter(k=>p.items.some(it=>(it.av||[])[k-1])||(p.cp&&p.cp[k]&&p.cp[k].length)));const AL=avN?"Avenant n°"+avN:"Avenant";const T=[0,0,0,0];const ks=Object.keys(p.cp||{}).filter(k=>+k<=5&&!(p.dgdv&&p.dgdv[k])).sort((a,b)=>a-b);const cpc=ks.flatMap(k=>(p.cp[k]||[]).map(c=>c));
const rows=p.items.map(it=>{const t=x=>tz(it,x);const rq=it.tot,nd=rq;if(!nd&&!rq)return "";const a=Mt(it,nd),b=Mt(it,rq),v=[a,b,Math.max(ta(b-a),0),Math.max(ta(a-b),0)];v.forEach((x,j)=>T[j]=ta(T[j]+x));
return`<tr><td class="s1">${esc(it.n||"")}</td><td class="ds s2"><div class="dz">${esc(it.d)}</div></td><td>${esc(it.u)}</td>${Q(it,nd)}${Q(it,rq)}${Q(it,Math.max(t(rq-nd),0))}${Q(it,Math.max(t(nd-rq),0))}<td class="r">${fmt(it.pu)}</td>${v.map(x=>`<td class="r">${fp(x)}</td>`).join("")}</tr>`}).join("");
const crows=cpc.map(c=>{const v=[cpM(c),cpM(c),0,0];v.forEach((x,j)=>T[j]=ta(T[j]+x));return`<tr><td class="s1">${esc(c.n||"")}</td><td class="ds s2"><div class="dz">${esc(c.d)}</div></td><td>${esc(c.u)}</td>${Q(c,c.q)}${Q(c,c.q)}${Q(c,0)}${Q(c,0)}<td class="r">${fmt(c.pu)}</td>${v.map(x=>`<td class="r">${fp(x)}</td>`).join("")}</tr>`}).join("");
const g=G4(T,p.tva),FF=(l,a)=>`<tr class="tot"><td colspan="8">${l}</td>${a.map((x,j)=>`<td class="r">${fp(x)}</td>`).join("")}</tr>`;
return`<div class="land"><div class="card sc pgb">${hdr(p)}<b>AVENANT DE CLÔTURE</b>${Math.abs(T[2])>1e-9||Math.abs(T[3])>1e-9?'<div class="bad np-prt">⚠️ Supplémentaire ou moins-value non nul : à vérifier.</div>':'<div class="np-prt">✅ 0,00 en supplémentaire et en moins-value.</div>'}<table style="margin-top:6px"><tr><th class="s1">N°</th><th class="s2">Désignation</th><th>U</th><th class="r">Marché + ${AL}</th><th class="r">Réalisé</th><th class="r">Plus-value</th><th class="r">Moins-value</th><th class="r">P.U.</th><th class="r">Marché + ${AL}</th><th class="r">Montant réalisé</th><th class="r">Montant plus-value</th><th class="r">Montant moins-value</th></tr>${rows}${crows}${FF("TOTAL EN HT",T)}${FF("TVA "+p.tva+" %",g[1])}${FF("TOTAL EN TTC",g[2])}</table></div></div>`}
function vAvEnt(p){const n=p.avn||1;const bar=`<div class="card np"><div class="row" style="gap:10px;flex-wrap:nowrap"><button style="flex:1;font-size:18px;padding:14px" onclick="avDraftCancel(${p.id})">Annuler</button>${CAND.length?"":`<button class="pri" style="flex:2;font-size:18px;padding:14px" onclick="avSend(${p.id})">${isClot(p,n)?"📥 Télécharger":"📤 Envoyer"}</button>`}</div></div>`;if(isClot(p,n))return clotCard(p)+bar;return(CM?chkBox():"")+cpBlock(p,n,avL(n)+" – Travaux complémentaires (facultatif)")+bar}
VW.avent=vAvEnt;
function avSend(id){const p=S.projects.find(x=>x.id==id);if(!p||p.clos||finAtt(p)||(typeof CAND!=="undefined"&&CAND.length))return;const n=p.avn||1;p.avReq=n;p.done=true;S.msg="";S.avPrev=null;S.av=false;S.tab="projets";licCnt("avenant-demande","Demande d'avenant");save();const fz=!dgdOk(p);if(fz){freezeAv(p,n);closeIfZero(p,n);save()}dosSend(id);if(fz)go()}
function avDrop(p){const n=p.avn||1;if(p.cp&&p.cp[n]&&!p.avReq&&n>(p.avs||0))delete p.cp[n];p.avn=S.avPrev||1;S.avPrev=null;CM=false;CAND=[];S.msg=""}
function avDraftCancel(id){const p=S.projects.find(x=>x.id==id);if(p)avDrop(p);S.av=false;S.tab="projets";save();go("projets")}
/* Annuler : efface le devis qui vient d'être importé (avant tout attachement validé) et revient à « Importer devis » */
function entAnnuler(){const p=S.projects[0];if(!p||p.hid||p.dn||p.sent||maxVal(p))return;S.projects=[];S.cur=null;S.entUsed=false;CAND=[];S.msg="";S.nd=false;S.av=false;DM="";S.bm="";S.tab="projets";save();go("projets")}
(()=>{const st=document.createElement("style");st.textContent='@media print{body.noprt>*{display:none!important}body.noprt::before{content:"Impression : après envoi du dossier";display:block;text-align:center;font-size:18px;padding:40px}}';document.head.appendChild(st)})();

/* ===== Écran de paiement (Entreprise) : après chaque envoi, avant tout téléchargement ===== */
function vPaie(){const p=S.projects.find(x=>x.id==S.payP);const F=typeof FORMULES!="undefined"?FORMULES:[];if(!p)return`<div class="card"><button class="pri" onclick="payDone()">← Accueil</button></div>`;
const btn=(st)=>`display:block;width:100%;background:${st};color:#fff;border:0;border-radius:12px;padding:14px;font-size:16px;font-weight:700;margin-top:8px`;
const rows=F.map((f,i)=>{const hi=f.populaire;return`<div style="background:#fff;color:#1b2430;border:${hi?"2px solid #ccff00":"1px solid #d9dee6"};border-radius:14px;padding:10px 8px;min-width:0;text-align:left"><div style="display:flex;justify-content:space-between;align-items:center;gap:4px">${hi?'<span style="background:#ccff00;color:#1b2430;font-size:9px;font-weight:700;padding:2px 5px;border-radius:999px">POPULAIRE</span>':"<span></span>"}</div><div style="font-size:14px;font-weight:700;margin-top:4px">${esc(f.nom)}</div><div style="font-size:19px;font-weight:800;margin-top:4px">${fmt(f.prix)}</div><div style="font-size:10px;color:#5b6675">DA / ${esc(f.unite)}</div><div style="border-top:1px solid #d9dee6;margin:8px 0"></div>${f.inclus.map(x=>`<div style="font-size:11px;line-height:1.35;margin:4px 0">✓ ${esc(x)}</div>`).join("")}<div style="font-size:10px;color:#5b6675;margin-top:6px">${esc(f.regle)}</div><button style="width:100%;margin-top:8px;padding:8px 4px;border-radius:10px;border:${hi?"0":"1px solid #1b2430"};background:${hi?"#ccff00":"#fff"};color:#1b2430;font-size:12px;font-weight:700" onclick="payF(${i})">Choisir</button></div>`}).join("");
return`<div class="card" style="text-align:center"><b>Paiement du dossier</b><div style="font-size:13px;margin:6px 0">${esc(p.name)} · dossier ${(p.dn||0)+1}</div><div style="font-size:14px;margin:8px 0 12px">Choisissez la formule, payez, puis envoyez le reçu sur WhatsApp. Le lien de téléchargement vous sera envoyé après paiement.</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:4px 0 12px">${rows}</div><button style="${btn("#2e7d32")}" onclick="payCode()">🔑 J'ai un code</button><div style="height:8px"></div><button style="width:100%" onclick="payDone()">← Retour à l'accueil</button></div>`}
function payF(i){const f=(typeof FORMULES!="undefined"?FORMULES:[])[i];if(!f)return;const t=(S.payMsg||"")+"\nFormule : "+f.nom+" · "+fmt(f.prix)+" DA ("+f.regle.toLowerCase()+")";const a=document.createElement("a");a.href="https://wa.me/"+WAN+"?text="+encodeURIComponent(t);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}
function payCode(){const v=prompt("Collez le lien d'OK reçu par WhatsApp :");if(!v)return;const k=v.indexOf("#dossier=");if(k<0){S.msg="Lien incorrect.";go();return}location.hash=v.slice(k);if(dosLien()){S.payP=null;S.payMsg="";go()}else{S.msg="Lien incorrect.";go()}}
function payWA(){const a=document.createElement("a");a.href="https://wa.me/"+WAN+"?text="+encodeURIComponent(S.payMsg||"");a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove()}
function payDone(){S.payP=null;S.payMsg="";go("projets")}
