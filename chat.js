const knowledge=[
 {keys:["book","flight","ticket","travel"],ans:"Open Customer Login, sign in or create an account, search departure and destination, compare offers, select one offer and proceed to payment."},
 {keys:["airport","destination","departure"],ans:"Airport search supports worldwide airport data in the demo. Type city, airport name, or IATA code like DEL, MEL, DXB, LHR or JFK."},
 {keys:["payment","pay","gateway","razorpay","hdfc"],ans:"The demo shows payment flow. Live Razorpay/HDFC payment requires merchant account, backend order creation, payment verification and database records."},
 {keys:["customer","signup","sign up","signin","sign in","login"],ans:"Customers can use Sign In or Sign Up on the Customer Login page. Demo OTP is 123456. Real OTP needs backend SMS/WhatsApp integration."},
 {keys:["agent","partner","kyc"],ans:"Travel partners can sign up, verify mobile, and submit documents. Real KYC needs backend, secure document storage and verification providers."},
 {keys:["refund","cancel"],ans:"Refund and cancellation will depend on fare rules and platform policy. Final production must include a clear refund policy."}
];
function botAnswer(text){const q=text.toLowerCase();for(const item of knowledge){if(item.keys.some(k=>q.includes(k)))return item.ans}return"I can help with customer sign-up, flight search, airport selection, offers, payment, agent sign-up, KYC, and support."}
function addChat(text,role){const body=document.getElementById("chatBody");body.innerHTML+=`<div class="bubble ${role}">${text}</div>`;body.scrollTop=body.scrollHeight}
function sendChat(msg){const input=document.getElementById("chatInput");const text=(msg||input.value).trim();if(!text)return;addChat(text,"user");addChat(botAnswer(text),"bot");input.value=""}
