import {DurableObject} from 'cloudflare:workers';
import {newRoom,action,view,botDelay,chooseBotSelect,chooseBotPose} from './game.mjs';
import {HTML} from './ui.mjs';
import {AVATARS} from './avatars.mjs';
const DAY=86400000;
export class Room extends DurableObject {
 constructor(ctx,env){super(ctx,env);this.sql=ctx.storage.sql;ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping','pong'));this.sql.exec('CREATE TABLE IF NOT EXISTS room (id INT PRIMARY KEY, body TEXT NOT NULL)')}
 read(){const row=this.sql.exec('SELECT body FROM room WHERE id=1').toArray()[0];const s=row?JSON.parse(row.body):null;return s&&Date.now()-s.updated<=DAY?s:null}
 save(s){this.sql.exec('INSERT OR REPLACE INTO room VALUES (1,?)',JSON.stringify(s))}
 async scheduleNextAlarm(s){
  const active=s.phase==='play'?s.players[s.turn]:null;
  if(active?.bot&&(s.phaseTurn==='select'||s.phaseTurn==='confirm')){
   const nextStatus=s.phaseTurn==='confirm'?'posing':'thinking';
   if(active.botStatus!==nextStatus){active.botStatus=nextStatus;s.version++}
   s.botDueAt=Date.now()+botDelay(s.phaseTurn,Math.random,s.botSpeed||'normal');
   this.save(s);
   await this.ctx.storage.setAlarm(s.botDueAt);
  }else{
   if(s.botDueAt){delete s.botDueAt;this.save(s)}
   await this.ctx.storage.setAlarm(s.updated+DAY);
  }
 }
 async fetch(req){
  if(req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('WebSocket attendu',{status:426});
  if(!this.read())return new Response('Salon introuvable',{status:404});
  if(this.ctx.getWebSockets().length>=32)return new Response('Connexions nombreuses',{status:429});
  const [client,server]=Object.values(new WebSocketPair());
  this.ctx.acceptWebSocket(server);return new Response(null,{status:101,webSocket:client});
 }
 webSocketMessage(ws,message){
  try{
   if(typeof message!=='string'||message.length>256)throw Error('Message invalide');
   const a=JSON.parse(message),s=this.read();
   if(a.type!=='auth'||typeof a.token!=='string'||ws.deserializeAttachment())throw Error('Message invalide');
   if(!s)throw Error('Salon expiré');
   const state=view(s,a.token);
   ws.serializeAttachment({token:a.token});ws.send(JSON.stringify({state}));
  }catch{try{ws.close(1008,'Session inconnue ou expirée')}catch{}}
 }
 webSocketClose(ws){try{ws.close()}catch{}}
 webSocketError(ws){try{ws.close(1011,'Connexion interrompue')}catch{}}
 broadcast(s){
  for(const ws of this.ctx.getWebSockets()){
   try{const a=ws.deserializeAttachment();if(a?.token)ws.send(JSON.stringify({state:view(s,a.token)}))}
   catch{try{ws.close(1011,'Reconnexion')}catch{}}
  }
 }
 async perform(a){
 let s=this.read();
 if(a.type==='create'){if(s)return {error:'Code indisponible.',collision:true};s=newRoom();a={...a,type:'join'}}
 else if(!s)return {error:'Salon introuvable ou expiré.'};
 try{
  const result=action(s,a);
  if(a.type!=='state'){if(a.type!=='react')s.version++;s.updated=Date.now();this.save(s);if(a.type!=='react')await this.scheduleNextAlarm(s);this.broadcast(s)}
  if(a.type==='state'&&a.knownVersion===s.version&&(a.knownReaction===undefined||a.knownReaction===(s.reaction?.seq||0)))return {unchanged:true};
  return {...result,state:view(s,result.token||a.token)};
 }catch(e){return {error:e.message}}
 }
 async alarm(){
  const row=this.sql.exec('SELECT body FROM room WHERE id=1').toArray()[0];
  if(!row)return;
  const s=JSON.parse(row.body),now=Date.now();
  if(s.updated+DAY<=now){this.sql.exec('DELETE FROM room');for(const ws of this.ctx.getWebSockets()){try{ws.close(1008,'Salon expiré')}catch{}}return}
  const active=s.phase==='play'?s.players[s.turn]:null;
  if(active?.bot&&s.botDueAt&&s.botDueAt<=now){
   try{
    const botAction=s.phaseTurn==='confirm'?chooseBotPose(s,s.turn):chooseBotSelect(s,s.turn);
    action(s,{...botAction,token:active.token,version:s.version});
    s.version++;s.updated=now;delete s.botDueAt;
    this.save(s);await this.scheduleNextAlarm(s);this.broadcast(s);return;
   }catch{}
  }
  await this.ctx.storage.setAlarm(s.botDueAt&&s.botDueAt>now?s.botDueAt:s.updated+DAY);
 }
}
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'};
function json(v,status=200){return Response.json(v,{status,headers})}
function code(){let a=new Uint8Array(8);crypto.getRandomValues(a);return Array.from(a,n=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n%32]).join('')}
export default {async fetch(req,env){const u=new URL(req.url);
 if(req.method==='GET'&&u.pathname==='/')return new Response(HTML,{headers:{...headers,'Content-Type':'text/html;charset=utf-8'}});
 if(req.method==='GET'&&/^\/avatars-v15\/(zeros|crew|champions|elements|heros)\.webp$/.test(u.pathname)){
  const key=u.pathname.split('/').at(-1).split('.')[0],raw=atob(AVATARS[key]);
  return new Response(Uint8Array.from(raw,c=>c.charCodeAt(0)),{headers:{...headers,'Cache-Control':'public, max-age=31536000, immutable','Content-Type':'image/webp'}});
 }
 if(req.method==='GET'&&u.pathname==='/live'){
  if(req.headers.get('Origin')!==u.origin)return json({error:'Origine refusée.'},403);
  const c=u.searchParams.get('code')||'';
  if(!/^[A-HJ-NP-Z2-9]{8}$/.test(c))return json({error:'Code invalide.'},400);
  return env.ROOMS.getByName(c).fetch(req);
 }
 if(req.method!=='POST'||u.pathname!=='/api')return json({error:'Introuvable.'},404);
 if(req.headers.get('Origin')&&req.headers.get('Origin')!==u.origin)return json({error:'Origine refusée.'},403);
 try{const raw=await req.text();if(raw.length>2048)return json({error:'Requête trop longue.'},413);const a=JSON.parse(raw);
 if(a.type==='create'){for(let i=0;i<3;i++){const c=code();const result=await env.ROOMS.getByName(c).perform(a);if(!result.collision)return json({...result,code:c},result.error?400:200)}return json({error:'Réessaie.'},503)}
 const c=String(a.code||'').toUpperCase();if(!/^[A-HJ-NP-Z2-9]{8}$/.test(c))return json({error:'Code de salon invalide.'},400);
 const result=await env.ROOMS.getByName(c).perform(a);return json(result,result.error?400:200);
 }catch(e){return json({error:'Erreur de connexion. Réessaie.'},500)}
}}
