const $=i=>document.getElementById(i),API='https://api.github.com/repos/alysta-web/nexora-studios/contents/',T=['contact','titre','accroche','studio'];let d;
const msg=t=>$('msg').textContent=t;
$('entrer').onclick=async()=>{const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode($('code').value));
if([...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')!="5ad1dfd93192f753f84fc24ea9aea0655e39e69203a5c3cbda2d3d58efb49fd0")return msg('Code incorrect.');
try{d=await(await fetch('donnees.json',{cache:'no-store'})).json()}catch(e){return msg('Impossible de charger les données. Ouvrez le site en ligne.')}
msg('');$('verrou').hidden=true;$('panneau').hidden=false;T.forEach(k=>{$(k).value=d[k];$(k).oninput=()=>d[k]=$(k).value});dessine();liste()};
function dessine(){$('jeux').replaceChildren(...d.jeux.map((j,i)=>{const b=document.createElement('div');b.className='boite';
const ajoute=(t,el,k)=>{const l=document.createElement('label');l.textContent=t;el.value=j[k]||'';el.oninput=()=>j[k]=el.value;l.append(el);b.append(l)};
const txt=()=>document.createElement('input'),choix=o=>{const s=document.createElement('select');o.forEach(v=>s.add(new Option(v||'Non précisé',v)));return s};
ajoute('Nom',txt(),'nom');ajoute('Description',txt(),'description');ajoute('Statut',choix(['En développement','Publié']),'statut');ajoute('Gratuit ou payant',choix(['','Gratuit','Payant']),'type');ajoute('Prix (si payant)',txt(),'prix');ajoute('Lien de téléchargement (https, jeu publié)',txt(),'lien');
const f=txt();f.type='file';f.accept='image/png,image/jpeg';f.onchange=()=>j.fichier=f.files[0];const l=document.createElement('label');l.textContent='Nouvelle image';l.append(f);b.append(l);
const s=document.createElement('button');s.className='contour';s.textContent='Supprimer ce jeu';let sur=false;s.onclick=()=>{if(!sur){sur=true;s.textContent='Cliquer encore pour supprimer';return}d.jeux.splice(i,1);dessine()};b.append(s);return b}))}
$('ajouter').onclick=()=>{d.jeux.push({nom:'Nouveau jeu',statut:'En développement',type:'',prix:'',description:'',image:'',lien:''});dessine()};
const b64=buf=>{let s='';new Uint8Array(buf).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
async function envoie(chemin,contenu){const h={Authorization:'Bearer '+$('jeton').value.trim(),Accept:'application/vnd.github+json'};
const a=await fetch(API+chemin,{headers:h,cache:'no-store'});if(!a.ok&&a.status!=404)throw a.status;
const sha=a.ok?(await a.json()).sha:undefined;
const p=await fetch(API+chemin,{method:'PUT',headers:h,body:JSON.stringify({message:'Mise à jour depuis le panneau',content:contenu,sha})});if(!p.ok)throw p.status}
$('publier').onclick=async()=>{if(!$('jeton').value)return msg('Collez votre clé GitHub.');$('publier').disabled=true;msg('Publication…');
try{for(const j of d.jeux)if(j.fichier){const n='images/jeu-'+Date.now()+(j.fichier.type=='image/png'?'.png':'.jpg');await envoie(n,b64(await j.fichier.arrayBuffer()));j.image=n;delete j.fichier}
await envoie('donnees.json',b64(new TextEncoder().encode(JSON.stringify(d,null,1))));msg('Publié. Le site se met à jour en quelques minutes.')}
catch(e){msg('Échec ('+e+'). Vérifiez la clé et ses droits, puis réessayez.')}$('publier').disabled=false};
function liste(){d.annonces=d.annonces||[];$('annonces').replaceChildren(...d.annonces.map((a,i)=>{const b=document.createElement('div');b.className='boite';
for(const[k,t,type]of[['titre','Titre','text'],['texte','Message','text'],['date','Date','date']]){const l=document.createElement('label'),n=document.createElement('input');l.textContent=t;n.type=type;n.value=a[k];n.oninput=()=>a[k]=n.value;l.append(n);b.append(l)}
const s=document.createElement('button');s.className='contour';s.textContent='Supprimer cette annonce';let sur=false;s.onclick=()=>{if(!sur){sur=true;s.textContent='Cliquer encore pour supprimer';return}d.annonces.splice(i,1);liste()};b.append(s);return b}))}
$('annoncer').onclick=()=>{d.annonces.unshift({titre:'',texte:'',date:new Date().toISOString().slice(0,10)});liste()};