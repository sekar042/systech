/* ===== CHANGE BUSINESS DETAILS HERE ===== */
const B={name:"Systech",phone:"+91 94439 07799",tel:"+919443907799",wa:"919443907799",email:"premnathprem99@gmail.com",
addr:"Gobichettipalayam, Tamil Nadu",hours:"Every day, 6 AM to 10 PM"};
const wa=t=>`https://wa.me/${B.wa}?text=${encodeURIComponent(t)}`;
const pages=[["index.html","Home"],["products.html","Products"],["services.html","Services"],["packages.html","Packages"],["gallery.html","Gallery"],["about.html","About"],["contact.html","Contact"]];
const cur=location.pathname.split("/").pop()||"index.html";
document.body.insertAdjacentHTML("afterbegin",`<header><div class="wrap"><a class="logo" href="index.html">Sys<span>tech</span></a>
<button id="menu" aria-label="Menu">☰</button><nav id="nav">${pages.map(p=>`<a href="${p[0]}" class="${p[0]==cur?"on":""}">${p[1]}</a>`).join("")}</nav></div></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap"><div><h3>${B.name}</h3><p>CCTV, computer, laptop and printer sales and service in Gobichettipalayam. AMC for schools and colleges.</p></div>
<div><h3>Contact</h3><p><a href="tel:${B.tel}">${B.phone}</a><br><a href="mailto:${B.email}">${B.email}</a><br>${B.addr}<br>${B.hours}</p></div>
<div><h3>Links</h3><p>${pages.map(p=>`<a href="${p[0]}">${p[1]}</a>`).join("<br>")}</p></div></div></footer>
<div class="float"><a class="wa" href="${wa("Hello Systech, I need CCTV details.")}" aria-label="WhatsApp" target="_blank" rel="noopener">💬</a><a class="call" href="tel:${B.tel}" aria-label="Call">📞</a></div>`);
document.getElementById("menu").onclick=()=>document.getElementById("nav").classList.toggle("open");
/* Products: edit this list */
const P=[
["computers","Desktop Computers (all brands)","Branded and assembled PCs for home, office and labs","desktop.jpg"],
["computers","Laptops (all brands)","New laptops, upgrades and spares. Tell us the brand you want","laptop-lenovo.jpg"],
["printers","Printers (all brands)","Inkjet, laser and ink tank printers","printer.svg"],
["printers","Toner, Ink and Spares","Cartridges, toner and replacement parts","printer.svg"],
["indoor","Indoor Dome Camera","2 MP / 5 MP, night vision, mic option","indoor-camera.jpg"],
["indoor","Wi-Fi Smart Camera","Phone app, 2-way audio, SD card slot","indoor-camera.jpg"],
["outdoor","Bullet Camera","Weatherproof IP66, IR night vision","outdoor-camera.jpg"],
["outdoor","PTZ / Color Night Camera","Rotating view, full colour at night","outdoor-camera.jpg"],
["recorder","DVR (4 / 8 / 16 channel)","Works with analog and HD cameras","recorder.svg"],
["recorder","NVR (IP camera recorder)","For IP cameras, up to 4K recording","recorder.svg"],
["accessories","Hard Disk (1 TB to 4 TB)","Surveillance-grade storage","hard-disk.svg"],
["accessories","Cables, Power Supply, Rack","Neat wiring and backup power","cables-rack.svg"]];
const grid=document.getElementById("pgrid");
if(grid){const draw=c=>{grid.innerHTML=P.filter(p=>c=="all"||p[0]==c).map(p=>`<div class="card">${p[3]?`<img src="images/${p[3]}" alt="${p[1]}" loading="lazy">`:'<div class="ph">Add photo</div>'}<h3>${p[1]}</h3><p>${p[2]}</p><a class="btn sm" target="_blank" rel="noopener" href="${wa("Hello Systech, I want details of: "+p[1])}">Enquire on WhatsApp</a></div>`).join("")};
draw("all");document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("on"));b.classList.add("on");draw(b.dataset.c)})}
const f=document.getElementById("quote");
if(f)f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));const er=f.querySelector(".err");const status=f.querySelector(".quote-status");
if(!d.name.trim()||!/^[6-9]\d{9}$/.test(d.phone.replace(/\D/g,"").slice(-10))){er.textContent="Enter your name and a valid 10-digit mobile number.";return}
er.textContent="";status.textContent=`Thanks, ${d.name}. This website cannot send your request to Systech automatically yet. Please use the WhatsApp or phone contact above to reach the team.`};
