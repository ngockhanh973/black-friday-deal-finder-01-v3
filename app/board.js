import { CHECK1, CHECK2, FLASH_END, OVERNIGHT, deals } from "./deals.js";
import { applyFilters, countByVerdict } from "./filters.js";
import { VERDICT_INFO, promoOf, discountPercent, dollarsSaved, money, worthScore, cheapestLine, newLowSavings, biggestNewLow, storeTrust } from "./scores.js";

function spark(deal){
  const pts=deal.history&&deal.history.length>=2?deal.history:[deal.usual,deal.sale];
  const w=220,h=40,lo=Math.min(...pts),hi=Math.max(...pts),span=hi-lo||1,pad=4;
  const xs=pts.map((_,i)=>pad+(i*(w-pad*2))/(pts.length-1));
  const ys=pts.map((p)=>pad+(1-(p-lo)/span)*(h-pad*2-6));
  const line=pts.map((_,i)=>(i===0?"M":"L")+xs[i].toFixed(1)+","+ys[i].toFixed(1)).join(" ");
  return'<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img" aria-label="Price history: list '+money(deal.usual)+', today '+money(deal.sale)+'">'+
    '<path d="'+line+'" fill="none" stroke="#1c1a17" stroke-width="2"/>'+
    '<circle cx="'+xs[xs.length-1].toFixed(1)+'" cy="'+ys[ys.length-1].toFixed(1)+'" r="4.5" fill="#c81e1e"/></svg>';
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
function cardMarkup(deal){
  const pct=discountPercent(deal);
  const cheap=cheapestLine(deal);
  const parts=[
    '<article class="card" data-id="'+deal.id+'">',
    '<div class="card-top">'+badge(deal)+'<span class="cat">'+deal.cat+'</span></div>',
    '<h3><a href="#/deal/'+deal.id+'">'+deal.name+'</a></h3>',
    '<p class="store-line">'+deal.store+' &middot; <a class="store-link" href="'+deal.url+'" target="_blank" rel="noopener">View at '+deal.store+' &nearr;</a></p>',
    '<p class="checked">✓ Checked '+CHECK1+' &middot; ✓ Re-checked '+CHECK2+'</p>',
    '<p class="checked">Source: '+deal.source+'</p>',
    '<p class="price-line"><span class="sale">'+money(deal.sale)+'</span><span class="usual"><s>'+money(deal.usual)+'</s></span><span class="off">-'+pct+'%</span></p>',
    '<p class="save-line">You save '+money(dollarsSaved(deal))+'</p>',
    scoreStrip(deal),
    '<p class="promo-row">'+promoChip(deal)+(deal.cond?' <span class="cond-chip">'+deal.cond+'</span>':'')+'</p>',
    cheap?'<p class="cheap-line">'+cheap+'</p>':'',
    '<p class="evidence">'+deal.evidence+'</p>',
    '<div class="spark">'+spark(deal)+'<span class="spark-cap">Price history &middot; red dot is today</span></div>',
    '<p class="card-actions"><a class="btn" href="'+deal.url+'" target="_blank" rel="noopener">View at '+deal.store+'</a><a class="btn ghost" href="#/deal/'+deal.id+'">Full receipt</a></p>',
    '</article>',
  ];
  return parts.join("");
}
function trustBars(){
  const rows=storeTrust(deals).map((t)=>'<div class="trust-row"><span class="trust-name">'+t.store+' — '+t.pct+'% true lows (n='+t.n+')</span><span class="trust-track"><span class="trust-fill" style="width:'+t.pct+'%"></span></span></div>').join("");
  return'<div class="trust"><h3>Which stores actually discount?</h3><p class="trust-sub">Share of each store\u2019s deals that are true all-time lows, out of the deals on this board.</p>'+rows+'</div>';
}
function glanceStrip(){
  const tally=countByVerdict(deals);
  const big=biggestNewLow(deals);
  const save=newLowSavings(deals);
  const ov=OVERNIGHT;
  const cheapCounts={};
  for(const d of deals){
    if(!d.compare||d.compare.length<2)continue;
    const floor=Math.min(...d.compare.map((r)=>r.price));
    for(const r of d.compare)if(r.price===floor)cheapCounts[r.store]=(cheapCounts[r.store]||0)+1;
  }
  const cheapTop=Object.entries(cheapCounts).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([s,n])=>s+" cheapest on "+n).join(" · ");
  return'<section class="glance" aria-label="Today at a glance">'+
    '<h2>Today at a glance — 28 Nov</h2>'+
    '<div class="glance-grid">'+
    '<div><strong>Biggest new low</strong><p>'+big.name+' — '+money(big.sale)+', save '+money(dollarsSaved(big))+' ('+discountPercent(big)+'% off)</p></div>'+
    '<div><strong>Overnight move</strong><p>'+ov.store+' '+money(ov.from)+' → '+money(ov.to)+' on the MacBook Air M5 — now tied with Amazon. No other price moved overnight.</p></div>'+
    '<div><strong>Cheapest stores</strong><p>'+cheapTop+'</p></div>'+
    '<div><strong>Buy the '+tally["new-low"]+' new lows instead of list: save '+money(save)+'</strong><p>Every all-time low on the board, bought at today\u2019s price instead of list.</p></div>'+
    '<div><strong>Hall of Shame: '+(tally.inflated+tally.routine)+' duds</strong><p>'+tally.inflated+' inflated, '+tally.routine+' routine — shown, not hidden.</p></div>'+
    '</div>'+trustBars()+'</section>';
}
function verdictMeter(list){
  const tally=countByVerdict(list);
  const n=list.length;
  return'<section class="meter" aria-label="Honesty meter">'+
    '<p class="meter-line"><strong>'+tally["new-low"]+' NEW LOW</strong> &middot; '+tally.strong+' STRONG &middot; '+tally.routine+' ROUTINE &middot; '+tally.inflated+' INFLATED — duds shown, not hidden</p>'+
    '<p class="meter-sub">Out of '+n+' deals checked twice: '+tally["new-low"]+' at their lowest ever, '+tally.strong+' deep cuts, '+tally.routine+' prices that come back often, and '+tally.inflated+' sales that are not sales.</p></section>';
}
export function gridHtml(){
  const list=applyFilters();
  const cards=list.map(cardMarkup).join("");
  const sortEl=document.getElementById("sort-select");
  const sortLabel=sortEl?.selectedOptions?.[0]?.textContent||"best verdict first";
  const empty=list.length===0?'<p class="empty">No deals match those filters. Loosen the discount, raise the price ceiling, or clear the search.</p>':"";
  const head=glanceStrip()+verdictMeter(deals)+
    '<p class="result-count">Showing <strong>'+list.length+'</strong> of '+deals.length+' deals &middot; checked twice, '+CHECK1+' and '+CHECK2+', sorted by '+sortLabel.toLowerCase()+'</p>';
  return head+'<div class="grid">'+cards+'</div>'+empty;
}
export function findDeal(id){return deals.find((row)=>row.id===id);}
