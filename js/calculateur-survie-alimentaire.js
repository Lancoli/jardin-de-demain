/* =========================================================
   Données
   ========================================================= */
// values per 100 g (or 100 ml): kcal, protein, fat, carbs, fibre, water
const foods={
"FARINE_T55":{name:"Farine T55",emo:"🌾",unit:"g",price:1.20,unitWeight:1000,kcal:350,p:10,f:1.5,c:72,fib:3,w:13,storage:365},
"EAU":{name:"Eau potable",emo:"💧",unit:"ml",price:0.05,unitWeight:10000,kcal:0,p:0,f:0,c:0,fib:0,w:100,storage:3650,raw:[250,"Boire un verre"]},
"SEL":{name:"Sel",emo:"🧂",unit:"g",price:0.60,unitWeight:500,kcal:0,p:0,f:0,c:0,fib:0,w:0,storage:1825},
"LEVURE":{name:"Levure boulangère",emo:"🫧",unit:"g",price:0.60,unitWeight:42,kcal:105,p:8,f:1.5,c:18,fib:7,w:70,storage:30},
"LAIT":{name:"Lait entier",emo:"🥛",unit:"ml",price:1.10,unitWeight:1000,kcal:62,p:3.2,f:3.5,c:4.8,fib:0,w:88,storage:14,raw:[250,"Boire un verre"]},
"LENTILLES":{name:"Lentilles sèches",emo:"🫘",unit:"g",price:2.50,unitWeight:500,kcal:350,p:25,f:1.5,c:60,fib:11,w:10,storage:730},
"RIZ":{name:"Riz long",emo:"🍚",unit:"g",price:1.90,unitWeight:1000,kcal:355,p:7,f:0.8,c:78,fib:1.5,w:12,storage:730},
"OEUFS":{name:"Œufs (×6)",emo:"🥚",unit:"g",price:2.10,unitWeight:330,kcal:143,p:12.5,f:10,c:0.7,fib:0,w:76,storage:28},
"HUILE":{name:"Huile d'olive",emo:"🫒",unit:"ml",price:4.50,unitWeight:500,kcal:884,p:0,f:100,c:0,fib:0,w:0,storage:540},
"CAROTTES":{name:"Carottes",emo:"🥕",unit:"g",price:1.50,unitWeight:1000,kcal:36,p:0.8,f:0.3,c:6.7,fib:2.7,w:88,storage:21,raw:[100,"Croquer"]},
"POMMES":{name:"Pommes",emo:"🍎",unit:"g",price:2.40,unitWeight:1000,kcal:53,p:0.3,f:0.2,c:11.6,fib:2.4,w:85,storage:30,raw:[150,"Manger"]},
"AVOINE":{name:"Flocons d'avoine",emo:"🥣",unit:"g",price:1.30,unitWeight:500,kcal:370,p:13,f:7,c:59,fib:10,w:10,storage:365}
};
const recipes={
"PAIN":{name:"Pain simple",emo:"🍞",cat:"Boulangerie",inputs:[["FARINE_T55",1000],["EAU",600],["SEL",20],["LEVURE",10]],yield:1450,portions:8,time:150,energy:1.2,storage:3,
  steps:["Délayer la levure dans l'eau tiède.","Mélanger farine et sel, verser l'eau, pétrir 10 min.","Laisser lever 1 h 30 sous un linge.","Façonner, inciser, cuire 35 min à 230 °C."]},
"PAIN_LAIT":{name:"Pain au lait",emo:"🥖",cat:"Boulangerie",inputs:[["FARINE_T55",500],["LAIT",250],["LEVURE",8]],yield:700,portions:5,time:180,energy:1.5,storage:3,
  steps:["Tiédir le lait et y dissoudre la levure.","Incorporer la farine, pétrir jusqu'à pâte lisse.","Laisser lever 2 h, façonner 5 pains.","Cuire 20 min à 180 °C."]},
"LENTILLES_CUITES":{name:"Lentilles cuites",emo:"🍲",cat:"Légumineuses",inputs:[["LENTILLES",500],["EAU",1200],["SEL",10]],yield:1400,portions:4,time:45,energy:.8,storage:4,
  steps:["Rincer les lentilles.","Couvrir d'eau froide, porter à ébullition.","Cuire 30 min à frémissement.","Saler en fin de cuisson."]},
"MUJADDARA":{name:"Riz aux lentilles",emo:"🍛",cat:"Plat complet",inputs:[["RIZ",300],["LENTILLES",250],["EAU",1100],["HUILE",30],["SEL",8]],yield:1350,portions:4,time:50,energy:.9,storage:4,
  steps:["Précuire les lentilles 15 min dans l'eau.","Ajouter le riz et le sel, couvrir.","Cuire 18 min à feu doux, sans remuer.","Arroser d'huile d'olive, laisser reposer 5 min."]},
"OMELETTE":{name:"Omelette",emo:"🍳",cat:"Œufs",inputs:[["OEUFS",165],["HUILE",10],["SEL",2]],yield:165,portions:1,time:10,energy:.15,storage:1,
  steps:["Battre 3 œufs avec le sel.","Chauffer l'huile dans la poêle.","Verser, ramener les bords vers le centre.","Plier quand le dessus est encore baveux."]},
"SOUPE":{name:"Soupe de carottes",emo:"🥣",cat:"Légumes",inputs:[["CAROTTES",600],["EAU",800],["HUILE",20],["SEL",6]],yield:1300,portions:4,time:35,energy:.6,storage:4,
  steps:["Éplucher et couper les carottes en rondelles.","Faire revenir 3 min dans l'huile.","Mouiller à l'eau, saler, cuire 25 min.","Mixer finement."]},
"PORRIDGE":{name:"Porridge aux pommes",emo:"🥛",cat:"Petit-déjeuner",inputs:[["AVOINE",160],["LAIT",600],["POMMES",300]],yield:1000,portions:2,time:12,energy:.2,storage:2,
  steps:["Couper les pommes en dés.","Chauffer le lait avec les flocons.","Cuire 5 min en remuant.","Ajouter les pommes, servir tiède."]},
"SALADE":{name:"Salade carotte-pomme",emo:"🥗",cat:"Cru",inputs:[["CAROTTES",300],["POMMES",300],["HUILE",20]],yield:620,portions:2,time:15,energy:0,storage:2,
  steps:["Râper les carottes et les pommes.","Assaisonner d'huile d'olive.","Mélanger et servir frais."]}
};
const PROFILES={
  sedentaire:{label:"Sédentaire",k:.9,hint:"Besoins réduits (≈ 1 980 kcal)"},
  actif:{label:"Actif",k:1,hint:"Besoins standards (2 200 kcal)"},
  sportif:{label:"Sportif",k:1.25,hint:"Besoins élevés (2 750 kcal)"}
};
const NEEDS={kcal:2200,p:55,f:65,c:275,fib:30,w:2000};
const NUTS=["kcal","p","f","c","fib","w"];
// part: area of the 3D model coloured by the gauge; anchor: where the line attaches
const GAUGES=[
 {id:"c",name:"Glucides",organ:"Cerveau",unit:"g",icon:"i-wheat",part:0,anchor:[-.03,1.7,.1],side:"l"},
 {id:"kcal",name:"Énergie",organ:"Estomac",unit:"kcal",icon:"i-flame",part:2,anchor:[-.06,1.1,.1],side:"l"},
 {id:"w",name:"Hydratation",organ:"Circulation",unit:"ml",icon:"i-drop",part:5,anchor:[-.1,.52,.05],side:"l"},
 {id:"f",name:"Lipides",organ:"Cœur",unit:"g",icon:"i-oil",part:1,anchor:[.07,1.34,.11],side:"r"},
 {id:"p",name:"Protéines",organ:"Muscles",unit:"g",icon:"i-muscle",part:4,anchor:[.27,1.2,.03],side:"r"},
 {id:"fib",name:"Fibres",organ:"Intestin",unit:"g",icon:"i-leaf",part:3,anchor:[.07,.93,.11],side:"r"}
];
const EXCESS=new Set(["kcal","f","c"]);
const GOAL=.7,TOO_MUCH=1.6;   // a gauge is "reached" from 70 % of the need
const DAYS=14,DAY_TIME=240,DAY_ENERGY=3,INCOME=7,SAVE_KEY="survie-alim-v3";
const TABS=[["stock","Mon stock","i-box"],["preparer","Préparer","i-pot"],["journal","Journal","i-cal"]];
// body colours: neutral at rest, it turns green as it gets fed
const C_REST=[.36,.47,.6],C_OK=[.24,.86,.59],C_OVER=[1,.71,.28];

/* =========================================================
   Langue : le français est dans le code (repli sans dictionnaire), l'anglais vient de i18n/en/<page>.json
   (clés calculateur.t.*, .f.*, .r.*, .g.*, .p.*). L(clé, français, variables).
   ========================================================= */
const isEn=()=>!!window.i18n&&window.i18n.lang!=="fr";
const L=(key,fr,v)=>isEn()?window.i18n.t(key,v):(v?fr.replace(/\{(\w+)\}/g,(m,k)=>k in v?v[k]:m):fr);
const tt=(k,fr,v)=>L("calculateur.t."+k,fr,v);
// names carried by the data objects are read through a getter: the data stay French, the display follows the language
const tr=(o,prop,key)=>{const fr=o[prop];Object.defineProperty(o,prop,{get:()=>L(key,fr)})};
for(const [id,x] of Object.entries(foods)){tr(x,"name","calculateur.f."+id);if(x.raw){x.rawName=x.raw[1];tr(x,"rawName","calculateur.raw."+id)}}
for(const [id,r] of Object.entries(recipes)){
  tr(r,"name","calculateur.r."+id);tr(r,"cat","calculateur.rc."+id);
  const fr=r.steps;Object.defineProperty(r,"steps",{get:()=>fr.map((t,i)=>L(`calculateur.rs.${id}.${i}`,t))});
}
for(const [id,p] of Object.entries(PROFILES)){tr(p,"label","calculateur.p."+id);tr(p,"hint","calculateur.ph."+id)}
for(const g of GAUGES){tr(g,"name","calculateur.g."+g.id);tr(g,"organ","calculateur.go."+g.id)}
const TAB_FR={stock:"Mon stock",preparer:"Préparer",journal:"Journal"};
const gname=id=>GAUGES.find(g=>g.id===id).name;

/* =========================================================
   Outils
   ========================================================= */
const $=id=>document.getElementById(id);
const ic=n=>`<svg class="ic" aria-hidden="true"><use href="#${n}"/></svg>`;
const fmt=(n,d=0)=>n.toLocaleString(isEn()?"en-GB":"fr-FR",{minimumFractionDigits:d,maximumFractionDigits:d});
const eur=n=>fmt(n,2)+" €";
const qty=(n,u)=>n>=1000?fmt(n/1000,n%1000?2:0)+(u==="ml"?" L":" kg"):fmt(n)+" "+u;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const WORDS={portion:["portion","portions"],ingredient:["ingrédient","ingrédients"]};
const plural=(n,w)=>`${n} ${tt(w+(n>1?"_other":"_one"),WORDS[w][n>1?1:0])}`;
const zero=()=>({kcal:0,p:0,f:0,c:0,fib:0,w:0});
const needs=()=>{const k=PROFILES[S.profile].k,o={};for(const n of NUTS)o[n]=NEEDS[n]*k;return o};
function nutrOf(id,q){const x=foods[id],o={};for(const n of NUTS)o[n]=q/100*x[n];return o}
function add(a,b,k=1){for(const n of NUTS)a[n]+=b[n]*k;return a}
// totals of a production: remaining water = yield - dry matter (evaporation deducted)
function recipeTotals(r){
  const t=zero();let cost=0,dry=0;
  for(const [id,q] of r.inputs){const x=foods[id];add(t,nutrOf(id,q));cost+=q/x.unitWeight*x.price;dry+=q*(1-x.w/100)}
  t.w=Math.max(0,r.yield-dry);
  const per=zero();add(per,t,1/r.portions);
  return {total:t,per,cost};
}
function statusOf(id,cov){
  if(cov>TOO_MUCH&&EXCESS.has(id))return {key:"over",label:tt("st_over","Trop"),rgb:C_OVER};
  if(cov>=GOAL)return {key:"ok",label:tt("st_ok","Atteint"),rgb:C_OK};
  const t=cov/GOAL*.7;
  return {key:cov<.4?"verylow":"low",label:tt("st_prog","En cours"),rgb:C_REST.map((c,i)=>c+(C_OK[i]-c)*t)};
}
const css=rgb=>`rgb(${rgb.map(x=>Math.round(x*255)).join()})`;

/* =========================================================
   État de la partie
   ========================================================= */
let S;
const UI={tab:"stock",recipe:null,n:1,open:new Set()};
function newGame(profile){
  S={day:1,money:12,health:80,time:DAY_TIME,energy:DAY_ENERGY,profile,over:null,
     stock:{FARINE_T55:1000,EAU:10000,SEL:500,LENTILLES:500,LEVURE:42,POMMES:600},
     plates:[{r:"PAIN",n:3,exp:3}],intake:zero(),log:[]};
  say("start","Suivi nutritionnel démarré. Gérez votre alimentation pour couvrir vos besoins et prévenir les carences.");
}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY));if(s&&s.stock&&PROFILES[s.profile])return s}catch(e){}return null}
// log entry = key + French + variables, rendered by logText() in the current language (an old save keeps its text in m)
const logText=l=>l.k?tt(l.k,l.fr,l.v):l.m;
function say(k,fr,v){S.log.unshift({d:S.day,k,fr,v});if(S.log.length>80)S.log.pop();$("status").textContent=logText(S.log[0])}
const have=id=>S.stock[id]||0;
const platesOf=rid=>S.plates.filter(p=>p.r===rid).reduce((a,p)=>a+p.n,0);
const missing=(r,n)=>r.inputs.filter(([id,q])=>have(id)<q*n-1e-6);

function whyNotCook(r,n){
  const why=[],m=missing(r,n);
  if(m.length)why.push(tt("why_missing","Il manque {what}",{what:plural(m.length,"ingredient")}));
  if(r.time*n>S.time)why.push(tt("why_time","Pas assez de temps aujourd'hui ({n} min nécessaires)",{n:fmt(r.time*n)}));
  if(r.energy*n>S.energy+1e-6)why.push(tt("why_energy","Pas assez d'énergie aujourd'hui ({n} kWh nécessaires)",{n:fmt(r.energy*n,2)}));
  if(S.over)why.push(tt("why_over","La partie est terminée"));
  return why;
}
function buy(id){
  const x=foods[id];if(S.over||S.money<x.price-1e-9)return;
  S.money-=x.price;S.stock[id]=have(id)+x.unitWeight;
  say("buy","Ajouté au stock : {name}, {q} ({p}).",{name:x.name,q:qty(x.unitWeight,x.unit),p:eur(x.price)});
}
function cook(rid,n){
  const r=recipes[rid];if(whyNotCook(r,n).length)return;
  for(const [id,q] of r.inputs)S.stock[id]=have(id)-q*n;
  S.time-=r.time*n;S.energy-=r.energy*n;
  const portions=Math.max(1,Math.round(r.portions*n));
  S.plates.push({r:rid,n:portions,exp:S.day+r.storage});
  say(portions>1?"cook_other":"cook_one",portions>1?"{name} : {p} prêtes, à manger sous {d} j.":"{name} : {p} prête, à manger sous {d} j.",{name:r.name,p:plural(portions,"portion"),d:r.storage});
}
function eatPlate(rid){
  const b=S.plates.filter(p=>p.r===rid).sort((a,b)=>a.exp-b.exp)[0];if(!b||S.over)return;
  b.n--;S.plates=S.plates.filter(p=>p.n>0);
  const per=recipeTotals(recipes[rid]).per;add(S.intake,per);
  say("ate","Mangé : une portion de {name} (+{kcal} kcal).",{name:recipes[rid].name.toLowerCase(),kcal:fmt(per.kcal)});
}
function eatRaw(id){
  const x=foods[id],q=x.raw[0];if(S.over||have(id)<q)return;
  S.stock[id]-=q;add(S.intake,nutrOf(id,q));
  say("eat_raw","{name} : {q} consommés.",{name:x.name,q:qty(q,x.unit)});
}
function endDay(){
  if(S.over)return;
  const N=needs(),rows=[];let delta=0;
  for(const g of GAUGES){
    const cov=S.intake[g.id]/N[g.id],st=statusOf(g.id,cov);
    const d=st.key==="ok"?1.5:st.key==="verylow"?(g.id==="w"?-5:-3):-1;
    const label={ok:tt("st_ok","Atteint"),over:tt("st_over","Trop"),low:tt("st_low","Insuffisant"),verylow:tt("st_verylow","Très insuffisant")}[st.key];
    delta+=d;rows.push({g,cov,st,d,label});
  }
  // Health alert: detect critical deficiencies
  const critical=rows.filter(x=>x.st.key==="verylow");
  const healthAlert=critical.length>=3||S.health<30;
  const before=S.health;S.health=clamp(S.health+delta,0,100);
  const next=S.day+1,lost=S.plates.filter(p=>p.exp<=next);
  S.plates=S.plates.filter(p=>p.exp>next);
  const finished=S.day>=DAYS;
  if(S.health<=0)S.over="lose";else if(finished)S.over="win";
  if(!S.over){S.day=next;S.money+=INCOME;S.time=DAY_TIME;S.energy=DAY_ENERGY;S.intake=zero()}
  if(S.over==="lose")say("lose","Le corps n'a pas tenu. Partie terminée.");
  else if(S.over==="win")say("win","Objectif atteint : {days} jours tenus, santé {h} / 100.",{days:DAYS,h:fmt(S.health)});
  else say("nextday","Jour {d}. {b} de budget en plus : regardez votre stock.",{d:S.day,b:eur(INCOME)});
  UI.tab="stock";
  showNight(rows,delta,before,lost,healthAlert,critical);
}

/* =========================================================
   Rendu de l'interface
   ========================================================= */
function renderHUD(){
  const chip=(i,l,v)=>`<li class="chip">${ic(i)}<span class="sr-only">${l} : </span><b>${v}</b></li>`;
  $("hud").innerHTML=chip("i-cal",tt("day","Jour"),tt("day_n","Jour {n} / {d}",{n:Math.min(S.day,DAYS),d:DAYS}))+chip("i-coin",tt("budget","Budget"),eur(S.money));
}
function renderGauges(){
  const N=needs(),html={l:"",r:""},aria=[];let done=0;
  for(const g of GAUGES){
    const v=S.intake[g.id],cov=v/N[g.id],st=statusOf(g.id,cov),pct=Math.round(cov*100),ok=st.key==="ok";
    if(ok)done++;
    target[g.part]=st.rgb;
    aria.push(`${g.name} ${pct} %`);
    html[g.side]+=`<div class="gauge" data-g="${g.id}" style="--gc:${css(st.rgb)}" role="meter" aria-label="${g.name} (${g.organ})"
      aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(pct,100)}" aria-valuetext="${tt("gauge_text","{pct} % du besoin du jour, {st}",{pct,st:st.label})}">
      <div class="gh">${ic(g.icon)}${g.name}</div>
      <span class="bar"><i style="width:${clamp(cov,0,1)*100}%"></i></span>
      <div class="gv"><b>${pct} %</b><span ${ok?'class="good"':st.key==="over"?'class="warn"':""}>${ok?tt("st_ok","Atteint")+" ✓":st.key==="over"?tt("st_over","Trop"):"/ "+fmt(N[g.id])+" "+g.unit}</span></div></div>`;
  }
  $("gl").innerHTML=html.l;$("gr").innerHTML=html.r;
  $("stageTitle").textContent=done?tt("today_n","Aujourd'hui · {n} / 6 atteints",{n:done}):tt("today","Aujourd'hui");
  $("body3d").setAttribute("aria-label",tt("body_aria","Modèle 3D du corps : chaque zone verdit quand son besoin est couvert.")+" "+aria.join(" ; ")+".");
  $("health").style.setProperty("--gc",S.health<40?"var(--low)":"var(--ok)");
  $("health").innerHTML=`${ic("i-heart")}<span class="bar" role="meter" aria-label="${tt("health","Santé")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(S.health)}">
    <i style="width:${S.health}%"></i></span><span>${tt("health","Santé")} <b>${fmt(S.health)}</b></span>`;
  measureSlots();
}
function renderTabs(){
  $("tabs").innerHTML=TABS.map(([id,l,i])=>`<button role="tab" id="tab-${id}" aria-controls="panel" aria-selected="${UI.tab===id}"
    tabindex="${UI.tab===id?0:-1}" data-action="tab" data-id="${id}">${ic(i)}${tt("tab_"+id,TAB_FR[id])}</button>`).join("")
    +`<button class="btn end" data-action="endday" ${S.over?"disabled":""}>${ic("i-moon")}${tt("endday","Finir la journée")}</button>`;
  $("panel").setAttribute("aria-labelledby","tab-"+UI.tab);
}
const fold=(key,title,body)=>`<details data-d="${key}" ${UI.open.has(key)?"open":""}><summary>${title}</summary><div class="in">${body}</div></details>`;
const addBtn=(id,cls="")=>{const x=foods[id];return `<button class="btn small ${cls}" data-action="buy" data-id="${id}" ${S.over||S.money<x.price-1e-9?"disabled":""}
  aria-label="${tt("add_aria","Ajouter {q} de {name} pour {p}",{q:qty(x.unitWeight,x.unit),name:x.name,p:eur(x.price)})}">${ic("i-plus")}${qty(x.unitWeight,x.unit)} · ${eur(x.price)}</button>`};

function panelStock(){
  const N=needs();
  // 1. what can be eaten right away
  const byR={};for(const p of S.plates){(byR[p.r]??={n:0,exp:1e9}).n+=p.n;byR[p.r].exp=Math.min(byR[p.r].exp,p.exp)}
  const ready=Object.entries(byR).map(([rid,b])=>{const r=recipes[rid],left=b.exp-S.day;
    return `<li class="row"><span class="emo" aria-hidden="true">${r.emo}</span><span>${r.name}
      <small>${plural(b.n,"portion")} · ${left<=1?`<span class="warn">${tt("finish_today","à finir aujourd'hui")}</span>`:tt("left_days","encore {n} j",{n:left})}</small></span>
      <button class="btn small primary" data-action="eat" data-id="${rid}" ${S.over?"disabled":""}>${ic("i-fork")}${tt("eat","Manger")}</button></li>`})
   .concat(Object.entries(foods).filter(([id,x])=>x.raw&&have(id)>=x.raw[0]).map(([id,x])=>
    `<li class="row"><span class="emo" aria-hidden="true">${x.emo}</span><span>${x.name}<small>${qty(have(id),x.unit)}</small></span>
      <button class="btn small" data-action="raw" data-id="${id}" ${S.over?"disabled":""} aria-label="${x.rawName} : ${x.name}, ${qty(x.raw[0],x.unit)}">${ic(x.unit==="ml"?"i-drop":"i-fork")}${x.rawName}</button></li>`));
  // 2. the ingredients, with quick add
  const ing=id=>{const x=foods[id];return `<li class="row"><span class="emo" aria-hidden="true">${x.emo}</span><span>${x.name}${have(id)?`<small class="num">${qty(have(id),x.unit)}</small>`:""}</span>${addBtn(id)}</li>`};
  const ids=Object.keys(foods),inStock=ids.filter(id=>have(id)>0),others=ids.filter(id=>have(id)<=0);
  const tot=zero();
  for(const id in S.stock)add(tot,nutrOf(id,have(id)));
  for(const p of S.plates)add(tot,recipeTotals(recipes[p.r]).per,p.n);
  return `<h3 class="h3">${tt("ready","Prêt à manger")}</h3>
    ${ready.length?`<ul class="rows">${ready.join("")}</ul>`:`<p class="hint">${tt("nothing_ready","Rien de prêt pour l'instant.")}</p>`}
    <button class="btn primary cta" data-action="tab" data-id="preparer">${ic("i-pot")}${tt("prepare_cta","Préparer quelque chose")}</button>
    <h3 class="h3">${tt("my_ings","Mes ingrédients")}</h3>
    <p class="hint">${tt("my_ings_hint","Vous avez récupéré quelque chose ? Ajoutez-le d'un geste.")}</p>
    <ul class="rows">${inStock.map(ing).join("")}</ul>
    ${others.length?fold("add",tt("add_other","Ajouter un autre aliment ({n})",{n:others.length}),`<ul class="rows">${others.map(ing).join("")}</ul>`):""}
    ${fold("auto",tt("autonomy","Combien de temps tiennent mes réserves ?"),`<dl class="specs">
      <div><dt>${tt("calories","Calories")}</dt><dd>${tt("days","{n} j",{n:fmt(tot.kcal/N.kcal,1)})}</dd></div>
      <div><dt>${gname("p")}</dt><dd>${tt("days","{n} j",{n:fmt(tot.p/N.p,1)})}</dd></div>
      <div><dt>${tt("water","Eau")}</dt><dd>${tt("days","{n} j",{n:fmt(tot.w/N.w,1)})}</dd></div></dl>`)}`;
}
function recipeCard(rid){
  const r=recipes[rid],n=UI.n,T=recipeTotals(r),N=needs(),why=whyNotCook(r,n),per=T.per;
  const goodFor=GAUGES.filter(g=>per[g.id]/N[g.id]>=.25).map(g=>g.name.toLowerCase());
  const kp=per.p*4,kf=per.f*9,kc=per.c*4,ks=kp+kf+kc||1;
  const spec=(l,v)=>`<div><dt>${l}</dt><dd>${v}</dd></div>`;
  return `<div class="recipe-card" id="recipe-card-${rid}">
  <p class="facts"><span>${ic("i-fork")}${plural(Math.max(1,Math.round(r.portions*n)),"portion")}</span><span>${ic("i-clock")}${fmt(r.time*n)} min</span>
    <span>${ic("i-coin")}${tt("per_portion","{p} la portion",{p:eur(T.cost/r.portions)})}</span>${goodFor.length?`<span class="for">${tt("rich_in","Riche en {list}",{list:goodFor.join(", ")})}</span>`:""}</p>
  <ul class="ings" aria-label="${tt("ingredients","Ingrédients")}">${r.inputs.map(([id,q])=>{const x=foods[id],ok=have(id)>=q*n-1e-6;
    return `<li><span aria-hidden="true">${x.emo}</span><span>${x.name} <span class="num muted">${qty(q*n,x.unit)}</span></span>
      ${ok?'<span class="good" aria-label="${tt("in_stock","en stock")}">✓</span>':addBtn(id)}</li>`}).join("")}</ul>
  <div class="cook"><button class="btn primary" data-action="cook" data-id="${rid}" ${why.length?"disabled":""} aria-describedby="why">${ic("i-pot")}${tt("cook","Cuisiner")}</button>
    <label for="prod" class="muted">${tt("quantity","Quantité ×")}</label>
    <input id="prod" type="number" min="0.5" max="5" step="0.5" value="${n}">
    ${platesOf(rid)?`<button class="btn" data-action="eat" data-id="${rid}">${ic("i-fork")}${tt("eat_n","Manger ({n})",{n:platesOf(rid)})}</button>`:""}</div>
  <p class="why warn" id="why">${why.join(" · ")}</p>
  ${fold("steps",tt("steps","Préparation"),`<ol class="steps">${r.steps.map(s=>`<li>${s}</li>`).join("")}</ol>`)}
  ${fold("nut",tt("nut","Ce qu'une portion apporte"),`<div class="nut">
    ${GAUGES.map(g=>{const c=per[g.id]/N[g.id];return `${ic(g.icon)}<span>${g.name} <span class="num muted">${fmt(per[g.id],g.id==="kcal"||g.id==="w"?0:1)} ${g.unit}</span>
      <span class="bar" aria-hidden="true"><i style="width:${clamp(c,0,1)*100}%"></i></span></span><b class="num">${fmt(c*100)} %</b>`}).join("")}</div>
    <div class="macro" role="img" aria-label="${tt("macro_aria","Répartition des calories : protéines {p} %, lipides {f} %, glucides {c} %",{p:fmt(kp/ks*100),f:fmt(kf/ks*100),c:fmt(kc/ks*100)})}">
      <i class="m-p" style="width:${kp/ks*100}%"></i><i class="m-f" style="width:${kf/ks*100}%"></i><i class="m-c" style="width:${kc/ks*100}%"></i></div>
    <div class="legend"><span><i class="m-p"></i>${gname("p")} ${fmt(kp/ks*100)} %</span><span><i class="m-f"></i>${gname("f")} ${fmt(kf/ks*100)} %</span><span><i class="m-c"></i>${gname("c")} ${fmt(kc/ks*100)} %</span></div>`)}
  ${fold("tech",tt("tech","Fiche technique"),`<dl class="specs">
    ${spec(tt("category","Catégorie"),r.cat)}${spec(tt("yield","Rendement"),qty(r.yield*n,"g"))}${spec(tt("portion_weight","Poids d'une portion"),fmt(r.yield/r.portions)+" g")}
    ${spec(tt("cook_energy","Énergie de cuisson"),fmt(r.energy*n,2)+" kWh")}${spec(tt("storage","Conservation"),tt("days","{n} j",{n:r.storage}))}${spec(tt("cost","Coût matière"),eur(T.cost*n))}</dl>
    <div class="tree">${r.inputs.map(([id,q])=>`<span class="node">${foods[id].name} <span class="num muted">${qty(q*n,foods[id].unit)}</span></span>`).join('<span aria-hidden="true">+</span>')}
    <span aria-hidden="true">→</span><span class="sr-only">${tt("gives","donne")}</span><span class="node out"><b>${r.name}</b> <span class="num muted">${qty(r.yield*n,"g")}</span></span></div>`)}
  </div>`;
}
function panelPrepare(){
  const list=Object.entries(recipes).map(([id,r])=>({id,r,why:whyNotCook(r,1)})).sort((a,b)=>a.why.length-b.why.length);
  return `<p class="facts"><span>${tt("remaining","Il vous reste aujourd'hui")}</span><span>${ic("i-clock")}${fmt(S.time)} min</span><span>${ic("i-bolt")}${fmt(S.energy,2)} kWh</span></p>
    <ul class="rows">${list.map(({id,r,why})=>{const open=UI.recipe===id;
      return `<li><button class="row" data-action="recipe" data-id="${id}" aria-expanded="${open}" ${open?`aria-controls="recipe-card-${id}"`:""}>
        <span class="emo" aria-hidden="true">${r.emo}</span><span>${r.name}<small>${fmt(r.time)} min · ${plural(r.portions,"portion")}</small></span>
        <span class="tag ${why.length?"":"ok"}">${why.length?why[0].replace(/ (aujourd'hui|today).*/,""):tt("feasible","Faisable")}</span></button>
        ${open?recipeCard(id):""}</li>`}).join("")}</ul>`;
}
function panelLog(){
  return `<h3 class="h3">${tt("tab_journal","Journal")}</h3><ul class="log">${S.log.map(l=>`<li><b>${tt("log_day","J{d}",{d:l.d})}</b>${logText(l)}</li>`).join("")}</ul>`;
}
function render(){
  renderHUD();renderGauges();renderTabs();
  $("panel").innerHTML={stock:panelStock,preparer:panelPrepare,journal:panelLog}[UI.tab]();
  save();
}

/* ---------- dialogs ---------- */
const dlg=$("dlg");
let redo=null;   // how to draw the open dialog again when the language changes
function openDlg(html){dlg.innerHTML=html;if(!dlg.open)dlg.showModal()}
function showNight(rows,delta,before,lost,healthAlert,critical){
  redo=()=>showNight(rows,delta,before,lost,healthAlert,critical);
  const done=rows.filter(x=>x.st.key==="ok").length;
  const end=S.over==="lose"?`<p class="warn"><b>${tt("end_lose","La santé est tombée à zéro : consultez un médecin.")}</b></p>`
    :S.over==="win"?`<p class="good"><b>${tt("end_win","Bravo ! {days} jours tenus, santé finale {h} / 100.",{days:DAYS,h:fmt(S.health)})}</b></p>`:"";
  const alertHtml=healthAlert&&!S.over?`<p class="warn"><b>⚠️ ${tt("alert","Alerte santé :")}</b> ${critical.length>=3?tt("alert_crit","Vous présentez {n} carences critiques ({list}).",{n:critical.length,list:critical.map(x=>x.g.name.toLowerCase()).join(", ")}):tt("alert_low","Votre santé est faible.")} ${tt("alert_advice","Il est recommandé de consulter un professionnel de santé pour évaluer vos besoins nutritionnels.")}</p>`:"";
  openDlg(`<h2 id="dlgTitle">${ic("i-moon")}${tt("night_title","Bilan de la journée")}</h2>${end}${alertHtml}
    <p><b>${tt(done>1?"covered_other":"covered_one",done>1?"{n} besoins sur 6 couverts.":"{n} besoin sur 6 couvert.",{n:done})}</b> ${tt("health_is","Santé :")} <b class="num">${fmt(before)} → ${fmt(S.health)}</b></p>
    ${lost.length?`<p class="warn">${tt("thrown","Trop vieux, jeté : {list}.",{list:lost.map(p=>`${p.n} × ${recipes[p.r].name.toLowerCase()}`).join(", ")})}</p>`:""}
    <details><summary>${tt("see_detail","Voir le détail")}</summary><div class="in tablewrap"><table>
    <thead><tr><th scope="col">${tt("col_need","Besoin")}</th><th scope="col" class="r">${tt("col_covered","Couvert")}</th><th scope="col">${tt("col_result","Résultat")}</th><th scope="col" class="r">${tt("health","Santé")}</th></tr></thead><tbody>
    ${rows.map(x=>`<tr><th scope="row">${x.g.name}</th><td class="r num">${fmt(x.cov*100)} %</td><td class="${x.st.key==="ok"?"good":"warn"}">${x.label}</td><td class="r num">${x.d>0?"+":""}${fmt(x.d,1)}</td></tr>`).join("")}
    </tbody></table></div></details>
    <div class="acts">${S.over?`<button class="btn primary" data-action="newgame" autofocus>${tt("restart","Recommencer")}</button>`
      :`<button class="btn primary" data-action="close" autofocus>${tt("start_day","Commencer le jour {d}",{d:S.day})}</button>`}</div>`);
}
function showNew(){redo=showNew;
  openDlg(`<h2 id="dlgTitle">${tt("new_title","Démarrer un suivi")}</h2><p>${tt("new_text","Choisissez votre profil d'activité : il détermine vos besoins nutritionnels quotidiens.")}</p>
    <div class="choices">${Object.entries(PROFILES).map(([id,p])=>`<button class="btn" data-action="start" data-id="${id}"><b>${p.label}</b><span class="muted">${p.hint}</span></button>`).join("")}</div>
    <div class="acts"><button class="btn ghost" data-action="close">${tt("cancel","Annuler")}</button></div>`);
}
function showHelp(){redo=showHelp;
  openDlg(`<h2 id="dlgTitle">${tt("help_title","Guide d'utilisation")}</h2>
    <ul><li>${tt("help_1","<b>Gérez votre stock</b> : mangez ce qui est prêt et ajoutez les aliments dont vous avez besoin.")}</li>
    <li>${tt("help_2","<b>Préparez des plats</b> équilibrés pour couvrir vos besoins nutritionnels.")}</li>
    <li>${tt("help_3","Le modèle 3D <b>verdit</b> à mesure que vos six besoins nutritionnels sont couverts. Un besoin est atteint dès {goal} %.",{goal:GOAL*100})}</li>
    <li>${tt("help_4","<b>Suivez votre santé</b> sur {days} jours pour prévenir les carences.",{days:DAYS})}</li>
    <li>${tt("help_5","<b>Alerte santé</b> : Si vous présentez 3 carences critiques ou plus, l'outil vous recommandera de consulter un professionnel.")}</li></ul>
    <details><summary>${tt("help_tech","Détails techniques")}</summary><div class="in"><ul>
    <li>${tt("help_t1","Chaque jour : {time} min de cuisine, {kwh} kWh, et {b} de budget.",{time:DAY_TIME,kwh:DAY_ENERGY,b:eur(INCOME)})}</li>
    <li>${tt("help_t2","Chaque besoin atteint améliore votre santé de 1,5 point ; insuffisant ou en excès, −1 ; carences critiques (< 40 %), −3 (−5 pour l'eau).")}</li>
    <li>${tt("help_t3","Les plats préparés se conservent quelques jours selon leur recette.")}</li>
    <li>${tt("help_t4","Le modèle 3D se tourne à la souris ou avec les flèches gauche et droite.")}</li>
    <li>${tt("help_t5","<b>Sources nutritionnelles</b> : consultez la fiche de chaque recette pour voir quels nutriments elle apporte en priorité.")}</li></ul></div></details>
    <div class="acts"><button class="btn primary" data-action="close" autofocus>${tt("begin","Commencer")}</button></div>`);
}

/* ---------- events ---------- */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-action]");if(!b||b.disabled)return;
  const a=b.dataset.action,id=b.dataset.id;
  if(a==="help")return showHelp();
  if(a==="newgame")return showNew();
  if(a==="close")return dlg.close();
  if(a==="start"){dlg.close();newGame(id);UI.tab="stock";UI.recipe=null;UI.n=1}
  else if(a==="tab")UI.tab=id;
  else if(a==="recipe"){UI.recipe=UI.recipe===id?null:id;UI.n=1}
  else if(a==="buy")buy(id);
  else if(a==="cook")cook(id,UI.n);
  else if(a==="eat")eatPlate(id);
  else if(a==="raw")eatRaw(id);
  else if(a==="endday"){endDay();render();return}
  render();
  // the panel is rebuilt: give focus back to the same button, else to the current tab
  const again=document.querySelector(`#panel [data-action="${a}"][data-id="${id}"],#tabs [role=tab][data-action="${a}"][data-id="${id}"]`);
  if(again&&!again.disabled)again.focus();else if(a!=="start")$("panel").focus();
});
document.addEventListener("change",e=>{
  if(e.target.id==="prod"){UI.n=clamp(Math.round((+e.target.value||1)*2)/2,.5,5);render();$("prod").focus()}
  if(e.target.name==="mode")mode=+e.target.value;
});
// remember the open blocks so they stay open when the panel is rebuilt
document.addEventListener("toggle",e=>{const k=e.target.dataset&&e.target.dataset.d;if(k)e.target.open?UI.open.add(k):UI.open.delete(k)},true);
$("tabs").addEventListener("keydown",e=>{
  if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
  const i=TABS.findIndex(t=>t[0]===UI.tab),j=(i+(e.key==="ArrowRight"?1:-1)+TABS.length)%TABS.length;
  UI.tab=TABS[j][0];render();$("tab-"+UI.tab).focus();e.preventDefault();
});
dlg.addEventListener("close",()=>{redo=null});
dlg.addEventListener("cancel",e=>{if(S.over)e.preventDefault()});

/* =========================================================
   Modèle 3D (WebGL 2, sans dépendance)
   ========================================================= */
const PARTS=6,target=Array.from({length:PARTS},()=>C_REST),current=Array.from({length:PARTS},()=>[...C_REST]);
const CAM={cy:.92,dist:4.1,f:1/Math.tan(15*Math.PI/180),near:.5,far:20};
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
let mode=2,angle=.5,spin=!reduced,dragging=false,slots=[];

// --- mesh: ellipsoids and capsules made of quads ---
function buildBody(){
  const V=[];
  const push=(a,bary,part)=>V.push(a.p[0],a.p[1],a.p[2],a.n[0],a.n[1],a.n[2],bary[0],bary[1],bary[2],part);
  // the component held at 1 hides the diagonal: the wireframe shows quads
  const quad=(a,b,c,d,part)=>{
    push(a,[1,1,0],part);push(b,[1,0,0],part);push(c,[1,0,1],part);
    push(a,[1,1,0],part);push(c,[1,0,1],part);push(d,[1,0,0],part);
  };
  const grid=(rings,part)=>{for(let i=0;i<rings.length-1;i++)for(let j=0;j<rings[i].length-1;j++)
    quad(rings[i][j],rings[i][j+1],rings[i+1][j+1],rings[i+1][j],part)};
  const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return [v[0]/l,v[1]/l,v[2]/l]};
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function ellipsoid(c,r,part,nu=12,nv=8){
    const rings=[];
    for(let i=0;i<=nv;i++){const th=Math.PI*i/nv,y=Math.cos(th),s=Math.sin(th),ring=[];
      for(let j=0;j<=nu;j++){const ph=2*Math.PI*j/nu,l=[s*Math.cos(ph),y,s*Math.sin(ph)];
        ring.push({p:[c[0]+l[0]*r[0],c[1]+l[1]*r[1],c[2]+l[2]*r[2]],n:norm([l[0]/r[0],l[1]/r[1],l[2]/r[2]])})}
      rings.push(ring)}
    grid(rings,part);
  }
  function capsule(p0,r0,p1,r1,part,nu=10,mid=3,hk=3){
    const a=norm([p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]]);
    const u=norm(cross(a,Math.abs(a[1])<.99?[0,1,0]:[1,0,0])),v=cross(a,u),defs=[];
    for(let k=hk;k>=0;k--){const ph=Math.PI/2*k/hk,s=Math.sin(ph)*r0;defs.push([[p0[0]-a[0]*s,p0[1]-a[1]*s,p0[2]-a[2]*s],r0*Math.cos(ph),p0])}
    for(let m=1;m<mid;m++){const t=m/mid,c=[p0[0]+(p1[0]-p0[0])*t,p0[1]+(p1[1]-p0[1])*t,p0[2]+(p1[2]-p0[2])*t];defs.push([c,r0+(r1-r0)*t,c])}
    for(let k=0;k<=hk;k++){const ph=Math.PI/2*k/hk,s=Math.sin(ph)*r1;defs.push([[p1[0]+a[0]*s,p1[1]+a[1]*s,p1[2]+a[2]*s],r1*Math.cos(ph),p1])}
    grid(defs.map(([c,rad,sc],idx)=>{const ring=[];
      for(let j=0;j<=nu;j++){const ph=2*Math.PI*j/nu,cs=Math.cos(ph),sn=Math.sin(ph);
        const p=[c[0]+(u[0]*cs+v[0]*sn)*rad,c[1]+(u[1]*cs+v[1]*sn)*rad,c[2]+(u[2]*cs+v[2]*sn)*rad];
        const n=rad<1e-6?(idx===0?[-a[0],-a[1],-a[2]]:a):norm([p[0]-sc[0],p[1]-sc[1],p[2]-sc[2]]);
        ring.push({p,n})}
      return ring}),part);
  }
  // 0 head · 1 thorax · 2 abdomen · 3 pelvis · 4 arms · 5 legs
  ellipsoid([0,1.665,.005],[.1,.128,.112],0,14,10);
  capsule([0,1.5,0],.05,[0,1.56,0],.048,0,10,1,1);
  ellipsoid([0,1.31,0],[.195,.19,.118],1,16,10);
  ellipsoid([0,1.09,0],[.158,.135,.105],2,14,8);
  ellipsoid([0,.93,0],[.178,.11,.118],3,14,8);
  for(const s of [-1,1]){
    ellipsoid([s*.225,1.42,0],[.07,.065,.068],4,10,6);
    capsule([s*.24,1.39,0],.054,[s*.285,1.13,0],.044,4);
    capsule([s*.285,1.13,0],.042,[s*.315,.87,.035],.031,4);
    ellipsoid([s*.322,.79,.045],[.028,.062,.04],4,8,6);
    capsule([s*.095,.89,0],.086,[s*.105,.5,0],.058,5,12,4);
    capsule([s*.105,.5,0],.056,[s*.105,.1,-.005],.036,5,10,4);
    ellipsoid([s*.105,.04,.05],[.045,.04,.11],5,10,6);
  }
  return new Float32Array(V);
}
const VS=`#version 300 es
in vec3 aPos;in vec3 aNor;in vec3 aBary;in float aPart;
uniform float uAng,uAspect,uF,uCy,uDist,uNear,uFar;uniform vec3 uCol[${PARTS}];
out vec3 vN,vW,vB,vC;
vec3 rot(vec3 p,float c,float s){return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}
void main(){
  float c=cos(uAng),s=sin(uAng);
  vec3 p=rot(aPos,c,s);vN=rot(aNor,c,s);vW=p;vB=aBary;vC=uCol[int(aPart+.5)];
  vec3 v=p-vec3(0.,uCy,uDist);
  gl_Position=vec4(v.x*uF/uAspect,v.y*uF,(v.z*(uFar+uNear)+2.*uFar*uNear)/(uNear-uFar),-v.z);
}`;
const FS=`#version 300 es
precision highp float;
in vec3 vN,vW,vB,vC;uniform int uMode;uniform vec3 uEye;out vec4 o;
void main(){
  vec3 n=normalize(vN),v=normalize(uEye-vW),l=normalize(vec3(.45,.75,.6));
  float diff=max(dot(n,l),0.),hemi=.5+.5*n.y;
  float rim=pow(1.-max(dot(n,v),0.),2.2);
  float spec=pow(max(dot(n,normalize(l+v)),0.),40.);
  vec3 shaded=vC*(.14+.22*hemi+.72*diff)+vec3(spec*.22)+vC*rim*.55;
  vec3 d=vB/max(fwidth(vB),vec3(1e-6));
  float line=1.-smoothstep(.6,1.6,min(d.x,min(d.y,d.z)));
  vec3 col=shaded;
  if(uMode==1)col=mix(vC*.05+vC*rim*.25+vec3(.02,.035,.05),vC*1.15+.12,line);
  else if(uMode==2)col=mix(shaded,shaded+vec3(.25),line*.45);
  o=vec4(col,1.);
}`;
function project(p){
  const c=Math.cos(angle),s=Math.sin(angle),x=c*p[0]+s*p[2],y=p[1]-CAM.cy,z=-s*p[0]+c*p[2]-CAM.dist;
  const cv=$("body3d"),w=cv.clientWidth,h=cv.clientHeight;
  return [(x*CAM.f/(w/h)/-z*.5+.5)*w,(1-(y*CAM.f/-z*.5+.5))*h];
}
function measureSlots(){
  const st=$("stage").getBoundingClientRect();
  slots=GAUGES.map(g=>{const el=document.querySelector(`.gauge[data-g="${g.id}"]`);if(!el)return null;
    const r=el.getBoundingClientRect();return [(g.side==="l"?r.right:r.left)-st.left,r.top+r.height/2-st.top]});
  if(!$("leaders").childElementCount)
    $("leaders").innerHTML=GAUGES.map(()=>`<line/><circle r="3"/>`).join("");
}
function drawLeaders(){
  const kids=$("leaders").children;
  GAUGES.forEach((g,i)=>{
    const s=slots[i];if(!s||!kids.length)return;
    const a=project(g.anchor),col=css(current[g.part]);
    const ln=kids[i*2],ci=kids[i*2+1];
    ln.setAttribute("x1",s[0]);ln.setAttribute("y1",s[1]);ln.setAttribute("x2",a[0]);ln.setAttribute("y2",a[1]);ln.setAttribute("stroke",col);
    ci.setAttribute("cx",a[0]);ci.setAttribute("cy",a[1]);ci.setAttribute("fill",col);
  });
}
function initGL(){
  const cv=$("body3d"),gl=cv.getContext("webgl2",{antialias:true,alpha:true});
  if(!gl){$("nogl").style.display="flex";return null}
  const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  const data=buildBody(),count=data.length/10;
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  [["aPos",3,0],["aNor",3,12],["aBary",3,24],["aPart",1,36]].forEach(([n,sz,off])=>{
    const loc=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,sz,gl.FLOAT,false,40,off)});
  const U=n=>gl.getUniformLocation(pr,n);
  gl.uniform1f(U("uF"),CAM.f);gl.uniform1f(U("uCy"),CAM.cy);gl.uniform1f(U("uDist"),CAM.dist);
  gl.uniform1f(U("uNear"),CAM.near);gl.uniform1f(U("uFar"),CAM.far);gl.uniform3f(U("uEye"),0,CAM.cy,CAM.dist);
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  const uAng=U("uAng"),uAspect=U("uAspect"),uMode=U("uMode"),uCol=U("uCol"),flat=new Float32Array(PARTS*3);
  return ()=>{
    const dpr=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    current.forEach((c,i)=>flat.set(c,i*3));
    gl.uniform1f(uAng,angle);gl.uniform1f(uAspect,w/h);gl.uniform1i(uMode,mode);gl.uniform3fv(uCol,flat);
    gl.drawArrays(gl.TRIANGLES,0,count);
  };
}
function start3D(){
  let draw=null;
  try{draw=initGL()}catch(e){console.error(e);$("nogl").style.display="flex"}
  const cv=$("body3d");let lastX=0,last=performance.now();
  cv.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener("pointermove",e=>{if(dragging){angle+=(e.clientX-lastX)*.01;lastX=e.clientX}});
  cv.addEventListener("pointerup",()=>dragging=false);cv.addEventListener("pointercancel",()=>dragging=false);
  cv.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){angle-=.15;e.preventDefault()}if(e.key==="ArrowRight"){angle+=.15;e.preventDefault()}});
  const sb=$("spin");sb.setAttribute("aria-pressed",spin);
  sb.addEventListener("click",()=>{spin=!spin;sb.setAttribute("aria-pressed",spin)});
  new ResizeObserver(measureSlots).observe($("stage"));
  (function frame(t){
    const dt=Math.min(.05,(t-last)/1000);last=t;
    if(spin&&!dragging)angle+=dt*.25;
    for(let i=0;i<PARTS;i++)for(let k=0;k<3;k++)current[i][k]+=(target[i][k]-current[i][k])*(reduced?1:.08);
    if(draw)draw();
    drawLeaders();
    requestAnimationFrame(frame);
  })(last);
}

/* =========================================================
   Démarrage
   ========================================================= */
// Plantae: read-only; without an answer the local table above stays the only source.
// French is not in the dictionary (it is the page text): the French sentence is the fallback.
function showSource(){
  const el=$("source");if(!el||!window.PlantaeAPI)return;
  let last=null;
  const say=()=>{
    if(!last)return;
    const en=window.i18n&&window.i18n.lang!=="fr";
    el.dataset.state=last.hors_ligne?"off":"on";
    el.removeAttribute("data-i18n");
    el.textContent=last.hors_ligne
      ?(en?window.i18n.t("calculateur.src_off"):"Plantae hors ligne : le suivi utilise ses valeurs nutritionnelles locales.")
      :(en?window.i18n.t("calculateur.src_on",{n:last.plantes.length}):`Plantae connecté : ${last.plantes.length} plantes référencées. Rendement non renseigné : donnée non sourcée.`);
  };
  Promise.all([window.PlantaeAPI.liste(),window.i18n?window.i18n.ready:0]).then(([r])=>{last=r;say()});
  document.addEventListener("i18n:change",say);
}
const resumed=()=>S.log[0]?logText(S.log[0]):tt("resumed","Suivi repris.");
// French is in the code and draws at once; English waits for its dictionary so no key shows
function boot(){
  S=load();
  if(S){$("status").textContent=resumed();render()}
  else{newGame("actif");render();showHelp()}
}
// language switch: the whole interface (and the open dialog) is drawn again
const redraw=()=>{if(!S)return;$("status").textContent=resumed();render();if(dlg.open&&redo)redo()};
if(window.i18n){window.i18n.ready.then(boot);document.addEventListener("i18n:change",redraw)}else boot();
start3D();
showSource();
