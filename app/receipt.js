// The one-deal receipt, loaded only when a shopper opens a deal. It gathers
// everything the passport promises: the evidence checklist, the "Also at"
// table of rival stores, the tall Price Elevator chart (handed in by the
// router, which loads that chart on demand too), the condition chips and the
// score split into its five visible parts, gate penalty included. Keeping it
// out of the grid module is what keeps the first load small.

import { CHECK1, CHECK2, FLASH_END } from "./deals.js";
import { VERDICT_INFO, promoOf, discountPercent, dollarsSaved, money, scoreParts, storesBeaten, worthScore } from "./scores.js";

// The receipt's own styles, injected with the receipt so the first load
// never pays for them. Grid and cover rules live in style.css.
const RECEIPT_CSS=".detail{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px 22px}"+
".detail h2{margin:8px 0 4px;font-size:28px;line-height:1.2}"+
".detail-head{display:flex;gap:10px;align-items:center}"+
".receipt-kicker{margin:0;font-family:system-ui,sans-serif;font-size:12px;font-weight:800;letter-spacing:.12em;color:var(--red)}"+
".price-line.big .sale{font-size:42px}"+
".btn.big{font-size:16px;padding:12px 18px}"+
".cond-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 4px}"+
".cond-chip{font-family:system-ui,sans-serif;font-size:12px;font-weight:700;border:1px solid var(--blue);color:var(--blue);border-radius:999px;padding:4px 10px}"+
".score-why{font-family:system-ui,sans-serif;font-size:13px;color:var(--muted);margin:4px 0 10px}"+
".evidence-box{border:1px solid var(--line);border-radius:10px;padding:12px 16px;margin:16px 0;background:#fbf8ef}"+
".evidence-box h2{font-size:20px;margin:0 0 8px}"+
".checks{list-style:none;margin:0;padding:0}"+
".checks li{padding:6px 0;border-bottom:1px dashed var(--line);font-size:15px}"+
".checks li:last-child{border-bottom:none}"+
".checks li.no{color:var(--red)}"+
".compare{margin:16px 0}"+
".compare h2{font-size:20px;margin:0 0 8px}"+
".compare table{width:100%;border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px}"+
".compare th,.compare td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line)}"+
".compare tr.cheapest td{background:#dcf1e2;font-weight:700}"+
".compare-note{font-size:13px;color:var(--muted);font-family:system-ui,sans-serif}"+
".history{margin:16px 0}"+
".history h2{font-size:20px;margin:0 0 8px}"+
".back{font-family:system-ui,sans-serif;font-size:14px;margin:0 0 12px}";
let cssIn=false;
function ensureCss(){
  if(cssIn)return;
  cssIn=true;
  const st=document.createElement("style");
  st.textContent=RECEIPT_CSS;
  document.head.appendChild(st);
}

function badge(deal){
  const i=VERDICT_INFO[deal.verdict];
  return'<span class="badge" style="background:'+i.tint+';color:'+i.colour+';border-color:'+i.colour+'">'+i.label+'</span>';
}
function promoChip(deal){
  const p=promoOf(deal);
  if(p.kind==="C")return'<span class="promo coupon" title="'+p.hint+'">COUPON · '+p.code+' <button type="button" class="copy-code" data-code="'+p.code+'">Copy code</button></span>';
  if(p.kind==="P")return'<span class="promo gated" title="'+p.hint+'">PRIME-GATED</span>';
  if(p.kind==="F")return'<span class="promo flash" title="'+p.hint+' · ends '+FLASH_END+'">FLASH · ends '+FLASH_END+'</span>';
  return'<span class="promo open" title="'+p.hint+'">OPEN CUT</span>';
}
function scoreStrip(deal){
  const s=worthScore(deal);
  return'<div class="score" title="Worth-it score '+s+' out of 100"><span class="score-num">'+s+'</span><span class="score-of">/100 worth it</span><span class="score-track"><span class="score-fill" style="width:'+s+'%"></span></span></div>';
}
function evidenceRow(ok,label,detail){
  const mark=ok?"&#10003;":"&#10007;";
  return'<li class="'+(ok?"ok":"no")+'">'+mark+' <strong>'+label+'</strong> — '+detail+'</li>';
}
function rivalTable(deal){
  if(!deal.compare||deal.compare.length<2)return"";
  const floor=Math.min(...deal.compare.map((r)=>r.price));
  const rows=[...deal.compare].sort((a,b)=>a.price-b.price).map((r)=>{
    const best=r.price===floor;
    return'<tr class="'+(best?"cheapest":"")+'"><td>'+r.store+(best?" ★ cheapest":"")+'</td><td>'+money(r.price)+'</td><td>'+(best?"Best price":money(r.price-floor)+" more than the cheapest")+'</td></tr>';
  }).join("");
  const beaten=storesBeaten(deal);
  const plural=beaten===1?"":"s";
  return'<section class="compare"><h2>Also at: the same product, every store we checked</h2>'+
    '<table><thead><tr><th>Store</th><th>Price</th><th>What it means</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<p class="compare-note">'+deal.store+' beats '+beaten+' store'+plural+' on this product — worth '+Math.min(10,beaten*5)+' points of its score.</p></section>';
}
function scoreNote(deal){
  const p=scoreParts(deal);
  const s=worthScore(deal);
  const beaten=storesBeaten(deal);
  const word=VERDICT_INFO[deal.verdict].label.toLowerCase();
  const plural=beaten===1?"":"s";
  const gate=p.gate!==0?" "+p.gate+" because it is "+promoOf(deal).label.toLowerCase():"";
  return'<p class="score-why">Score '+s+'/100: '+p.cut+' pts for a '+p.pct+'% cut + '+p.verdict+' for a '+word+' verdict + '+p.war+' for beating '+beaten+' store'+plural+' + '+p.ship+' for free shipping'+gate+'.</p>';
}
export function detailHtml(deal,elevator){
  ensureCss();
  if(!deal)return'<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a>.</p>';
  const pct=discountPercent(deal);
  const p=promoOf(deal);
  const condText=(deal.note||"").trim()||(deal.cond||"").trim();
  const chips=[promoChip(deal)];
  if(deal.ship)chips.push('<span class="cond-chip">Free shipping</span>');
  if(deal.cond)chips.push('<span class="cond-chip">'+deal.cond+'</span>');
  if(deal.waitFor)chips.push('<span class="cond-chip">Wait for '+money(deal.waitFor)+'</span>');
  const parts=[
    '<p class="back"><a href="#/">&larr; All deals</a> &middot; <a href="#/war">Price War</a> &middot; <a href="#/shame">Hall of Shame</a></p>',
    '<article class="detail">',
    '<p class="receipt-kicker">DEAL PASSPORT · RECEIPT</p>',
    '<div class="detail-head">'+badge(deal)+'<span class="cat">'+deal.cat+'</span></div>',
    '<h2>'+deal.name+'</h2>',
    '<p class="store-line">'+deal.store+' &middot; <a class="store-link" href="'+deal.url+'" target="_blank" rel="noopener">View at '+deal.store+' &nearr;</a></p>',
    '<p class="price-line big"><span class="sale">'+money(deal.sale)+'</span><span class="usual"><s>'+money(deal.usual)+'</s></span><span class="off">-'+pct+'%</span></p>',
    '<p class="save-line">You save '+money(dollarsSaved(deal))+' off the usual price.</p>',
    scoreStrip(deal),
    scoreNote(deal),
    '<div class="cond-row" aria-label="Conditions">'+chips.join("")+'</div>',
    '<section class="evidence-box"><h2>Evidence checklist</h2><ul class="checks">'+
      evidenceRow(true,"Store price",money(deal.sale)+' at '+deal.store+', checked '+CHECK1+', re-checked '+CHECK2+'.')+
      evidenceRow(true,"Discount adds up",money(deal.usual)+' minus '+money(deal.sale)+' is '+pct+'% off — computed from the two prices.')+
      evidenceRow(deal.verdict!=="inflated","Verdict evidence",deal.evidence)+
      evidenceRow(true,"Promo kind",p.label+' — '+p.hint+(p.code?'. Code: '+p.code:'')+(deal.promo==="F"?', ends '+FLASH_END:'')+'.')+
      (condText?evidenceRow(true,"Condition",condText):"")+
      '</ul><p class="checked">Source: '+deal.source+'. Checked '+CHECK1+', re-checked '+CHECK2+'.</p></section>',
    rivalTable(deal),
    '<section class="history"><h2>Price Elevator — 90 days, in dollars</h2>'+elevator+
      '<p class="spark-cap">Only prices a source reported; red dot is today, dashed line is the 90-day floor.</p></section>',
    '<p class="card-actions"><a class="btn big" href="'+deal.url+'" target="_blank" rel="noopener">View at '+deal.store+'</a><a class="btn ghost" href="#/">Back to all deals</a></p>',
    '</article>',
  ];
  return parts.join("");
}
