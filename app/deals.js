export const CHECK1="27 Nov 2026, 21:05 +07";
export const CHECK2="27 Nov 2026, 23:20 +07";
export const FLASH_END="28 Nov, 11:59 p.m. CT";
export const OVERNIGHT={id:"macbook-air-m5-13",store:"Best Buy",from:1049,to:999};

export const CATS=["Tech","Gaming","Home & Kitchen","Beauty","Fashion","Fitness","Tools","Smart Home","Toys"];
export const STORES=[
["Amazon","https://www.amazon.com/s?k="],
["Best Buy","https://www.bestbuy.com/site/searchpage.jsp?st="],
["Target","https://www.target.com/s?searchTerm="],
["Walmart","https://www.walmart.com/search?q="],
["Samsung","https://www.samsung.com/us/search/?searchvalue="],
["B&H","https://www.bhphotovideo.com/c/search?q="],
["Newegg","https://www.newegg.com/p/pl?d="],
["Woot","https://www.woot.com/search?query="],
["Kohl's","https://www.kohls.com/search.jsp?search="],
["ShopSimon","https://www.shopsimon.com/search?q="],
["Costco","https://www.costco.com/CatalogSearch?dept=All&keyword="],
["Apple Store","https://www.apple.com/us/search/"]];
export const VERDICTS=["new-low","strong","routine","inflated"];

const RAW=[
["airpods-pro-3",0,"Apple AirPods Pro 3",0,0,149,249,1,0,"",[249,179,169.99,149],["List","19 Nov","22 Nov","28 Nov"],[[0,149],[3,149],[1,149.99],[2,149.99]],"The Verge","Lowest ever: $179 on 19 Nov, $169.99 on 22 Nov, $149 since 23 Nov.","",""],
["apple-watch-series-12-42",0,"Apple Watch Series 12, 42mm GPS",0,0,299,399,1,0,"",null,null,[[0,299],[3,299]],"9to5Toys","All-time low, $100 under the $399 list. 46mm is $349.","42mm GPS; 46mm $349.",""],
["macbook-air-m5-13",0,"Apple MacBook Air 13-inch, M5, 16GB / 512GB",0,0,999,1299,1,0,"",[1299,1049,999],["List","19-26 Nov","28 Nov"],[[0,999],[1,999],[3,1049]],"9to5Toys","Cut again: $1,049 at Best Buy all week, now $999.","Midnight was $989.10 at Amazon on 23 Nov.",""],
["airtag-2-single",0,"Apple AirTag 2, single",0,0,18,29,1,0,"P",null,null,[[0,18],[11,29]],"9to5Toys","All-time low for one tag; the 4-pack is $80.","",""],
["sony-wh1000xm5",0,"Sony WH-1000XM5 noise cancelling headphones",0,1,170,398,1,0,"F",null,null,null,"CNN Underscored","$228 under list — cheapest XM5 tracked this season.","","Pickup"],
["bose-quietcomfort-2",1,"Bose QuietComfort headphones, 2nd gen",0,1,199,359,1,0,"",null,null,null,"Slickdeals","44% off list, close to the lowest tracked price.","",""],
["beats-solo-4",0,"Beats Solo 4 on-ear headphones",0,2,79.99,199.99,1,0,"",[199.99,99.99,79.99],["List","Before","28 Nov"],null,"The Verge","New low: $99.99 at Best Buy before, $79.99 at Target.","",""],
["galaxy-s26-fe",1,"Samsung Galaxy S26 FE 5G, 6.7-inch",0,1,499.99,699.99,1,0,"",null,null,null,"Best Buy","Best Buy's listing shows $200 off the $699.99 list.","","No trade-in"],
["pixel-11-pro-256",1,"Google Pixel 11 Pro, unlocked, 256GB, Obsidian",0,0,749,1099,1,0,"",null,null,null,"Slickdeals","31% off; $350 under the $1,099 list on Amazon.","","Prime Visa 10% back"],
["tcl-65-tv",1,"TCL 65-inch 4K TV",0,1,229.99,469.99,1,0,"F",null,null,null,"Best Buy","Best Buy lists $240 off. A 65-inch 4K set under $230.","",""],
["hisense-98-qd5",0,"Hisense 98-inch QD5 Hi-QLED 4K Fire TV, 2026 model",0,1,800,2500,1,0,"F",null,null,null,"Slickdeals","68% off list. Front-page deal at $800, free shipping.","",""],
["hisense-qd5-55",0,"Hisense 55-inch QD5 Hi-QLED 4K Roku TV, 2026 model",0,1,179.99,379.99,1,0,"F",[379.99,299.99,179.99],["Comp. value","Before sale","28 Nov"],null,"Slickdeals","Lowest ever at Best Buy: $299.99 before, $379.99 comp.","55QD5SR Roku TV; open-box $159.99.",""],
["samsung-9100-pro-2tb",1,"Samsung 9100 Pro 2TB NVMe SSD, PCIe 5.0",0,1,350,680,1,0,"",null,null,null,"Slickdeals","48% off; $330 under the $680 list.","",""],
["dualsense-controller",1,"PlayStation DualSense wireless controller",0,0,54,74,1,0,"",null,null,null,"Tom's Guide","Was $74, now $54 — 27% off the standard controller.","",""],
["elden-ring-ps5",1,"Elden Ring, PlayStation 5",1,0,20,50,1,0,"",null,null,null,"Slickdeals","60% off; a $50 PS5 game at $20.","",""],
["sonos-arc-ultra",0,"Sonos Arc Ultra soundbar, Dolby Atmos",0,0,849,1099,1,0,"",null,null,null,"The Verge","New low — $250 off list at Amazon, Best Buy and Sonos.","",""],
["galaxy-s26-ultra-256",1,"Samsung Galaxy S26 Ultra, 256GB, unlocked",0,4,1049,1400,1,0,"",null,null,null,"densky","$351 under list for the unlocked 256GB model.","",""],
["lenovo-legion-pro-7i",1,"Lenovo Legion Pro 7i gaming laptop",0,5,3999.99,5299.99,1,0,"",null,null,null,"Benzinga","$1,300 off list at B&H Photo.","",""],
["msi-crosshair-16",0,"MSI Crosshair 16 laptop, QHD+ 240Hz, Ryzen 7 8840HX, RTX 5060, 16GB, 1TB",0,3,1199,2099,1,0,"",null,null,null,"Slickdeals","42% off a 240Hz RTX 5060 laptop — deepest cut yet.","",""],
["aoc-agon-qd-oled",1,"AOC AGON Pro 27-inch 1440p 240Hz QD-OLED monitor, AG276QZD2",0,0,297.49,350,1,0,"",null,null,null,"Slickdeals","15% off a 240Hz QD-OLED — cheapest OLED entry.","",""],
["viofo-a229-plus",1,"VIOFO A229 Plus front and rear dash cam, STARVIS 2",0,0,159.99,209.99,1,0,"",null,null,null,"Slickdeals","Front + rear STARVIS 2 cam; $50 off, +373 votes.","",""],
["ryzen-5800x3d-bundle",1,"AMD Ryzen 7 5800X3D + B550 board + 32GB RAM + 1TB SSD bundle",0,6,439,878,0,0,"",null,null,null,"Slickdeals","50% off — the CPU alone costs more than this kit.","B550, 32GB DDR4, 1TB SSD.","Free shipping over $99"],
["hisense-c2-ultra",1,"Hisense C2 Ultra triple-laser 4K smart projector",0,1,1500,2500,1,0,"",null,null,null,"Slickdeals","40% off the triple-laser 4K projector.","",""],
["sony-wh1000xm4",2,"Sony WH-1000XM4 noise cancelling headphones",0,0,188,300,1,178,"",null,null,null,"Slickdeals","Hits $188 often; its low is about $178.","Black. XM5 is $170 at Best Buy.",""],
["jbl-flip-6",3,"JBL Flip 6 portable Bluetooth speaker",0,0,114.95,129.95,1,84,"",null,null,null,"Keepa","Only 12% under list — 37% above its ~$84 low.","",""],
["switch-2-mario-kart-bundle",2,"Nintendo Switch 2 + Mario Kart World bundle",1,2,499.99,549.99,1,0,"",null,null,[[2,499.99],[10,519.99]],"PhillyVoice","Only $50 off a $550 bundle. Console not discounted.","Digital Mario Kart + 3 mo Online.","Through 5 Dec"],
["castlevania-belmont-ps5",1,"Castlevania: Belmont's Curse, Midnight Edition, PS5",1,3,15,40,1,0,"",null,null,null,"Slickdeals","62% off; Walmart front-page game deal at $15.","",""],
["sonic-x-shadow-switch2",1,"Sonic X Shadow Generations, Switch 2 game-key card",1,0,15,50,1,0,"",null,null,null,"Slickdeals","70% off; a $50 Switch 2 game at $15.","",""],
["xbox-forza-controller",1,"Xbox Wireless Controller, Forza Horizon 6 Limited Edition",1,3,49,84,1,0,"",null,null,null,"Slickdeals","41% off the limited edition — standard price.","",""],
["steelseries-arctis-nova-7",1,"SteelSeries Arctis Nova 7 wireless gaming headset",1,7,64.99,200,0,0,"",null,null,null,"Slickdeals","67% off; a $200 headset at $64.99 on Woot.","","Ships from Woot"],
["dyson-v12-detect-slim",1,"Dyson V12 Detect Slim cordless vacuum",2,3,429.99,729.99,1,0,"",null,null,null,"ComicBook","$300 under list at Walmart.","",""],
["shark-powerdetect-speed",1,"Shark PowerDetect Speed cordless stick vacuum",2,1,199.99,499.99,1,0,"",null,null,null,"Best Buy","Best Buy lists $300 off; 60% off list.","",""],
["roomba-104",1,"iRobot Roomba 104 2-in-1 vacuum & mop robot",2,0,199.99,450,1,0,"",null,null,null,"Slickdeals","55% off; self-emptying robot at $199.99.","",""],
["roomba-105",3,"iRobot Roomba 105 robot vacuum",2,0,149,299.99,1,133,"",null,null,null,"Keepa","'50% off' — yet $149 or less on ~3 of 4 days.","",""],
["ninja-blendsense",1,"Ninja Kitchen System with BlendSense",2,0,179,249,1,0,"",null,null,null,"neeshu","$70 under list at Amazon.","",""],
["eufy-omni-c28",0,"Eufy Omni C28 robot vacuum and mop",2,0,379.99,799.99,1,0,"CWS24C28200NEW1",null,null,null,"The Verge","New low — $420 off list at Amazon, Best Buy, Eufy.","Code WS24C28200NEW1 at Eufy direct.",""],
["cuisinart-fp5",1,"Cuisinart 5-Cup Chop & Shred Food Processor, FP-5",2,0,41.99,70,1,0,"",null,null,null,"Slickdeals","40% off the 5-cup chopper; front page.","",""],
["keurig-k-duo-gen2",3,"Keurig K-Duo Gen 2 single-serve and carafe coffee maker",2,0,129.99,219.99,1,101,"",null,null,null,"Keepa","'41% off' — but its 12-month low is about $101.","",""],
["dyson-hot-cool-hf1",1,"Dyson Hot+Cool HF1 rapid-react heater fan",2,1,300,500,1,0,"",null,null,null,"Slickdeals","40% off the heater fan that also cools.","",""],
["stanley-quencher-40",2,"Stanley Quencher H2.0 tumbler, 40 oz",2,0,29.97,45,1,27,"",null,null,null,"Keepa","33% off list, but its 12-month low is ~$27.","",""],
["sensi-st55",3,"Emerson Sensi ST55 Wi-Fi smart thermostat",7,0,74.22,129.99,1,65,"",null,null,null,"Smart Home Perfected","43% off, yet it sold near $74 most of the year.","",""],
["dyson-corrale",1,"Dyson Corrale hair straightener",3,8,349,449,0,0,"",null,null,null,"Kohl's","Dyson hair tools from $349 at Kohl's, list $449.","","Black Friday Week"],
["adidas-runfalcon-5",1,"Adidas Runfalcon 5 running shoes, men's",4,9,18,65,0,0,"",null,null,null,"Slickdeals","72% off list at ShopSimon. Cloud White colour.","","Sizes vary"],
["garmin-forerunner-265",1,"Garmin Forerunner 265 running watch",5,0,299.99,449.99,1,0,"",null,null,null,"The Verge","$150 off; matches the best price to date.","265 and 265S both $299.99.",""],
["galaxy-watch-8",0,"Samsung Galaxy Watch 8, 40mm Bluetooth",5,0,199.99,299.99,1,0,"",null,null,[[0,199.99],[1,199.99]],"Android Police","Lowest price ever, say Android Police and Tech Advisor.","40mm Bluetooth; 44mm $229.99.",""],
["apple-watch-se-3-40",1,"Apple Watch SE 3, 40mm GPS",5,0,179,249,1,0,"",null,null,[[0,179],[3,199],[2,199.99]],"Slickdeals","28% off; 40mm GPS at $179, 44mm at $209.","",""],
["leatherman-charge-tti",0,"Leatherman Charge+ TTI multi-tool, titanium handles",6,0,100,200,1,0,"",null,null,null,"Slickdeals","50% off with titanium handles — deepest cut yet.","",""],
["lego-polaroid",1,"LEGO Ideas Polaroid OneStep SX-70 Camera building set, 516 pieces",8,0,45,80,1,0,"",null,null,null,"Slickdeals","43% off the 516-piece LEGO Ideas Polaroid set.","",""],
["apple-watch-ultra-4",0,"Apple Watch Ultra 4, Natural Titanium",5,0,649,799,1,0,"",null,null,null,"9to5Toys","New all-time low — $150 off list, first cut this far.","",""],
["macbook-neo-13",1,"Apple MacBook Neo 13-inch, A18 Pro, 256GB",0,0,599.99,699,1,0,"",null,null,null,"MacRumors","First $100 cut on Apple's new entry laptop.","",""],
];

function unpack(r){
  const[id,v,name,ci,si,sale,usual,ship,wait,promo,hist,dates,cmp,src,ev,note,cond]=r;
  const query=name.split(",")[0];
  return{id,verdict:VERDICTS[v],name,cat:CATS[ci],store:STORES[si][0],sale,usual,ship:ship===1,waitFor:wait||null,promo,
    history:hist||[usual,sale],dates:dates||["List","28 Nov"],
    compare:cmp?cmp.map(([s,p])=>({store:STORES[s][0],price:p})):null,
    url:STORES[si][1]+encodeURIComponent(query),source:src,evidence:ev,note,cond};
}
export const deals=RAW.map(unpack);
export const WAR_IDS=["airpods-pro-3","macbook-air-m5-13","galaxy-watch-8","apple-watch-se-3-40","switch-2-mario-kart-bundle","airtag-2-single"];
