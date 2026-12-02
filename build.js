// Builds the website from content/site.json into dist/. Runs automatically on Vercel.
const fs=require("fs"),path=require("path");
const D=JSON.parse(fs.readFileSync("content/site.json","utf8"));
const S=D.site,SITE=S.url.replace(/\/$/,"");
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const paras=t=>String(t||"").split(/\n\s*\n/).filter(Boolean).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("");
const slugify=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const src=(s,P)=>!s?"":(/^(https?:)?\/\//.test(s)||s.startsWith("/"))?s:P+s;
const FL=["us","gb","ca","au","de","ae","nl","sg"];
const NAMES={us:"United States",gb:"United Kingdom",ca:"Canada",au:"Australia",de:"Germany",ae:"United Arab Emirates",nl:"Netherlands",sg:"Singapore"};
const WA=`https://wa.me/${S.whatsapp}`;
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,"\\u003c")}</script>`;
const P_=D.projects.map(p=>({...p,slug:slugify(p.slug||p.title)}));

const head=(title,desc,p,P,extra="",verify=false)=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#06122A">
${verify?'<meta name="google-site-verification" content="a5wgyyHtYnLs37bjp0iJgOazfH3MUOLBZ3CkOqVMzBY" />\n':''}<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${SITE}/${p}">
<link rel="icon" href="${P}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${P}favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="${P}apple-touch-icon.png">
<link rel="manifest" href="${P}site.webmanifest">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DOVTECH AGENCY">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}/${p}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<link rel="stylesheet" href="${P}css/style.css">
${extra}
</head>
<body>
<div id="bar"></div><div id="glow"></div>
`;
const header=P=>`<header><div class="wrap"><nav aria-label="Main">
<a class="logo" href="${P?P+"index.html":"./"}" aria-label="DOVTECH AGENCY home"><img src="${P}favicon.svg" alt="" width="34" height="34"><span>DOVTECH<small>AGENCY</small></span></a>
<button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>
<div class="links"><a href="${P}index.html#work">Work</a><a href="${P}index.html#services">Services</a><a href="${P}index.html#process">Process</a><a href="${P}index.html#about">About</a><a class="btn" href="${P}index.html#contact">Contact us</a></div>
</nav></div></header>
`;
const footer=P=>{const fl=FL.map(c=>`<span><img src="${P}images/flags/${c}.svg" alt="" width="26" height="26" loading="lazy">${NAMES[c]}</span>`).join("");
return `<footer><div class="wrap">
<div class="fgrid">
<div><a class="logo" href="${P}index.html"><img src="${P}favicon.svg" alt="" width="34" height="34"><span>DOVTECH<small>AGENCY</small></span></a><p style="margin-top:12px;max-width:26em">Custom websites, web apps, and order systems for growing businesses, anywhere in the world.</p></div>
<div class="links2"><a href="${P}index.html#work">Work</a><a href="${P}index.html#services">Services</a><a href="${P}index.html#process">Process</a><a href="${P}index.html#about">About</a></div>
<div class="links2"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a><a href="${WA}" target="_blank" rel="noopener">WhatsApp: ${esc(S.whatsapp_display)}</a><p>© ${new Date().getFullYear()} DOVTECH AGENCY</p></div>
</div>
<div class="fflags" aria-label="Open to projects worldwide"><div class="ftrack">${fl}${fl}</div></div>
</div></footer>
<script src="${P}js/main.js"></script>
</body></html>
`};
const cover=(p,P)=>p.cover?`<div class="cov"><img src="${esc(src(p.cover,P))}" alt="${esc(p.title)} preview" loading="lazy" onerror="this.remove()"></div>`:`<div class="cov ph" aria-hidden="true">${esc(p.title[0]||"•")}</div>`;
const card=(p,P)=>`<a class="card rv" href="${P}work/${p.slug}.html">${cover(p,P)}<div class="cbody"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.card)}</p><span class="more">View case study</span></div></a>`;

// ---------- HOME ----------
const orb=FL.map((c,i)=>`<div class="f" style="--a:${i*45}deg"><img src="images/flags/${c}.svg" alt="Flag of ${NAMES[c]}" width="40" height="40" loading="lazy"></div>`).join("");
const fl8=FL.map(c=>`<img src="images/flags/${c}.svg" alt="Flag of ${NAMES[c]}" width="34" height="34" loading="lazy">`).join("");
const tk=["Websites","Web apps","Order tracking","Dashboards","Online ordering","Branding"].map(w=>`<span>${w}</span>`).join("");
const live=P_.length,clients=P_.filter(p=>p.tag==="Client build").length;
const quotes=P_.filter(p=>p.quote);
const quoteSec=quotes.length?`<section id="proof"><div class="wrap"><span class="kick">Kind words</span><h2 data-split>What clients say.</h2><div class="grid">${quotes.map(p=>`<figure class="card svc rv" style="margin:0"><p style="font-size:19px;color:var(--txt)">“${esc(p.quote)}”</p><figcaption class="mut" style="margin-top:14px;font-size:15px"><b style="color:var(--gold)">${esc(p.quote_author||"Client")}</b> · ${esc(p.title)}</figcaption></figure>`).join("")}</div></div></section>`:"";
const home=head("DOVTECH AGENCY | Custom Websites, Web Apps & Order Systems","DOVTECH AGENCY designs and builds custom websites, web apps, and order-tracking systems for growing businesses anywhere in the world. See live work and get in touch.","","",
 ld({"@context":"https://schema.org","@type":"ProfessionalService",name:"DOVTECH AGENCY",url:SITE+"/",logo:SITE+"/icon-512.png",image:SITE+"/og-image.png",email:S.email,description:"DOVTECH AGENCY designs and builds custom websites, web apps, and order-tracking systems for growing businesses worldwide.",founder:{"@type":"Person",name:"Victor Olubodun"},areaServed:"Worldwide",serviceType:["Custom website design","Web application development","Online ordering systems","Order tracking systems","Admin dashboards"]}),true)+header("")+`
<main>
<section class="hero" id="top"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
<div class="wrap heroGrid">
<div>
<p class="typed">We build <b id="typed">websites</b><i></i></p>
<h1 data-split>${esc(D.hero.headline)} <em>${esc(D.hero.accent)}</em></h1>
<p class="sub">${esc(D.hero.sub)}</p>
<div class="cta-row"><a class="btn" href="#contact">Start a project</a><a class="btn ghost" href="#work">See live work</a></div>
</div>
<div class="dash" aria-label="Example of an order dashboard">
<div class="top"><span class="dots"><i></i><i></i><i></i></span><span>Live orders</span></div>
<div class="stats"><div class="stat"><b id="sOrders">0</b><span>Orders today</span></div><div class="stat"><b id="sDone">0</b><span>Delivered</span></div></div>
<div class="rows" id="rows"></div>
</div>
</div>
</section>

<div class="proof"><div class="wrap pgrid">
<div><b data-count="${live}">0</b><span>Live products</span></div>
${clients?`<div><b data-count="${clients}">0</b><span>Client build${clients>1?"s":""}</span></div>`:""}
<div><b>✓</b><span>Mobile-first</span></div>
<div><b>✓</b><span>Admin dashboards</span></div>
<div><b>✓</b><span>Installable on phones</span></div>
</div></div>
<div class="ticker" aria-hidden="true"><div class="track">${tk}${tk}</div></div>

<section id="work"><div class="wrap">
<span class="kick">Live work</span>
<h2 data-split>Real products. Real links. Open them.</h2>
<p class="mut" style="max-width:34em">Every project below is live. Open the case study to scroll the real site inside the page.</p>
<div class="grid">${P_.map(p=>card(p,"")).join("")}<a class="card next rv" href="#contact"><span class="tag">Next</span><h3>Your business could be here</h3><p>Have a business that runs on chats and spreadsheets? Let’s turn it into one system.</p><span class="more">Get in touch</span></a></div>
</div></section>
${quoteSec}
<section id="services" style="background:var(--bg2)"><div class="wrap">
<span class="kick">What we build</span>
<h2 data-split>Systems that take the manual work out.</h2>
<div class="grid">${D.services.map(s=>`<div class="card svc rv"><div class="ico ${esc(s.icon)}">${s.icon==="i4"?"<i></i><i></i><i></i><i></i>":""}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("")}</div>
</div></section>

<section class="world" id="world"><div class="wrap wgrid">
<div>
<span class="kick">Remote-first</span>
<h2 data-split>Built for the world.</h2>
<p class="mut">DOVTECH AGENCY works remotely with businesses across time zones. Clear updates in plain English, and a process that doesn’t need us in the same room.</p>
<div class="flags">${fl8}</div>
<p class="small">Open to projects in the US, UK, Canada, Australia, Germany, the UAE, the Netherlands, Singapore, and beyond.</p>
</div>
<div class="orbit" aria-hidden="true">${orb}<div class="core"><img src="favicon.svg" alt=""></div></div>
</div></section>

<section id="process"><div class="wrap">
<span class="kick">How it works</span>
<h2 data-split>From first message to live system.</h2>
<div class="steps"><span class="rail"></span>
<div class="step"><span class="n">1</span><h3>Discover</h3><p>A short conversation about your business, your customers, and what is slowing you down.</p></div>
<div class="step"><span class="n">2</span><h3>Design</h3><p>We agree on the pages, features, and price before any building starts.</p></div>
<div class="step"><span class="n">3</span><h3>Build</h3><p>A working system, tested on real phones and real orders.</p></div>
<div class="step"><span class="n">4</span><h3>Launch and support</h3><p>Go live, handover, and help with updates as your business grows.</p></div>
</div>
</div></section>

<section id="about" style="background:var(--bg2)"><div class="wrap about">
<div>
<span class="kick">About</span>
<h2 data-split>${esc(D.about.heading)}</h2>
<p class="mut rv">${esc(D.about.p1)}</p>
<p class="mut rv" style="margin-top:14px">${esc(D.about.p2)}</p>
</div>
<div class="facts rv">${D.about.facts.map(f=>`<div class="fact"><b>${esc(f.title)}</b><br>${esc(f.text)}</div>`).join("")}</div>
</div></section>

<section class="contact" id="contact"><div class="wrap">
<span class="kick">Contact</span>
<h2 data-split>${esc(D.contact.heading)}</h2>
<p class="mut">${esc(D.contact.sub)}</p>
<a class="mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
<form id="f"><label for="n">Your name</label><input id="n" required autocomplete="name"><label for="e">Your email</label><input id="e" type="email" required autocomplete="email" placeholder="So we can reply to you"><label for="b">Your business</label><input id="b" placeholder="What do you sell or do?"><label for="m">What do you need?</label><textarea id="m" required placeholder="Example: I want customers to order and track their orders online."></textarea><p style="margin-top:20px"><button class="btn" type="submit">Send message</button></p><input id="h" name="_honey" type="text" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><p id="fs" role="status" style="margin-top:14px;font-weight:600"></p></form>
<p class="small">Prefer WhatsApp? <a href="${WA}" target="_blank" rel="noopener">${esc(S.whatsapp_display)}</a></p>
</div></section>
</main>
`+footer("");

// ---------- BUILD ----------
fs.rmSync("dist",{recursive:true,force:true});fs.mkdirSync("dist/work",{recursive:true});
fs.writeFileSync("dist/index.html",home);
const urls=[""];
for(const p of P_){
  const P="../",t=`${p.title} Case Study | DOVTECH AGENCY`,d=`${p.card} A DOVTECH AGENCY project.`;
  const hasImg=!!p.cover;
  const page=head(t,d,`work/${p.slug}.html`,P,ld({"@context":"https://schema.org","@type":"CreativeWork",name:p.title,description:p.card,url:p.url,creator:{"@type":"Organization",name:"DOVTECH AGENCY",url:SITE+"/"}}))+header(P)+`
<main class="case"><div class="wrap">
<p class="crumb"><a href="${P}index.html#work">← All work</a></p>
<span class="tag" style="margin-top:20px">${esc(p.kind||p.tag)}</span>
<h1 data-split>${esc(p.title)}</h1>
<p class="mut" style="max-width:36em;font-size:19px">${esc(p.card)}</p>
<div class="laptop"><div class="bar"><i></i><i></i><i></i></div>
<div class="screen">${hasImg?`<img src="${esc(src(p.cover,P))}" alt="${esc(p.title)} preview" onerror="this.remove()">`:""}<button class="play" data-src="${esc(p.url)}" data-title="${esc(p.title)} live preview"><span>▶ Load live preview</span></button></div></div>
<p><a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">Open the live site</a></p>
<div class="cols">
<div class="rv"><h2>The problem</h2>${paras(p.problem)}</div>
<div class="rv"><h2>What was built</h2><ul>${(p.built||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
</div>
${p.quote?`<figure class="card svc" style="margin:46px 0 0"><p style="font-size:21px;color:var(--txt)">“${esc(p.quote)}”</p><figcaption class="mut" style="margin-top:14px"><b style="color:var(--gold)">${esc(p.quote_author||"Client")}</b></figcaption></figure>`:""}
</div>
<section class="contact" style="margin-top:70px"><div class="wrap"><h2>Want something like this?</h2><p class="mut">Tell us about your business and we’ll reply by email.</p><a class="mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a></div></section>
</main>
`+footer(P);
  fs.writeFileSync(`dist/work/${p.slug}.html`,page);urls.push(`work/${p.slug}.html`);
}
const day=new Date().toISOString().slice(0,10);
fs.writeFileSync("dist/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${SITE}/${u}</loc><lastmod>${day}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync("dist/robots.txt",`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`);
for(const f of ["css","js","images","admin"]) if(fs.existsSync(f)) fs.cpSync(f,path.join("dist",f),{recursive:true});
for(const f of ["favicon.svg","favicon.ico","apple-touch-icon.png","icon-192.png","icon-512.png","og-image.png","site.webmanifest"]) if(fs.existsSync(f)) fs.copyFileSync(f,path.join("dist",f));
console.log("Built",urls.length,"pages ->","dist/");
