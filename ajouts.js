
(function(){
  var repere=document.getElementById('son')||document.querySelector('main').lastElementChild;
  var bloc=document.createElement('section');

  bloc.innerHTML='<h2>⏳ Avant 2027</h2><p id="rebours" style="font-size:1.5rem;font-weight:bold"></p>'+
  '<h2>💌 Idées de vœux</h2><p>Choisis à qui tu veux écrire.</p>'+
  '<select id="qui" aria-label="Destinataire" style="width:100%;padding:12px;font-size:1rem"></select>'+
  '<p id="voeu"></p><button id="autreVoeu" type="button">Un autre vœu</button><button id="envoyerVoeu" type="button">Envoyer ce vœu sur WhatsApp</button>';

  repere.parentNode.insertBefore(bloc,repere);

  var v={
    'Maman ou Papa':[
      'Bonne année ! Que 2027 vous garde en bonne santé et vous rende au centuple tout ce que vous faites pour moi.',
      'Pour 2027, je vous souhaite la paix, la santé et beaucoup de raisons de sourire. Je vous aime.',
      'Merci pour vos conseils et votre patience. Que cette année vous soit douce.'
    ],
    'Ami(e)':[
      'Bonne année ! Que 2027 nous apporte des réussites à fêter ensemble.',
      'Nouvelle année, mêmes fous rires. Je te souhaite la santé et la chance.',
      'Que tes projets avancent en 2027 et que la joie ne te quitte pas.'
    ],
    'Amoureux(se)':[
      'Bonne année mon cœur. J’ai envie de vivre 2027 à tes côtés.',
      'Que cette année nous rapproche encore et réalise nos rêves.',
      'Mon plus beau vœu pour 2027 : continuer à te voir heureux.'
    ],
    'Patron ou enseignant':[
      'Je vous souhaite une excellente année 2027, pleine de santé et de réussite.',
      'Meilleurs vœux pour 2027. Merci pour votre accompagnement.',
      'Que la nouvelle année soit favorable à vos projets et à votre famille.'
    ]
  };

  var qui=document.getElementById('qui');
  var p=document.getElementById('voeu');
  var i=0;

  Object.keys(v).forEach(function(k){
    qui.add(new Option(k,k));
  });

  function montrer(){
    p.textContent=v[qui.value][i%3];
  }

  qui.onchange=function(){
    i=0;
    montrer();
  };

  document.getElementById('autreVoeu').onclick=function(){
    i++;
    montrer();
  };

  // PARTAGE WHATSAPP AVEC VERIFICATION DU PRENOM
  document.getElementById('envoyerVoeu').onclick=function(){

    var champ=document.getElementById('nom');

    // Vérifier que le prénom a été validé avec VOIR
    if(!champ || !champ.hidden){
      alert('Entre ton prénom, puis appuie sur VOIR avant de partager.');

      if(champ){
        champ.focus();
        champ.scrollIntoView({
          behavior:'smooth',
          block:'center'
        });
      }
      return;
    }

    // Récupérer le prénom de la personne qui partage
    var nom=(champ.value ||
      new URLSearchParams(location.search).get('n') ||
      '').trim().slice(0,30);

    if(!nom){
      alert('Ton prénom est nécessaire pour créer le lien.');
      return;
    }

    // Générer le lien personnalisé
    var lien=location.origin+
      location.pathname+
      '?n='+encodeURIComponent(nom);

    var message=p.textContent+
      '\n\nCrée ta carte : '+lien;

    // Ouvrir WhatsApp
    location.href='https://wa.me/?text='+
      encodeURIComponent(message);
  };

  montrer();

  // COMPTE À REBOURS
  var r=document.getElementById('rebours');
  var fin=new Date(2027,0,1).getTime();

  function tic(){
    var s=Math.floor((fin-Date.now())/1000);

    if(s<=0){
      r.textContent='🎆 Bonne année 2027 ! 🎆';
      return;
    }

    r.textContent=
      Math.floor(s/86400)+' j '+
      Math.floor(s%86400/3600)+' h '+
      Math.floor(s%3600/60)+' min '+
      s%60+' s';

    setTimeout(tic,1000);
  }

  tic();

})();


/* MA CHANSON ORIGINALE : CONSERVÉE */
(function(){
  var s=new Audio('chanson.mp3');
  var b=document.getElementById('son');

  s.loop=true;
  s.preload='auto';

  window.jouer=function(){
    s.play().catch(function(){
      b.textContent='Remettre la musique';
    });
  };

  b.onclick=function(){
    if(s.paused){
      s.play();
      b.textContent='Couper la musique';
    }else{
      s.pause();
      b.textContent='Remettre la musique';
    }
  };
})();
