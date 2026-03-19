import { useState, useReducer, useEffect, useRef } from "react";
import { LayoutDashboard, FolderKanban, Users, DollarSign, UsersRound, Package, Mail, Calendar, Lightbulb, ClipboardCheck, ChevronLeft, ChevronRight, Plus, TrendingUp, ArrowUpRight, X, Edit3, Trash2, ExternalLink, Phone, Linkedin, Send, Copy, Receipt, Wallet, UserPlus, Zap, RefreshCw, ArrowRight, UserCheck, Loader, ChevronsRight, Lock, Shield, ShieldCheck, Sparkles, Brain, LogOut, Check, Eye, EyeOff, Settings } from "lucide-react";

// ── Colors ──
var BG="#080807",CARD="#0f0f0e",GOLD="#E8C97A",GOLDD="rgba(232,201,122,0.13)",GOLDB="rgba(232,201,122,0.22)",TXT="#F0EDE6",DIM="#9a9792",MUT="#6b6862",BDR="rgba(240,237,230,0.07)",BDRL="rgba(240,237,230,0.12)",OK="#6BCB77",OKD="rgba(107,203,119,0.12)",WARN="#FFD93D",WARND="rgba(255,217,61,0.12)",ERR="#FF6B6B",ERRD="rgba(255,107,107,0.12)",LI="#0A66C2",LID="rgba(10,102,194,0.13)",AI="#a78bfa",AID="rgba(167,139,250,0.12)";
var FF="'Manrope',sans-serif",FD="'Playfair Display',serif";

// ── Data ──
var STATUSES=["Lead","Angebot gesendet","Anzahlung erhalten","Aktiv","In Delivery","Abgeschlossen"];
var PILOT_T=["Positionierungs-Session","Production Day","Rohschnitt freigeben","Feinschnitt","Brand-Fotos bearbeiten","LinkedIn-Analyse","Content-Plan erstellen","Delivery-Link senden","Feedback einholen","Abschluss"];
var TRUST_T=["Positionierungs-Session","Strategie-Call","Production Day","Rohschnitt freigeben","Feinschnitt","Trust-Clips","Brand-Fotos bearbeiten","Hook-Graphics erstellen","Performance-Analyse","Content-Plan aktualisieren","Delivery-Link senden","Feedback einholen"];
var NICHES=["Business Coach","Life Coach","Executive Coach","Consultant","Speaker","B2B"];
var OSTAGES=["Neuer Lead","Kontaktanfrage gesendet","Vernetzt","Nachricht gesendet","Antwort erhalten","Foundation Call gebucht","Kein Interesse"];
var SCOL={"Lead":MUT,"Angebot gesendet":WARN,"Anzahlung erhalten":"#4ECDC4","Aktiv":GOLD,"In Delivery":AI,"Abgeschlossen":OK};

function mkId(){return "x"+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function today(){return new Date().toISOString().split("T")[0]}

// ── Initial State ──
function makeInit(){
  return {
    loggedIn:false,userId:"",
    team:[
      {id:"u1",name:"Festus Junior",role:"admin",pin:"1234",pFin:true,pCli:true,pTeam:true,active:true,spec:"CEO",rate:0},
      {id:"u2",name:"Max Richter",role:"freelancer",pin:"0000",pFin:false,pCli:false,pTeam:false,active:true,spec:"Kameramann",rate:450},
      {id:"u3",name:"Sarah Klein",role:"freelancer",pin:"0000",pFin:false,pCli:false,pTeam:false,active:true,spec:"Editor",rate:350},
    ],
    clients:[
      {id:"c1",name:"Dr. Stefan Krause",niche:"Executive Coach",email:"stefan@krause-coaching.de",phone:"+49 170 1234567",linkedin:"linkedin.com/in/stefankrause",paket:"Trust System",status:"Aktiv",lastContact:"2026-03-07",foundationCall:true,prodDate:"2026-03-20",delivered:false,notes:"Fokus LinkedIn. Top-Voice.",src:"Empfehlung"},
      {id:"c2",name:"Lisa Bergmann",niche:"Business Coach",email:"lisa@bergmann.de",phone:"+49 151 9876543",linkedin:"linkedin.com/in/lisabergmann",paket:"Pilot-Projekt",status:"Anzahlung erhalten",lastContact:"2026-03-08",foundationCall:true,prodDate:"2026-03-25",delivered:false,notes:"Via Stefan. Female Leadership.",src:"LinkedIn"},
    ],
    projects:[
      {id:"p1",cid:"c1",paket:"Trust System",status:"Aktiv",tasks:TRUST_T.map(function(t,i){return {id:"p1t"+i,title:t,done:i<5,who:"u"+(i===2||i===5?"2":"1"),due:"",notes:""}})},
      {id:"p2",cid:"c2",paket:"Pilot-Projekt",status:"Anzahlung erhalten",tasks:PILOT_T.map(function(t,i){return {id:"p2t"+i,title:t,done:i===0,who:i===1?"u2":"u1",due:"",notes:""}})},
    ],
    invoices:[
      {id:"i1",cid:"c1",amt:4500,st:"bezahlt",date:"2026-01-15",due:"2026-01-30",desc:"Trust System M1"},
      {id:"i2",cid:"c1",amt:4500,st:"bezahlt",date:"2026-02-15",due:"2026-02-28",desc:"Trust System M2"},
      {id:"i3",cid:"c1",amt:4500,st:"offen",date:"2026-03-01",due:"2026-03-15",desc:"Trust System M3"},
      {id:"i4",cid:"c2",amt:1450,st:"bezahlt",date:"2026-03-01",due:"2026-03-05",desc:"Pilot Anzahlung"},
      {id:"i5",cid:"c2",amt:1450,st:"offen",date:"2026-03-25",due:"2026-04-10",desc:"Pilot Rest"},
    ],
    expenses:[
      {id:"e1",desc:"Kameramann",amt:450,date:"2026-02-20",cat:"Freelancer"},
      {id:"e2",desc:"Adobe CC",amt:65,date:"2026-03-01",cat:"Software"},
      {id:"e3",desc:"DJI Ronin",amt:120,date:"2026-02-18",cat:"Equipment"},
    ],
    leads:[
      {id:"l1",name:"Markus Weber",hl:"Leadership Coach",url:"linkedin.com/in/markusweber",niche:"Executive Coach",stage:"Nachricht gesendet",last:"2026-03-06",notes:"Post-Reaktion",conv:false},
      {id:"l2",name:"Julia Meier",hl:"Business Mentorin",url:"linkedin.com/in/juliameier",niche:"Business Coach",stage:"Antwort erhalten",last:"2026-03-09",notes:"Will Foundation Call",conv:false},
      {id:"l3",name:"Thomas Richter",hl:"Consultant",url:"linkedin.com/in/thomasrichter",niche:"Consultant",stage:"Neuer Lead",last:"2026-03-10",notes:"Kommentar Trust-Clip",conv:false},
    ],
    notes:[
      {id:"n1",text:"Hook: Dein Kunde googelt dich",cat:"Content",date:"2026-03-09"},
      {id:"n2",text:"Case Study Stefan M3",cat:"Angebot",date:"2026-03-08"},
    ],
    goal:15000,
  };
}

// ── Reducer ──
function red(s,a){
  var n = JSON.parse(JSON.stringify(s)); // deep clone to avoid mutation issues
  switch(a.type){
    case "LOGIN": n.loggedIn=true; n.userId=a.uid; return n;
    case "LOGOUT": n.loggedIn=false; n.userId=""; return n;
    case "LOAD_DATA":{
      var d=a.data;
      if(d.team) n.team=d.team;
      if(d.clients) n.clients=d.clients;
      if(d.projects) n.projects=d.projects;
      if(d.invoices) n.invoices=d.invoices;
      if(d.expenses) n.expenses=d.expenses;
      if(d.leads) n.leads=d.leads;
      if(d.notes) n.notes=d.notes;
      if(d.goal) n.goal=d.goal;
      return n;
    }
    case "TASK_TOGGLE":{
      var p=n.projects.find(function(x){return x.id===a.pid});
      if(p){var t=p.tasks.find(function(x){return x.id===a.tid});if(t)t.done=!t.done;}
      return n;
    }
    case "TASK_UPDATE":{
      var p2=n.projects.find(function(x){return x.id===a.pid});
      if(p2){var t2=p2.tasks.find(function(x){return x.id===a.tid});if(t2){Object.keys(a.data).forEach(function(k){t2[k]=a.data[k]})}}
      return n;
    }
    case "PROJ_STATUS":{
      var p3=n.projects.find(function(x){return x.id===a.pid});
      if(p3)p3.status=a.status;
      return n;
    }
    case "PROJ_ADD": n.projects.push(a.data); return n;
    case "CL_ADD": n.clients.push(a.data); return n;
    case "INV_ADD": n.invoices.push(a.data); return n;
    case "INV_PAY":{
      var inv=n.invoices.find(function(x){return x.id===a.id});
      if(inv)inv.st="bezahlt";
      return n;
    }
    case "EXP_ADD": n.expenses.push(a.data); return n;
    case "TM_ADD": n.team.push(a.data); return n;
    case "TM_UPDATE":{
      var m=n.team.find(function(x){return x.id===a.id});
      if(m){Object.keys(a.data).forEach(function(k){m[k]=a.data[k]})}
      return n;
    }
    case "TM_DEL": n.team=n.team.filter(function(x){return x.id!==a.id}); return n;
    case "LD_ADD": n.leads.unshift(a.data); return n;
    case "LD_UPDATE":{
      var ld=n.leads.find(function(x){return x.id===a.id});
      if(ld){Object.keys(a.data).forEach(function(k){ld[k]=a.data[k]})}
      return n;
    }
    case "LD_DEL": n.leads=n.leads.filter(function(x){return x.id!==a.id}); return n;
    case "LD_CONV":{
      var lead=n.leads.find(function(x){return x.id===a.lid});
      if(lead){
        lead.conv=true;
        n.clients.push({id:mkId(),name:lead.name,niche:lead.niche||"Coach",email:a.email||"",phone:a.phone||"",linkedin:lead.url||"",paket:a.paket||"Pilot-Projekt",status:"Lead",lastContact:today(),foundationCall:false,prodDate:"",delivered:false,notes:lead.hl+" "+lead.notes,src:"LinkedIn"});
      }
      return n;
    }
    case "NOTE_ADD": n.notes.unshift(a.data); return n;
    case "NOTE_DEL": n.notes=n.notes.filter(function(x){return x.id!==a.id}); return n;
    default: return n;
  }
}

// ── Storage ──
var SKEY="jv-os-v4";
async function saveData(s){
  try{
    var d={team:s.team,clients:s.clients,projects:s.projects,invoices:s.invoices,expenses:s.expenses,leads:s.leads,notes:s.notes,goal:s.goal};
    await window.storage.set(SKEY,JSON.stringify(d));
  }catch(e){/* ignore */}
}
async function loadData(){
  try{
    var r=await window.storage.get(SKEY);
    if(r&&r.value)return JSON.parse(r.value);
    return null;
  }catch(e){return null}
}

// ── UI Components ──
function Badge(p){
  var colors={"default":[GOLDD,GOLD,GOLDB],"ok":[OKD,OK,"rgba(107,203,119,0.25)"],"err":[ERRD,ERR,"rgba(255,107,107,0.25)"],"muted":["rgba(154,151,146,0.1)",DIM,"rgba(154,151,146,0.2)"],"li":[LID,LI,"rgba(10,102,194,0.3)"],"warn":[WARND,WARN,"rgba(255,217,61,0.25)"],"ai":[AID,AI,"rgba(167,139,250,0.25)"]};
  var c=colors[p.c||"default"]||colors["default"];
  return <span style={{display:"inline-flex",alignItems:"center",padding:p.s?"2px 8px":"4px 12px",borderRadius:20,fontSize:p.s?10:12,fontWeight:600,background:c[0],color:c[1],border:"1px solid "+c[2],fontFamily:FF,whiteSpace:"nowrap"}}>{p.t}</span>;
}

function Crd(p){
  return <div onClick={p.click} style={Object.assign({},{background:CARD,borderRadius:14,border:"1px solid "+BDR,padding:24,transition:"all 0.2s",cursor:p.click?"pointer":"default"},p.sx||{})} onMouseEnter={function(e){if(p.click)e.currentTarget.style.borderColor=GOLDB}} onMouseLeave={function(e){if(p.click)e.currentTarget.style.borderColor=BDR}}>{p.children}</div>;
}

function Bt(p){
  var styles={primary:{background:GOLD,color:BG},ghost:{background:"transparent",color:DIM,border:"1px solid "+BDR},err:{background:ERRD,color:ERR},li:{background:LI,color:"#fff"},ai:{background:AI,color:"#fff"}};
  var st=styles[p.v||"primary"]||styles.primary;
  var I=p.icon;
  return <button disabled={p.off} onClick={p.click} style={Object.assign({},{display:"inline-flex",alignItems:"center",gap:7,border:"none",cursor:p.off?"not-allowed":"pointer",borderRadius:10,fontFamily:FF,fontWeight:600,fontSize:p.sm?11:13,padding:p.sm?"5px 12px":"10px 20px",opacity:p.off?0.5:1},st,p.sx||{})}>{I?<I size={p.sm?13:16}/>:null}{p.t}</button>;
}

function Inp2(p){
  return <div style={{display:"flex",flexDirection:"column",gap:5}}>{p.lb?<label style={{fontSize:11,color:DIM,fontWeight:600,fontFamily:FF}}>{p.lb}</label>:null}<input type={p.tp||"text"} value={p.val} onChange={p.set} placeholder={p.ph||""} maxLength={p.ml||999} readOnly={p.ro||false} onKeyDown={p.kd||null} style={Object.assign({},{background:BG,border:"1px solid "+BDR,borderRadius:10,padding:"9px 13px",color:TXT,fontSize:13,fontFamily:FF,outline:"none",width:"100%",boxSizing:"border-box"},p.sx||{})} onFocus={function(e){e.target.style.borderColor=GOLDB}} onBlur={function(e){e.target.style.borderColor=BDR}}/></div>;
}

function Sel2(p){
  return <div style={{display:"flex",flexDirection:"column",gap:5}}>{p.lb?<label style={{fontSize:11,color:DIM,fontWeight:600,fontFamily:FF}}>{p.lb}</label>:null}<select value={p.val} onChange={p.set} style={Object.assign({},{background:BG,border:"1px solid "+BDR,borderRadius:10,padding:"9px 13px",color:TXT,fontSize:13,fontFamily:FF,outline:"none",appearance:"none",cursor:"pointer",width:"100%",boxSizing:"border-box"},p.sx||{})}>{(p.opts||[]).map(function(o,i){return <option key={i} value={o[0]} style={{background:BG}}>{o[1]}</option>})}</select></div>;
}

function Txt2(p){
  return <div style={{display:"flex",flexDirection:"column",gap:5}}>{p.lb?<label style={{fontSize:11,color:DIM,fontWeight:600,fontFamily:FF}}>{p.lb}</label>:null}<textarea value={p.val} onChange={p.set} rows={p.rows||3} placeholder={p.ph||""} style={{width:"100%",boxSizing:"border-box",background:BG,border:"1px solid "+BDR,borderRadius:10,padding:"9px 13px",color:TXT,fontSize:13,fontFamily:FF,outline:"none",resize:"vertical",lineHeight:1.6}}/></div>;
}

function Mdl(p){
  if(!p.show)return null;
  return <div style={{position:"fixed",inset:0,zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.7)",backdropFilter:"blur(8px)"}} onClick={p.close}><div onClick={function(e){e.stopPropagation()}} style={{background:CARD,borderRadius:18,border:"1px solid "+BDRL,width:p.w||520,maxWidth:"92vw",maxHeight:"85vh",overflow:"auto",padding:28}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}><h2 style={{fontFamily:FD,fontStyle:"italic",fontSize:21,color:TXT,margin:0}}>{p.title}</h2><button onClick={p.close} style={{background:"none",border:"none",cursor:"pointer",color:DIM}}><X size={18}/></button></div>{p.children}</div></div>;
}

function Bar2(p){
  var pct=p.max>0?Math.min(p.val/p.max*100,100):0;
  return <div style={{width:"100%",height:p.h||6,background:"rgba(240,237,230,0.06)",borderRadius:p.h||6,overflow:"hidden"}}><div style={{width:pct+"%",height:"100%",background:GOLD,borderRadius:p.h||6,transition:"width 0.5s"}}/></div>;
}

function Tog(p){
  return <button onClick={p.flip} style={{width:40,height:22,borderRadius:11,border:"none",cursor:"pointer",background:p.on?GOLD:"rgba(154,151,146,0.3)",position:"relative",transition:"background 0.2s",flexShrink:0}}><div style={{width:16,height:16,borderRadius:8,background:p.on?BG:"#fff",position:"absolute",top:3,left:p.on?21:3,transition:"left 0.2s"}}/></button>;
}

// ── Helper to get current user ──
function getU(s){
  if(!s.loggedIn||!s.userId)return null;
  return s.team.find(function(m){return m.id===s.userId})||null;
}
function getName(team,id){
  var m=team.find(function(x){return x.id===id});
  return m?m.name.split(" ")[0]:"?";
}

// ── LOGIN ──
function LoginPage(p){
  var s=p.s,d=p.d;
  var _uid=useState("");var selUid=_uid[0];var setSelUid=_uid[1];
  var _pin=useState("");var pin=_pin[0];var setPin=_pin[1];
  var _err=useState("");var err=_err[0];var setErr=_err[1];

  function doLogin(){
    var u=s.team.find(function(m){return m.id===selUid});
    if(!u){setErr("Benutzer waehlen");return;}
    if(u.pin!==pin){setErr("Falsche PIN");return;}
    d({type:"LOGIN",uid:u.id});
  }

  return <div style={{minHeight:"100vh",background:BG,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FF}}>
    <div style={{width:380,padding:44,background:CARD,borderRadius:20,border:"1px solid "+BDR,textAlign:"center"}}>
      <div style={{width:60,height:60,borderRadius:16,background:"linear-gradient(135deg,"+GOLD+",rgba(232,201,122,0.5))",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",fontSize:22,fontWeight:800,color:BG}}>{"JV"}</div>
      <h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:26,color:TXT,margin:"0 0 6px"}}>{"JAVisuals OS"}</h1>
      <p style={{color:DIM,fontSize:13,margin:"0 0 28px"}}>{"Anmelden um fortzufahren"}</p>
      <div style={{display:"flex",flexDirection:"column",gap:14,textAlign:"left"}}>
        <Sel2 lb="Benutzer" val={selUid} set={function(e){setSelUid(e.target.value);setErr("")}} opts={[["","-- Waehlen --"]].concat(s.team.filter(function(m){return m.active}).map(function(m){return [m.id,m.name+" ("+m.role+")"]}))}/>
        <Inp2 lb="PIN" tp="password" ml={4} val={pin} set={function(e){setPin(e.target.value.replace(/\D/g,""))}} ph="4-stellige PIN" kd={function(e){if(e.key==="Enter")doLogin()}}/>
        {err?<p style={{color:ERR,fontSize:12,margin:0}}>{err}</p>:null}
        <Bt click={doLogin} off={!selUid} icon={Lock} t="Anmelden"/>
      </div>
    </div>
  </div>;
}

// ── DASHBOARD ──
function DashPage(p){
  var s=p.s,d=p.d,go=p.go,goP=p.goP;
  var u=getU(s);if(!u)return null;
  var myTasks=s.projects.flatMap(function(pr){return pr.tasks.filter(function(t){return !t.done&&(u.role==="admin"||t.who===u.id)})}).slice(0,5);
  var activeP=s.projects.filter(function(pr){return pr.status!=="Abgeschlossen"});
  var paidM=u.pFin?s.invoices.filter(function(i){return i.st==="bezahlt"&&i.date.startsWith("2026-03")}).reduce(function(a,i){return a+i.amt},0):0;
  var leads=s.leads.filter(function(l){return !l.conv}).length;

  return <div style={{display:"flex",flexDirection:"column",gap:26}}>
    <div><p style={{color:DIM,fontSize:13,margin:"0 0 3px"}}>{"Willkommen,"}</p><h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{u.name}</h1></div>
    <div style={{display:"grid",gridTemplateColumns:u.pFin?"repeat(4,1fr)":"repeat(3,1fr)",gap:14}}>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Meine Aufgaben"}</p><p style={{color:TXT,fontSize:26,margin:0,fontWeight:700}}>{String(myTasks.length)}</p></Crd>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Aktive Projekte"}</p><p style={{color:TXT,fontSize:26,margin:0,fontWeight:700}}>{String(activeP.length)}</p></Crd>
      {u.pCli?<Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"LinkedIn Leads"}</p><p style={{color:LI,fontSize:26,margin:0,fontWeight:700}}>{String(leads)}</p></Crd>:null}
      {u.pFin?<Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Umsatz Maerz"}</p><p style={{color:GOLD,fontSize:26,margin:0,fontWeight:700}}>{(paidM/1000).toFixed(1)+"k"}</p></Crd>:null}
    </div>
    {u.pFin?<Crd>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700}}>{"Monatsziel"}</h3><span style={{color:GOLD,fontSize:14,fontWeight:700}}>{Math.round(paidM/s.goal*100)+"%"}</span></div>
      <Bar2 val={paidM} max={s.goal} h={8}/>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:10}}><span style={{color:DIM,fontSize:12}}>{paidM.toLocaleString("de-DE")+" EUR"}</span><span style={{color:DIM,fontSize:12}}>{"Ziel: "+s.goal.toLocaleString("de-DE")+" EUR"}</span></div>
    </Crd>:null}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <Crd>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700}}>{"Aufgaben"}</h3><Bt sm v="ghost" click={function(){go("projects")}} t="Alle"/></div>
        {myTasks.map(function(t){
          var pr=s.projects.find(function(p2){return p2.tasks.some(function(x){return x.id===t.id})});
          var cl=pr?s.clients.find(function(c){return c.id===pr.cid}):null;
          return <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:8}} onMouseEnter={function(e){e.currentTarget.style.background=BG}} onMouseLeave={function(e){e.currentTarget.style.background="transparent"}}>
            <button onClick={function(){if(pr)d({type:"TASK_TOGGLE",pid:pr.id,tid:t.id})}} style={{background:"none",border:"2px solid "+GOLDB,borderRadius:5,width:18,height:18,cursor:"pointer",flexShrink:0}}/>
            <div style={{flex:1}}><p style={{color:TXT,fontSize:13,margin:0,fontWeight:500}}>{t.title}</p><p style={{color:DIM,fontSize:11,margin:0}}>{u.pCli&&cl?cl.name:pr?pr.paket:""}</p></div>
            <Badge s t={getName(s.team,t.who)} c="muted"/>
          </div>;
        })}
      </Crd>
      <Crd>
        <h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700,marginBottom:16}}>{"Projekte"}</h3>
        {activeP.slice(0,4).map(function(pr){
          var cl=s.clients.find(function(c){return c.id===pr.cid});
          var dn=pr.tasks.filter(function(t){return t.done}).length;
          return <div key={pr.id} onClick={function(){goP(pr.id);go("projects")}} style={{padding:12,background:BG,borderRadius:10,border:"1px solid "+BDR,marginBottom:7,cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.borderColor=GOLDB}} onMouseLeave={function(e){e.currentTarget.style.borderColor=BDR}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{color:TXT,fontWeight:600,fontSize:13}}>{u.pCli&&cl?cl.name:pr.paket}</span><Badge s t={pr.paket}/></div>
            <Bar2 val={dn} max={pr.tasks.length} h={3}/><span style={{color:DIM,fontSize:10}}>{dn+"/"+pr.tasks.length}</span>
          </div>;
        })}
      </Crd>
    </div>
  </div>;
}

// ── PROJECTS ──
function ProjPage(p){
  var s=p.s,d=p.d,sel=p.sel,setSel=p.setSel;
  var u=getU(s);if(!u)return null;
  var _showN=useState(false);var showN=_showN[0];var setShowN=_showN[1];
  var _np=useState({cid:"",paket:"Pilot-Projekt"});var np=_np[0];var setNp=_np[1];
  var _td=useState(null);var td=_td[0];var setTd=_td[1];

  var pr=s.projects.find(function(x){return x.id===sel});
  if(pr){
    var cl=s.clients.find(function(c){return c.id===pr.cid});
    var dn=pr.tasks.filter(function(t){return t.done}).length;
    var myT=u.role==="admin"?pr.tasks:pr.tasks.filter(function(t){return t.who===u.id});
    return <div style={{display:"flex",flexDirection:"column",gap:22}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <button onClick={function(){setSel(null)}} style={{background:BG,border:"1px solid "+BDR,borderRadius:7,padding:"5px 9px",cursor:"pointer",color:DIM}}><ChevronLeft size={15}/></button>
        <div><h2 style={{fontFamily:FD,fontStyle:"italic",fontSize:22,color:TXT,margin:0}}>{u.pCli&&cl?cl.name:pr.paket}</h2><p style={{color:DIM,fontSize:12,margin:0}}>{pr.paket+" | "+pr.status}</p></div>
        {u.role==="admin"?<Sel2 val={pr.status} set={function(e){d({type:"PROJ_STATUS",pid:pr.id,status:e.target.value})}} opts={STATUSES.map(function(x){return[x,x]})} sx={{marginLeft:"auto",padding:"5px 10px",fontSize:11,width:"auto"}}/>:null}
      </div>
      <Crd><div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{color:DIM,fontSize:12,fontWeight:600}}>{"Fortschritt"}</span><span style={{color:GOLD,fontSize:13,fontWeight:700}}>{Math.round(dn/pr.tasks.length*100)+"%"}</span></div><Bar2 val={dn} max={pr.tasks.length} h={5}/></Crd>
      <Crd sx={{padding:0}}>
        <div style={{padding:"16px 22px",borderBottom:"1px solid "+BDR}}><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700}}>{(u.role==="admin"?"Alle":"Meine")+" Aufgaben ("+myT.length+")"}</h3></div>
        {myT.map(function(t,i){return <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 22px",borderBottom:i<myT.length-1?"1px solid "+BDR:"none",cursor:"pointer"}} onClick={function(){setTd(JSON.parse(JSON.stringify(t)))}}>
          <button onClick={function(e){e.stopPropagation();d({type:"TASK_TOGGLE",pid:pr.id,tid:t.id})}} style={{background:t.done?GOLD:"none",border:"2px solid "+(t.done?GOLD:BDRL),borderRadius:5,width:20,height:20,cursor:"pointer",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>{t.done?<Check size={13} color={BG}/>:null}</button>
          <span style={{color:t.done?DIM:TXT,fontSize:13,fontWeight:500,flex:1,textDecoration:t.done?"line-through":"none",opacity:t.done?0.5:1}}>{t.title}</span>
          <Badge s t={getName(s.team,t.who)} c="muted"/>
        </div>})}
      </Crd>
      <Mdl show={!!td} close={function(){setTd(null)}} title="Aufgabe">
        {td?<div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Inp2 lb="Titel" val={td.title} ro/>
          {u.role==="admin"?<Sel2 lb="Zustaendig" val={td.who} set={function(e){var nw=e.target.value;d({type:"TASK_UPDATE",pid:pr.id,tid:td.id,data:{who:nw}});setTd(Object.assign({},td,{who:nw}))}} opts={s.team.filter(function(m){return m.active}).map(function(m){return[m.id,m.name]})}/>:null}
          <Inp2 lb="Deadline" tp="date" val={td.due} set={function(e){var nw=e.target.value;d({type:"TASK_UPDATE",pid:pr.id,tid:td.id,data:{due:nw}});setTd(Object.assign({},td,{due:nw}))}}/>
          <Txt2 lb="Notizen" val={td.notes} set={function(e){var nw=e.target.value;d({type:"TASK_UPDATE",pid:pr.id,tid:td.id,data:{notes:nw}});setTd(Object.assign({},td,{notes:nw}))}}/>
          <Bt click={function(){setTd(null)}} t="Fertig"/>
        </div>:null}
      </Mdl>
    </div>;
  }

  return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{"Projekte"}</h1>{u.role==="admin"?<Bt icon={Plus} click={function(){setShowN(true)}} t="Neu"/>:null}</div>
    <Crd sx={{padding:0}}>{s.projects.map(function(pr2,i){
      var cl2=s.clients.find(function(c){return c.id===pr2.cid});
      var dn2=pr2.tasks.filter(function(t){return t.done}).length;
      return <div key={pr2.id} onClick={function(){setSel(pr2.id)}} style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr 28px",gap:10,alignItems:"center",padding:"13px 22px",borderBottom:i<s.projects.length-1?"1px solid "+BDR:"none",cursor:"pointer"}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(232,201,122,0.03)"}} onMouseLeave={function(e){e.currentTarget.style.background="transparent"}}>
        <span style={{color:TXT,fontSize:13,fontWeight:600}}>{u.pCli&&cl2?cl2.name:pr2.paket}</span>
        <Badge s t={pr2.paket}/>
        <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:6,height:6,borderRadius:3,background:SCOL[pr2.status]||DIM}}/><span style={{color:DIM,fontSize:11}}>{pr2.status}</span></div>
        <div><Bar2 val={dn2} max={pr2.tasks.length} h={3}/></div>
        <ChevronRight size={13} color={DIM}/>
      </div>;
    })}</Crd>
    <Mdl show={showN} close={function(){setShowN(false)}} title="Neues Projekt"><div style={{display:"flex",flexDirection:"column",gap:14}}>
      <Sel2 lb="Kunde" val={np.cid} set={function(e){setNp({cid:e.target.value,paket:np.paket})}} opts={[["","-- Waehlen --"]].concat(s.clients.map(function(c){return[c.id,c.name]}))}/>
      <Sel2 lb="Paket" val={np.paket} set={function(e){setNp({cid:np.cid,paket:e.target.value})}} opts={[["Pilot-Projekt","Pilot-Projekt"],["Trust System","Trust System"]]}/>
      <Bt click={function(){if(!np.cid)return;var tasks=(np.paket==="Pilot-Projekt"?PILOT_T:TRUST_T).map(function(t){return{id:mkId(),title:t,done:false,who:"u1",due:"",notes:""}});d({type:"PROJ_ADD",data:{id:mkId(),cid:np.cid,paket:np.paket,status:"Lead",tasks:tasks}});setShowN(false)}} off={!np.cid} t="Anlegen"/>
    </div></Mdl>
  </div>;
}

// ── CRM ──
function CRMPage(p){
  var s=p.s,d=p.d;var u=getU(s);if(!u||!u.pCli)return <Crd sx={{textAlign:"center",padding:40}}><Lock size={36} color={DIM} style={{margin:"0 auto 14px"}}/><p style={{color:DIM}}>{"Kein Zugriff"}</p></Crd>;
  var _sel=useState(null);var sel=_sel[0];var setSel=_sel[1];
  var _showN=useState(false);var showN=_showN[0];var setShowN=_showN[1];
  var _nc=useState({name:"",niche:"Business Coach",email:"",phone:"",linkedin:"",paket:"Pilot-Projekt"});var nc=_nc[0];var setNc=_nc[1];
  var cl=s.clients.find(function(c){return c.id===sel});
  if(cl)return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    <div style={{display:"flex",alignItems:"center",gap:10}}><button onClick={function(){setSel(null)}} style={{background:BG,border:"1px solid "+BDR,borderRadius:7,padding:"5px 9px",cursor:"pointer",color:DIM}}><ChevronLeft size={15}/></button><div><h2 style={{fontFamily:FD,fontStyle:"italic",fontSize:22,color:TXT,margin:0}}>{cl.name}</h2><p style={{color:DIM,fontSize:12,margin:0}}>{cl.niche+" | "+cl.paket}</p></div></div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <Crd><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700,marginBottom:16}}>{"Kontakt"}</h3>
        <p style={{color:DIM,fontSize:11,margin:"0 0 2px",fontWeight:600}}>{"EMAIL"}</p><p style={{color:TXT,fontSize:13,margin:"0 0 12px"}}>{cl.email||"-"}</p>
        <p style={{color:DIM,fontSize:11,margin:"0 0 2px",fontWeight:600}}>{"TELEFON"}</p><p style={{color:TXT,fontSize:13,margin:"0 0 12px"}}>{cl.phone||"-"}</p>
        <p style={{color:DIM,fontSize:11,margin:"0 0 2px",fontWeight:600}}>{"LINKEDIN"}</p><p style={{color:TXT,fontSize:13,margin:0}}>{cl.linkedin||"-"}</p>
      </Crd>
      <Crd><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700,marginBottom:16}}>{"Status"}</h3>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{color:DIM,fontSize:12}}>{"Foundation Call"}</span><Badge s t={cl.foundationCall?"Ja":"Nein"} c={cl.foundationCall?"ok":"muted"}/></div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{color:DIM,fontSize:12}}>{"Production Day"}</span><Badge s t={cl.prodDate||"TBD"}/></div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}><span style={{color:DIM,fontSize:12}}>{"Delivered"}</span><Badge s t={cl.delivered?"Ja":"Nein"} c={cl.delivered?"ok":"muted"}/></div>
        <div style={{display:"flex",justifyContent:"space-between"}}><span style={{color:DIM,fontSize:12}}>{"Letzter Kontakt"}</span><Badge s t={cl.lastContact} c="muted"/></div>
      </Crd>
    </div>
    <Crd><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700,marginBottom:10}}>{"Notizen"}</h3><p style={{color:DIM,fontSize:13,lineHeight:1.7,margin:0,whiteSpace:"pre-wrap"}}>{cl.notes||"-"}</p></Crd>
  </div>;
  return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    <div style={{display:"flex",justifyContent:"space-between"}}><h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{"CRM"}</h1><Bt icon={UserPlus} click={function(){setShowN(true)}} t="Neuer Kunde"/></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:14}}>{s.clients.map(function(c){return <Crd key={c.id} click={function(){setSel(c.id)}}><div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}><div><p style={{color:TXT,fontSize:15,fontWeight:600,margin:0}}>{c.name}</p><p style={{color:DIM,fontSize:12,margin:"3px 0 0"}}>{c.niche}</p></div><Badge s t={c.paket}/></div><div style={{display:"flex",gap:6}}><Badge s t="Foundation" c={c.foundationCall?"ok":"muted"}/>{c.src==="LinkedIn"?<Badge s t="LinkedIn" c="li"/>:null}</div></Crd>})}</div>
    <Mdl show={showN} close={function(){setShowN(false)}} title="Neuer Kunde"><div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Inp2 lb="Name" val={nc.name} set={function(e){setNc(Object.assign({},nc,{name:e.target.value}))}}/>
      <Sel2 lb="Nische" val={nc.niche} set={function(e){setNc(Object.assign({},nc,{niche:e.target.value}))}} opts={NICHES.map(function(n){return[n,n]})}/>
      <Inp2 lb="E-Mail" val={nc.email} set={function(e){setNc(Object.assign({},nc,{email:e.target.value}))}}/>
      <Inp2 lb="Telefon" val={nc.phone} set={function(e){setNc(Object.assign({},nc,{phone:e.target.value}))}}/>
      <Inp2 lb="LinkedIn" val={nc.linkedin} set={function(e){setNc(Object.assign({},nc,{linkedin:e.target.value}))}}/>
      <Sel2 lb="Paket" val={nc.paket} set={function(e){setNc(Object.assign({},nc,{paket:e.target.value}))}} opts={[["Pilot-Projekt","Pilot-Projekt"],["Trust System","Trust System"]]}/>
      <Bt click={function(){if(!nc.name)return;d({type:"CL_ADD",data:{id:mkId(),name:nc.name,niche:nc.niche,email:nc.email,phone:nc.phone,linkedin:nc.linkedin,paket:nc.paket,status:"Lead",lastContact:today(),foundationCall:false,prodDate:"",delivered:false,notes:"",src:"Manuell"}});setShowN(false);setNc({name:"",niche:"Business Coach",email:"",phone:"",linkedin:"",paket:"Pilot-Projekt"})}} off={!nc.name} t="Anlegen"/>
    </div></Mdl>
  </div>;
}

// ── FINANCE ──
function FinPage(p){
  var s=p.s,d=p.d;var u=getU(s);if(!u||!u.pFin)return <Crd sx={{textAlign:"center",padding:40}}><Lock size={36} color={DIM} style={{margin:"0 auto 14px"}}/><p style={{color:DIM}}>{"Kein Zugriff"}</p></Crd>;
  var _si=useState(false);var showI=_si[0];var setShowI=_si[1];
  var _se=useState(false);var showE=_se[0];var setShowE=_se[1];
  var _ni=useState({cid:"",amt:"",desc:"",due:""});var ni=_ni[0];var setNi=_ni[1];
  var _ne=useState({desc:"",amt:"",cat:"Freelancer"});var ne=_ne[0];var setNe=_ne[1];
  var paid=s.invoices.filter(function(i){return i.st==="bezahlt"}).reduce(function(a,i){return a+i.amt},0);
  var open=s.invoices.filter(function(i){return i.st==="offen"}).reduce(function(a,i){return a+i.amt},0);
  var tExp=s.expenses.reduce(function(a,e){return a+e.amt},0);
  return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    <div style={{display:"flex",justifyContent:"space-between"}}><h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{"Finanzen"}</h1><div style={{display:"flex",gap:7}}><Bt icon={Receipt} click={function(){setShowI(true)}} t="Rechnung"/><Bt v="ghost" icon={Wallet} click={function(){setShowE(true)}} t="Ausgabe"/></div></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14}}>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Einnahmen"}</p><p style={{color:OK,fontSize:22,fontWeight:700,margin:0}}>{paid.toLocaleString("de-DE")+" EUR"}</p></Crd>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Offen"}</p><p style={{color:WARN,fontSize:22,fontWeight:700,margin:0}}>{open.toLocaleString("de-DE")+" EUR"}</p></Crd>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Ausgaben"}</p><p style={{color:ERR,fontSize:22,fontWeight:700,margin:0}}>{tExp.toLocaleString("de-DE")+" EUR"}</p></Crd>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Gewinn"}</p><p style={{color:GOLD,fontSize:22,fontWeight:700,margin:0}}>{(paid-tExp).toLocaleString("de-DE")+" EUR"}</p></Crd>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
      <Crd sx={{padding:0}}><div style={{padding:"16px 22px",borderBottom:"1px solid "+BDR}}><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700}}>{"Rechnungen"}</h3></div>{s.invoices.map(function(inv,idx){var cl=s.clients.find(function(c){return c.id===inv.cid});return <div key={inv.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 22px",borderBottom:idx<s.invoices.length-1?"1px solid "+BDR:"none"}}><div><p style={{color:TXT,fontSize:13,margin:0,fontWeight:500}}>{inv.desc}</p><p style={{color:DIM,fontSize:11,margin:0}}>{cl?cl.name:""}</p></div><div style={{display:"flex",alignItems:"center",gap:7}}><span style={{color:TXT,fontWeight:600,fontSize:13}}>{inv.amt.toLocaleString("de-DE")}</span><Badge s t={inv.st==="bezahlt"?"Bezahlt":"Offen"} c={inv.st==="bezahlt"?"ok":"default"}/>{inv.st==="offen"?<button onClick={function(){d({type:"INV_PAY",id:inv.id})}} style={{background:"none",border:"none",cursor:"pointer",color:OK}}><Check size={15}/></button>:null}</div></div>})}</Crd>
      <Crd sx={{padding:0}}><div style={{padding:"16px 22px",borderBottom:"1px solid "+BDR}}><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700}}>{"Ausgaben"}</h3></div>{s.expenses.map(function(e,idx){return <div key={e.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 22px",borderBottom:idx<s.expenses.length-1?"1px solid "+BDR:"none"}}><div><p style={{color:TXT,fontSize:13,margin:0}}>{e.desc}</p><p style={{color:DIM,fontSize:11,margin:0}}>{e.date}</p></div><div style={{display:"flex",alignItems:"center",gap:6}}><span style={{color:ERR,fontWeight:600}}>{"-"+e.amt}</span><Badge s t={e.cat} c="muted"/></div></div>})}</Crd>
    </div>
    <Mdl show={showI} close={function(){setShowI(false)}} title="Rechnung"><div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Sel2 lb="Kunde" val={ni.cid} set={function(e){setNi(Object.assign({},ni,{cid:e.target.value}))}} opts={[["","--"]].concat(s.clients.map(function(c){return[c.id,c.name]}))}/>
      <Inp2 lb="Betrag" tp="number" val={ni.amt} set={function(e){setNi(Object.assign({},ni,{amt:e.target.value}))}}/>
      <Inp2 lb="Beschreibung" val={ni.desc} set={function(e){setNi(Object.assign({},ni,{desc:e.target.value}))}}/>
      <Inp2 lb="Faellig" tp="date" val={ni.due} set={function(e){setNi(Object.assign({},ni,{due:e.target.value}))}}/>
      <Bt click={function(){d({type:"INV_ADD",data:{id:mkId(),cid:ni.cid,amt:parseFloat(ni.amt)||0,st:"offen",date:today(),due:ni.due,desc:ni.desc}});setShowI(false);setNi({cid:"",amt:"",desc:"",due:""})}} off={!ni.cid||!ni.amt} t="Erstellen"/>
    </div></Mdl>
    <Mdl show={showE} close={function(){setShowE(false)}} title="Ausgabe"><div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Inp2 lb="Beschreibung" val={ne.desc} set={function(e){setNe(Object.assign({},ne,{desc:e.target.value}))}}/>
      <Inp2 lb="Betrag" tp="number" val={ne.amt} set={function(e){setNe(Object.assign({},ne,{amt:e.target.value}))}}/>
      <Sel2 lb="Kategorie" val={ne.cat} set={function(e){setNe(Object.assign({},ne,{cat:e.target.value}))}} opts={["Freelancer","Equipment","Software","Reise","Sonstiges"].map(function(x){return[x,x]})}/>
      <Bt click={function(){d({type:"EXP_ADD",data:{id:mkId(),desc:ne.desc,amt:parseFloat(ne.amt)||0,date:today(),cat:ne.cat}});setShowE(false);setNe({desc:"",amt:"",cat:"Freelancer"})}} off={!ne.desc||!ne.amt} t="Hinzufuegen"/>
    </div></Mdl>
  </div>;
}

// ── ADMIN ──
function AdminPage(p){
  var s=p.s,d=p.d;var u=getU(s);if(!u||!u.pTeam)return <Crd sx={{textAlign:"center",padding:40}}><Shield size={36} color={DIM} style={{margin:"0 auto 14px"}}/><p style={{color:DIM}}>{"Kein Zugriff"}</p></Crd>;
  var _showN=useState(false);var showN=_showN[0];var setShowN=_showN[1];
  var _eId=useState(null);var eId=_eId[0];var setEId=_eId[1];
  var _nm=useState({name:"",role:"freelancer",pin:"0000",spec:"",rate:"",pFin:false,pCli:false,pTeam:false});var nm=_nm[0];var setNm=_nm[1];
  var editM=eId?s.team.find(function(m){return m.id===eId}):null;

  return <div style={{display:"flex",flexDirection:"column",gap:24}}>
    <div style={{display:"flex",justifyContent:"space-between"}}><div><h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{"Admin Dashboard"}</h1><p style={{color:DIM,fontSize:13,margin:"4px 0 0"}}>{"Team & Berechtigungen verwalten"}</p></div><Bt icon={UserPlus} click={function(){setShowN(true)}} t="Mitarbeiter"/></div>
    {/* Permissions Table */}
    <Crd>
      <h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700,marginBottom:18}}>{"Berechtigungen"}</h3>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr",gap:8,padding:"0 0 12px",borderBottom:"1px solid "+BDR}}>
        <span style={{color:DIM,fontSize:10,fontWeight:700,textTransform:"uppercase"}}>{"Name"}</span>
        <span style={{color:DIM,fontSize:10,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{"Rolle"}</span>
        <span style={{color:DIM,fontSize:10,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{"Finanzen"}</span>
        <span style={{color:DIM,fontSize:10,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{"Kunden"}</span>
        <span style={{color:DIM,fontSize:10,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{"Team"}</span>
        <span style={{color:DIM,fontSize:10,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{"Aktiv"}</span>
      </div>
      {s.team.map(function(m){
        return <div key={m.id} style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr",gap:8,alignItems:"center",padding:"14px 0",borderBottom:"1px solid "+BDR}}>
          <div><p style={{color:TXT,fontSize:14,fontWeight:600,margin:0}}>{m.name}</p><p style={{color:DIM,fontSize:11,margin:0}}>{m.spec+(m.rate?" | "+m.rate+" EUR":"")}</p></div>
          <div style={{textAlign:"center"}}><Badge s t={m.role} c={m.role==="admin"?"default":"muted"}/></div>
          <div style={{display:"flex",justifyContent:"center"}}><Tog on={!!m.pFin} flip={function(){d({type:"TM_UPDATE",id:m.id,data:{pFin:!m.pFin}})}}/></div>
          <div style={{display:"flex",justifyContent:"center"}}><Tog on={!!m.pCli} flip={function(){d({type:"TM_UPDATE",id:m.id,data:{pCli:!m.pCli}})}}/></div>
          <div style={{display:"flex",justifyContent:"center"}}><Tog on={!!m.pTeam} flip={function(){d({type:"TM_UPDATE",id:m.id,data:{pTeam:!m.pTeam}})}}/></div>
          <div style={{textAlign:"center"}}><Badge s t={m.active?"Aktiv":"Aus"} c={m.active?"ok":"err"}/></div>
        </div>;
      })}
    </Crd>
    {/* Cards */}
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:14}}>
      {s.team.map(function(m){return <Crd key={m.id}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}><div><p style={{color:TXT,fontSize:16,fontWeight:600,margin:0}}>{m.name}</p><p style={{color:DIM,fontSize:12,margin:"3px 0 0"}}>{m.spec+(m.rate?" | "+m.rate+" EUR/Tag":"")}</p></div><Badge s t={m.active?"Aktiv":"Inaktiv"} c={m.active?"ok":"err"}/></div>
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>{m.pFin?<Badge s t="Finanzen"/>:null}{m.pCli?<Badge s t="Kunden"/>:null}{m.pTeam?<Badge s t="Team"/>:null}{!m.pFin&&!m.pCli&&!m.pTeam?<Badge s t="Nur Aufgaben" c="muted"/>:null}</div>
        <div style={{display:"flex",gap:6}}>
          <Bt sm v="ghost" icon={Edit3} click={function(){setEId(m.id)}} t="Bearbeiten"/>
          {m.id!=="u1"?<Bt sm v="err" icon={Trash2} click={function(){d({type:"TM_DEL",id:m.id})}} t="Entfernen"/>:null}
          <Bt sm v="ghost" icon={m.active?EyeOff:Eye} click={function(){d({type:"TM_UPDATE",id:m.id,data:{active:!m.active}})}} t={m.active?"Aus":"An"}/>
        </div>
      </Crd>})}
    </div>
    {/* New */}
    <Mdl show={showN} close={function(){setShowN(false)}} title="Neuer Mitarbeiter"><div style={{display:"flex",flexDirection:"column",gap:12}}>
      <Inp2 lb="Name" val={nm.name} set={function(e){setNm(Object.assign({},nm,{name:e.target.value}))}}/>
      <Sel2 lb="Rolle" val={nm.role} set={function(e){setNm(Object.assign({},nm,{role:e.target.value}))}} opts={[["freelancer","Freelancer"],["admin","Admin"]]}/>
      <Inp2 lb="Spezialgebiet" val={nm.spec} set={function(e){setNm(Object.assign({},nm,{spec:e.target.value}))}} ph="Kameramann / Editor..."/>
      <Inp2 lb="Tagessatz" tp="number" val={nm.rate} set={function(e){setNm(Object.assign({},nm,{rate:e.target.value}))}}/>
      <Inp2 lb="PIN" tp="password" ml={4} val={nm.pin} set={function(e){setNm(Object.assign({},nm,{pin:e.target.value.replace(/\D/g,"")}))}}/>
      <p style={{color:DIM,fontSize:11,fontWeight:700,margin:"8px 0 0"}}>{"BERECHTIGUNGEN"}</p>
      <label style={{display:"flex",alignItems:"center",gap:10}}><input type="checkbox" checked={nm.pFin} onChange={function(e){setNm(Object.assign({},nm,{pFin:e.target.checked}))}}/><span style={{color:TXT,fontSize:13}}>{"Finanzen"}</span></label>
      <label style={{display:"flex",alignItems:"center",gap:10}}><input type="checkbox" checked={nm.pCli} onChange={function(e){setNm(Object.assign({},nm,{pCli:e.target.checked}))}}/><span style={{color:TXT,fontSize:13}}>{"Kunden"}</span></label>
      <label style={{display:"flex",alignItems:"center",gap:10}}><input type="checkbox" checked={nm.pTeam} onChange={function(e){setNm(Object.assign({},nm,{pTeam:e.target.checked}))}}/><span style={{color:TXT,fontSize:13}}>{"Team"}</span></label>
      <Bt click={function(){if(!nm.name)return;d({type:"TM_ADD",data:{id:mkId(),name:nm.name,role:nm.role,pin:nm.pin||"0000",pFin:nm.pFin,pCli:nm.pCli,pTeam:nm.pTeam,active:true,spec:nm.spec,rate:parseFloat(nm.rate)||0}});setShowN(false);setNm({name:"",role:"freelancer",pin:"0000",spec:"",rate:"",pFin:false,pCli:false,pTeam:false})}} off={!nm.name} t="Hinzufuegen"/>
    </div></Mdl>
    {/* Edit */}
    <Mdl show={!!editM} close={function(){setEId(null)}} title={editM?"Bearbeiten: "+editM.name:""}>
      {editM?<div style={{display:"flex",flexDirection:"column",gap:12}}>
        <Inp2 lb="Name" val={editM.name} set={function(e){d({type:"TM_UPDATE",id:editM.id,data:{name:e.target.value}})}}/>
        <Inp2 lb="Spezialgebiet" val={editM.spec||""} set={function(e){d({type:"TM_UPDATE",id:editM.id,data:{spec:e.target.value}})}}/>
        <Inp2 lb="Tagessatz" tp="number" val={String(editM.rate||"")} set={function(e){d({type:"TM_UPDATE",id:editM.id,data:{rate:parseFloat(e.target.value)||0}})}}/>
        <Inp2 lb="Neue PIN" tp="password" ml={4} val={editM.pin} set={function(e){d({type:"TM_UPDATE",id:editM.id,data:{pin:e.target.value.replace(/\D/g,"")}})}}/>
        <label style={{display:"flex",alignItems:"center",gap:10}}><input type="checkbox" checked={!!editM.active} onChange={function(e){d({type:"TM_UPDATE",id:editM.id,data:{active:e.target.checked}})}}/><span style={{color:TXT,fontSize:13}}>{"Aktiv"}</span></label>
        <Bt click={function(){setEId(null)}} t="Fertig"/>
      </div>:null}
    </Mdl>
  </div>;
}

// ── NOTES ──
function NotesPage(p){
  var s=p.s,d=p.d;
  var _txt=useState("");var txt=_txt[0];var setTxt=_txt[1];
  var _cat=useState("Content");var cat=_cat[0];var setCat=_cat[1];
  var cats=["Content","Angebot","Positioning","To-Do","Sonstiges"];
  function sv(){if(!txt.trim())return;d({type:"NOTE_ADD",data:{id:mkId(),text:txt.trim(),cat:cat,date:today()}});setTxt("")}
  return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    <h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{"Quick Capture"}</h1>
    <Crd sx={{borderColor:GOLDB}}>
      <div style={{display:"flex",gap:10}}>
        <textarea value={txt} onChange={function(e){setTxt(e.target.value)}} placeholder="Idee, Notiz, To-Do..." rows={2} onKeyDown={function(e){if(e.key==="Enter"&&e.metaKey)sv()}} style={{flex:1,background:BG,border:"1px solid "+BDR,borderRadius:10,padding:"9px 13px",color:TXT,fontSize:13,fontFamily:FF,outline:"none",resize:"none"}}/>
        <div style={{display:"flex",flexDirection:"column",gap:6,justifyContent:"space-between"}}><Sel2 val={cat} set={function(e){setCat(e.target.value)}} opts={cats.map(function(c){return[c,c]})} sx={{padding:"6px 9px",fontSize:11}}/><Bt sm icon={Plus} click={sv} t="Save"/></div>
      </div>
    </Crd>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12}}>{s.notes.map(function(n){return <Crd key={n.id}><div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><Badge s t={n.cat} c="muted"/><button onClick={function(){d({type:"NOTE_DEL",id:n.id})}} style={{background:"none",border:"none",cursor:"pointer",color:MUT}}><X size={13}/></button></div><p style={{color:TXT,fontSize:13,margin:0,lineHeight:1.5}}>{n.text}</p><p style={{color:MUT,fontSize:10,margin:"8px 0 0"}}>{n.date}</p></Crd>})}</div>
  </div>;
}

// ── REVIEW ──
function ReviewPage(p){
  var s=p.s;
  var done=s.projects.flatMap(function(pr){return pr.tasks.filter(function(t){return t.done})});
  var open=s.projects.flatMap(function(pr){return pr.tasks.filter(function(t){return!t.done})});
  var wr=s.invoices.filter(function(i){return i.st==="bezahlt"&&i.date>="2026-03-03"}).reduce(function(a,i){return a+i.amt},0);
  return <div style={{display:"flex",flexDirection:"column",gap:22}}>
    <h1 style={{fontFamily:FD,fontStyle:"italic",fontSize:28,color:TXT,margin:0}}>{"Review"}</h1>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Erledigt"}</p><p style={{color:OK,fontSize:28,fontWeight:700,margin:0}}>{String(done.length)}</p></Crd>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Offen"}</p><p style={{color:WARN,fontSize:28,fontWeight:700,margin:0}}>{String(open.length)}</p></Crd>
      <Crd><p style={{color:DIM,fontSize:10,margin:"0 0 8px",fontWeight:700,textTransform:"uppercase"}}>{"Wochenumsatz"}</p><p style={{color:GOLD,fontSize:28,fontWeight:700,margin:0}}>{wr.toLocaleString("de-DE")+" EUR"}</p></Crd>
    </div>
    <Crd><h3 style={{color:TXT,margin:0,fontSize:15,fontWeight:700,marginBottom:14}}>{"Prioritaeten"}</h3>{open.slice(0,5).map(function(t,i){var pr=s.projects.find(function(p2){return p2.tasks.some(function(x){return x.id===t.id})});var cl=pr?s.clients.find(function(c){return c.id===pr.cid}):null;return <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 13px",background:BG,borderRadius:9,border:"1px solid "+BDR,marginBottom:5}}><span style={{color:GOLD,fontWeight:700,width:18}}>{String(i+1)}</span><span style={{color:TXT,fontSize:13}}>{t.title+" ("+(cl?cl.name:pr?pr.paket:"")+")"}</span></div>})}</Crd>
  </div>;
}

// ── FAB ──
function FAB2(p){
  var d=p.d;
  var _o=useState(false);var o=_o[0];var setO=_o[1];
  var _t=useState("");var t=_t[0];var setT=_t[1];
  function sv(){if(!t.trim())return;d({type:"NOTE_ADD",data:{id:mkId(),text:t.trim(),cat:"To-Do",date:today()}});setT("");setO(false)}
  return <div>
    <button onClick={function(){setO(!o)}} style={{position:"fixed",bottom:24,right:24,width:48,height:48,borderRadius:13,background:GOLD,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px rgba(232,201,122,0.3)",zIndex:999,transition:"transform 0.2s",transform:o?"rotate(45deg)":"none"}}><Plus size={22} color={BG}/></button>
    {o?<div style={{position:"fixed",bottom:82,right:24,width:320,background:CARD,borderRadius:15,border:"1px solid "+GOLDB,padding:18,zIndex:999,boxShadow:"0 8px 28px rgba(0,0,0,0.5)"}}>
      <p style={{color:GOLD,fontSize:12,fontWeight:700,margin:"0 0 10px"}}>{"Quick Capture"}</p>
      <textarea value={t} onChange={function(e){setT(e.target.value)}} autoFocus rows={3} placeholder="Idee..." onKeyDown={function(e){if(e.key==="Enter"&&e.metaKey)sv()}} style={{width:"100%",boxSizing:"border-box",background:BG,border:"1px solid "+BDR,borderRadius:9,padding:10,color:TXT,fontSize:13,fontFamily:FF,outline:"none",resize:"none"}}/>
      <div style={{display:"flex",justifyContent:"flex-end",marginTop:8}}><Bt sm icon={Zap} click={sv} t="Save"/></div>
    </div>:null}
  </div>;
}

// ── MAIN ──
export default function BusinessOS(){
  var _s=useReducer(red,makeInit());var s=_s[0];var d=_s[1];
  var _page=useState("dashboard");var page=_page[0];var setPage=_page[1];
  var _selP=useState(null);var selP=_selP[0];var setSelP=_selP[1];
  var _loaded=useState(false);var loaded=_loaded[0];var setLoaded=_loaded[1];
  var _col=useState(false);var col=_col[0];var setCol=_col[1];
  var saveRef=useRef(null);

  useEffect(function(){
    loadData().then(function(saved){
      if(saved)d({type:"LOAD_DATA",data:saved});
      setLoaded(true);
    });
  },[]);

  useEffect(function(){
    if(!loaded||!s.loggedIn)return;
    if(saveRef.current)clearTimeout(saveRef.current);
    saveRef.current=setTimeout(function(){saveData(s)},1200);
  },[s,loaded]);

  var CSS='@import url("https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&display=swap");*{box-sizing:border-box}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(240,237,230,0.08);border-radius:3px}textarea::placeholder,input::placeholder{color:'+MUT+'}';

  if(!s.loggedIn)return <div><style>{CSS}</style><LoginPage s={s} d={d}/></div>;

  var u=getU(s);
  if(!u)return <div style={{color:TXT,fontFamily:FF,padding:40}}>{"Fehler: User nicht gefunden"}</div>;

  var nav=[
    {id:"dashboard",icon:LayoutDashboard,l:"Dashboard",show:true},
    {id:"projects",icon:FolderKanban,l:"Projekte",show:true},
    {id:"crm",icon:Users,l:"CRM",show:!!u.pCli},
    {id:"finance",icon:DollarSign,l:"Finanzen",show:!!u.pFin},
    {id:"admin",icon:Settings,l:"Admin",show:!!u.pTeam},
    {id:"notes",icon:Lightbulb,l:"Notizen",show:true},
    {id:"review",icon:ClipboardCheck,l:"Review",show:true},
  ].filter(function(n){return n.show});

  var pageContent=null;
  if(page==="dashboard")pageContent=<DashPage s={s} d={d} go={setPage} goP={setSelP}/>;
  else if(page==="projects")pageContent=<ProjPage s={s} d={d} sel={selP} setSel={setSelP}/>;
  else if(page==="crm")pageContent=<CRMPage s={s} d={d}/>;
  else if(page==="finance")pageContent=<FinPage s={s} d={d}/>;
  else if(page==="admin")pageContent=<AdminPage s={s} d={d}/>;
  else if(page==="notes")pageContent=<NotesPage s={s} d={d}/>;
  else if(page==="review")pageContent=<ReviewPage s={s}/>;
  else pageContent=<DashPage s={s} d={d} go={setPage} goP={setSelP}/>;

  return <div style={{fontFamily:FF,background:BG,color:TXT,minHeight:"100vh",display:"flex"}}>
    <style>{CSS}</style>
    <nav style={{width:col?68:220,height:"100vh",position:"sticky",top:0,background:CARD,borderRight:"1px solid "+BDR,display:"flex",flexDirection:"column",transition:"width 0.25s",flexShrink:0,overflow:"hidden"}}>
      <div style={{padding:col?"18px 14px":"18px",borderBottom:"1px solid "+BDR,display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,"+GOLD+",rgba(232,201,122,0.5))",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:15,fontWeight:800,color:BG}}>{"JV"}</div>
        {col?null:<div><p style={{margin:0,fontSize:14,fontWeight:700,color:TXT}}>{"JAVisuals"}</p><p style={{margin:0,fontSize:10,color:DIM}}>{"Business OS"}</p></div>}
      </div>
      <div style={{flex:1,padding:"10px 7px",display:"flex",flexDirection:"column",gap:1,overflowY:"auto"}}>
        {nav.map(function(item){
          var active=page===item.id;
          var Icon=item.icon;
          return <button key={item.id} onClick={function(){setPage(item.id);setSelP(null)}} style={{display:"flex",alignItems:"center",gap:10,padding:col?"9px 14px":"9px 12px",borderRadius:9,border:"none",cursor:"pointer",width:"100%",background:active?GOLDD:"transparent",color:active?GOLD:DIM,transition:"all 0.2s",fontFamily:FF,fontSize:12,fontWeight:600,justifyContent:col?"center":"flex-start"}} onMouseEnter={function(e){if(!active)e.currentTarget.style.background="rgba(240,237,230,0.04)"}} onMouseLeave={function(e){if(!active)e.currentTarget.style.background=active?GOLDD:"transparent"}}>
            <Icon size={17}/>{col?null:<span>{item.l}</span>}
          </button>;
        })}
      </div>
      <div style={{padding:"7px",borderTop:"1px solid "+BDR}}>
        {col?null:<div style={{padding:"7px 12px",marginBottom:3}}><p style={{color:DIM,fontSize:10,margin:0}}>{u.name}</p><Badge s t={u.role} c={u.role==="admin"?"default":"muted"}/></div>}
        <button onClick={function(){d({type:"LOGOUT"});setPage("dashboard")}} style={{display:"flex",alignItems:"center",justifyContent:col?"center":"flex-start",gap:10,padding:"8px 12px",borderRadius:9,border:"none",cursor:"pointer",background:"transparent",color:ERR,width:"100%",fontFamily:FF,fontSize:11,fontWeight:600}}><LogOut size={15}/>{col?null:<span>{"Abmelden"}</span>}</button>
        <button onClick={function(){setCol(!col)}} style={{display:"flex",alignItems:"center",justifyContent:col?"center":"flex-start",gap:10,padding:"8px 12px",borderRadius:9,border:"none",cursor:"pointer",background:"transparent",color:DIM,width:"100%",fontFamily:FF,fontSize:11,fontWeight:600}}>{col?<ChevronsRight size={15}/>:<ChevronLeft size={15}/>}{col?null:<span>{"Einklappen"}</span>}</button>
      </div>
    </nav>
    <main style={{flex:1,padding:"26px 34px",maxWidth:1180,margin:"0 auto",width:"100%"}}>{pageContent}</main>
    <FAB2 d={d}/>
  </div>;
}
