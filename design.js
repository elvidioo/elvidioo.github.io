(function(){
function $(id){return document.getElementById(id)}
var main=document.querySelector('main'),porte=$('ouvrir'),barre=$('barre');
if(!main||!barre)return;
var f=document.createElement('link');f.rel='stylesheet';
f.href='https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;600&family=Outfit:wght@700&display=swap';
document.head.appendChild(f);
var css=document.createElement('style');
css.textContent=[
'#ouvrir{visibility:visible!important}',
'body{background:linear-gradient(#080E2A,#14265A 55%,#2a1a5e) fixed;color:#fff;font-family:Poppins,sans-serif}',
'main{padding-bottom:30px;animation:apparait 1s}h1,h2,.titre,#de,#sign{font-family:"Playfair Display",serif}',
'#de{color:#FF6B9A}h1{color:#fff;letter-spacing:3px;text-transform:uppercase;font-size:1.2rem}',
'.titre{color:#fff;text-shadow:0 0 18px #8257E5}',
'.an{font-family:Outfit,sans-serif;color:#FFD166;font-size:7rem;text-shadow:0 0 25px #FFD166aa;animation:zoom 2s infinite alternate}',
'#sign{color:#FFD166}.haut{letter-spacing:2px;color:#FFD166;font-size:.8rem}a{color:#FFD166}',
'#son,#autre{color:#fff;border:1px solid #8257E5;background:transparent}#autre{display:none}',
'#barre{position:static;display:block;background:#ffffff14;border:1px solid #FFD16655;border-radius:18px;padding:18px;margin:30px 0}',
'#barre *{width:100%;margin-top:10px}#nom{border:2px solid #FFD166;border-radius:12px}',
'#voir,#go{background:#FFD166;color:#080E2A;font-weight:600;border-radius:40px}button:active{transform:scale(.96)}',
'#ouvrir{background:#080E2A;perspective:900px;justify-content:center;align-items:center;transition:opacity .4s .7s}',
'#ouvrir .porte{flex:none;width:36vw;max-width:170px;height:52vh;margin:0;border:5px solid #FFD166;background:linear-gradient(135deg,#14265A,#080E2A);box-shadow:inset 0 0 0 10px #14265A,inset 0 0 0 12px #FFD16688,0 0 30px #FFD16655;transition:transform .9s}',
'#ouvrir .porte:first-child{transform-origin:left}#ouvrir .porte:nth-child(2){transform-origin:right}',
'#ouvrir.ouvre{opacity:0;background:#FFD166}#ouvrir.ouvre .porte:first-child{transform:rotateY(-105deg)}#ouvrir.ouvre .porte:nth-child(2){transform:rotateY(105deg)}',
'#ouvrir b{top:6%;bottom:5%;justify-content:space-between;color:#FFD166;text-shadow:none;font:700 1.5rem "Playfair Display",serif;padding:0 16px}',
'#ouvrir b small{font:400 1rem Poppins,sans-serif;color:#fff;animation:zoom 1s infinite alternate}',
'.feu{position:fixed;width:6px;height:6px;border-radius:50%;pointer-events:none;animation:boum 1.2s ease-out forwards}',
'@keyframes boum{to{transform:translate(var(--x),var(--y));opacity:0}}@keyframes zoom{to{transform:scale(1.06)}}@keyframes apparait{from{opacity:0}}',
'@media(prefers-reduced-motion:reduce){.feu{display:none}.an,main,#ouvrir b small{animation:none}}'
].join('');
document.head.appendChild(css);
function texte(tag,t,cl){var e=document.createElement(tag);e.textContent=t;if(cl)e.className=cl;return e}
main.insertBefore(texte('p','✨ UNE NOUVELLE ANNÉE COMMENCE ✨','haut'),main.firstChild);
var p=main.querySelector('#sign').previousElementSibling;
if(p&&p.tagName==='P')p.textContent='Que cette année soit remplie de bonheur, de réussite et de belles surprises.';
var titre=texte('h2','À ton tour de transmettre tes vœux !'),sous=texte('p','Entre ton prénom pour créer ta carte personnalisée.');
barre.insertBefore(sous,barre.firstChild);barre.insertBefore(titre,sous);
$('nom').placeholder='Ton prénom ici...';$('voir').textContent='VOIR ✨';$('go').textContent='PARTAGER AVEC DES AMIS';
var pub=main.querySelector('.pub');
if(pub)pub.parentNode.insertBefore(barre,pub.nextSibling);else main.appendChild(barre);
$('go').onclick=function(){$('autre').onclick()};
$('voir').addEventListener('click',function(){
  if($('go').hidden)return;
  titre.textContent='Les beaux vœux sont faits pour être partagés !';
  sous.textContent='Fais découvrir cette surprise à tes amis et à ta famille.';
});
if(porte){
  var b=porte.querySelector('b');b.textContent='';
  b.appendChild(texte('span','✨ UNE SURPRISE T’ATTEND... ✨'));
  b.appendChild(texte('small','👆 Touche la porte pour découvrir tes vœux'));
  porte.onclick=function(){
    porte.onclick=null;porte.classList.add('ouvre');
    if(window.jouer)window.jouer();
    setTimeout(function(){porte.remove()},1200);
  };
}
var nom=(new URLSearchParams(location.search).get('n')||'').trim().slice(0,30);
if(nom){$('de').textContent=nom;$('sign').textContent='🎉 '+nom+' 🎉'}
$('voir').addEventListener('click',function(){
  var v=$('nom').value.trim();
  if(v)history.replaceState(null,'','?n='+encodeURIComponent(v));
});
var couleurs=['#FFD166','#FF6B9A','#8257E5','#FFFFFF'];
setInterval(function(){
  if(document.hidden)return;
  var x=10+Math.random()*80,y=8+Math.random()*40,c=couleurs[Math.random()*4|0];
  for(var k=0;k<14;k++){
    var e=document.createElement('span');e.className='feu';
    e.style.cssText='left:'+x+'%;top:'+y+'%;background:'+c+';--x:'+Math.cos(k*.449)*70+'px;--y:'+Math.sin(k*.449)*70+'px';
    document.body.appendChild(e);setTimeout(e.remove.bind(e),1300);
  }
},1500);
})();
