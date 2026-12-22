export const ROUNDS=5, CAP=8, SCORE_LIMIT=100;
const closeLimit=s=>s.ruleVersion>=6?9:CAP;
const fail=(msg)=>{throw Error(msg)};
const sum=a=>a.reduce((s,n)=>s+n,0);
function random(n){const a=new Uint32Array(1);const lim=2**32-(2**32%n);do{crypto.getRandomValues(a)}while(a[0]>=lim);return a[0]%n}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=random(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export function makeDeck(version){return version>=5?[0,0,...Array.from({length:52},(_,i)=>1+Math.floor(i/4))]:Array.from({length:60},(_,i)=>i%10)}
export function newRoom(){return {ruleVersion:8,phase:'lobby',players:[],round:0,version:0,updated:Date.now(),history:[]}}
function start(s){s.round++;s.phase='play';s.deck=shuffle(makeDeck(s.ruleVersion));s.discard=[];s.turnLog=[];s.justDrew=false;s.plan=null;s.drawSource=null;s.players.forEach(p=>{p.hand=s.deck.splice(s.ruleVersion>=2?-5:-4);p.drawn=null});s.discard.push(s.deck.pop());s.turn=(s.round-1)%s.players.length;s.closer=null;s.remaining=null;s.moves=0;s.phaseTurn=s.ruleVersion>=4?'select':s.ruleVersion===2?'pose':'draw';s.message='À '+s.players[s.turn].name+' de jouer.'}
export function validCombination(cards,max=13,fiveOnly=false){
 if(!Array.isArray(cards)||cards.length===0||cards.some(v=>!Number.isInteger(v)||v<0||v>max))return false;
 if(cards.length===1)return true;
 if(cards.length<=4&&cards.every(v=>v===cards[0]))return true;
 const sorted=cards.slice().sort((a,b)=>a-b);
 return (fiveOnly?cards.length===5:cards.length>=3)&&sorted.every((v,i)=>!i||v===sorted[i-1]+1);
}
function take(s){if(!s.deck.length){if(s.discard.length<=1)fail('Pioche vide.');s.deck=shuffle(s.discard.splice(0,s.discard.length-1))}return s.deck.pop()}
function finish(s){const values=s.players.map(p=>sum(p.hand));const c=s.closer;const won=c!==null&&values.every((v,i)=>i===c||v>values[c]);const tied=s.ruleVersion>=8&&c!==null&&values.some((v,i)=>i!==c&&v===values[c]);const row=s.players.map((p,i)=>{const points=i===c?(s.ruleVersion>=6?(won?0:25):(won?Math.max(0,values[i]-3):values[i]+12)):(tied?0:values[i]);p.score+=points;const reset=s.ruleVersion>=6&&p.score===90;if(reset)p.score=45;return {name:p.name,hand:p.hand.slice(),value:values[i],points,total:p.score,reset}});s.history.push({round:s.round,closer:c===null?null:s.players[c].name,won,tied,rows:row});s.phase=(s.ruleVersion>=7?s.players.some(p=>p.score>=SCORE_LIMIT):s.round>=ROUNDS)?'finished':'roundEnd';s.message=tied?'Égalité avec l’annonceur : 25 points pour lui, 0 pour les autres.':won?'Clôture réussie !':c===null?'Fin automatique de la manche.':(s.ruleVersion>=6?'Clôture manquée : 25 points.':'Clôture manquée : +12 points.');s.phaseTurn=null}
function logPose(s,i,cards){
 const log=s.turnLog??(s.turnLog=[]);
 log.push({player:i,cards:cards.slice(),turn:s.moves+1});if(log.length>2)log.splice(0,log.length-2);
}
function advance(s){s.moves++;if(s.closer!==null){s.remaining--;if(s.remaining===0)return finish(s)}else if(s.moves>=80)return finish(s);s.turn=(s.turn+1)%s.players.length;s.phaseTurn=s.ruleVersion>=4?'select':s.ruleVersion===2?'pose':'draw';s.message='À '+s.players[s.turn].name+' de jouer.'}
const AVATAR_RE=/^(zeros|crew|champions|elements|heros)-(?:[0-9]|1[0-9])$/;
const reactions=['👍','😂','😱','😎','😤','👏','🤔','❤️'];
export function action(s,a){
 const {type,token}=a;
 let i=s.players.findIndex(p=>p.token===token);
 if(type==='join'){
  if(s.phase!=='lobby')fail('La partie a déjà commencé.');
  if(s.players.length>=6)fail('Salon complet.');
  if(typeof a.name!=='string'||!a.name.trim()||a.name.trim().length>22)fail('Pseudo de 1 à 22 caractères.');
  if(s.players.some(p=>p.name.toLowerCase()===a.name.trim().toLowerCase()))fail('Ce pseudo est déjà utilisé.');
  const t=crypto.randomUUID()+crypto.randomUUID();
  if(a.avatar!==undefined&&(typeof a.avatar!=='string'||!AVATAR_RE.test(a.avatar)))fail('Personnage invalide.');
  s.players.push({name:a.name.trim(),token:t,score:0,hand:[],drawn:null,avatar:a.avatar||'zeros-'+s.players.length});return {token:t};
 }
 if(i<0)fail('Session inconnue. Rejoins un nouveau salon.');
 if(type==='state')return {};
 if(type==='react'){
  if(!reactions.includes(a.emoji))fail('Réaction invalide.');
  const now=Date.now(),p=s.players[i];
  if(now-(p.lastReaction||0)<1500)fail('Attends un instant.');
  p.lastReaction=now;s.reaction={seq:(s.reaction?.seq||0)+1,player:i,emoji:a.emoji,at:now};return {};
 }
 if(type==='avatar'){if(s.phase!=='lobby')fail('Change de personnage dans le salon.');if(typeof a.avatar!=='string'||!AVATAR_RE.test(a.avatar))fail('Personnage invalide.');s.players[i].avatar=a.avatar;return {}}

 if(type==='start'){if(i!==0||s.phase!=='lobby'||s.players.length<2)fail('Il faut au moins deux joueurs et l’accord de l’hôte.');s.ruleVersion=8;start(s);return {}}
 if(type==='restart'){if(i!==0||s.phase!=='finished'||s.players.length<2)fail('Seul l’hôte peut relancer une partie terminée.');if(a.version!==s.version)fail('La partie a évolué. Réessaie.');s.players.forEach(p=>{p.score=0});s.round=0;s.history=[];s.ruleVersion=8;start(s);return {}}
 if(type==='next'){if(i!==0||s.phase!=='roundEnd')fail('Seul l’hôte peut lancer la prochaine manche.');start(s);return {}}
 if(s.phase!=='play'||i!==s.turn)fail('Ce n’est pas ton tour.');
 if(a.version!==s.version)fail('La partie a évolué. Réessaie.');
 const p=s.players[i];
 if(type==='close'){if(s.phaseTurn!==(s.ruleVersion>=4?'select':s.ruleVersion===2?'pose':'draw')||s.closer!==null||sum(p.hand)>closeLimit(s))fail('Clôture impossible.');s.closer=i;if(s.ruleVersion>=4){s.remaining=0;finish(s);return {}}s.remaining=s.players.length;advance(s);return {}}


 if(s.ruleVersion>=4){
  if(type==='draw'){
   if(s.phaseTurn!=='select')fail('Tu as déjà choisi une carte.');
   if(!Array.isArray(a.indices)||!a.indices.length||a.indices.length>p.hand.length||new Set(a.indices).size!==a.indices.length||a.indices.some(x=>!Number.isInteger(x)||x<0||x>=p.hand.length))fail('Choisis tes cartes avant de piocher.');
   if(!validCombination(a.indices.map(x=>p.hand[x]),s.ruleVersion>=5?13:9,s.ruleVersion>=6))fail('Combinaison invalide.');
   if(!['deck','discard'].includes(a.source))fail('Source invalide.');
   if(a.source==='discard'&&!s.discard.length)fail('Défausse vide.');
   const drawn=a.source==='discard'?s.discard.pop():take(s);
   s.plan=a.indices.slice();s.drawSource=a.source;p.drawn=drawn;s.phaseTurn='confirm';s.message='À '+p.name+' de confirmer sa pose.';return {};
  }
  if(type==='pose'){
   if(s.phaseTurn!=='confirm'||!Array.isArray(s.plan)||p.drawn===null)fail('Sélectionne tes cartes et pioche avant de poser.');
   const cards=s.plan.map(x=>p.hand[x]),chosen=new Set(s.plan);
   if(a.bonus===true&&s.drawSource!=='deck')fail('Seule une carte tirée de la pioche cachée peut être posée en plus.');
   if(a.bonus===true&&p.drawn!==cards.at(-1))fail('La carte piochée ne correspond pas à la dernière carte choisie.');
   p.hand=p.hand.filter((_,idx)=>!chosen.has(idx));
   if(a.bonus===true)cards.push(p.drawn);else p.hand.push(p.drawn);
   p.drawn=null;s.plan=null;s.drawSource=null;s.discard.push(...cards);logPose(s,i,cards);advance(s);return {};
  }
  fail('Action inconnue.');
 }

 if(s.ruleVersion>=2){
  if(type==='pose'){
   if(s.phaseTurn!=='pose')fail('Tu as déjà posé.');
   if(!Array.isArray(a.indices)||a.indices.length<1||a.indices.length>p.hand.length||new Set(a.indices).size!==a.indices.length||a.indices.some(x=>!Number.isInteger(x)||x<0||x>=p.hand.length))fail('Sélection invalide.');
   const cards=a.indices.map(x=>p.hand[x]);
   if(!validCombination(cards,9))fail('Choisis une carte, 2 à 4 identiques ou une suite de 3 cartes ou plus.');
   const chosen=new Set(a.indices);
   if(a.bonus===true){
    const drawnIndex=p.hand.length-1;
    if(s.ruleVersion!==3||!s.justDrew||s.drawSource!=='deck'||chosen.has(drawnIndex)||p.hand[drawnIndex]!==cards.at(-1))fail('La carte piochée doit correspondre à la dernière carte posée.');
    cards.push(p.hand[drawnIndex]);chosen.add(drawnIndex);
   }
   s.justDrew=false;s.drawSource=null;
   p.hand=p.hand.filter((_,idx)=>!chosen.has(idx));
   s.discard.push(...cards);logPose(s,i,cards);if(s.ruleVersion===3){advance(s);return {}}s.phaseTurn='draw';s.message='À '+p.name+' de choisir une carte.';return {};
  }
  if(type==='draw'){
   if(s.phaseTurn!=='draw')fail(s.ruleVersion===3?'Tu as déjà pioché.':'Pose d’abord tes cartes.');
   if(!['deck','discard'].includes(a.source))fail('Source invalide.');
   if(a.source==='discard'&&!s.discard.length)fail('Défausse vide.');
   p.hand.push(a.source==='discard'?s.discard.pop():take(s));if(s.ruleVersion===3){s.justDrew=true;s.drawSource=a.source;s.phaseTurn='pose';s.message='À '+p.name+' de poser ses cartes.';return {}}advance(s);return {};
  }
  fail('Action inconnue.');
 }
 if(type==='draw'){if(s.phaseTurn!=='draw')fail('Tu as déjà pioché.');if(!['deck','discard'].includes(a.source))fail('Source invalide.');if(a.source==='discard'){if(!s.discard.length)fail('Défausse vide.');p.drawn=s.discard.pop()}else p.drawn=take(s);s.phaseTurn='choose';return {}}
 if(type==='swap'){if(s.phaseTurn!=='choose'||!Number.isInteger(a.index)||a.index<0||a.index>=4)fail('Carte invalide.');logPose(s,i,[p.hand[a.index]]);s.discard.push(p.hand[a.index]);p.hand[a.index]=p.drawn;p.drawn=null;advance(s);return {}}
 if(type==='pass'){if(s.phaseTurn!=='choose')fail('Pioche d’abord.');logPose(s,i,[p.drawn]);s.discard.push(p.drawn);p.drawn=null;advance(s);return {}}
 fail('Action inconnue.');
}
export function view(s,token){const i=s.players.findIndex(p=>p.token===token);if(i<0)fail('Session inconnue.');const p=s.players[i];const lastOpponent=(s.turnLog??[]).slice(-2).reverse().find(x=>x.player!==i);return {ruleVersion:s.ruleVersion||1,phase:s.phase,round:s.round,rounds:s.ruleVersion>=7?null:ROUNDS,scoreLimit:s.ruleVersion>=7?SCORE_LIMIT:null,version:s.version,you:i,host:i===0,players:s.players.map((q,j)=>({name:q.name,score:q.score,index:j,count:q.hand.length,avatar:q.avatar||'zeros-'+j})),reaction:s.reaction||null,hand:p.hand,drawn:p.drawn,drawSource:s.turn===i?s.drawSource??null:null,plan:s.ruleVersion>=4&&s.turn===i&&s.phaseTurn==='confirm'?s.plan:null,drawnIndex:s.ruleVersion===3&&s.turn===i&&s.phaseTurn==='pose'&&s.justDrew?p.hand.length-1:null,total:sum(p.hand),turn:s.turn,phaseTurn:s.phaseTurn,closer:s.closer,remaining:s.remaining,top:s.discard?.at(-1)??null,deckCount:s.deck?.length??0,canClose:s.phase==='play'&&s.turn===i&&s.phaseTurn===(s.ruleVersion>=4?'select':s.ruleVersion===2?'pose':'draw')&&s.closer===null&&sum(p.hand)<=closeLimit(s),message:s.message,history:s.history,turnLog:lastOpponent?[lastOpponent]:[]}}
