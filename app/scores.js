export const VERDICT_INFO={
  "new-low":{label:"NEW LOW",colour:"#0a6b2d",tint:"#dcf1e2",blurb:"Lowest price ever seen"},
  strong:{label:"STRONG DEAL",colour:"#0a4d9e",tint:"#dbe8fb",blurb:"Deep cut, worth buying"},
  routine:{label:"ROUTINE",colour:"#7d5700",tint:"#fbeec2",blurb:"This price comes back often"},
  inflated:{label:"INFLATED",colour:"#a31616",tint:"#fbd9d9",blurb:"Near last month's price"},
};
export const VERDICT_ORDER={"new-low":0,strong:1,routine:2,inflated:3};
const VERDICT_POINTS={"new-low":25,strong:15,routine:5,inflated:-15};

export function promoOf(d){
  if(!d.promo)return{kind:"",label:"OPEN CUT",hint:"No code, no membership, no rush",code:null};
  if(d.promo==="P")return{kind:"P",label:"PRIME-GATED",hint:"Needs Prime for this price",code:null};
  if(d.promo==="F")return{kind:"F",label:"FLASH",hint:"Doorbuster — ends soon",code:null};
  if(d.promo.startsWith("C"))return{kind:"C",label:"COUPON",hint:"Code needed at checkout",code:d.promo.slice(1)};
  return{kind:"",label:"OPEN CUT",hint:"No code, no membership, no rush",code:null};
}
export function gatePenalty(d){
  const k=promoOf(d).kind;
  return k==="P"?-8:k==="C"?-4:k==="F"?-2:0;
}
export function discountPercent(d){
  if(!d.usual||d.usual<=0)return 0;
  return Math.round(((d.usual-d.sale)/d.usual)*1000)/10;
}
export function dollarsSaved(d){return Math.round((d.usual-d.sale)*100)/100;}
export function storesBeaten(d){
  if(!d.compare||d.compare.length<2)return 0;
  const mine=d.compare.find((r)=>r.store===d.store);
  if(!mine)return 0;
  return d.compare.filter((r)=>r.price>mine.price).length;
}
export function cheapestLine(d){
  if(!d.compare||d.compare.length<2)return null;
  const sorted=[...d.compare].sort((a,b)=>a.price-b.price);
  const floor=sorted[0].price;
  const winners=sorted.filter((r)=>r.price===floor).map((r)=>r.store);
  const next=sorted.find((r)=>r.price>floor);
  const mineIsCheapest=winners.includes(d.store);
  if(winners.length>1)return"Cheapest at "+winners.join(" + ")+" — dead heat at "+money(floor);
  if(!next)return"Cheapest at "+winners[0]+" — only store checked";
  return"Cheapest at "+winners[0]+" — beats "+next.store+" by "+money(next.price-floor)+(mineIsCheapest?"":" (not this store)");
}
export function scoreParts(d){
  const pct=discountPercent(d);
  const cut=Math.min(50,Math.round(pct*1.1));
  const verdict=VERDICT_POINTS[d.verdict]??0;
  const war=Math.min(10,storesBeaten(d)*5);
  const ship=d.ship?6:0;
  const gate=gatePenalty(d);
  return{cut,verdict,war,ship,gate,pct};
}
export function worthScore(d){
  const p=scoreParts(d);
  return Math.max(5,Math.min(100,p.cut+p.verdict+p.war+p.ship+p.gate));
}
export function money(n){
  return"$"+Number(n).toLocaleString("en-US",{minimumFractionDigits:Number(n)%1===0?0:2,maximumFractionDigits:2});
}
export function newLowSavings(list){
  return list.filter((d)=>d.verdict==="new-low").reduce((t,d)=>t+dollarsSaved(d),0);
}
export function biggestNewLow(list){
  const lows=list.filter((d)=>d.verdict==="new-low");
  return lows.sort((a,b)=>dollarsSaved(b)-dollarsSaved(a))[0]||null;
}
export function storeTrust(list){
  const by={};
  for(const d of list){
    by[d.store]=by[d.store]||{n:0,lows:0};
    by[d.store].n+=1;
    if(d.verdict==="new-low")by[d.store].lows+=1;
  }
  return Object.entries(by).filter(([,v])=>v.n>=2)
    .map(([store,v])=>({store,n:v.n,lows:v.lows,pct:Math.round((v.lows/v.n)*100)}))
    .sort((a,b)=>b.pct-a.pct||b.n-a.n);
}
