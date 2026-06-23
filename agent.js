function showAgentPanel(which){
 ["signin","signup"].forEach(x=>document.getElementById(x+"Panel").classList.add("hidden"));
 document.getElementById(which+"Panel").classList.remove("hidden");
 ["signin","signup"].forEach(x=>document.getElementById(x+"Tab").classList.toggle("active",x===which));
}
function signIn(){document.getElementById("signinMsg").innerHTML='<div class="notice">Demo partner login successful. Real login needs backend authentication.</div>'}
function sendOtp(){const m=document.getElementById("signupMobile").value.trim();if(!m){alert("Enter mobile number.");return}document.getElementById("otpBox").classList.remove("hidden");document.getElementById("otpMsg").innerHTML='<div class="info">Demo OTP generated: 123456. Real OTP needs backend provider integration.</div>'}
function verifyOtp(){const otp=document.getElementById("otp").value.trim();if(otp!=="123456"){document.getElementById("otpMsg").innerHTML='<div class="warning">Invalid demo OTP. Use 123456.</div>';return}document.getElementById("kycPanel").classList.remove("hidden");document.getElementById("otpMsg").innerHTML='<div class="notice">Mobile verified for demo. Continue verification.</div>'}
function submitKyc(){document.getElementById("kycMsg").innerHTML='<div class="notice">Verification submitted for demo review. Real verification needs backend, storage, DigiLocker/KYC APIs and admin approval.</div>'}
