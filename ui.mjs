export const HTML = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#102944">
<title>Cap Zéro — Version 16</title>
<style>
:root{
  color-scheme:dark;
  --ink:#fff8e9;
  --muted:#c0d0e6;
  --panel:#102944;
  --panel-alt:#142f50;
  --border:#536d8f;
  --gold:#ffcf52;
  --gold-ink:#271a05;
  --coral:#ef7862;
  --coral-ink:#270b06;
  --slate:#4f6c8e;
  --slate-ink:#f4f8ff;
  --dark-ink:#1b242c;
}
*{box-sizing:border-box}
body{
  margin:0;
  color:var(--ink);
  background:radial-gradient(ellipse at 50% 0,#294b75 0,#132d4b 38%,#07182c 100%);
  font:16px system-ui,-apple-system,sans-serif;
  min-height:100vh;
}
main{max-width:760px;margin:auto;padding:12px 12px 28px}
header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.header-right{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.brand{
  font-size:clamp(24px,6vw,34px);
  font-style:italic;
  letter-spacing:-1.6px;
  line-height:1;
  text-shadow:0 2px 0 #000,0 3px 4px #0008;
  font-weight:950;
  display:flex;
  align-items:center;
  gap:4px;
}
.brand b{color:#ffd048}
.brand-star{width:.58em;height:.58em;fill:#ffd048;vertical-align:top;margin-top:-.3em;flex:none}
.pill{
  display:inline-flex;
  align-items:center;
  gap:5px;
  padding:4px 10px;
  border-radius:999px;
  background:#1c3d62;
  border:1px solid #597594;
  color:var(--ink);
  font-size:12px;
  font-weight:750;
  white-space:nowrap;
}
.version-badge{
  padding:3px 9px;
  border-radius:999px;
  background:#ffcf521f;
  border:1px solid #ffcf5280;
  color:#ffe082;
  font-size:11px;
  font-weight:800;
  letter-spacing:.2px;
  white-space:nowrap;
}
h1{font-size:clamp(28px,6vw,40px);margin:8px 0 6px;line-height:1.1}
h2{margin:0 0 8px;font-size:20px}
p{line-height:1.45;margin:6px 0}
label{display:block;font-size:13px;color:var(--muted);margin:12px 0 5px;font-weight:650}
input,select{
  width:100%;
  padding:11px 13px;
  border-radius:11px;
  border:1px solid #597594;
  background:#102239;
  color:var(--ink);
  font:inherit;
}
button{
  background:var(--gold);
  color:#142138;
  border:1px solid #ffe49a;
  border-radius:11px;
  padding:10px 14px;
  font:inherit;
  font-weight:800;
  cursor:pointer;
  touch-action:manipulation;
  -webkit-tap-highlight-color:transparent;
}
button:hover:not(:disabled){filter:brightness(1.04)}
button:not(:disabled):active{filter:brightness(.92)}
button:disabled{opacity:.48;cursor:not-allowed}
button.secondary{background:#102239;color:var(--ink);border-color:#597594}
button.danger{background:#47221d;color:#ffd0c7;border-color:#9e493d}
button.small{padding:5px 9px;font-size:12px;border-radius:8px;min-height:30px}
.wide{width:100%}
.panel{
  background:var(--panel);
  border:1px solid var(--border);
  border-radius:18px;
  padding:16px;
  margin:12px 0;
  box-shadow:0 6px 18px #0004;
}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.roundline{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.tiny{color:var(--muted);font-size:12px}
.muted{color:var(--muted)}
.error{color:#ffb5a4;min-height:0;margin:4px 0;font-size:13px;font-weight:650}
.error:empty{display:none}
[hidden]{display:none!important}

/* Home hero cards: 7 coral, 3 sky blue, 0 gold, ratio 0.78 */
body:not(.in-room) main{padding:8px 10px 10px}
body:not(.in-room) header{margin-bottom:6px}
.hero{text-align:center;margin:2px 0 6px}
.hero h1{margin:4px 0 0;font-size:clamp(24px,6vw,30px);letter-spacing:-.4px}
.art{height:82px;position:relative;display:grid;place-items:center}
.art span{
  display:grid;
  place-items:center;
  font-size:32px;
  font-weight:950;
  font-style:italic;
  width:56px;
  aspect-ratio:0.78;
  border:3px solid #fff6e0;
  border-radius:10px;
  position:absolute;
  box-shadow:0 7px 14px #0006,inset 0 0 0 2px #00000010;
  line-height:1;
}
.art span:first-child{transform:translateX(-36px) rotate(-14deg);background:linear-gradient(155deg,#ffd5c8,#ee6a52);color:#54150c;z-index:1}
.art span:nth-child(2){transform:translateY(-4px) rotate(-2deg);background:linear-gradient(155deg,#dff0ff,#6bb7ed);color:#0e3866;z-index:2}
.art span:last-child{transform:translateX(34px) rotate(12deg);background:linear-gradient(155deg,#fff5cc,#ffcf52);color:#4a3006;z-index:3}
.home-card{
  background:linear-gradient(180deg,#142e4c,#0e243d);
  border:1px solid #3f5d80;
  border-radius:16px;
  padding:10px 12px;
  margin:7px 0;
  box-shadow:0 8px 22px #0005;
}
.home-card h2{font-size:14px;margin:0 0 7px;color:#c9dcf7;letter-spacing:0}
.profile-row{display:grid;grid-template-columns:50px minmax(0,1fr);gap:10px;align-items:center}
.profile-avatar-btn{
  padding:0;background:none;border:0;border-radius:13px;cursor:pointer;line-height:0;
}
.profile-avatar-btn .avatar-art{
  --avatar-size:50px;
  border-radius:13px;
  border:2px solid var(--gold);
  box-shadow:0 4px 10px #0006;
}
.profile-fields{display:flex;flex-direction:column;gap:5px;min-width:0}
.profile-fields input{padding:7px 10px;font-size:14px;background:#0d2036;border-color:#4b6a8e;font-weight:700}
.profile-meta{display:flex;align-items:center;justify-content:space-between;gap:8px}
.profile-meta strong{color:#ffe082;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.home-divider{height:1px;background:#3a567866;margin:9px 0}
.section-kicker{font-size:13px;font-weight:850;color:#ffe082;margin:0 0 6px}
.seg-line{display:flex;align-items:center;gap:6px;margin-bottom:6px}
.seg-label{font-size:12px;color:var(--muted);white-space:nowrap;font-weight:650}
.seg-group{display:flex;gap:5px;flex:1}
.seg-btn{
  flex:1;
  min-width:0;
  padding:6px 4px;
  font-size:12px;
  font-weight:800;
  border-radius:9px;
  background:#193556;
  color:#e8f1fb;
  border:1px solid #48698f;
}
.seg-btn.active{
  background:var(--gold);
  color:var(--dark-ink);
  border-color:#fff1b8;
  box-shadow:0 2px 10px #ffcf5244;
}
.solo-cta{
  width:100%;
  margin-top:7px;
  padding:10px 14px;
  font-size:15px;
  font-weight:900;
  border-radius:11px;
  background:var(--gold);
  color:var(--dark-ink);
  border:1px solid #fff0b8;
  box-shadow:0 5px 16px #ffcf5233;
}
.multi-title{font-size:12px;color:#dce8f8;font-weight:750;margin:0 0 6px}
.multi-create{
  width:100%;
  padding:9px 12px;
  font-size:14px;
  border-radius:10px;
  background:#28684a;
  color:#f4fff9;
  border:1px solid #4ca179;
  font-weight:800;
}
.join-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;margin-top:7px}
.join-row input{padding:8px 10px;font-size:14px;background:#0d2036;border-color:#4b6a8e}
.join-row button{padding:8px 13px;font-size:13px;background:#193556;color:#f5f9ff;border:1px solid #4f7199}
.rules-cta{
  width:100%;
  margin:5px 0 0;
  padding:8px 12px;
  border-radius:10px;
  background:#15304f;
  color:#eef5ff;
  border:1px solid #47688d;
  font-size:13px;
  font-weight:750;
}
.sound-pill{
  padding:4px 10px;
  border-radius:999px;
  background:#15304f;
  border:1px solid #597594;
  color:var(--ink);
  font-size:11px;
  font-weight:800;
  letter-spacing:.4px;
  text-transform:uppercase;
}
.sound-pill[aria-pressed="false"]{opacity:.55;text-decoration:line-through}
.leave-dialog-actions{display:flex;gap:8px;margin-top:14px}
.leave-dialog-actions button{flex:1}
#home-rules-wrap{display:none}
body.in-room #status{display:inline-flex}
body:not(.in-room) #status{display:none}

/* Card base styles (7-family palette rules follow .face-number with higher specificity) */

.card{
  --face:#f4d45a;
  --inkface:#6b4611;
  aspect-ratio:0.78;
  background:radial-gradient(ellipse at 50% 30%,#ffffff66,transparent 65%),
             repeating-conic-gradient(from 6deg at 50% 55%,#ffffff0a 0deg 12deg,#00000008 12deg 24deg),
             linear-gradient(145deg,#fff9e8,var(--face));
  color:var(--inkface);
  position:relative;
  border:3px solid #fff9e8;
  border-radius:11px;
  display:grid;
  place-items:center;
  font-weight:950;
  font-style:italic;
  font-size:clamp(24px,7.5vw,48px);
  box-shadow:0 3px 0 #06122388,inset 0 0 0 1px #ffffff90;
  text-shadow:0 1px 0 #fff7;
  line-height:1;
  padding:0;
  min-height:0;
  min-width:0;
  transition:transform .12s,outline .12s;
  font-variant-numeric:tabular-nums;
}
.card:disabled{opacity:1}
.card small{position:absolute;top:5px;left:6px;font-size:10px;font-style:normal;opacity:.75;font-weight:800}
.card.pick{cursor:pointer}
.card.selected{outline:3px solid var(--gold);outline-offset:2px;transform:translateY(-6px)}
.card.selected:active{transform:translateY(-6px)}
.card-order{
  position:absolute;
  top:4px;
  right:4px;
  min-width:17px;
  height:17px;
  padding:0 4px;
  border-radius:999px;
  background:#1b242c;
  color:var(--gold);
  font-size:10px;
  font-style:normal;
  font-weight:900;
  display:grid;
  place-items:center;
  box-shadow:0 1px 2px #0006;
  line-height:1;
}
.card-top-tag{
  position:absolute;
  bottom:3px;
  left:50%;
  transform:translateX(-50%);
  padding:1px 4px;
  border-radius:4px;
  background:var(--gold);
  color:#1b242c;
  font-size:8px;
  font-style:normal;
  font-weight:950;
  letter-spacing:.2px;
  text-transform:uppercase;
  white-space:nowrap;
  box-shadow:0 1px 2px #0005;
}
.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0}
.cards.five{grid-template-columns:repeat(5,minmax(0,1fr))}
.minicard{
  --face:#f4d45a;
  --inkface:#6b4611;
  height:32px;
  aspect-ratio:0.78;
  display:grid;
  place-items:center;
  border:2px solid #fff9e8;
  border-radius:6px;
  background:radial-gradient(ellipse at 50% 30%,#ffffff66,transparent 65%),linear-gradient(145deg,#fff9e8,var(--face));
  color:var(--inkface);
  font-weight:950;
  font-style:italic;
  font-size:15px;
  line-height:1;
  box-shadow:0 2px 0 #0004;
  font-variant-numeric:tabular-nums;
}
.movevalues{display:flex;gap:4px;flex-wrap:wrap;align-items:center}

/* Avatars */
.avatar-art{
  display:block;
  flex:none;
  width:var(--avatar-size,48px);
  height:var(--avatar-size,48px);
  border-radius:50%;
  background-repeat:no-repeat;
  background-size:400% 500%;
  border:2px solid #b1c8e8;
  box-shadow:0 2px 5px #0005;
}
.picker-open{
  display:flex;align-items:center;text-align:left;width:100%;margin:12px 0;padding:8px 12px;gap:12px;
  background:#1a3b60;color:#fff4db;border-color:#6480a1;
}
.picker-open .avatar-art{--avatar-size:46px}
.picker-open small{display:block;color:#cad8ec;font-size:12px;font-weight:600}
.picker-open strong{display:block}
.avatar-dialog{
  width:min(96vw,580px);max-height:88dvh;overflow:auto;
  background:#102944;color:#fff8e9;border:1px solid #8199b6;border-radius:17px;padding:15px;
}
.avatar-dialog::backdrop{background:#001020bb}
.family-tabs{display:flex;flex-wrap:wrap;gap:5px;margin:12px 0}
.family-tabs button{font-size:12px;min-height:34px;padding:5px 9px;background:#1c3e62;color:#f8f2e6;border-color:#6283aa}
.family-tabs button.active{background:var(--gold);color:#10243f}
.avatar-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.avatar-option{
  background:#163757;border:1px solid #486d94;color:#fffbef;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
  padding:5px 2px;font-size:11px;line-height:1.15;min-height:86px;
}
.avatar-option .avatar-art{--avatar-size:clamp(40px,14vw,64px);border-radius:50%}
.avatar-option.chosen{border:2px solid var(--gold)}

/* Badges */
.tag{
  display:inline-flex;
  align-items:center;
  gap:3px;
  padding:2px 6px;
  border-radius:6px;
  font-size:10px;
  font-weight:850;
  letter-spacing:.25px;
  text-transform:uppercase;
  line-height:1.15;
  white-space:nowrap;
}
.tag-bot{background:#234e78;color:#cce6ff;border:1px solid #598ec4}
.tag-closer{background:#2a3e58;color:#e7f0fc;border:1px solid #6b88ab}
.tag-winner{background:var(--gold);color:var(--gold-ink);border:1px solid #fff0b8}
.tag-reset{background:#56337b;color:#f1e6ff;border:1px solid #9f79c9}
.tag-ready{background:#ffcf5224;color:#ffe082;border:1px solid #ffcf5299}
.tag-waiting{background:#18304d;color:#aec2db;border:1px solid #496688}
.icon-svg{width:13px;height:13px;flex:none;display:inline-block;vertical-align:middle}

/* Scorelist / Lobby */
.scorelist{display:grid;gap:7px}
.player{
  display:grid;
  grid-template-columns:40px minmax(0,1fr) auto;
  align-items:center;
  padding:10px 12px;
  border-radius:12px;
  background:#ffffff0a;
  border:2px solid transparent;
  gap:10px;
}
.player .avatar-art{--avatar-size:40px}
.player.active{border-color:var(--gold);background:#ffce7718}
.player-main{min-width:0;display:flex;flex-direction:column;gap:2px}
.player-title{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.player-title strong{font-size:15px;white-space:normal;overflow-wrap:anywhere}
.player-right{display:flex;align-items:center;gap:8px;flex:none}
.rank{font-size:21px;font-weight:900;font-variant-numeric:tabular-nums}
.bot-bar{
  margin-top:12px;
  padding:10px 12px;
  border-radius:12px;
  background:#0d233d;
  border:1px solid #3f5c7e;
  display:flex;
  gap:8px;
  align-items:center;
  flex-wrap:wrap;
}
.bot-bar select{flex:1;min-width:135px;padding:8px 10px}
.bot-bar button{flex:none;padding:9px 12px;font-size:13px}

/* Play table */
.playbar{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#e3eaf7;gap:8px}
.playbar strong{font-size:15px;color:#ffe082}
.opponents{display:grid;grid-template-columns:repeat(var(--opponents,5),minmax(0,1fr));gap:5px;align-items:stretch}
.opponent{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:2px;
  min-width:0;
  padding:5px 3px 4px;
  border-radius:11px;
  background:#142c49cc;
  border:1px solid #7890ae44;
}
.opponent.active{
  border:2px solid var(--gold);
  background:#244367;
  box-shadow:0 0 10px #ffcf5255;
  padding:4px 2px 3px;
}
.opponent .avatar-art{--avatar-size:clamp(34px,9.5vw,56px)}
.opp-name{
  font-size:clamp(10px,2.7vw,13px);
  font-weight:850;
  text-align:center;
  line-height:1.15;
  max-width:100%;
  white-space:normal;
  overflow-wrap:anywhere;
}
.opp-meta{display:flex;align-items:center;justify-content:center;gap:3px;flex-wrap:wrap}
.opponent .points{font-weight:900;color:#ffe082;font-size:clamp(11px,3.2vw,14px);line-height:1.1}
.bot-status{
  font-size:10px;
  font-weight:800;
  color:#ffe082;
  background:#102239;
  border:1px solid #ffcf5280;
  border-radius:999px;
  padding:1px 6px;
  white-space:nowrap;
}
.opp-backs{
  display:flex;
  align-items:center;
  justify-content:center;
  margin-top:2px;
  height:20px;
}
.card-back{
  height:19px;
  aspect-ratio:0.78;
  border-radius:3px;
  border:1.5px solid #fff4d8;
  background:repeating-conic-gradient(from 0deg at 50% 50%,#2d6097 0deg 22.5deg,#153561 22.5deg 45deg);
  box-shadow:0 1px 2px #0006;
  margin-left:-5px;
}
.card-back:first-child{margin-left:0}
.opp-count-text{font-size:10px;color:#c6d6ef;margin-left:4px;font-weight:700}

.play-table{
  border:3px solid #b87b42;
  border-radius:22px;
  background:radial-gradient(ellipse at top,#aa71434d,#3b211c45 80%),
             repeating-linear-gradient(2deg,#a5673e10 0px,#4b291821 1px,#8a502a00 3px,#8a502a00 9px),
             linear-gradient(100deg,#744626,#9c633c 45%,#62371f);
  box-shadow:inset 0 0 0 2px #e6ad64,0 5px 10px #0006;
  padding:8px 9px 10px;
  display:flex;
  flex-direction:column;
  justify-content:space-evenly;
  gap:6px;
  min-height:0;
  overflow:hidden;
}
.turnbar{
  display:flex;
  align-items:center;
  gap:8px;
  padding:7px 11px;
  border-radius:11px;
  background:#132a46;
  color:var(--ink);
  border:1px solid #486a91;
}
.turnbar.mine{
  background:var(--gold);
  color:var(--dark-ink);
  border-color:#fff1b0;
  box-shadow:0 0 0 2px #ffcf5240;
}
.turnbar .turnmark{
  width:24px;height:24px;border-radius:50%;display:grid;place-items:center;flex:none;
  background:#ffffff1c;color:var(--ink);
}
.turnbar.mine .turnmark{background:var(--dark-ink);color:var(--gold)}
.turnbar strong{font-size:clamp(14px,3.8vw,18px);display:block;line-height:1.12}
.turnbar span{display:block;font-size:11px;line-height:1.2;margin-top:1px;opacity:.9}

.recentmove{
  background:#38291d99;
  border-radius:10px;
  padding:5px 9px;
  display:flex;
  gap:8px;
  justify-content:space-between;
  align-items:center;
  flex-wrap:nowrap;
  min-height:34px;
}
.recentmove strong{font-size:12px}
.recentmove .tiny{font-size:10px;color:#e9d8bd}
.recentmove .minicard{height:26px;font-size:13px}

.piles{display:flex;justify-content:center;gap:clamp(22px,8vw,48px);align-items:flex-start;padding-bottom:2px}
.pile{
  padding:0;
  min-height:0;
  background:none;
  border:0;
  color:#fff8e9;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:9px;
  font-size:12px;
  font-weight:800;
  line-height:1.15;
  opacity:1;
}
.pile:disabled{opacity:.72}
.deck-art,.face-number{
  width:clamp(50px,min(14vw,9.8dvh),80px);
  aspect-ratio:0.78;
  height:auto;
  border:3px solid #fff4d8;
  border-radius:10px;
  display:grid;
  place-content:center;
  box-shadow:0 3px 0 #ad9f8a,0 5px 0 #fff4d8,0 7px 0 #39271e;
  line-height:1;
  position:relative;
}
.deck-art{
  background:radial-gradient(circle at 50% 50%,#3266a0 0%,#15345e 72%),
             repeating-conic-gradient(from 0deg at 50% 50%,#3469a4 0deg 15deg,#133059 15deg 30deg);
}
.deck-art::after{
  content:"";
  position:absolute;
  inset:6px;
  border:1.5px solid #ffcf52aa;
  border-radius:6px;
}
.deck-art svg{width:24px;height:24px;fill:#ffcf52;opacity:.92}
.face-number{
  --face:#f4d45a;
  --inkface:#6b4611;
  background:radial-gradient(ellipse at 50% 30%,#ffffff88,transparent 65%),linear-gradient(145deg,#fff7df,var(--face));
  color:var(--inkface);
  font-size:clamp(28px,min(8.5vw,5.6dvh),46px);
  font-weight:950;
  font-style:italic;
  font-variant-numeric:tabular-nums;
}

/* 7-family official pastel-metallic palette (explicit specificity so defaults never override) */
.card[data-value="0"],.minicard[data-value="0"],.face-number[data-value="0"]{--face:#f4d45a;--inkface:#6b4611}
.card[data-value="1"],.card[data-value="2"],.minicard[data-value="1"],.minicard[data-value="2"],.face-number[data-value="1"],.face-number[data-value="2"]{--face:#7ab9ef;--inkface:#0e4385}
.card[data-value="3"],.card[data-value="4"],.minicard[data-value="3"],.minicard[data-value="4"],.face-number[data-value="3"],.face-number[data-value="4"]{--face:#a8e1c4;--inkface:#235e43}
.card[data-value="5"],.card[data-value="6"],.minicard[data-value="5"],.minicard[data-value="6"],.face-number[data-value="5"],.face-number[data-value="6"]{--face:#b9da7a;--inkface:#315c1c}
.card[data-value="7"],.card[data-value="8"],.minicard[data-value="7"],.minicard[data-value="8"],.face-number[data-value="7"],.face-number[data-value="8"]{--face:#f29180;--inkface:#9b231d}
.card[data-value="9"],.card[data-value="10"],.minicard[data-value="9"],.minicard[data-value="10"],.face-number[data-value="9"],.face-number[data-value="10"]{--face:#ffd069;--inkface:#854a05}
.card[data-value="11"],.card[data-value="12"],.card[data-value="13"],.minicard[data-value="11"],.minicard[data-value="12"],.minicard[data-value="13"],.face-number[data-value="11"],.face-number[data-value="12"],.face-number[data-value="13"]{--face:#ceb8f0;--inkface:#56337b}

.playing-hand{display:flex;flex-direction:column;gap:5px}
.own-player{
  display:grid;
  grid-template-columns:32px minmax(0,1fr) auto;
  align-items:center;
  gap:8px;
  font-size:12px;
  min-height:36px;
  position:relative;
}
.own-player .avatar-art{--avatar-size:32px}
.own-id{min-width:0;display:flex;flex-direction:column;line-height:1.15}
.own-id strong{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.own-id .own-score{color:#c9dcf7;font-size:11px;font-weight:700;white-space:nowrap}
.own-player .total{font-size:15px;font-weight:900;color:#ffe082;white-space:nowrap;text-align:right}
.playing-hand .cards{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:6px;
  margin:0;
  padding:7px 2px 3px;
  height:clamp(74px,15dvh,112px);
}
.playing-hand .card{
  height:100%;
  width:auto;
  max-width:calc((100% - 24px) / 5);
  aspect-ratio:0.78;
  flex:0 0 auto;
  font-size:clamp(24px,6.8vw,42px);
}
.playing-hand .cards:has(.card:nth-child(6)) .card{max-width:calc((100% - 30px) / 6)}
.action-panel{
  display:flex;
  flex-direction:column;
  gap:4px;
  padding:6px 8px;
  border-radius:12px;
  background:#0d233d;
  border:1px solid #48688c;
}
.action-row{display:flex;gap:6px;align-items:stretch}
.action-row button{flex:1;min-height:38px;font-size:12px;line-height:1.15;padding:6px 8px}
.action-row [data-action=close]{background:var(--gold);color:var(--dark-ink)}
.action-row .secondary{color:#fff8e9}
.action-row .confirm{background:var(--gold);color:var(--dark-ink);border-color:#fff0b5}
.action-row .choice-btn{background:#1c446b;color:#fff8e9;border-color:#729dc8}
.action-tip{font-size:11px;color:#dbe7f6;margin:0;text-align:center;min-height:15px;font-weight:650}
.action-tip strong{color:#ffe082}
.icon-btn{
  display:inline-flex;align-items:center;justify-content:center;
  width:30px;height:30px;padding:0;border-radius:999px;
  background:#153456;border:1px solid #597594;color:var(--ink);
}
.icon-btn[aria-pressed="false"]{opacity:.55}
.icon-btn svg{width:15px;height:15px}
.quick-box{
  margin-top:12px;padding:11px;border-radius:13px;
  background:#0d233d;border:1px solid #3f5c7e;
  display:flex;flex-direction:column;gap:8px;
}
.quick-row{display:flex;gap:8px}
.quick-row select{flex:1;padding:8px 10px;font-size:13px}
.round-history{margin-top:14px;background:#0d233d;border:1px solid #3f5c7e;border-radius:12px;padding:8px 11px}
.round-history summary{font-size:13px;color:#dce8f8;cursor:pointer;font-weight:750}
.hist-item{display:flex;flex-direction:column;gap:4px;padding:8px 0;border-bottom:1px solid #ffffff14;font-size:12px}
.hist-item:last-child{border-bottom:0;padding-bottom:2px}
.hist-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.hist-chip{padding:1px 6px;border-radius:999px;font-size:10px;font-weight:900;text-transform:uppercase}
.hist-chip.won{background:var(--gold);color:var(--gold-ink)}
.hist-chip.failed{background:var(--coral);color:var(--coral-ink)}
.hist-chip.auto{background:var(--slate);color:var(--slate-ink)}
.hist-pts{color:#c9d8ec;line-height:1.35}
@keyframes cardPop{from{transform:scale(.86) translateY(-4px);opacity:.75}to{transform:scale(1) translateY(0);opacity:1}}
@keyframes slideIn{from{transform:translateX(10px);opacity:.6}to{transform:translateX(0);opacity:1}}
@keyframes fadeUp{from{transform:translateY(6px);opacity:.5}to{transform:translateY(0);opacity:1}}
.face-number.anim-pop{animation:cardPop .22s ease-out}
.recentmove.anim-slide{animation:slideIn .24s ease-out}
.action-panel{animation:fadeUp .18s ease-out}

.reaction-row{display:flex;justify-content:space-evenly;gap:3px;background:#102942;border:1px solid #486a91;padding:3px;border-radius:12px}
.reaction-row button{flex:1;min-width:0;min-height:32px;padding:3px 1px;background:transparent;border:0;font-size:clamp(18px,5vw,24px)}
.reaction-row button:active{transform:scale(.92)}
.reaction-bubble{
  position:absolute;z-index:4;right:5px;top:-8px;background:#fff5da;color:#111;
  box-shadow:0 3px 8px #0006;border-radius:50%;width:34px;height:34px;
  display:grid;place-items:center;font-size:22px;pointer-events:none;animation:pop .18s ease-out;
}
@keyframes pop{from{transform:scale(.4)}to{transform:scale(1)}}

/* End of round & end of game v16 */
.champion-banner{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  padding:12px 14px;
  border-radius:14px;
  background:linear-gradient(135deg,#ffd666,#f2b72e);
  color:var(--gold-ink);
  border:2px solid #fff3c4;
  margin-bottom:12px;
  box-shadow:0 4px 16px #ffcf5240;
  text-align:center;
}
.champion-banner .crown-svg{width:28px;height:28px;fill:#271a05;flex:none}
.champion-banner small{display:block;font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase}
.champion-banner strong{display:block;font-size:clamp(18px,5vw,24px);line-height:1.15}

.verdict-card{
  display:flex;
  align-items:center;
  gap:12px;
  padding:12px;
  border-radius:14px;
  background:#0d233d;
  border:1px solid #48688c;
  margin-bottom:14px;
}
.verdict-card .avatar-art{--avatar-size:52px}
.verdict-auto-icon{
  width:52px;height:52px;border-radius:50%;flex:none;
  display:grid;place-items:center;
  background:#284463;border:2px solid #7594b8;
}
.verdict-auto-icon svg{width:26px;height:26px;stroke:#e4efff;fill:none}
.verdict-body{min-width:0;flex:1}
.verdict-chip{
  display:inline-flex;
  align-items:center;
  gap:5px;
  padding:4px 10px;
  border-radius:999px;
  font-size:12px;
  font-weight:950;
  letter-spacing:.45px;
  text-transform:uppercase;
  margin-bottom:5px;
}
.verdict-chip.won{background:var(--gold);color:var(--gold-ink)}
.verdict-chip.failed{background:var(--coral);color:var(--coral-ink)}
.verdict-chip.auto{background:var(--slate);color:var(--slate-ink)}
.verdict-body p{margin:0;font-size:13px;color:#e6eef9;line-height:1.35}

.round-results{display:grid;gap:8px;margin-bottom:16px}
.result-row{
  display:grid;
  grid-template-columns:30px 40px minmax(0,1fr) auto;
  align-items:center;
  gap:9px;
  padding:10px 11px;
  border-radius:12px;
  background:#0d233d;
  border:1px solid #355173;
}
.result-row.is-winner{
  background:linear-gradient(135deg,#332a14,#1a2c44);
  border:2px solid var(--gold);
  box-shadow:0 0 10px #ffcf5228;
}
.result-rank{font-size:15px;font-weight:950;color:#b8cbe3;text-align:center;font-variant-numeric:tabular-nums}
.result-row.is-winner .result-rank{color:var(--gold)}
.result-row .avatar-art{--avatar-size:40px}
.result-info{min-width:0;display:flex;flex-direction:column;gap:5px}
.result-head{display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0}
.result-head strong{font-size:15px;white-space:normal;overflow-wrap:anywhere}
.result-cards{display:flex;align-items:center;gap:5px;flex-wrap:wrap}
.result-hand-sum{font-size:11px;color:var(--muted);margin-left:4px;white-space:nowrap}
.result-score{
  font-size:21px;
  font-weight:950;
  white-space:nowrap;
  text-align:right;
  font-variant-numeric:tabular-nums;
  color:#fff8e9;
}
.result-score.score-zero{color:#ffe082}
.result-score.score-penalty{color:#ff7f6b}
.end-actions{display:flex;flex-direction:column;gap:8px;margin-top:14px}

details{margin-top:14px}
summary{cursor:pointer;font-weight:750}
li{margin:7px 0;line-height:1.45;font-size:14px}

/* Full-viewport active play layout */
body.playing main{height:100dvh;padding:7px 8px max(5px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:4px;overflow:hidden}
body.playing header{margin:0;flex:none;min-height:28px}
body.playing #status{font-size:10px;padding:2px 7px}
body.playing #app-version{font-size:9px;padding:2px 7px}
body.playing #table{flex:1;min-height:0;display:flex;flex-direction:column;gap:4px}
body.playing #table>.roundline{flex:none;gap:5px}
body.playing #table>.roundline .tiny{display:none}
body.playing #table>.roundline button{min-height:26px;padding:3px 8px;font-size:11px}
body.playing #roomcode{font-size:12px}
body.playing #board{flex:1;min-height:0;display:flex;flex-direction:column;gap:5px}
body.playing #board>.play-table{flex:1}
body.playing #rules{display:none}
body.playing .error{flex:none}
body.playing #board>.playing-hand,
body.playing #board>.opponents,
body.playing #board>.playbar,
body.playing #board>.reaction-row{flex:none}
#rules-button{display:none}
body.playing #rules-button{display:inline-block}
body.playing #share{display:none}

@media(max-height:660px){
  body.playing main{gap:2px;padding:4px 6px}
  body.playing #board{gap:3px}
  .opponent .avatar-art{--avatar-size:31px}
  .opp-backs{display:none}
  .play-table{padding:6px 8px 8px;gap:4px}
  .play-table .turnbar span{display:none}
  .deck-art,.face-number{width:48px}
  .playing-hand .cards{height:76px;padding:5px 2px 2px}
  .reaction-row button{min-height:27px;font-size:18px}
  .action-row button{min-height:31px}
  .own-player .avatar-art{--avatar-size:28px}
  .own-player{min-height:28px}
}
@media(max-height:500px){
  body.playing main{height:auto;min-height:100dvh;overflow:visible}
  .play-table{min-height:165px}
}
@media(min-width:650px){
  body.playing main{max-width:580px}
  .playing-hand .cards{max-width:460px;margin-inline:auto;width:100%}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<main>
  <header>
    <div class="brand">CAP <b>ZÉRO</b><svg class="brand-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8-5.1-4.7 6.9-.8z"/></svg></div>
    <div class="header-right">
      <div class="pill" id="status">En ligne</div>
      <span class="version-badge" id="app-version">Version 16</span>
      <button type="button" id="sound-toggle" class="sound-pill" aria-pressed="true" aria-label="Activer ou couper les sons">SON</button>
    </div>
  </header>
  <div id="error" class="error" role="alert"></div>

  <section id="home">
    <div class="hero">
      <div class="art" aria-hidden="true"><span>7</span><span>3</span><span>0</span></div>
      <h1>Moins, c’est mieux.</h1>
    </div>

    <div class="home-card">
      <h2>Ton profil Cap Zéro</h2>
      <div class="profile-row">
        <button id="avatar-thumb" class="profile-avatar-btn" type="button" aria-label="Changer de personnage"></button>
        <div class="profile-fields">
          <input id="name" maxlength="22" autocomplete="nickname" placeholder="Thomas" aria-label="Ton pseudo">
          <div class="profile-meta">
            <strong id="avatar-name">Le Patron</strong>
            <button id="avatar-open" class="secondary small" type="button">Changer (100)</button>
          </div>
        </div>
      </div>

      <div class="home-divider"></div>

      <p class="section-kicker">Partie solo contre les bots</p>
      <div class="seg-line">
        <span class="seg-label">Adversaires :</span>
        <div class="seg-group" id="quick-bots-group" role="group" aria-label="Nombre d’adversaires bots">
          <button type="button" class="seg-btn" data-bots="1">1</button>
          <button type="button" class="seg-btn" data-bots="2">2</button>
          <button type="button" class="seg-btn active" data-bots="3">3</button>
          <button type="button" class="seg-btn" data-bots="4">4</button>
          <button type="button" class="seg-btn" data-bots="5">5</button>
        </div>
      </div>
      <div class="seg-group" id="quick-level-group" role="group" aria-label="Niveau des bots">
        <button type="button" class="seg-btn" data-level="relaxed">Décontracté</button>
        <button type="button" class="seg-btn active" data-level="clever">Malin</button>
        <button type="button" class="seg-btn" data-level="strategist">Stratège</button>
      </div>
      <button id="quick-play" type="button" class="solo-cta">Jouer contre les bots</button>
    </div>

    <div class="home-card">
      <p class="multi-title">Multijoueur en ligne</p>
      <button id="create" class="multi-create">Créer un salon entre amis</button>
      <div class="join-row">
        <input id="code" maxlength="8" autocapitalize="characters" placeholder="Code salon (8 car.)" aria-label="Code de salon">
        <button id="join" type="button">Rejoindre</button>
      </div>
    </div>

    <button id="home-rules-button" type="button" class="rules-cta">Comment jouer ? (Règles Cap Zéro)</button>
  </section>

  <section id="table" hidden>
    <div class="roundline">
      <div><div class="tiny">SALON</div><strong id="roomcode"></strong></div>
      <div class="row">
        <button class="secondary" id="share">Inviter</button>
        <button class="secondary" id="rules-button">Règles</button>
        <button class="secondary" id="leave">Quitter</button>
      </div>
    </div>
    <div id="board"></div>
  </section>

  <div id="home-rules-wrap">
    <div id="rules">
      <ol>
        <li>Chaque joueur reçoit 5 cartes. Le paquet contient 54 cartes : deux 0 et quatre exemplaires de chaque valeur de 1 à 13. Garde ton total le plus bas possible.</li>
        <li>Choisis d’abord une carte, une paire, un brelan, un carré ou une suite stricte de 5 cartes. Prends ensuite une carte dans la pioche ou au sommet de la défausse précédente, puis confirme ta pose. La dernière carte choisie reste au sommet. Si la carte tirée de la pioche cachée a cette même valeur, tu peux la défausser en plus, sans repiocher.</li>
        <li>Après avoir pris une carte de la défausse publique, tu peux cliquer sur « Changer mon choix ». Une fois la pioche cachée vue, impossible d’annuler.</li>
        <li>Si le total de ta main vaut 9 ou moins au début de ton tour, tu peux annoncer la clôture. Si l’annonceur a strictement le plus petit total, il marque 0 et les autres marquent leur main. Dès qu’un adversaire est inférieur ou égal, l’annonce est ratée : +25 points pour l’annonceur et 0 pour tous les autres. Un cumul de 90 retombe à 45.</li>
        <li>La partie se termine dès qu’un joueur atteint 100 points. Une manche s’arrête aussi automatiquement après 80 tours sans clôture (chacun marque sa main).</li>
      </ol>
    </div>
  </div>
</main>

<dialog id="avatar-dialog" class="avatar-dialog">
  <div class="roundline"><h2>Choisis ton personnage</h2><button class="secondary" id="avatar-close">Fermer</button></div>
  <div class="tiny">100 personnages · 5 familles</div>
  <div id="family-tabs" class="family-tabs"></div>
  <div id="avatar-grid" class="avatar-grid"></div>
</dialog>

<dialog id="rules-dialog" class="avatar-dialog">
  <div class="roundline"><h2>Comment jouer ?</h2><button id="rules-close">Fermer</button></div>
  <div id="rules-content"></div>
</dialog>

<dialog id="leave-dialog" class="avatar-dialog">
  <h2>Quitter le salon ?</h2>
  <p class="tiny">Tu retourneras à l’accueil et ta session actuelle sera fermée sur cet appareil.</p>
  <div class="leave-dialog-actions">
    <button type="button" class="secondary" id="leave-cancel">Rester</button>
    <button type="button" class="danger" id="leave-confirm">Quitter</button>
  </div>
</dialog>

<script>
const $=id=>document.getElementById(id),
E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let session=null,state=null,busy=false,polling=false,timer=null,selected=[],selectionVersion=-1,botLevel='clever';

const CATALOG=[
  {"id":"zeros","title":"Les Zéros","names":["Le Patron","La Maligne","Le Barjo","Le Génie","Le Zen","Le Poissard","La Tornade","Le Grincheux","Le Bluffeur","Mister Zéro","La Star","Le Sportif","La Geek","Le Gourmand","L’Artiste","Le Bricolo","La Chanceuse","Le Détective","Le Voyageur","Le Casse-cou"]},
  {"id":"crew","title":"Cap Zéro Crew","names":["Le Boss","La Maligne","Le Génie","Le Barjo","Le Frimeur","La Sportive","Le Gamer","La Créative","Le Zen","Le Poissard","La Tornade","Le Bluffeur","La Rockeuse","Le Chef","L’Explorateur","La Nature","Le Mécano","La Scientifique","Le Pilote","La Star"]},
  {"id":"champions","title":"Les P’tits Champions","names":["Le Capitaine","La Championne","Le Stratège","Le Rapide","La Puissante","Le Précis","La Combative","Le Collectif","Le Challengeur","La Maligne","Le Performer","La Motivée","Le Polyvalent","La Persévérante","Le Leader","La Fair-Play","Le Passionné","La Positive","Le Déterminé","La Référence"]},
  {"id":"elements","title":"Les Élémentaires","names":["Flamix","Aqua","Rok","Zéphyr","Flora","Glacio","Fuzion","Luméa","Ombra","Métalix","Chrono","Cosmos","Sonix","Magnétik","Volt","Lavix","Oraya","Maréa","Crystal","Équilibra"]},
  {"id":"heros","title":"Les Mini Héros","names":["Super Zéro","Miss Étoile","Électro","Costaud","Aquabelle","Rocher","Natura","Givron","Flambo","Zéphyre","Ombrel","Solaria","Pixel","Mécano","Turbo","Télékina","Invisio","Magnétix","Hiboux","Secourix"]}
];
const BOT_LABELS={relaxed:'Décontracté',clever:'Malin',strategist:'Stratège'};
const BOT_SPEED_LABELS={slow:'Détente',normal:'Normal',fast:'Rapide'};
const EMOJIS=['👍','😂','😱','😎','😤','👏','🤔','❤️'];
const SOUND_ON_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';
const SOUND_OFF_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
const CROWN_SVG='<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 18L2 7l5.5 4.2L12 5l4.5 6.2L22 7l-1 11H3zm1 2h16v2H4v-2z"/></svg>';
const CROWN_BIG_SVG='<svg class="crown-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18L2 7l5.5 4.2L12 5l4.5 6.2L22 7l-1 11H3zm1 2h16v2H4v-2z"/></svg>';
const CLOCK_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-width="2"/><path d="M12 7v5l3 2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DECK_STAR_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 6.1 6.7.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6-4.9-4.6 6.7-.8z"/></svg>';
const ARROW_SVG='<svg class="icon-svg" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M5 3l6 5-6 5V3z"/></svg>';
const DOT_SVG='<svg class="icon-svg" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3.5" fill="currentColor"/></svg>';

let soundOn=true,audioCtx=null,prevTop=null,prevMoveTurn=-1,prevPhase=null;
try{const sv=localStorage.getItem('capzero.sound');if(sv==='0')soundOn=false}catch{}
function paintSoundBtn(){
  const b=$('sound-toggle');
  if(!b)return;
  b.setAttribute('aria-pressed',String(soundOn));
  b.textContent=soundOn?'SON':'MUET';
}
function beep(kind){
  if(!soundOn||typeof AudioContext==='undefined')return;
  try{
    if(!audioCtx)audioCtx=new AudioContext();
    if(audioCtx.state==='suspended')audioCtx.resume?.();
    const t=audioCtx.currentTime;
    const playTone=(freq,dur,vol,type='triangle',delay=0)=>{
      const o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.type=type;o.frequency.setValueAtTime(freq,t+delay);
      g.gain.setValueAtTime(0.0001,t+delay);
      g.gain.exponentialRampToValueAtTime(vol,t+delay+0.012);
      g.gain.exponentialRampToValueAtTime(0.0001,t+delay+dur);
      o.connect(g);g.connect(audioCtx.destination);
      o.start(t+delay);o.stop(t+delay+dur+0.02);
    };
    if(kind==='select')playTone(540,0.06,0.04,'sine');
    else if(kind==='draw')playTone(320,0.08,0.05,'triangle');
    else if(kind==='pose'){playTone(220,0.09,0.06,'triangle');playTone(330,0.08,0.03,'sine',0.04)}
    else if(kind==='win'){playTone(523,0.14,0.05,'triangle',0);playTone(659,0.14,0.05,'triangle',0.09);playTone(784,0.22,0.05,'triangle',0.18)}
    else if(kind==='fail'){playTone(260,0.16,0.05,'sawtooth',0);playTone(195,0.24,0.05,'sawtooth',0.12)}
  }catch{}
}
$('sound-toggle').onclick=()=>{soundOn=!soundOn;try{localStorage.setItem('capzero.sound',soundOn?'1':'0')}catch{};paintSoundBtn();if(soundOn)beep('select')};
paintSoundBtn();

let quickBots=3,quickLevel='clever';
let chosenAvatar='zeros-0',family='zeros',reactionTimer=null,lastSent=0;
try{const savedName=localStorage.getItem('capzero.name');if(savedName&&$('name'))$('name').value=savedName}catch{}
try{
  const a=localStorage.getItem('capzero.avatar');
  if(a&&/^(zeros|crew|champions|elements|heros)-(?:[0-9]|1[0-9])$/.test(a))chosenAvatar=a;
}catch{}

function avatarInfo(id){
  const [f,n]=String(id||'zeros-0').split('-'),group=CATALOG.find(g=>g.id===f)||CATALOG[0],i=Number(n);
  return {group,i:Number.isInteger(i)&&i>=0&&i<20?i:0};
}
function avatarArt(id){
  const {group,i}=avatarInfo(id);
  return '<span class="avatar-art" aria-hidden="true" style="background-image:url(/avatars-v15/'+group.id+'.webp);background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*25)+'%"></span>';
}
function avatarLabel(id){const {group,i}=avatarInfo(id);return group.names[i]}
function updatePicker(){
  const thumb=$('avatar-thumb'),nm=$('avatar-name');
  if(thumb)thumb.innerHTML=avatarArt(chosenAvatar);
  if(nm)nm.textContent=avatarLabel(chosenAvatar);
}
function renderPicker(){
  const group=CATALOG.find(g=>g.id===family)||CATALOG[0];
  $('family-tabs').innerHTML=CATALOG.map(g=>'<button type="button" class="'+(g.id===group.id?'active':'')+'" data-family="'+g.id+'">'+E(g.title)+'</button>').join('');
  $('avatar-grid').innerHTML=group.names.map((name,i)=>'<button type="button" class="avatar-option '+(chosenAvatar===group.id+'-'+i?'chosen':'')+'" data-avatar="'+group.id+'-'+i+'">'+avatarArt(group.id+'-'+i)+E(name)+'</button>').join('');
}
function openPicker(){family=avatarInfo(chosenAvatar).group.id;renderPicker();$('avatar-dialog').showModal?.()}
$('avatar-open').onclick=openPicker;
if($('avatar-thumb'))$('avatar-thumb').onclick=openPicker;
$('avatar-close').onclick=()=>$('avatar-dialog').close?.();
$('family-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-family]');if(b){family=b.dataset.family;renderPicker()}});
$('avatar-grid').addEventListener('click',e=>{
  const b=e.target.closest('[data-avatar]');if(!b)return;
  chosenAvatar=b.dataset.avatar;
  try{localStorage.setItem('capzero.avatar',chosenAvatar)}catch{}
  updatePicker();$('avatar-dialog').close?.();
  if(session&&state?.phase==='lobby')play('avatar',{avatar:chosenAvatar});
});
function openRules(){$('rules-content').innerHTML=$('rules').innerHTML;$('rules-dialog').showModal?.()}
$('rules-button').onclick=openRules;
if($('home-rules-button'))$('home-rules-button').onclick=openRules;
$('rules-close').onclick=()=>$('rules-dialog').close?.();
if($('name'))$('name').addEventListener('input',()=>{try{localStorage.setItem('capzero.name',$('name').value)}catch{}});
if($('quick-bots-group'))$('quick-bots-group').addEventListener('click',e=>{
  const b=e.target.closest('[data-bots]');if(!b)return;
  quickBots=Number(b.dataset.bots);
  for(const btn of $('quick-bots-group').querySelectorAll('[data-bots]'))btn.classList.toggle('active',btn===b);
  beep('select');
});
if($('quick-level-group'))$('quick-level-group').addEventListener('click',e=>{
  const b=e.target.closest('[data-level]');if(!b)return;
  quickLevel=b.dataset.level;
  for(const btn of $('quick-level-group').querySelectorAll('[data-level]'))btn.classList.toggle('active',btn===b);
  beep('select');
});
updatePicker();

let socket=null,live=false,retryTimer=null,heartbeat=null,watchdog=null,retryDelay=1000;
try{session=JSON.parse(localStorage.getItem('capzero.session'))}catch{}
const invite=new URL(location.href).searchParams.get('salon');
if(invite)$('code').value=invite.toUpperCase();

function error(t){$('error').textContent=t||''}
function status(t){if($('status').textContent!==t)$('status').textContent=t}
function pending(v){busy=v;$('board').setAttribute?.('aria-busy',String(v));$('create').disabled=v;$('join').disabled=v;if($('quick-play'))$('quick-play').disabled=v}

function paintReaction(){
  const r=state?.reaction,board=$('board');
  if(!r||Date.now()-r.at>4500||!board.querySelector)return;
  const el=board.querySelector('[data-player="'+r.player+'"]');
  if(!el||!el.querySelector||!el.insertAdjacentHTML)return;
  for(const bubble of board.querySelectorAll('.reaction-bubble'))bubble.remove();
  el.insertAdjacentHTML('beforeend','<span class="reaction-bubble" role="status">'+E(r.emoji)+'</span>');
  clearTimeout(reactionTimer);
  reactionTimer=setTimeout(()=>{el.querySelector('.reaction-bubble')?.remove()},Math.max(100,4500-(Date.now()-r.at)));
}

function acceptState(next){
  if(!next)return false;
  const r=next.reaction;
  const newer=!state||next.version>state.version;
  if(newer){
    if(state?.reaction?.seq>(r?.seq||0))next.reaction=state.reaction;
    state=next;show();paintReaction();
  }else if(next.version===state.version&&r?.seq>(state.reaction?.seq||0)){
    state.reaction=r;paintReaction();
  }
  return newer;
}

async function sendReaction(emoji){
  if(!session||!EMOJIS.includes(emoji)||Date.now()-lastSent<1500)return;
  lastSent=Date.now();
  const sid=session.token;
  try{const r=await request('react',{emoji});if(session?.token===sid&&!r.error)acceptState(r.state)}catch{}
}

async function request(type,data={}){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),8000);
  try{
    const r=await fetch('/api',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      signal:controller.signal,
      body:JSON.stringify({type,code:session?.code,token:session?.token,...data})
    });
    return await r.json();
  }finally{clearTimeout(timeout)}
}

function save(){try{localStorage.setItem('capzero.session',JSON.stringify(session))}catch{}}

async function enter(type){
  if(busy)return;
  pending(true);error('');
  try{
    const r=await request(type,{name:$('name').value.trim(),avatar:chosenAvatar,code:$('code').value.trim().toUpperCase()});
    if(r.error)throw Error(r.error);
    session={code:r.code||$('code').value.trim().toUpperCase(),token:r.token};
    save();state=r.state;show();connect();schedule();
  }catch(e){error(e.name==='AbortError'?'Connexion lente. Réessaie.':e.message)}
  finally{pending(false)}
}

function schedule(){clearTimeout(timer);if(session&&!live)timer=setTimeout(sync,document.hidden?12000:2000)}
function resetHeartbeat(){clearTimeout(heartbeat);clearTimeout(watchdog)}
function armHeartbeat(ws){
  resetHeartbeat();
  heartbeat=setTimeout(()=>{
    if(socket!==ws)return;
    try{ws.send('ping');watchdog=setTimeout(()=>ws.close(),10000)}catch{ws.close()}
  },25000);
}
function disconnect(){clearTimeout(retryTimer);resetHeartbeat();const ws=socket;socket=null;live=false;if(ws)try{ws.close()}catch{}}

function connect(){
  if(!session||socket||document.hidden||typeof WebSocket==='undefined')return;
  clearTimeout(retryTimer);
  const sid=session.token,url=new URL('/live',location.href);
  url.protocol=url.protocol==='https:'?'wss:':'ws:';
  url.searchParams.set('code',session.code);
  let ws;try{ws=new WebSocket(url)}catch{return}
  socket=ws;
  watchdog=setTimeout(()=>{if(socket===ws)ws.close()},8000);
  const current=()=>socket===ws&&session?.token===sid;
  ws.onopen=()=>{if(current())ws.send(JSON.stringify({type:'auth',token:sid}))};
  ws.onmessage=e=>{
    if(!current())return;
    if(e.data==='pong'){armHeartbeat(ws);return}
    try{
      const r=JSON.parse(e.data);
      if(!r.state)return;
      live=true;retryDelay=1000;clearTimeout(timer);status('En direct');acceptState(r.state);armHeartbeat(ws);
    }catch{}
  };
  ws.onerror=()=>{if(current())ws.close()};
  ws.onclose=()=>{
    if(!current())return;
    socket=null;live=false;resetHeartbeat();status('Reconnexion…');sync();
    const delay=retryDelay;retryDelay=Math.min(retryDelay*2,30000);retryTimer=setTimeout(connect,delay);
  };
}

async function sync(){
  if(!session)return;
  if(busy||polling){schedule();return}
  polling=true;
  const sid=session.token;
  try{
    const r=await request('state',{knownVersion:state?.version,knownReaction:state?.reaction?.seq||0});
    if(session?.token!==sid)return;
    if(r.error){error(r.error);if(/introuvable|inconnue|expiré/.test(r.error)){exit(false);return}}
    else{status(live?'En direct':'En ligne');acceptState(r.state)}
  }catch{if(session?.token===sid&&!live)status('Reconnexion…')}
  finally{polling=false;schedule()}
}

async function play(type,data={}){
  if(busy||!session||!state)return;
  pending(true);error('');
  const sid=session.token;
  let failed=false;
  try{
    const r=await request(type,{version:state.version,...data});
    if(session?.token!==sid)return;
    if(r.error)throw Error(r.error);
    acceptState(r.state);
  }catch(e){
    if(session?.token===sid){failed=true;error(e.name==='AbortError'?'Connexion lente. Vérification du tour en cours…':e.message)}
  }finally{pending(false);if(failed)sync();else schedule()}
}

function requestExit(){
  const dlg=$('leave-dialog');
  if(dlg&&typeof dlg.showModal==='function'){dlg.showModal();return}
  exit(false);
}
function exit(confirmLeave=true){
  if(confirmLeave){requestExit();return}
  try{$('leave-dialog')?.close?.()}catch{}
  clearTimeout(timer);disconnect();session=null;state=null;selected=[];lastSent=0;
  prevTop=null;prevMoveTurn=-1;prevPhase=null;
  clearTimeout(reactionTimer);selectionVersion=-1;retryDelay=1000;
  try{localStorage.removeItem('capzero.session')}catch{}
  $('board').innerHTML='';error('');status('En ligne');show();
}

function resume(){if(!session||document.hidden)return;connect();sync()}
document.addEventListener?.('visibilitychange',()=>{if(!document.hidden){disconnect();resume()}});
globalThis.addEventListener?.('online',()=>{disconnect();resume()});
globalThis.addEventListener?.('offline',()=>{disconnect();status('Hors ligne');schedule()});

function comboValid(cards,fiveOnly=false){
  if(cards.length===1)return true;
  if(cards.length>=2&&cards.length<=4&&cards.every(x=>x===cards[0]))return true;
  const a=cards.slice().sort((x,y)=>x-y);
  return (fiveOnly?a.length===5:a.length>=3)&&a.every((x,j)=>!j||x===a[j-1]+1);
}
function comboInfo(cards,fiveOnly=false){
  if(!cards.length)return {valid:false,label:''};
  if(cards.length===1)return {valid:true,label:'Carte simple'};
  if(cards.length>=2&&cards.length<=4&&cards.every(x=>x===cards[0])){
    const names={2:'Paire',3:'Brelan',4:'Carré'};
    return {valid:true,label:names[cards.length]};
  }
  const a=cards.slice().sort((x,y)=>x-y);
  const straight=(fiveOnly?a.length===5:a.length>=3)&&a.every((x,j)=>!j||x===a[j-1]+1);
  if(straight)return {valid:true,label:'Suite de '+a.length};
  return {valid:false,label:'Combinaison invalide'};
}
function selectionHintText(s){
  if(!selected.length)return 'Choisis les cartes à poser.';
  const vals=selected.map(i=>s.hand[i]);
  const info=comboInfo(vals,s.ruleVersion>=6);
  if(!info.valid)return info.label+' · ajuste ta sélection.';
  const rem=s.hand.reduce((acc,v,idx)=>selected.includes(idx)?acc:acc+v,0);
  const topVal=vals.at(-1);
  return info.label+' · reste '+rem+' pts · sommet : '+topVal;
}
function cardOrderMarkup(i){
  const pos=selected.indexOf(i);
  if(pos<0)return '';
  const isLast=selected.length>1&&pos===selected.length-1;
  return '<span class="card-order" aria-hidden="true">'+(pos+1)+'</span>'+(isLast?'<span class="card-top-tag" aria-hidden="true">Sommet</span>':'');
}
function poseCard(v,i,active){
  const isSel=selected.includes(i);
  return '<button class="card '+(active?'pick ':'')+(isSel?'selected':'')+'" data-value="'+v+'" '+(active?'data-action="select" data-index="'+i+'" aria-pressed="'+isSel+'"':'disabled')+'><small>'+v+'</small>'+v+cardOrderMarkup(i)+'</button>';
}
function miniCards(cards){
  return '<div class="movevalues">'+cards.map(v=>'<span class="minicard" data-value="'+v+'">'+E(v)+'</span>').join('')+'</div>';
}
function botBadge(p){
  return p.bot?'<span class="tag tag-bot">BOT</span>':'';
}
function oppBacks(count){
  const shown=Math.min(Math.max(0,count||0),6);
  let h='';
  for(let i=0;i<shown;i++)h+='<span class="card-back" aria-hidden="true"></span>';
  return '<div class="opp-backs" aria-label="'+count+' cartes">'+h+'<span class="opp-count-text">'+count+'</span></div>';
}
function botStatusText(p){
  if(!p.bot||!p.botStatus)return '';
  return p.botStatus==='posing'?'Pose…':'Réfléchit…';
}
function turnBanner(s){
  const me=s.turn===s.you,p=s.players[s.turn];
  const step=s.phaseTurn==='select'?'Choisis les cartes à poser, puis pioche.':s.phaseTurn==='confirm'?'Confirme ta pose.':'Prends une carte.';
  const bs=botStatusText(p);
  return '<div class="turnbar '+(me?'mine':'')+'" role="status">'+
    '<div class="turnmark" aria-hidden="true">'+(me?ARROW_SVG:DOT_SVG)+'</div>'+
    '<div><strong>'+(me?'À TOI DE JOUER !':'Tour de '+E(p.name))+'</strong>'+
    '<span>'+(me?step:(bs?E(bs):'Attends que '+E(p.name)+' termine son tour.'))+'</span></div></div>';
}
function recentMoves(s){
  const logs=s.turnLog||[],last=[...logs].reverse().find(x=>x.player!==s.you);
  if(!last)return '<div class="recentmove"><div><div class="tiny">DERNIÈRE POSE ADVERSE</div><strong>Aucune carte posée</strong></div></div>';
  return '<div class="recentmove"><div><div class="tiny">DERNIÈRE POSE ADVERSE</div><strong>'+E(s.players[last.player]?.name||'Joueur')+' a posé</strong></div>'+miniCards(last.cards)+'</div>';
}

function renderScoreList(s,ranked,opts={}){
  const showReady=!!opts.showReady;
  const isLobby=!!opts.isLobby;
  const multiHuman=s.players.filter(p=>!p.bot).length>=2;
  return '<div class="scorelist">'+ranked.map(p=>{
    const rankNum=ranked.findIndex(x=>x.score===p.score)+1;
    const readyTag=showReady&&multiHuman
      ?(p.ready?'<span class="tag tag-ready">Prêt</span>':'<span class="tag tag-waiting">En attente</span>')
      :'';
    const sub=isLobby
      ?(p.bot?'Niveau '+(BOT_LABELS[p.botLevel]||'Malin'):(p.index===0?'Hôte':'Joueur'))
      :'#'+rankNum;
    const removeBtn=isLobby&&s.host&&p.bot
      ?'<button type="button" class="danger small" data-action="remove-bot" data-index="'+p.index+'">Retirer</button>'
      :'';
    return '<div class="player '+(s.phase==='play'&&p.index===s.turn?'active':'')+'">'+
      avatarArt(p.avatar||'zeros-'+p.index)+
      '<div class="player-main">'+
        '<div class="player-title"><strong>'+E(p.name)+(p.index===s.you?' (toi)':'')+'</strong>'+botBadge(p)+readyTag+'</div>'+
        '<div class="tiny">'+E(sub)+'</div>'+
      '</div>'+
      '<div class="player-right">'+removeBtn+(isLobby?'':'<div class="rank">'+p.score+'</div>')+'</div>'+
    '</div>';
  }).join('')+'</div>';
}

function renderEndScreen(s,ranked){
  const last=s.history.at(-1);
  const win=s.phase==='finished';
  const champions=ranked.filter(x=>x.score===ranked[0].score);
  const closer=last.closerIndex!==undefined&&last.closerIndex!==null
    ?s.players[last.closerIndex]
    :(last.closer?s.players.find(p=>p.name===last.closer):null);
  const isAuto=last.auto===true||(!last.closer&&last.closerIndex===null);
  const isWon=!isAuto&&last.won===true;
  const chipClass=isAuto?'auto':(isWon?'won':'failed');
  const chipText=isAuto?'FIN AUTOMATIQUE':(isWon?'ANNONCE RÉUSSIE':'ANNONCE RATÉE');
  const winnerIds=Array.isArray(last.winners)
    ?last.winners
    :last.rows.map((r,idx)=>({r,idx})).filter(({r})=>isWon?r.points===0:r.value===Math.min(...last.rows.map(x=>x.value))).map(({idx})=>idx);

  const enrichedRows=last.rows.map((r,idx)=>{
    const seat=r.index!==undefined?r.index:idx;
    const pl=s.players[seat]||{};
    const isCloser=r.isCloser!==undefined?r.isCloser:(last.closerIndex!==undefined?seat===last.closerIndex:r.name===last.closer);
    const isWinner=r.isWinner!==undefined?r.isWinner:winnerIds.includes(seat);
    return {...r,seat,avatar:r.avatar||pl.avatar||'zeros-'+seat,isBot:r.isBot!==undefined?r.isBot:!!pl.bot,isCloser,isWinner};
  });
  enrichedRows.sort((a,b)=>Number(b.isWinner)-Number(a.isWinner)||a.points-b.points||a.value-b.value||a.seat-b.seat);

  const verdictMedia=isAuto
    ?'<div class="verdict-auto-icon" aria-hidden="true">'+CLOCK_SVG+'</div>'
    :avatarArt(closer?.avatar||'zeros-0');

  let explain=s.message;
  if(isAuto)explain='80 tours écoulés sans annonce : chacun marque la valeur de sa main.';
  else if(isWon)explain=(closer?.name||last.closer)+' garde la plus petite main : 0 point pour lui, les autres marquent leur main.';
  else explain=(closer?.name||last.closer)+' est égalé ou battu : +25 points pour l’annonceur, 0 pour tous les autres.';

  const champBanner=win
    ?'<div class="champion-banner" role="status">'+CROWN_BIG_SVG+'<div><small>Champion'+(champions.length>1?'s':'')+' · '+E(s.scoreLimit||100)+' pts atteints</small><strong>'+E(champions.map(x=>x.name).join(' & '))+'</strong></div></div>'
    :'';

  const resultsHtml=enrichedRows.map((r,idx)=>{
    const isPenalty=!isAuto&&!isWon&&r.isCloser&&r.points===25;
    const scoreCls=r.points===0?'score-zero':(isPenalty?'score-penalty':'');
    const scoreText=r.points===0?'0':'+'+r.points;
    return '<div class="result-row '+(r.isWinner?'is-winner':'')+'">'+
      '<div class="result-rank">#'+(idx+1)+'</div>'+
      avatarArt(r.avatar)+
      '<div class="result-info">'+
        '<div class="result-head">'+
          '<strong>'+E(r.name)+'</strong>'+
          (r.isWinner?'<span class="tag tag-winner">'+CROWN_SVG+'GAGNANT</span>':'')+
          (r.isBot?'<span class="tag tag-bot">BOT</span>':'')+
          (r.isCloser?'<span class="tag tag-closer">Annonceur</span>':'')+
          (r.reset?'<span class="tag tag-reset">90 &gt; 45</span>':'')+
        '</div>'+
        '<div class="result-cards">'+miniCards(r.hand)+'<span class="result-hand-sum">Main : '+r.value+'</span></div>'+
      '</div>'+
      '<div class="result-score '+scoreCls+'">'+scoreText+'</div>'+
    '</div>';
  }).join('');

  const own=s.players[s.you];
  const multiHuman=s.players.filter(p=>!p.bot).length>=2;
  let actionsHtml='';
  if(win){
    actionsHtml=s.host
      ?'<button class="wide" data-action="restart">Rejouer dans ce salon</button><p class="tiny" style="text-align:center">Les scores seront remis à zéro.</p>'
      :'<p class="tiny" style="text-align:center">En attente que l’hôte relance la partie.</p>';
  }else{
    const readyBtn=!own.bot&&multiHuman
      ?'<button class="'+(own.ready?'secondary':'')+' wide" data-action="ready" '+(own.ready?'disabled':'')+'>'+(own.ready?'Tu es prêt pour la manche suivante':'Prêt pour la manche suivante')+'</button>'
      :'';
    const nextBtn=s.host
      ?'<button class="wide" data-action="next">Manche suivante</button>'
      :'<p class="tiny" style="text-align:center">En attente que l’hôte lance la manche suivante.</p>';
    actionsHtml=readyBtn+nextBtn;
  }

  const historyHtml=s.history.length>1
    ?'<details class="round-history"><summary>Historique des manches ('+s.history.length+')</summary>'+
      [...s.history].reverse().map(h=>{
        const hc=h.auto?'auto':(h.won?'won':'failed');
        const hl=h.auto?'AUTO':(h.won?'RÉUSSIE':'RATÉE');
        const pts=h.rows.map(r=>E(r.name)+' '+(r.points===0?'0':'+'+r.points)).join(' · ');
        return '<div class="hist-item"><div class="hist-head"><strong>Manche '+h.round+'</strong><span class="hist-chip '+hc+'">'+hl+'</span>'+(h.closer?'<span class="tiny">'+E(h.closer)+'</span>':'')+'</div><div class="hist-pts">'+pts+'</div></div>';
      }).join('')+
    '</details>'
    :'';

  return '<div class="panel">'+
    champBanner+
    '<h2>'+(win?'Partie terminée !':'Manche '+s.round+' terminée')+'</h2>'+
    '<div class="verdict-card">'+
      verdictMedia+
      '<div class="verdict-body"><div class="verdict-chip '+chipClass+'">'+chipText+'</div><p>'+E(explain)+'</p></div>'+
    '</div>'+
    '<div class="round-results">'+resultsHtml+'</div>'+
    '<h2>Classement général</h2>'+
    renderScoreList(s,ranked,{showReady:!win,isLobby:false})+
    historyHtml+
    '<div class="end-actions">'+actionsHtml+'</div>'+
  '</div>';
}

function show(){
  document.body?.classList?.toggle('in-room',!!session);
  document.body?.classList?.toggle('playing',state?.phase==='play'&&state?.ruleVersion>=4);
  $('home').hidden=!!session;
  $('table').hidden=!session;
  if(!session||!state)return;
  const s=state;
  if(selectionVersion!==s.version){
    if(s.phase!=='play'||s.phaseTurn!=='select'||s.turn!==s.you)selected=[];
    selectionVersion=s.version;
  }
  $('roomcode').textContent=session.code;
  const ranked=[...s.players].sort((a,b)=>a.score-b.score||a.index-b.index);
  let html='';

  if(s.phase==='lobby'){
    const speedControls=s.host
      ?'<div class="bot-bar">'+
        '<label for="bot-speed" style="margin:0;flex:none;font-size:12px">Rythme des bots</label>'+
        '<select id="bot-speed" aria-label="Rythme des bots">'+
          '<option value="slow"'+(s.botSpeed==='slow'?' selected':'')+'>Détente (lent)</option>'+
          '<option value="normal"'+(!s.botSpeed||s.botSpeed==='normal'?' selected':'')+'>Normal (officiel)</option>'+
          '<option value="fast"'+(s.botSpeed==='fast'?' selected':'')+'>Rapide</option>'+
        '</select>'+
      '</div>'
      :'';
    const botControls=s.host
      ?'<div class="bot-bar">'+
        '<select id="bot-level" aria-label="Niveau du bot">'+
          '<option value="relaxed"'+(botLevel==='relaxed'?' selected':'')+'>Bot Décontracté</option>'+
          '<option value="clever"'+(botLevel==='clever'?' selected':'')+'>Bot Malin</option>'+
          '<option value="strategist"'+(botLevel==='strategist'?' selected':'')+'>Bot Stratège</option>'+
        '</select>'+
        '<button type="button" class="secondary" data-action="add-bot" '+(s.players.length>=6?'disabled':'')+'>Ajouter un bot</button>'+
      '</div>'+speedControls
      :'';
    html='<div class="panel">'+
      '<h2>Salon d’attente</h2>'+
      '<p>'+s.players.length+'/6 joueurs · partage le code ou ajoute des bots.</p>'+
      renderScoreList(s,s.players,{isLobby:true})+
      botControls+
      '<button class="secondary wide" style="margin-top:10px" data-action="change-avatar">Changer mon personnage</button>'+
      '<div style="height:12px"></div>'+
      (s.host?'<button class="wide" data-action="start" '+(s.players.length<2?'disabled':'')+'>Démarrer la partie</button>':'<p class="tiny" style="text-align:center">En attente de l’hôte.</p>')+
    '</div>';
  }else if(s.phase==='play'&&s.ruleVersion>=4){
    const me=s.turn===s.you,choosing=me&&s.phaseTurn==='select',confirming=me&&s.phaseTurn==='confirm';
    if(confirming)selected=s.plan||[];
    const values=selected.map(i=>s.hand[i]),
      valid=comboValid(values,s.ruleVersion>=6),
      bonus=confirming&&s.drawSource==='deck'&&s.drawn===values.at(-1),
      canCancelDraw=confirming&&s.drawSource==='discard',
      own=s.players[s.you],
      opponents=s.players.filter(p=>p.index!==s.you);
    const deckDisabled=!choosing||!valid||(!s.deckCount&&s.top===null);
    const lastOpp=(s.turnLog||[]).slice(-1)[0];
    const animPop=prevTop!==null&&s.top!==prevTop?' anim-pop':'';
    const animSlide=lastOpp&&lastOpp.turn!==prevMoveTurn?' anim-slide':'';
    prevTop=s.top;
    if(lastOpp)prevMoveTurn=lastOpp.turn;

    html='<div class="playbar"><strong>Manche '+s.round+'</strong><span>Clôture ≤ '+(s.ruleVersion>=6?9:8)+' pts · limite '+(s.scoreLimit||'—')+'</span></div>'+
      '<div class="opponents" style="--opponents:'+Math.max(1,opponents.length)+'">'+
        opponents.map(p=>{
          const bs=botStatusText(p);
          return '<div class="opponent '+(p.index===s.turn?'active':'')+'" data-player="'+p.index+'">'+
            avatarArt(p.avatar||'zeros-'+p.index)+
            '<div class="opp-name">'+E(p.name)+'</div>'+
            '<div class="opp-meta">'+botBadge(p)+'<span class="points">'+p.score+' pts</span></div>'+
            oppBacks(p.count)+
            (bs?'<span class="bot-status">'+E(bs)+'</span>':'')+
          '</div>';
        }).join('')+
      '</div>'+
      '<div class="play-table">'+
        turnBanner(s)+
        recentMoves(s).replace('class="recentmove"','class="recentmove'+animSlide+'"')+
        '<div class="piles">'+
          '<button class="pile" data-action="draw" data-source="deck" '+(deckDisabled?'disabled':'')+'><span class="deck-art" aria-hidden="true">'+DECK_STAR_SVG+'</span><span>Pioche · '+s.deckCount+'</span></button>'+
          '<button class="pile" data-action="draw" data-source="discard" '+(!choosing||!valid||s.top===null?'disabled':'')+'><span class="face-number'+animPop+'" data-value="'+E(s.top??'')+'">'+E(s.top??'—')+'</span><span>Défausse</span></button>'+
        '</div>'+
      '</div>'+
      '<div class="playing-hand">'+
        '<div class="own-player" data-player="'+s.you+'">'+avatarArt(own.avatar||'zeros-'+s.you)+'<div class="own-id"><strong>'+E(own.name)+'</strong><span class="own-score">Cumul : '+own.score+' pts</span></div><span class="total">Main : '+s.total+' pts</span></div>'+
        (confirming?'<div class="action-panel"><p class="action-tip">Carte prise ('+(s.drawSource==='deck'?'pioche cachée':'défausse')+') : <strong>'+E(s.drawn)+'</strong> · '+(bonus?'choisis quoi faire':'confirme ta pose')+'</p><div class="action-row"><button class="'+(bonus?'choice-btn':'confirm')+'" data-action="pose">'+(bonus?'Garder le '+E(s.drawn):'Poser et garder le '+E(s.drawn))+'</button>'+(bonus?'<button class="choice-btn" data-action="bonus">Défausser aussi le '+E(s.drawn)+'</button>':'')+(canCancelDraw?'<button class="secondary" data-action="cancel-draw">Changer mon choix</button>':'')+'</div></div>':'')+
        '<div class="cards">'+s.hand.map((v,i)=>poseCard(v,i,choosing)).join('')+'</div>'+
        (choosing?'<p class="action-tip" data-selection-hint>'+E(selectionHintText(s))+'</p><div class="action-row"><button class="secondary" data-action="cancel-selection" '+(!selected.length?'disabled':'')+'>Annuler</button>'+(s.canClose?'<button data-action="close">Annoncer la clôture</button>':'')+'</div>':'')+
      '</div>'+
      '<div class="reaction-row" aria-label="Envoyer une réaction">'+EMOJIS.map(e=>'<button type="button" data-action="react" data-emoji="'+e+'" aria-label="Envoyer '+e+'">'+e+'</button>').join('')+'</div>';
  }else if(s.phase==='roundEnd'||s.phase==='finished'){
    if(prevPhase==='play'){
      const last=s.history.at(-1);
      beep(last&&last.won&&last.closerIndex===s.you?'win':(last&&!last.auto&&!last.won&&last.closerIndex===s.you?'fail':'pose'));
    }
    html=renderEndScreen(s,ranked);
  }
  prevPhase=s.phase;
  $('board').innerHTML=html;
}

function refreshSelection(){
  const s=state,board=$('board');
  if(!s||s.ruleVersion<4||!board.querySelectorAll){show();return}
  const cards=board.querySelectorAll('[data-action="select"]'),
    cancel=board.querySelector('[data-action="cancel-selection"]'),
    hint=board.querySelector('[data-selection-hint]'),
    deck=board.querySelector('[data-source="deck"]'),
    discard=board.querySelector('[data-source="discard"]');
  if(!cancel||!hint||!deck||!discard){show();return}
  const valid=comboValid(selected.map(i=>s.hand[i]),s.ruleVersion>=6);
  for(const card of cards){
    const idx=Number(card.dataset.index);
    const checked=selected.includes(idx);
    card.classList.toggle('selected',checked);
    card.setAttribute('aria-pressed',String(checked));
    card.querySelectorAll('.card-order,.card-top-tag').forEach(el=>el.remove());
    if(checked)card.insertAdjacentHTML('beforeend',cardOrderMarkup(idx));
  }
  cancel.disabled=!selected.length;
  hint.textContent=selectionHintText(s);
  deck.disabled=!valid||(!s.deckCount&&s.top===null);
  discard.disabled=!valid||s.top===null;
}

$('board').addEventListener('change',e=>{
  if(e.target?.id==='bot-level')botLevel=e.target.value;
  if(e.target?.id==='bot-speed')play('set-bot-speed',{speed:e.target.value});
});
$('board').addEventListener('click',e=>{
  const b=e.target.closest('button[data-action]');
  if(!b||b.disabled)return;
  if(b.dataset.action==='react'){sendReaction(b.dataset.emoji);return}
  if(b.dataset.action==='change-avatar'){chosenAvatar=state.players[state.you].avatar||chosenAvatar;openPicker();return}
  if(busy)return;
  const data={};
  if(b.dataset.action==='cancel-selection'){selected=[];beep('select');refreshSelection();return}
  if(b.dataset.action==='select'){
    const i=Number(b.dataset.index);
    selected=selected.includes(i)?selected.filter(x=>x!==i):[...selected,i];
    beep('select');refreshSelection();return;
  }
  if(b.dataset.action==='draw')beep('draw');
  if(b.dataset.action==='pose'||b.dataset.action==='bonus')beep('pose');
  if(b.dataset.action==='add-bot'){data.level=$('bot-level')?.value||botLevel;play('add-bot',data);return}
  if(b.dataset.action==='remove-bot'){data.index=Number(b.dataset.index);play('remove-bot',data);return}
  if(b.dataset.action==='pose'||b.dataset.action==='bonus'||(b.dataset.action==='draw'&&state.ruleVersion>=4))data.indices=selected.slice();
  if(b.dataset.action==='bonus'){data.bonus=true;play('pose',data);return}
  if(b.dataset.index!==undefined)data.index=Number(b.dataset.index);
  if(b.dataset.source)data.source=b.dataset.source;
  play(b.dataset.action,data);
});

async function quickPlay(){
  if(busy)return;
  pending(true);error('');
  const count=Math.min(5,Math.max(1,Number(quickBots)||3));
  const level=quickLevel||'clever';
  const name=$('name').value.trim()||'Thomas';
  try{
    const created=await request('create',{name,avatar:chosenAvatar});
    if(created.error)throw Error(created.error);
    session={code:created.code,token:created.token};
    save();
    let cur=created.state;
    for(let i=0;i<count;i++){
      const add=await request('add-bot',{version:cur.version,level});
      if(add.error)throw Error(add.error);
      cur=add.state;
    }
    const started=await request('start',{version:cur.version});
    if(started.error)throw Error(started.error);
    state=started.state;beep('pose');show();connect();schedule();
  }catch(e){error(e.name==='AbortError'?'Connexion lente. Réessaie.':e.message)}
  finally{pending(false)}
}

$('create').onclick=()=>enter('create');
$('quick-play').onclick=()=>quickPlay();
$('join').onclick=()=>enter('join');
$('leave').onclick=()=>requestExit();
if($('leave-cancel'))$('leave-cancel').onclick=()=>$('leave-dialog')?.close?.();
if($('leave-confirm'))$('leave-confirm').onclick=()=>exit(false);
$('share').onclick=async()=>{
  const url=location.origin+'/?salon='+session.code;
  try{
    if(navigator.share)await navigator.share({title:'Cap Zéro',text:'Rejoins mon salon '+session.code,url});
    else{await navigator.clipboard.writeText(url);$('share').textContent='Lien copié';setTimeout(()=>$('share').textContent='Inviter',2000)}
  }catch(e){if(e.name!=='AbortError')error('Partage ce code : '+session.code)}
};

if(session){show();connect();sync()}else show();
</script>
</body>
</html>
`;
