// The Price War board: six hot products, each fought over by two to four
// stores. One row per product, one column per store; every cheapest cell is
// painted green, so a dead heat paints two cells, and the line under it says
// by how much the cheapest beats the next store and what the street price
// (the median of the stores shown) is. A product only makes this board when
// we verified at least two store prices for it.

import { WAR_IDS, CHECK2, deals } from "./deals.js";
import { discountPercent, money, VERDICT_INFO, worthScore } from "./scores.js";

function median(numbers){
  const s=[...numbers].sort((a,b)=>a-b);
  const m=Math.floor(s.length/2);
  return s.length%2===1?s[m]:(s[m-1]+s[m])/2;
}

function warRow(deal){
  const rows=[...deal.compare].sort((a,b)=>a.price-b.price);
  const floor=rows[0].price;
  const tied=rows.filter((r)=>r.price===floor).map((r)=>r.store);
  const next=rows.find((r)=>r.price>floor);
  const beatBy=next?next.price-floor:0;
  const street=median(rows.map((r)=>r.price));
  const info=VERDICT_INFO[deal.verdict];
  const cells=rows.map((r)=>{
    const best=r.price===floor;
    const over=r.price-floor;
    return'<td class="'+(best?"war-best":"")+'">'+
      '<span class="war-store">'+r.store+(best?" ★ cheapest":"")+'</span>'+
      '<span class="war-price">'+money(r.price)+'</span>'+
      '<span class="war-over">'+(best?"Best price":"+"+money(over).slice(1)+" more")+'</span></td>';
  }).join("");
  const tieNote=tied.length>1?" — a dead heat, every cheapest cell is green":" — every store matches";
  return'<article class="war-row">'+
    '<div class="war-head"><h3><a href="#/deal/'+deal.id+'">'+deal.name+'</a></h3>'+
    '<span class="badge" style="background:'+info.tint+';color:'+info.colour+';border-color:'+info.colour+'">'+info.label+'</span>'+
    '<span class="war-score">Score '+worthScore(deal)+'/100 &middot; '+discountPercent(deal)+'% off at '+deal.store+'</span></div>'+
    '<table class="war-table"><tbody><tr>'+cells+'</tr></tbody></table>'+
    '<p class="war-line">Cheapest is <strong>'+tied.join(" and ")+' at '+money(floor)+'</strong>'+
    (beatBy>0?" — beats the next store by <strong>"+money(beatBy)+"</strong>":tieNote)+
    '. Median street price: <strong>'+money(street)+'</strong>. '+
    '<a href="#/deal/'+deal.id+'">Full receipt &rarr;</a></p></article>';
}
export function warHtml(){
  const picked=WAR_IDS.map((id)=>deals.find((d)=>d.id===id)).filter(Boolean);
  const rows=picked.map(warRow).join("");
  return'<section class="war-intro"><h2>Price War</h2>'+
    '<p>Six products shoppers are hunting hardest, priced at every store we could verify. '+
    'The green cell is the cheapest right now; the street price is the median of the stores shown, '+
    'so a "sale" above it is not a sale at all. Re-checked '+CHECK2+'.</p></section>'+
    rows+
    '<p class="war-note">Prices re-checked '+CHECK2+'. Stores change prices during Black Friday — confirm at checkout.</p>';
}
