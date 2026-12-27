(async()=>{const r=location.pathname.includes('/pages/')?'../':'';
let d;try{d=await(await fetch(r+'donnees.json',{cache:'no-store'})).json()}catch(e){return}
const e=s=>String(s||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const q=s=>document.querySelector(s),page=location.pathname.split('/').pop()||'index.html';
const cartes=d.jeux.map(j=>`<article class="jeu vu">${j.image?`<img src="${r}${e(j.image)}" alt="${e(j.nom)}">`:'<div></div>'}<div><p class="titre">${e(j.nom)}</p><span class="statut">${e(j.statut)}</span> ${j.type?`<span class="statut">${j.type=='Payant'?'Payant'+(j.prix?' : '+e(j.prix):''):'Gratuit'}</span>`:''}<p>${e(j.description)}</p>${j.nom=='Echoes of Aether'?`<a class="bouton" href="${r}pages/echoes-of-aether.html">Découvrir le jeu</a>`:''}${j.statut=='Publié'&&/^https:/.test(j.lien)?`<a class="contour" href="${e(j.lien)}">Télécharger</a>`:''}</div></article>`).join('');
const z=q('.jeu');if(z&&(page=='index.html'||page=='jeux.html')){z.insertAdjacentHTML('beforebegin','<div class="liste">'+cartes+'</div>');z.remove()}
if(page=='index.html'){q('.hero h1').textContent=d.titre;q('.hero p').textContent=d.accroche}
if(page=='studio.html')q('main p').textContent=d.studio;
const an=(d.annonces||[]).map(a=>`<div class="boite"><h3>${e(a.titre)}</h3><small>${e(a.date.split('-').reverse().join('/'))}</small><p>${e(a.texte)}</p></div>`);
if(page=='actualites.html')q('main').innerHTML='<h1>Actualités</h1>'+(an.join('')||'<p>Aucune annonce pour le moment.</p>');
if(page=='index.html'&&an.length)q('.hero').insertAdjacentHTML('afterend','<h2>Annonces</h2>'+an.slice(0,3).join(''));
if(page=='contact.html'){const a=q('main a');a.textContent=d.contact;a.href='mailto:'+d.contact}})();