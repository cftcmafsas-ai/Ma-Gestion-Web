(function(){
var SUPABASE_URL="https://lsvfgknxxbhpsgptfxwt.supabase.co";
var SUPABASE_KEY="sb_publishable_EOu9Iteyr3zDCkWOMGzSUA_-6SM04ZM";
var SITE_KEY="ma-gestion-web";
var client=supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{storage:window.sessionStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
var mgSignoutTask=null;
function clearMaGestionLandingSession(){if(!mgSignoutTask)mgSignoutTask=client.auth.signOut({scope:"local"}).catch(function(error){console.warn("Déconnexion centrale Ma Gestion Web",error);}).finally(function(){mgSignoutTask=null;});return mgSignoutTask;}
var mgSignoutChannel=typeof BroadcastChannel!=="undefined"?new BroadcastChannel("mu-central-signout-v1"):null;
if(mgSignoutChannel)mgSignoutChannel.addEventListener("message",function(event){if(event.data&&event.data.type==="MU_CENTRAL_SIGNOUT"){clearMaGestionLandingSession().then(function(){setAuthUI(null);});}});
window.addEventListener("message",function(event){var host="";try{host=new URL(event.origin).hostname.replace(/^www\./,"");}catch{return;}if(host!=="mon-univers.rodolphetorrestirado.com"||event.source!==window.parent||event.data?.type!=="MU_CENTRAL_SIGNOUT")return;if(mgSignoutChannel)mgSignoutChannel.postMessage({type:"MU_CENTRAL_SIGNOUT"});clearMaGestionLandingSession().then(function(){setAuthUI(null);});});
var buttons=Array.prototype.slice.call(document.querySelectorAll(".swatch"));
var status=document.getElementById("color-status");
var authStatus=document.getElementById("auth-status");
var authForm=document.getElementById("auth-form");
var userPanel=document.getElementById("user-panel");
var userEmail=document.getElementById("user-email");
var root=document.documentElement;
function applyColor(color){root.style.setProperty("--ac",color);root.style.setProperty("--ac2","color-mix(in srgb, "+color+" 55%, white)");buttons.forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.color===color))});}
function setStatus(t){status.textContent=t;}
function setAuthUI(user){var swatches=document.querySelector(".color-system .swatches");var colorStatus=document.getElementById("color-status");if(swatches){swatches.style.display=user?"":"none";}if(colorStatus){colorStatus.style.display=user?"":"none";}if(user){authForm.hidden=true;userPanel.hidden=false;userEmail.textContent="Connecté : "+user.email;loadPreference();}else{authForm.hidden=false;userPanel.hidden=true;userEmail.textContent="";setStatus("Connecte-toi pour enregistrer une couleur.");applyColor("#b9d6ee");}}
async function loadPreference(){var user=(await client.auth.getUser()).data.user;if(!user)return;var r=await client.from("app_preferences").select("value").eq("owner_id",user.id).eq("app_slug","ma-gestion-web").eq("preference_key","circle_color").maybeSingle();if(r.error){setStatus("Erreur de lecture : "+r.error.message);return;}if(r.data&&r.data.value&&r.data.value.circle_color){applyColor(r.data.value.circle_color);setStatus("Couleur enregistrée : "+r.data.value.circle_color);}else{setStatus("Aucune couleur enregistrée pour ce site.");}}
async function savePreference(color){var user=(await client.auth.getUser()).data.user;if(!user){setStatus("Connecte-toi pour enregistrer une couleur.");return;}applyColor(color);setStatus("Enregistrement…");var r=await client.from("app_preferences").upsert({owner_id:user.id,app_slug:"ma-gestion-web",preference_key:"circle_color",value:{circle_color:color}},{onConflict:"owner_id,app_slug,preference_key"});if(r.error){setStatus("Erreur d’enregistrement : "+r.error.message);return;}setStatus("Couleur enregistrée : "+color);}
document.getElementById("sign-in").addEventListener("click",async function(){var email=document.getElementById("email").value;var password=document.getElementById("password").value;authStatus.textContent="Connexion…";var r=await client.auth.signInWithPassword({email:email,password:password});if(r.error){authStatus.textContent=r.error.message;return;}authStatus.textContent="";setAuthUI(r.data.user);});
document.getElementById("sign-up")?.addEventListener("click",function(){authStatus.textContent="La création de compte se fait uniquement depuis Mon Univers.";});
document.getElementById("sign-out").addEventListener("click",async function(){await client.auth.signOut();setAuthUI(null);});
buttons.forEach(function(b){b.addEventListener("click",function(){savePreference(b.dataset.color);});});
client.auth.onAuthStateChange(function(e,s){setAuthUI(s?s.user:null);});
client.auth.getSession().then(function(r){setAuthUI(r.data.session?r.data.session.user:null);});
})();