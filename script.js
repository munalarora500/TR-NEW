const localAirports=[
 {code:"DEL",name:"Indira Gandhi International Airport",city:"Delhi",country:"India"},
 {code:"IXC",name:"Shaheed Bhagat Singh International Airport",city:"Chandigarh",country:"India"},
 {code:"GOX",name:"Manohar International Airport",city:"North Goa",country:"India"},
 {code:"GOI",name:"Dabolim Airport",city:"Goa",country:"India"},
 {code:"BOM",name:"Chhatrapati Shivaji Maharaj International Airport",city:"Mumbai",country:"India"},
 {code:"BLR",name:"Kempegowda International Airport",city:"Bengaluru",country:"India"},
 {code:"DXB",name:"Dubai International Airport",city:"Dubai",country:"United Arab Emirates"},
 {code:"SIN",name:"Singapore Changi Airport",city:"Singapore",country:"Singapore"},
 {code:"MEL",name:"Melbourne Airport",city:"Melbourne",country:"Australia"},
 {code:"SYD",name:"Sydney Kingsford Smith Airport",city:"Sydney",country:"Australia"},
 {code:"LHR",name:"Heathrow Airport",city:"London",country:"United Kingdom"},
 {code:"JFK",name:"John F. Kennedy International Airport",city:"New York",country:"United States"},
 {code:"YYZ",name:"Toronto Pearson International Airport",city:"Toronto",country:"Canada"}
];
let airportData=localAirports, airportDataLoaded=false;
async function loadWorldAirports(){
 if(airportDataLoaded)return;
 try{
  const res=await fetch("https://davidmegginson.github.io/ourairports-data/airports.csv");
  const csv=await res.text(); const rows=parseCSV(csv).slice(1); const parsed=[];
  for(const r of rows){
   const type=r[2], name=r[3], country=r[8], city=r[10], iata=r[13];
   if(!iata||iata.length!==3)continue;
   if(type==="closed"||type==="heliport"||type==="seaplane_base"||type==="balloonport")continue;
   parsed.push({code:iata.toUpperCase(),name:name||iata,city:city||name||iata,country:country||""});
  }
  airportData=[...parsed,...localAirports]; airportDataLoaded=true;
 }catch(e){airportData=localAirports; airportDataLoaded=true}
}
function parseCSV(text){
 const rows=[];let row=[],cell="",quote=false;
 for(let i=0;i<text.length;i++){const c=text[i],n=text[i+1];
  if(c=='"'&&quote&&n=='"'){cell+='"';i++;continue}
  if(c=='"'){quote=!quote;continue}
  if(c==","&&!quote){row.push(cell);cell="";continue}
  if((c=="\n"||c=="\r")&&!quote){if(cell!==""||row.length){row.push(cell);rows.push(row);row=[];cell=""}continue}
  cell+=c;
 }
 if(cell!==""||row.length){row.push(cell);rows.push(row)} return rows;
}
function inr(n){return new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n)}
function setupAirport(inputId,listId,stateKey){
 const input=document.getElementById(inputId), list=document.getElementById(listId); if(!input||!list)return;
 input.addEventListener("focus",loadWorldAirports);
 input.addEventListener("input",async()=>{
  await loadWorldAirports(); const q=input.value.toLowerCase().trim(); window[stateKey]=null; list.innerHTML=""; if(q.length<2)return;
  const exact=[], contains=[];
  for(const a of airportData){const hay=`${a.code} ${a.name} ${a.city} ${a.country}`.toLowerCase();
   if(a.code.toLowerCase()===q||String(a.city).toLowerCase().startsWith(q))exact.push(a); else if(hay.includes(q))contains.push(a);
  }
  [...exact,...contains].slice(0,12).forEach(a=>{
   const div=document.createElement("div");div.className="suggestion";
   div.innerHTML=`<div><strong>${a.city}</strong><small>${a.name}${a.country?(", "+a.country):""}</small></div><span class="code-pill">${a.code}</span>`;
   div.onmousedown=()=>{window[stateKey]=a;input.value=`${a.city} (${a.code})`;list.innerHTML=""}; list.appendChild(div);
  });
  if(!list.innerHTML){const div=document.createElement("div");div.className="suggestion";div.innerHTML=`<div><strong>Use typed location</strong><small>${input.value}</small></div><span class="code-pill">CUSTOM</span>`;div.onmousedown=()=>{window[stateKey]={code:"CUSTOM",city:input.value,name:input.value,country:""};list.innerHTML=""};list.appendChild(div)}
 });
}
function paymentBreakdown(amount,commission=1){const fee=Math.round(amount*commission/100);return{amount,fee,payout:amount-fee}}
