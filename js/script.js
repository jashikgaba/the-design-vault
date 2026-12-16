/* ===== EDIT YOUR CONTENT HERE ===== */
var EMAIL="deepmalagaba@gmail.com";
var SERVICES=[
["◈","Logo Design & Brand Identity",["Business logos","Startup logos","Brand identity concepts","Colour palettes"],"#2f5bff,#6d4bff""#2f5bff,#6d4bff","Subhash Textiles.png"],
["▭","Visiting Card Design",["Professional business cards","Modern visiting cards","Digital business cards"],"#6d4bff,#a855f7"],
["▤","Poster & Flyer Design",["Promotional posters","Sale advertisements","Event posters","Business flyers"],"#a855f7,#e056c1"],
["◍","Social Media Design",["Instagram posts","Instagram stories","Facebook posts","Promotional creatives"],"#2f8bff,#2f5bff"],
["▶","YouTube Graphics",["YouTube thumbnails","Channel banners","Creator graphics"],"#e0475b,#a855f7"],
["❖","Invitation Design",["Birthday invitations","Wedding invitations","Event invitation cards"],"#c9a24a,#a855f7"],
["☰","Menu Design",["Restaurant menus","Cafe menus","Digital price lists"],"#1fa38a,#2f5bff"],
["♛","Business Branding",["Complete visual branding","Stationery designs","Brand presentation"],"#0f1a4d,#6d4bff"]];
/* To add your real designs: put an image link or file name in "img", e.g. img:"designs/logo1.jpg" */
var WORK=[
{c:"Logos",t:"Cafe Aroma Logo",a:"Aroma",g:"#2f5bff,#a855f7",d:"Concept logo for a neighbourhood cafe."},
{c:"Visiting Cards",t:"Studio Card Set",a:"Card",g:"#fff,#c9d1ff",k:"#0b1030",d:"Minimal double-sided business card concept."},
{c:"Posters",t:"Mega Sale Poster",a:"SALE",g:"#e0475b,#a855f7",d:"High-impact promotional poster for a clothing store."},
{c:"Social Media",t:"Instagram Launch Post",a:"New!",g:"#6d4bff,#2f8bff",d:"Product launch post and story pair."},
{c:"Invitations",t:"Golden Wedding Invite",a:"Together",g:"#e9c46a,#c98a3a",k:"#1a1405",d:"Elegant wedding invitation concept."},
{c:"Branding",t:"Fresh Mart Branding",a:"Fresh",g:"#1fa38a,#2f5bff",d:"Logo, palette and stationery for a grocery shop."},
{c:"Logos",t:"Tech Startup Mark",a:"{ }",g:"#0f1a4d,#4f6bff",d:"Modern monogram for a startup."},
{c:"Posters",t:"Music Night Event",a:"LIVE",g:"#a855f7,#e056c1",d:"Event poster concept with bold typography."},
{c:"Social Media",t:"Coaching Centre Ad",a:"Enrol",g:"#2f5bff,#1fa38a",d:"Admissions creative for an institute."},
{c:"Visiting Cards",t:"Salon Card",a:"Glow",g:"#e056c1,#6d4bff",d:"Stylish card for a beauty salon."},
{c:"Invitations",t:"Birthday Bash Invite",a:"Party",g:"#ff9f43,#e0475b",d:"Playful birthday invitation concept."},
{c:"Branding",t:"Coffee Roasters Kit",a:"Roast",g:"#3a2a1f,#c9a24a",d:"Packaging and brand guide concept."}];
var WHY=[["✦","Creative & modern designs","Fresh, current visuals that make your brand look professional from day one."],["₹","Affordable solutions","Honest pricing built for small businesses, startups and individuals."],["◎","Attention to detail","Alignment, colour and typography are checked until they feel right."],["✎","Customised designs","No recycled templates. Every design is made around your brand."],["☺","Friendly communication","Clear updates and quick replies, no jargon and no stress."],["★","Client satisfaction","We refine until you love it, because your success is our portfolio."]];
var STEPS=[["01","Submit Your Project","Tell us what design you need using the enquiry form."],["02","Discuss Your Ideas","We understand your requirements, style and preferences."],["03","Design & Feedback","We create the design and collect your feedback."],["04","Final Delivery","You receive the completed design in the agreed format."]];
var FAQ=[["What design services do you provide?","Logo and brand identity, visiting cards, posters and flyers, social media designs, YouTube graphics, invitations, menus and complete business branding."],["How can I place an order?","Fill in the Project Enquiry form on this page. We will reply by email to discuss your needs and confirm the details."],["How much do designs cost?","Pricing depends on the type and size of the project. Share your budget in the enquiry form and you will receive a clear quote before any work begins."],["Can I request customised designs?","Absolutely. Every design is custom-made around your brand, colours, audience and ideas."],["How many revisions are included?","Revisions are included so you are happy with the result. The exact number is agreed in your quote."],["How will I receive my final designs?","By email or a shared download link, in the formats you need, such as PNG, JPG and PDF, plus source files where agreed."],["How can I contact the studio?","Email deepmalagaba@gmail.com or use the contact form on this page."]];
/* ===== END CONTENT ===== */

var $=function(s,r){return(r||document).querySelector(s)};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
$("#yr").textContent=new Date().getFullYear();
$("#sv").innerHTML=SERVICES.map(function(s){return '<article class="card sv rv"><div class="pv" style="background:linear-gradient(135deg,'+s[3]+')" aria-hidden="true">'+(s[4]?'<img src="'+esc(s[4])+'" alt="'+esc(s[1])+'" style="width:100%;height:100%;object-fit:cover">':s[0])+'</div><div class="bd"><h3>'+esc(s[1])+'</h3><ul>'+s[2].map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+'</ul></div></article>'}).join("");
$("#wy").innerHTML=WHY.map(function(w){return '<div class="card why rv"><div class="ic">'+w[0]+'</div><h3>'+esc(w[1])+'</h3><p>'+esc(w[2])+'</p></div>'}).join("");
$("#stp").innerHTML=STEPS.map(function(s){return '<div class="card st rv"><b>'+s[0]+'</b><h3>'+esc(s[1])+'</h3><p>'+esc(s[2])+'</p></div>'}).join("");
$("#fq").innerHTML=FAQ.map(function(f){return '<details><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>'}).join("");
$("#s").innerHTML='<option value="">Select a service</option>'+SERVICES.map(function(s){return"<option>"+esc(s[1])+"</option>"}).join("")+"<option>Something else</option>";

/* portfolio */
var cats=["All Designs","Logos","Visiting Cards","Posters","Social Media","Invitations","Branding"];
function artHTML(w){return w.img?'<img src="'+esc(w.img)+'" alt="'+esc(w.t)+'" loading="lazy">':esc(w.a)}
function artStyle(w){return'background:linear-gradient(135deg,'+w.g+');color:'+(w.k||"#fff")}
$("#pf").innerHTML=WORK.map(function(w,i){return '<button class="it rv" data-i="'+i+'" data-c="'+esc(w.c)+'" aria-label="Preview '+esc(w.t)+'"><div class="art" style="'+artStyle(w)+'">'+artHTML(w)+'</div><div class="cap"><div><b>'+esc(w.t)+'</b><span>'+esc(w.c)+'</span></div>'+(w.img?"":'<span class="tag">Sample</span>')+'</div></button>'}).join("");
$("#fl").innerHTML=cats.map(function(c,i){return'<button aria-pressed="'+(i==0)+'" data-f="'+c+'">'+c+'</button>'}).join("");
$("#fl").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
 document.querySelectorAll("#fl button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});
 document.querySelectorAll(".it").forEach(function(it){it.classList.toggle("hide",b.dataset.f!=="All Designs"&&it.dataset.c!==b.dataset.f)})});
var dg=$("#dg");
$("#pf").addEventListener("click",function(e){var b=e.target.closest(".it");if(!b)return;var w=WORK[b.dataset.i];
 var a=$("#da");a.setAttribute("style",artStyle(w));a.innerHTML=artHTML(w);
 $("#dt").textContent=w.img?w.c:"Sample concept · "+w.c;$("#dh").textContent=w.t;$("#dp").textContent=w.d;dg.showModal()});
$("#dx").onclick=function(){dg.close()};
dg.addEventListener("click",function(e){if(e.target===dg)dg.close()});
$("#dc").addEventListener("click",function(){dg.close()});

/* forms: validated, then opens a prefilled email */
function bindForm(f){
 f.addEventListener("submit",function(ev){ev.preventDefault();var ok=true,first=null;
  f.querySelectorAll("[required]").forEach(function(el){var m="";
   if(!el.value.trim())m="This field is required.";
   else if(el.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value))m="Please enter a valid email address.";
   else if(el.minLength>0&&el.value.trim().length<el.minLength)m="Please write at least "+el.minLength+" characters.";
   el.setAttribute("aria-invalid",m?"true":"false");var er=el.parentNode.querySelector(".er");if(er)er.textContent=m;
   if(m){ok=false;if(!first)first=el}});
  if(!ok){first.focus();return}
  var lines=[];f.querySelectorAll("input[name],select[name],textarea[name]").forEach(function(el){if(el.value)lines.push(el.name+": "+el.value)});
  var rf=f.querySelector("input[type=file]");if(rf&&rf.files[0])lines.push("Reference image: "+rf.files[0].name+" (attached by sender)");
  var body=lines.join("\n\n");
  var url="mailto:"+EMAIL+"?subject="+encodeURIComponent(f.dataset.subject)+"&body="+encodeURIComponent(body);
  var o=f.querySelector(".ok");o.hidden=false;
  o.innerHTML='Your email app should now open with your enquiry ready to send. Just press Send. Nothing opened? <a href="'+url+'" style="text-decoration:underline">Click here</a> or email <b>'+EMAIL+'</b> directly.';
  window.location.href=url});
 f.addEventListener("input",function(e){if(e.target.getAttribute("aria-invalid")==="true"){e.target.setAttribute("aria-invalid","false");var er=e.target.parentNode.querySelector(".er");if(er)er.textContent=""}})}
bindForm($("#ef"));bindForm($("#cf"));

/* ui */
var lk=$("#lk"),bg=$("#bg");
bg.onclick=function(){var o=lk.classList.toggle("open");bg.setAttribute("aria-expanded",o);bg.textContent=o?"✕":"☰"};
lk.addEventListener("click",function(e){if(e.target.tagName==="A"){lk.classList.remove("open");bg.textContent="☰";bg.setAttribute("aria-expanded","false")}});
window.addEventListener("scroll",function(){var y=window.scrollY;$("#hd").classList.toggle("sc",y>30);$("#tp").classList.toggle("show",y>700)},{passive:true});
$("#tp").onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el,i){el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)});
window.addEventListener("load",function(){setTimeout(function(){$("#loader").classList.add("done")},900)});
setTimeout(function(){$("#loader").classList.add("done")},3000);
