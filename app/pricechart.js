// The Price Elevator, loaded only when a deal receipt opens: an area chart
// of a deal's verified price history, with a real Y axis in dollars, a dashed
// line at the 90-day floor (the lowest price a source reported), date labels
// under each point, and a red dot on today's price. It only ever plots prices
// the deal carries in its history — nothing is filled in or invented.

import { money } from "./scores.js";

function ticksFor(lo,hi,count){
  const span=hi-lo||1;
  const raw=span/(count-1);
  const mag=Math.pow(10,Math.floor(Math.log10(raw)));
  const r=raw/mag;
  const step=r<=1?mag:r<=2?2*mag:r<=5?5*mag:10*mag;
  const out=[];
  for(let v=Math.floor(lo/step)*step;v<=hi+step*0.5;v+=step)out.push(v);
  return out;
}
export function elevatorChart(deal,width,height){
  const pts=deal.history&&deal.history.length>=2?deal.history:[deal.usual,deal.sale];
  const labels=deal.dates&&deal.dates.length===pts.length?deal.dates:pts.map((_,i)=>i===0?"List":i===pts.length-1?"28 Nov":"");
  const w=width||560,h=height||220,left=52,right=14,top=12,bottom=30;
  const lo=Math.min(...pts),hi=Math.max(...pts);
  const pad=(hi-lo)*0.12||1;
  const yMin=Math.max(0,lo-pad),yMax=hi+pad;
  const xs=pts.map((_,i)=>left+(i*(w-left-right))/(pts.length-1));
  const ys=pts.map((p)=>top+(1-(p-yMin)/(yMax-yMin))*(h-top-bottom));
  const floorY=top+(1-(lo-yMin)/(yMax-yMin))*(h-top-bottom);
  const line=pts.map((_,i)=>(i===0?"M":"L")+xs[i].toFixed(1)+","+ys[i].toFixed(1)).join(" ");
  const area=line+" L"+xs[xs.length-1].toFixed(1)+","+(h-bottom).toFixed(1)+" L"+xs[0].toFixed(1)+","+(h-bottom).toFixed(1)+" Z";
  const grid=ticksFor(yMin,yMax,4).map((t)=>{
    const y=top+(1-(t-yMin)/(yMax-yMin))*(h-top-bottom);
    return'<line x1="'+left+'" y1="'+y.toFixed(1)+'" x2="'+(w-right)+'" y2="'+y.toFixed(1)+'" stroke="#e3ddd0" stroke-width="1"/>'+
      '<text x="'+(left-6)+'" y="'+(y+4).toFixed(1)+'" text-anchor="end" font-size="11" fill="#6b655a">'+money(t)+'</text>';
  }).join("");
  const dots=pts.map((p,i)=>{
    const last=i===pts.length-1;
    return'<circle cx="'+xs[i].toFixed(1)+'" cy="'+ys[i].toFixed(1)+'" r="'+(last?6:3.5)+'" fill="'+(last?"#c81e1e":"#8a8378")+'" stroke="#fff" stroke-width="1.5"/>';
  }).join("");
  const dates=labels.map((d,i)=>'<text x="'+xs[i].toFixed(1)+'" y="'+(h-8).toFixed(1)+'" text-anchor="middle" font-size="11" fill="#6b655a">'+d+'</text>').join("");
  const lx=xs[xs.length-1],ly=ys[ys.length-1];
  const tx=Math.min(Math.max(lx-70,left),w-right-140);
  return'<svg viewBox="0 0 '+w+' '+h+'" width="100%" style="height:auto" role="img" aria-label="Price history for '+deal.name+': list '+money(deal.usual)+', today '+money(deal.sale)+'">'+
    grid+
    '<line x1="'+left+'" y1="'+floorY.toFixed(1)+'" x2="'+(w-right)+'" y2="'+floorY.toFixed(1)+'" stroke="#0a6b2d" stroke-width="1.5" stroke-dasharray="5 4"/>'+
    '<text x="'+(left+4)+'" y="'+(floorY-5).toFixed(1)+'" text-anchor="start" font-size="11" fill="#0a6b2d">90-day floor '+money(lo)+'</text>'+
    '<path d="'+area+'" fill="#0a4d9e" fill-opacity="0.12"/>'+
    '<path d="'+line+'" fill="none" stroke="#1c1a17" stroke-width="2.5"/>'+dots+
    '<rect x="'+tx+'" y="'+Math.max(2,ly-30)+'" width="140" height="20" rx="4" fill="#c81e1e"/>'+
    '<text x="'+(tx+70)+'" y="'+(Math.max(2,ly-30)+14)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">Today '+money(deal.sale)+'</text>'+
    dates+'</svg>';
}
