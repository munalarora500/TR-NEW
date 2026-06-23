let quotes=[],locked=null,customerLoggedIn=false;
setupAirport("fromAirport","fromList","selectedFrom"); setupAirport("toAirport","toList","selectedTo");
function showCustomerPanel(which){
 ["signin","signup","booking"].forEach(x=>document.getElementById(x+"Panel").classList.add("hidden"));
 document.getElementById(which+"Panel").classList.remove("hidden");
 ["signin","signup","booking"].forEach(x=>document.getElementById(x+"Tab")?.classList.toggle("active",x===which));
}
function customerSignIn(){customerLoggedIn=true;document.getElementById("signinMsg").innerHTML='<div class="notice">Demo sign in successful. You can now search flights.</div>';setTimeout(()=>showCustomerPanel("booking"),600)}
function sendCustomerOtp(){document.getElementById("custOtpBox").classList.remove("hidden");document.getElementById("signupMsg").innerHTML='<div class="info">Demo OTP: 123456. Real OTP needs backend SMS/WhatsApp integration.</div>'}
function verifyCustomerOtp(){const otp=document.getElementById("custOtp").value.trim();if(otp!=="123456"){document.getElementById("signupMsg").innerHTML='<div class="warning">Invalid demo OTP. Use 123456.</div>';return}customerLoggedIn=true;document.getElementById("signupMsg").innerHTML='<div class="notice">Demo account created. You can now search flights.</div>';setTimeout(()=>showCustomerPanel("booking"),700)}
function showOffers(){
 const start=document.getElementById("start").value,end=document.getElementById("end").value,passengers=document.getElementById("passengers").value,pref=document.getElementById("preference").value;
 if(!window.selectedFrom||!window.selectedTo||!start||!end){alert("Please select departure, destination and travel dates.");return}
 locked=null; quotes=[
  {id:1,code:"Offer A",price:40000,date:start,timing:"Economical option",baggage:"30 kg",terms:"Standard fare rules",value:"Best value",rev:0},
  {id:2,code:"Offer B",price:40500,date:end,timing:"Convenient timing",baggage:"30 kg",terms:"Flexible support",value:"Balanced option",rev:0},
  {id:3,code:"Offer C",price:45000,date:start,timing:"Fast route",baggage:"35 kg",terms:"Premium support",value:"Fastest option",rev:0}
 ];
 document.getElementById("summary").innerHTML=`<div class="notice">Search created: ${selectedFrom.city} (${selectedFrom.code}) to ${selectedTo.city} (${selectedTo.code}), ${start} to ${end}, ${passengers} passenger(s), preference: ${pref}.</div>`;
 document.getElementById("refreshBtn").disabled=false; renderQuotes();
}
function improveOffer(){if(locked)return;quotes=quotes.map(q=>q.id===2?{...q,price:Math.max(38000,q.price-1500),baggage:"35 kg",terms:"Improved fare support",value:"Improved value",rev:q.rev+1}:q);renderQuotes()}
function renderQuotes(){
 const board=document.getElementById("board"),lowest=Math.min(...quotes.map(q=>q.price));
 board.innerHTML=quotes.sort((a,b)=>a.price-b.price).map(q=>`<div class="quote ${locked===q.id?"locked":""}"><div><div class="badges"><span class="badge">${q.code}</span>${q.price===lowest?'<span class="badge green">Best price</span>':""}${locked===q.id?'<span class="badge green">Selected</span>':""}</div><div class="price">${inr(q.price)}</div><div class="meta-grid"><div class="meta"><span>Date</span>${q.date}</div><div class="meta"><span>Timing</span>${q.timing}</div><div class="meta"><span>Baggage</span>${q.baggage}</div><div class="meta"><span>Fare terms</span>${q.terms}</div><div class="meta"><span>Value</span>${q.value}</div><div class="meta"><span>Updates</span>${q.rev}</div><div class="meta"><span>Support</span>Platform assisted</div><div class="meta"><span>Selection hold</span>1 hour</div></div></div><button class="btn btn-primary" onclick="lockOffer(${q.id})" ${locked?"disabled":""}>${locked===q.id?"Selected":"Select Offer"}</button></div>`).join("");
}
function lockOffer(id){locked=id;document.getElementById("refreshBtn").disabled=true;const q=quotes.find(x=>x.id===id);renderQuotes();showPayment(q.price)}
function sendCounter(){const v=Number(document.getElementById("counter").value);document.getElementById("counterStatus").innerHTML=v?`<div class="notice">Your target price ${inr(v)} has been submitted. We will check matching offers for you.</div>`:`<div class="warning">Enter a valid target price.</div>`}
function showPayment(amount){const provider=document.getElementById("provider").value,b=paymentBreakdown(amount,1);document.getElementById("payment").innerHTML=`<section class="section"><div class="payment-box"><h2>Secure Platform Payment</h2><p class="lead">Your selected fare will be processed safely through the platform.</p><div class="breakdown"><div class="breakdown-row"><span>Selected fare</span><strong>${inr(b.amount)}</strong></div><div class="breakdown-row"><span>Payment method</span><strong>${provider==="razorpay"?"Razorpay":"HDFC payment gateway"}</strong></div><div class="breakdown-row"><span>Status</span><strong>Demo mode</strong></div></div><div class="actions"><button class="btn btn-accent" onclick="alert('Demo payment screen. Live payment gateway integration required.')">Proceed to Payment</button></div></div></section>`}
