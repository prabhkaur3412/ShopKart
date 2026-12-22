const $ = s => document.querySelector(s);
const img = (id,w=600,h=600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=92&sat=-10&con=8&sharp=20`;
const products=[
 {id:'p1',name:'Urban Runner Sneakers',brand:'StreetZone',price:2499,old:4999,discount:'50% off',rating:4.4,category:'fashion',image:'assets/shopkart-white-sneakers.png',desc:'Lightweight everyday sneakers with cushioned soles.'},
 {id:'p2',name:'Classic Analog Watch',brand:'TimeCore',price:1899,old:3799,discount:'50% off',rating:4.3,category:'fashion',image:'assets/shopkart-classic-analog-watch.png',desc:'Minimal analog watch for everyday wear.'},
 {id:'p3',name:'Wireless Noise Cancelling Headphones',brand:'SonicPro',price:4999,old:8999,discount:'44% off',rating:4.6,category:'electronics',image:'assets/shopkart-noise-cancelling-headphones.png',desc:'Immersive sound and up to 30 hours of playback.'},
 {id:'p5',name:'Hydrating Glow Skincare Set',brand:'Bloom',price:1299,old:1999,discount:'35% off',rating:4.2,category:'beauty',image:'assets/shopkart-glow-skincare.png',desc:'A gentle four-step routine for hydrated skin.'},
 {id:'p6',name:'Modern Accent Chair',brand:'NestHome',price:7499,old:10999,discount:'32% off',rating:4.1,category:'home',image:img('photo-1567538096630-e0c55bd6374c'),desc:'Comfortable accent chair for modern interiors.'},
 {id:'p7',name:'Air Fryer 4.2L',brand:'CookEasy',price:3999,old:6499,discount:'38% off',rating:4.4,category:'appliances',image:img('photo-1585515320310-259814833e62'),desc:'Healthy crisping with fast even heat.'},
 {id:'p8',name:'Building Adventure Set',brand:'PlayTown',price:1499,old:2499,discount:'40% off',rating:4.7,category:'toys',image:img('photo-1596461404969-9ae70f2830c1'),desc:'Creative building set for curious young makers.'},
 {id:'p11',name:'Minimal Desk',brand:'Oak & Lane',price:8999,old:12999,discount:'31% off',rating:4.3,category:'furniture',image:img('photo-1493663284031-b7e3aefcae8e'),desc:'Compact work desk with integrated storage.'},
 {id:'p12',name:'Design Thinking Handbook',brand:'PageCraft',price:499,old:699,discount:'29% off',rating:4.6,category:'books',image:img('photo-1544947950-fa07a98d237f'),desc:'Practical methods for creative problem solving.'},
 {id:'p13',name:'City Commuter Scooter',brand:'MetroRide',price:84999,old:99999,discount:'15% off',rating:4.4,category:'two wheelers',image:img('photo-1558981806-ec527fa84c39'),desc:'Efficient daily commuter scooter.'},
 {id:'p14',name:'Cordless Drill Kit',brand:'Forge',price:3299,old:4999,discount:'34% off',rating:4.5,category:'tools',image:img('photo-1504148455328-c376907d081c'),desc:'Compact drill for home and workshop projects.'},
 {id:'p16',name:'Wireless Earbuds',brand:'SonicPro',price:2299,old:3999,discount:'43% off',rating:4.4,category:'electronics',image:img('photo-1590658268037-6bf12165a8df'),desc:'Pocketable earbuds with clear calls.'},
 {id:'beauty-makeup-box-demo',name:'Complete Beauty Makeup Box',brand:'ShopKart Demo',price:1299,priceLabel:'₹1,299',category:'beauty',demo:true,image:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&h=900&q=90',desc:'Demo product concept featuring a coordinated makeup collection. Included items, shades, brand, availability and pricing are not verified.'},
 {id:'sports-fitness-combo-demo',name:'Premium Fitness Essentials Combo',brand:'ShopKart Demo',price:1499,priceLabel:'₹1,499',category:'sports',demo:true,image:'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&h=900&q=90',desc:'Demo product concept for an at-home fitness essentials combo. Contents, materials, sizes, availability and pricing are not verified.'}
];
const laptopProducts=[
 {id:'laptop-galaxy-book4-demo',name:'Galaxy Book4',brand:'Samsung',price:54490,priceLabel:'From ₹54,490',category:'electronics',subcategory:'laptops',demo:true,image:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=90',desc:'Demo listing based on the existing Electronics promotion. The exact model configuration, current SKU price, availability, and technical specifications are not provided or verified.'}
];
const trendProducts=[
 {id:'t1',name:'Bow Detail Top',brand:'Holiday Edit',price:199,old:799,discount:'75% off',rating:4.5,category:'fashion',image:img('photo-1529139574466-a303027c1d8b'),desc:'Festive bow-detail top in a party-ready finish.'},
 {id:'t2',name:'Red Mary Jane Shoes',brand:'Party Walk',price:999,old:2499,discount:'60% off',rating:4.4,category:'fashion',image:img('photo-1543163521-1bf539c55dd2'),desc:'Classic red Mary Jane shoes for holiday looks.'},
 {id:'t3',name:'Velvet Party Dress',brand:'Celebration',price:1499,old:2999,discount:'50% off',rating:4.6,category:'fashion',image:img('photo-1595777457583-95e059d581b8'),desc:'Elegant velvet dress for festive evenings.'},
 {id:'t4',name:'Holiday Knit Sweater',brand:'North & Co.',price:1199,old:2399,discount:'50% off',rating:4.5,category:'fashion',image:img('photo-1576566588028-4147f3842f27'),desc:'Soft holiday knit with warm textured finish.'},
 {id:'t5',name:'Winter Jacket',brand:'Frostline',price:1499,old:3999,discount:'62% off',rating:4.5,category:'fashion',image:img('photo-1551028719-00167b16eac5'),desc:'Warm insulated jacket for cold-weather days.'},
 {id:'t6',name:'Denim Jacket',brand:'Blue Thread',price:1299,old:2999,discount:'57% off',rating:4.3,category:'fashion',image:img('photo-1544027993-37dbfe43562a'),desc:'Classic denim layer for everyday winter style.'},
 {id:'t7',name:'Kids Sweatshirt',brand:'Mini Frost',price:699,old:1499,discount:'53% off',rating:4.6,category:'fashion',image:img('photo-1519238263530-99bdd11df2ea'),desc:'Comfortable kids sweatshirt for winter outings.'},
 {id:'t8',name:'Liberty Boots',brand:'Alpine',price:1799,old:3999,discount:'55% off',rating:4.4,category:'fashion',image:img('photo-1542840843-3349799cded6'),desc:'Durable winter boots with cushioned soles.'},
 {id:'t9',name:'Cable Sweater',brand:'Wool Studio',price:999,old:1999,discount:'50% off',rating:4.7,category:'fashion',image:img('photo-1576566588028-4147f3842f27'),desc:'Textured cable-knit sweater for chilly weather.'},
 {id:'t10',name:'Tussar Silk Saree',brand:'Silk Routes',price:2199,old:4999,discount:'56% off',rating:4.5,category:'fashion',image:img('photo-1610030469983-98e550d6193c'),desc:'Elegant tussar silk saree with festive detailing.'},
 {id:'t11',name:'Cape Jacket',brand:'Winter Muse',price:1599,old:3499,discount:'54% off',rating:4.4,category:'fashion',image:img('photo-1544027993-37dbfe43562a'),desc:'Layered cape jacket with a polished silhouette.'},
 {id:'t12',name:'Woodland Boots',brand:'Trail House',price:1999,old:4499,discount:'56% off',rating:4.6,category:'fashion',image:img('photo-1542840843-3349799cded6'),desc:'Rugged winter boots for outdoor comfort.'}
 ,{id:'t13',name:'Holiday Party Top',brand:'Merry Muse',price:499,old:1299,discount:'62% off',rating:4.4,category:'fashion',image:img('photo-1529139574466-a303027c1d8b'),desc:'Festive party top for holiday celebrations.'}
 ,{id:'t14',name:'Cape & Jackets',brand:'Frostline',price:1499,old:3499,discount:'57% off',rating:4.5,category:'fashion',image:img('photo-1551028719-00167b16eac5'),desc:'Stylish cape and jacket winter layering.'}
 ,{id:'t15',name:'Sweatshirts',brand:'North & Co.',price:699,old:1499,discount:'53% off',rating:4.6,category:'fashion',image:img('photo-1576566588028-4147f3842f27'),desc:'Soft everyday sweatshirt for cool weather.'}
 ,{id:'t16',name:'Sweaters',brand:'Wool Studio',price:899,old:1999,discount:'55% off',rating:4.5,category:'fashion',image:img('photo-1576566588028-4147f3842f27'),desc:'Warm layered sweater in a winter knit.'}
 ,{id:'t17',name:'Tussar Silk Saree',brand:'Silk Routes',price:2199,old:4999,discount:'56% off',rating:4.5,category:'fashion',image:img('photo-1610030469983-98e550d6193c'),desc:'Elegant tussar silk saree for festive occasions.'}
 ,{id:'t18',name:'Holiday Knitwear',brand:'Snow & Co.',price:999,old:2299,discount:'56% off',rating:4.5,category:'fashion',image:img('photo-1576566588028-4147f3842f27'),desc:'Cozy holiday knitwear for winter styling.'}
];
const categories=[
 ['For You','bag','foryou'],['Fashion','fashion','fashion'],['Mobiles','mobile','mobiles'],['Electronics','electronics','electronics'],['Appliances','appliance','appliances'],['Beauty & Personal Care','beauty','beauty'],['Food & Grocery','grocery','food'],['Auto Accessories','car','auto accessories'],['Sports & Fitness','sports','sports'],['Furniture','furniture','furniture'],['Books','fashion','books'],['Two Wheelers','car','two wheelers']
];
const mobileProducts=[
 {id:'m18-pro-max-demo',name:'iPhone 18 Pro Max',brand:'Apple',price:149999,old:169999,discount:'Demo discount — unverified',rating:null,reviewCount:null,category:'mobiles',subcategory:'smartphones',ram:'Not verified (demo)',storage:'Not verified (demo)',screen:'Not verified (demo)',battery:'Not verified (demo)',camera:'Not verified (demo)',network:'Not verified (demo)',os:'Not verified (demo)',demo:true,image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=max&w=900&q=90',desc:'Demo/sample listing only. Specifications, launch status, availability, ratings, reviews and official pricing have not been verified. This product image is illustrative.'}
];
const applianceProducts=[
 {id:'a1',name:'Samsung 55" 4K Smart TV',brand:'Samsung',price:49999,old:64999,discount:'23% off',rating:4.6,category:'appliances',subcategory:'televisions',type:'Smart TVs',image:img('photo-1593359677879-a4bb92f829d1'),desc:'55-inch 4K Smart television.'},
 {id:'a2',name:'LG 43" LED TV',brand:'LG',price:29999,old:39999,discount:'25% off',rating:4.5,category:'appliances',subcategory:'televisions',type:'LED TVs',image:img('photo-1593359677879-a4bb92f829d1'),desc:'43-inch LED television.'},
 {id:'a3',name:'Sony 65" OLED TV',brand:'Sony',price:149999,old:179999,discount:'17% off',rating:4.8,category:'appliances',subcategory:'televisions',type:'OLED TVs',image:img('photo-1593359677879-a4bb92f829d1'),desc:'65-inch OLED television.'},
 {id:'a4',name:'Samsung 8kg Front Load',brand:'Samsung',price:32999,old:42999,discount:'23% off',rating:4.5,category:'appliances',subcategory:'washing-machines',type:'Front Load',image:img('photo-1626806787461-102c1bfaaea1'),desc:'8kg front load washing machine.'},
 {id:'a5',name:'LG 7kg Top Load',brand:'LG',price:22999,old:29999,discount:'23% off',rating:4.4,category:'appliances',subcategory:'washing-machines',type:'Top Load',image:img('photo-1626806787461-102c1bfaaea1'),desc:'7kg top load washing machine.'},
 {id:'a6',name:'Whirlpool Semi Automatic',brand:'Whirlpool',price:13999,old:18999,discount:'26% off',rating:4.3,category:'appliances',subcategory:'washing-machines',type:'Semi Automatic',image:img('photo-1626806787461-102c1bfaaea1'),desc:'Semi automatic washing machine.'},
 {id:'a7',name:'LG 260L Double Door',brand:'LG',price:32999,old:42999,discount:'23% off',rating:4.6,category:'appliances',subcategory:'refrigerators',type:'Double Door',image:img('photo-1584568694244-14fbdf83bd30'),desc:'260 litre double door refrigerator.'},
 {id:'a8',name:'Samsung 180L Single Door',brand:'Samsung',price:18999,old:24999,discount:'24% off',rating:4.5,category:'appliances',subcategory:'refrigerators',type:'Single Door',image:img('photo-1584568694244-14fbdf83bd30'),desc:'180 litre single door refrigerator.'},
 {id:'a9',name:'IFB 30L Convection Microwave',brand:'IFB',price:14999,old:19999,discount:'25% off',rating:4.5,category:'appliances',subcategory:'microwave-ovens',type:'Convection Microwave',image:img('photo-1574269909862-7e1d70bb8078'),desc:'30 litre convection microwave oven.'},
 {id:'a10',name:'Samsung 20L Solo Microwave',brand:'Samsung',price:7999,old:10999,discount:'27% off',rating:4.4,category:'appliances',subcategory:'microwave-ovens',type:'Solo Microwave',image:img('photo-1574269909862-7e1d70bb8078'),desc:'20 litre solo microwave oven.'},
 {id:'a11',name:'LG 1.5T Inverter Split AC',brand:'LG',price:42999,old:54999,discount:'22% off',rating:4.6,category:'appliances',subcategory:'air-conditioners',type:'Inverter AC',image:img('photo-1581578731548-c64695cc6952'),desc:'1.5 ton inverter split air conditioner.'},
 {id:'a12',name:'Voltas 1.5T Window AC',brand:'Voltas',price:34999,old:44999,discount:'22% off',rating:4.4,category:'appliances',subcategory:'air-conditioners',type:'Window AC',image:img('photo-1581578731548-c64695cc6952'),desc:'1.5 ton window air conditioner.'},
 {id:'a13',name:'Bosch 14 Place Dishwasher',brand:'Bosch',price:49999,old:64999,discount:'23% off',rating:4.5,category:'appliances',subcategory:'dishwashers',type:'Dishwashers',image:img('photo-1556911220-bff31c812dba'),desc:'14 place setting dishwasher.'},
 {id:'a14',name:'Kent RO Water Purifier',brand:'Kent',price:17999,old:22999,discount:'22% off',rating:4.5,category:'appliances',subcategory:'water-purifiers',type:'Water Purifiers',image:img('photo-1548839140-29a749e1cf4d'),desc:'RO water purifier.'},
 {id:'a15',name:'Crompton 25L Geyser',brand:'Crompton',price:12999,old:16999,discount:'24% off',rating:4.4,category:'appliances',subcategory:'geysers',type:'Geysers',image:img('photo-1584622781564-1d987f7333c1'),desc:'25 litre storage geyser.'},
 {id:'a16',name:'Dyson Cordless Vacuum',brand:'Dyson',price:39999,old:49999,discount:'20% off',rating:4.7,category:'appliances',subcategory:'vacuum-cleaners',type:'Vacuum Cleaners',image:img('photo-1558618666-fcd25c85cd64'),desc:'Cordless vacuum cleaner.'},
 {id:'a17',name:'Bajaj Mixer Grinder',brand:'Bajaj',price:3999,old:5999,discount:'33% off',rating:4.4,category:'appliances',subcategory:'kitchen-appliances',type:'Mixer Grinders',image:img('photo-1590794056226-79ef3a8147e1'),desc:'750W mixer grinder.'},
 {id:'a18',name:'Philips 4.1L Air Fryer',brand:'Philips',price:8999,old:12999,discount:'31% off',rating:4.6,category:'appliances',subcategory:'kitchen-appliances',type:'Air Fryers',image:img('photo-1585515320310-259814833e62'),desc:'Digital air fryer.'},
 {id:'a19',name:'Prestige Induction Cooktop',brand:'Prestige',price:3499,old:4999,discount:'30% off',rating:4.4,category:'appliances',subcategory:'kitchen-appliances',type:'Induction Cooktops',image:img('photo-1556911220-bff31c812dba'),desc:'Induction cooktop.'},
 {id:'a20',name:'Bajaj 1.7L Electric Kettle',brand:'Bajaj',price:1499,old:2499,discount:'40% off',rating:4.3,category:'appliances',subcategory:'kitchen-appliances',type:'Electric Kettles',image:img('photo-1507473885765-e6ed057f782c'),desc:'Electric water kettle.'},
 {id:'a21',name:'Whirlpool Front Load Washing Machine',brand:'Whirlpool',price:31999,old:49999,discount:'Sample/demo discount: 36% (unverified)',rating:null,category:'appliances',subcategory:'washing-machines',type:'Front Load',capacity:'7 kg',motor:'Inverter Motor',spinSpeed:'1200 RPM',feature:'Steam Wash',features:'Steam Wash',color:'Black',specs:['Capacity: 7 kg','Motor: Inverter Motor','Spin Speed: 1200 RPM','Feature: Steam Wash','Colour: Black','Type: Front Load'],demo:true,image:img('photo-1626806787461-102c1bfaaea1',800,800),desc:'Sample/demo catalogue entry. Image is illustrative; exact Whirlpool model, specifications, pricing and availability are not verified.'}
];
const editCollections={
 'winter-wonderland':{title:'Winter Wonderland Sale',type:'winter',ids:['w1','w2','w3','w4','w5','w6']},
 'cozy-season':{title:'Cozy Season Picks',type:'cozy',ids:['c1','c2','c3','c4','c5','c6']},
 'just-dropped':{title:'Just Dropped',type:'new',ids:['n1','n2','n3','n4','n5','n6']},
 'steal-the-deal':{title:'Steal the Deal',type:'deal',ids:['d1','d2','d3','d4','d5','d6']},
 'trending-now':{title:'Trending Now',type:'trending',ids:['t1','t2','t3','t4','t5','t6']},
 'under-499':{title:'Under ₹499',type:'budget',ids:['u1','u2','u3','u4','u5','u6']},
 'premium-picks':{title:'Premium Picks',type:'premium',ids:['pp1','pp2','pp3','pp4','pp5','pp6']},
 'new-year-specials':{title:'New Year Specials',type:'newyear',ids:['ny1','ny2','ny3','ny4','ny5','ny6']}
};
const editProducts=[
 {id:'w1',name:'Premium Quilted Winter Jacket',brand:'North & Co.',price:2499,old:4999,discount:'50% off',category:'edit',collection:'winter-wonderland',image:img('photo-1551028719-00167b16eac5')},
 {id:'w2',name:'Cable Knit Wool Sweater',brand:'Wool Studio',price:1799,old:2999,discount:'40% off',category:'edit',collection:'winter-wonderland',image:img('photo-1576566588028-4147f3842f27')},
 {id:'w3',name:'Fleece Hooded Jacket',brand:'Frostline',price:2199,old:3999,discount:'45% off',category:'edit',collection:'winter-wonderland',image:img('photo-1544027993-37dbfe43562a')},
 {id:'w4',name:'Insulated Winter Boots',brand:'Alpine',price:2899,old:4999,discount:'42% off',category:'edit',collection:'winter-wonderland',image:img('photo-1542840843-3349799cded6')},
 {id:'w5',name:'Luxury Warm Throw Blanket',brand:'Home Nest',price:1299,old:2499,discount:'48% off',category:'edit',collection:'winter-wonderland',image:img('photo-1600566753086-00f18fb6b3ea')},
 {id:'w6',name:'Portable Room Heater',brand:'WarmHouse',price:3499,old:5499,discount:'36% off',category:'edit',collection:'winter-wonderland',image:img('photo-1484154218962-a197022b5858')},
 {id:'c1',name:'Hydrating Winter Skin Duo',brand:'Bloom',price:1499,old:2499,discount:'40% off',category:'edit',collection:'cozy-season',image:img('photo-1556228578-8c89e6adf883')},
 {id:'c2',name:'Scented Soy Candle',brand:'Candlewood',price:799,old:1299,discount:'38% off',category:'edit',collection:'cozy-season',image:img('photo-1603006905003-be475563bc59')},
 {id:'c3',name:'Textured Woven Cushion',brand:'NestHome',price:899,old:1599,discount:'44% off',category:'edit',collection:'cozy-season',image:img('photo-1584100936595-c0654b55a2e2')},
 {id:'c4',name:'Cozy Sherpa Blanket',brand:'Home Nest',price:1199,old:2199,discount:'45% off',category:'edit',collection:'cozy-season',image:img('photo-1600566753086-00f18fb6b3ea')},
 {id:'c5',name:'Ceramic Mug Set',brand:'Clay & Cup',price:699,old:1199,discount:'42% off',category:'edit',collection:'cozy-season',image:img('photo-1514228742587-6b1558fcca3d')},
 {id:'c6',name:'Ambient Table Lamp',brand:'Aura Living',price:1899,old:2999,discount:'37% off',category:'edit',collection:'cozy-season',image:img('photo-1507473885765-e6ed057f782c')},
 {id:'n1',name:'New Minimal Smartwatch',brand:'Nova',price:3499,old:5999,discount:'42% off',category:'edit',collection:'just-dropped',image:img('photo-1523275335684-37898b6baf30')},
 {id:'n2',name:'Latest Wireless Earbuds',brand:'SonicPro',price:2299,old:3999,discount:'43% off',category:'edit',collection:'just-dropped',image:img('photo-1590658268037-6bf12165a8df')},
 {id:'n3',name:'Fresh Fashion Jacket',brand:'StreetZone',price:1999,old:3499,discount:'43% off',category:'edit',collection:'just-dropped',image:img('photo-1551028719-00167b16eac5')},
 {id:'n4',name:'New Home Accent Chair',brand:'NestHome',price:7499,old:10999,discount:'32% off',category:'edit',collection:'just-dropped',image:img('photo-1567538096630-e0c55bd6374c')},
 {id:'n5',name:'Latest Beauty Essentials',brand:'Bloom',price:1299,old:1999,discount:'35% off',category:'edit',collection:'just-dropped',image:img('photo-1556228578-8c89e6adf883')},
 {id:'n6',name:'New Air Fryer',brand:'CookEasy',price:3999,old:6499,discount:'38% off',category:'edit',collection:'just-dropped',image:img('photo-1585515320310-259814833e62')},
 {id:'d1',name:'Deal Sneakers',brand:'StreetZone',price:1499,old:4999,discount:'70% off',category:'edit',collection:'steal-the-deal',image:img('photo-1542291026-7eec264c27ff')},
 {id:'d2',name:'Deal Smartwatch',brand:'TimeCore',price:999,old:3799,discount:'74% off',category:'edit',collection:'steal-the-deal',image:img('photo-1523275335684-37898b6baf30')},
 {id:'d3',name:'Deal Headphones',brand:'SonicPro',price:1999,old:8999,discount:'78% off',category:'edit',collection:'steal-the-deal',image:img('photo-1505740420928-5e560c06d30e')},
 {id:'d4',name:'Deal Skincare Set',brand:'Bloom',price:499,old:1999,discount:'75% off',category:'edit',collection:'steal-the-deal',image:img('photo-1556228578-8c89e6adf883')},
 {id:'d5',name:'Deal Desk Lamp',brand:'Aura Living',price:599,old:1799,discount:'67% off',category:'edit',collection:'steal-the-deal',image:img('photo-1507473885765-e6ed057f782c')},
 {id:'d6',name:'Deal Coffee Set',brand:'Roast & Root',price:399,old:799,discount:'50% off',category:'edit',collection:'steal-the-deal',image:img('photo-1495474472287-4d71bcdd2085')},
 {id:'t1',name:'Trending Sneakers',brand:'StreetZone',price:2499,old:4999,discount:'50% off',category:'edit',collection:'trending-now',image:img('photo-1542291026-7eec264c27ff')},
 {id:'t2',name:'Trending Headphones',brand:'SonicPro',price:4999,old:8999,discount:'44% off',category:'edit',collection:'trending-now',image:img('photo-1505740420928-5e560c06d30e')},
 {id:'t3',name:'Trending Watch',brand:'TimeCore',price:1899,old:3799,discount:'50% off',category:'edit',collection:'trending-now',image:img('photo-1523275335684-37898b6baf30')},
 {id:'t4',name:'Trending Accent Chair',brand:'NestHome',price:7499,old:10999,discount:'32% off',category:'edit',collection:'trending-now',image:img('photo-1567538096630-e0c55bd6374c')},
 {id:'t5',name:'Trending Skincare',brand:'Bloom',price:1299,old:1999,discount:'35% off',category:'edit',collection:'trending-now',image:img('photo-1556228578-8c89e6adf883')},
 {id:'t6',name:'Trending Coffee',brand:'Roast & Root',price:649,old:799,discount:'19% off',category:'edit',collection:'trending-now',image:img('photo-1495474472287-4d71bcdd2085')},
 {id:'u1',name:'Everyday Coffee Mug',brand:'Clay & Cup',price:299,old:499,discount:'40% off',category:'edit',collection:'under-499',image:img('photo-1514228742587-6b1558fcca3d')},
 {id:'u2',name:'Compact Phone Stand',brand:'RoadPro',price:399,old:799,discount:'50% off',category:'edit',collection:'under-499',image:img('photo-1517420879524-86d64ac2f339')},
 {id:'u3',name:'Soft Cotton Socks',brand:'DayWear',price:249,old:499,discount:'50% off',category:'edit',collection:'under-499',image:img('photo-1586350977771-b3b0abd50c82')},
 {id:'u4',name:'Candle Trio',brand:'Candlewood',price:449,old:899,discount:'50% off',category:'edit',collection:'under-499',image:img('photo-1603006905003-be475563bc59')},
 {id:'u5',name:'Mini Notebook',brand:'PageCraft',price:199,old:399,discount:'50% off',category:'edit',collection:'under-499',image:img('photo-1544947950-fa07a98d237f')},
 {id:'u6',name:'USB Cable',brand:'CableOne',price:399,old:799,discount:'50% off',category:'edit',collection:'under-499',image:img('photo-1591238372338-22d30c883a86')},
 {id:'pp1',name:'Luxury Leather Handbag',brand:'Atelier',price:12999,old:18999,discount:'32% off',category:'edit',collection:'premium-picks',image:img('photo-1584917865442-de89df76afd3')},
 {id:'pp2',name:'Premium Smartwatch',brand:'Nova',price:14999,old:21999,discount:'32% off',category:'edit',collection:'premium-picks',image:img('photo-1523275335684-37898b6baf30')},
 {id:'pp3',name:'Designer Wireless Headphones',brand:'SonicPro',price:11999,old:17999,discount:'33% off',category:'edit',collection:'premium-picks',image:img('photo-1505740420928-5e560c06d30e')},
 {id:'pp4',name:'Luxury Beauty Ritual',brand:'Bloom',price:7999,old:10999,discount:'27% off',category:'edit',collection:'premium-picks',image:img('photo-1596462502278-27bfdc403348')},
 {id:'pp5',name:'Premium Accent Chair',brand:'NestHome',price:18999,old:24999,discount:'24% off',category:'edit',collection:'premium-picks',image:img('photo-1567538096630-e0c55bd6374c')},
 {id:'pp6',name:'Designer Sunglasses',brand:'Atelier',price:8999,old:12999,discount:'31% off',category:'edit',collection:'premium-picks',image:img('photo-1511499767150-a48a237f0083')},
 {id:'ny1',name:'Party Dress',brand:'Celebration',price:2999,old:5999,discount:'50% off',category:'edit',collection:'new-year-specials',image:img('photo-1595777457583-95e059d581b8')},
 {id:'ny2',name:'Celebration Gift Set',brand:'GiftHaus',price:1499,old:2999,discount:'50% off',category:'edit',collection:'new-year-specials',image:img('photo-1549465220-1a8b9238cd48')},
 {id:'ny3',name:'Party Heels',brand:'Foot & Flair',price:2499,old:4999,discount:'50% off',category:'edit',collection:'new-year-specials',image:img('photo-1543163521-1bf539c55dd2')},
 {id:'ny4',name:'Festive Accessories',brand:'Atelier',price:1799,old:3499,discount:'49% off',category:'edit',collection:'new-year-specials',image:img('photo-1599643478518-a784e5dc4c8f')},
 {id:'ny5',name:'Celebration Decor Set',brand:'Aura Living',price:999,old:1999,discount:'50% off',category:'edit',collection:'new-year-specials',image:img('photo-1513883049090-d0b7439799bf')},
 {id:'ny6',name:'Premium Party Clutch',brand:'Atelier',price:3499,old:6999,discount:'50% off',category:'edit',collection:'new-year-specials',image:img('photo-1584917865442-de89df76afd3')}
];
function catIcon(name){
 const icons={
 bag:'<path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 fashion:'<path d="M8 5l4 3 4-3 4 3-3 4v8H7v-8l-3-4 4-3Z"/>',
 mobile:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
 electronics:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M12 18v3"/>',
 beauty:'<path d="M8 20h8l-1-8H9l-1 8Z"/><path d="M10 12V5h4v7M9 5h6"/>',
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v11h14V10M10 21v-6h4v6"/>',
 appliance:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M8 7h1M11 7h5"/>',
 toy:'<circle cx="12" cy="8" r="5"/><circle cx="5" cy="16" r="3"/><circle cx="19" cy="16" r="3"/><path d="M8 12l-2 2M16 12l2 2"/>',
 grocery:'<path d="M4 9h16l-2 11H6L4 9Z"/><path d="M8 9l2-5M16 9l-2-5M9 13v4M15 13v4"/>',
 car:'<path d="M3 16l2-6h14l2 6v4H3v-4Z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M5 10l2-3h10l2 3"/>',
 sports:'<circle cx="12" cy="12" r="9"/><path d="M5 6c4 3 10 3 14 0M5 18c4-3 10-3 14 0M12 3c-3 5-3 13 0 18"/>',
 furniture:'<path d="M4 12h16v7H4zM6 19v2M18 19v2M6 12V8h12v4"/>'
 };
 return `<svg class="cat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.bag}</svg>`;
}
const storedLocation=localStorage.getItem('sk-location');
const state={
 cart:JSON.parse(localStorage.getItem('sk-cart')||'[]'),
 wishlist:JSON.parse(localStorage.getItem('sk-wishlist')||'[]'),
 location:storedLocation&&storedLocation!=='Bengaluru 560001'?storedLocation:'Sector 74A, Mohali, Punjab'
};
function save(){localStorage.setItem('sk-cart',JSON.stringify(state.cart));localStorage.setItem('sk-wishlist',JSON.stringify(state.wishlist))}
function route(){return location.hash.slice(1)||'/'}
function go(path){location.hash=path}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function qty(id,size){return state.cart.find(x=>x.id===id&&(x.size||'')===(size||''))?.qty||0}
function cartCount(){return state.cart.reduce((n,x)=>n+x.qty,0)}
function getCatalogProduct(id){
 const pools=[products,trendProducts,mobileProducts,laptopProducts,applianceProducts,groceryProducts,editProducts,autoAccessories];
 if(typeof fashionCatalog!=='undefined') pools.push(fashionCatalog);
 if(Array.isArray(window.shopKartFestiveCombos)) pools.push(window.shopKartFestiveCombos);
 let found;
 for(const list of pools){found=list.find(x=>x.id===id); if(found) break}
 if(!found) return;
 if(found.image && !/^(?:https?:|data:|\/|assets\/)/i.test(String(found.image))) return {...found, image:`https://images.unsplash.com/${found.image}?auto=format&fit=crop&w=600&h=600&q=85`};
 return found;
}
function allCatalogProducts(){
 const pools=[products,trendProducts,mobileProducts,laptopProducts,applianceProducts,groceryProducts,editProducts,autoAccessories];
 if(typeof fashionCatalog!=='undefined') pools.push(fashionCatalog);
 if(Array.isArray(window.shopKartFestiveCombos)) pools.push(window.shopKartFestiveCombos);
 const unique=new Map();
 pools.flat().forEach(p=>{if(p&&p.id&&!unique.has(p.id))unique.set(p.id,getCatalogProduct(p.id)||p)});
 return [...unique.values()];
}
function addCart(id,size,quantity){
 const p=getCatalogProduct(id);if(!p)return;
 const variant=String(size||'');
 const amount=Number.isInteger(Number(quantity))&&Number(quantity)>0?Number(quantity):1;
 const x=state.cart.find(y=>y.id===id&&(y.size||'')===variant);
 x?x.qty+=amount:state.cart.push({id,qty:amount,...(variant?{size:variant}:{})});
 save();updateCount();showCartToast(p,variant)
}
function toggleWish(id){const i=state.wishlist.indexOf(id);i>-1?state.wishlist.splice(i,1):state.wishlist.push(id);save();render();toast(i>-1?'Removed from wishlist':'Added to wishlist')}
function toast(text){let t=$('#toast');if(!t)return;t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
let cartToastTimer;
function showCartToast(p,size){
 document.querySelector('.cart-success-toast')?.remove();
 const item=state.cart.find(x=>x.id===p.id&&(x.size||'')===(size||''));
 const combo=p.offerLabel==='Buy 1 Get 1 Free';
 document.body.insertAdjacentHTML('beforeend',`<aside class="cart-success-toast" role="status"><button class="cart-toast-close" aria-label="Close">×</button><div class="cart-toast-title">✓ Added to Cart Successfully!</div><div class="cart-toast-product"><img src="${p.image||('https://images.unsplash.com/'+p.img+'?auto=format&fit=crop&w=160&h=160&q=85')}" alt="${escapeHtml(p.name||p.title)}"><div><b>${escapeHtml(p.name||p.title)}</b><small>${size?`Size: ${escapeHtml(size)} · `:''}Quantity: ${item?.qty||1}${combo?' BOGO set(s)':''}</small>${combo?`<small>${escapeHtml(p.offerDetails)}</small>`:''}</div></div><div class="cart-toast-actions"><a href="#/cart">View Cart</a><a href="#/">Continue Shopping</a></div></aside>`);
 const toastEl=document.querySelector('.cart-success-toast');
 toastEl.querySelector('.cart-toast-close').onclick=()=>toastEl.remove();
 clearTimeout(cartToastTimer);cartToastTimer=setTimeout(()=>toastEl.remove(),3000);
}
function updateCount(){document.queryAll?0:0;const el=$('.cart-badge');if(el)el.textContent=cartCount()}

function header(){
 const r=route();
 return `<header class="topbar"><div class="toprow reference-header">
 <div class="brand-actions"><div class="drop-wrap"><button class="market" id="marketBtn"><b class="market-logo">S</b><span class="market-name">ShopKart</span></button><nav class="drop" id="marketDrop">
 <a href="#/"><span class="drop-icon" aria-hidden="true">🛍️</span><span class="drop-copy"><b>Shop Everything</b><small>Shop everything</small></span></a><a href="#/minutes"><span class="drop-icon" aria-hidden="true">⚡</span><span class="drop-copy"><b>Minutes</b><small>Everything in minutes</small></span></a><a href="#/grocery"><span class="drop-icon" aria-hidden="true">🛒</span><span class="drop-copy"><b>Grocery</b><small>Fresh and wholesale</small></span></a><a href="#/travel"><span class="drop-icon" aria-hidden="true">✈️</span><span class="drop-copy"><b>Travel</b><small>Flights, hotels and buses</small></span></a></nav></div><a class="travel-btn" href="#/travel"><span>✈</span> Travel</a></div>
 <div class="header-location"><span class="location-pin" aria-hidden="true">⌖</span><div><small>Deliver to</small><button id="locationBtn">${escapeHtml(state.location)}</button></div></div>
 </div> <div class="search-row"><div class="search-wrap"><span class="search-symbol" aria-hidden="true">⌕</span><input id="searchInput" type="search" role="combobox" aria-label="Search products" aria-autocomplete="list" aria-controls="suggestions" aria-expanded="false" placeholder="Search for mobiles, fashion, electronics, beauty and more..." autocomplete="off"><button id="searchClear" class="search-clear" type="button" aria-label="Clear search" hidden>×</button><button id="searchBtn" type="button" aria-label="Search">⌕</button><div class="suggestions" id="suggestions" role="listbox" aria-label="Product suggestions"></div></div>
 <div class="header-actions">
 <a class="action-btn header-login" href="#/login"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="3"/><path d="M6.5 19c1-3 3-4.5 5.5-4.5s4.5 1.5 5.5 4.5"/></svg><span>Login</span></a>
 <a class="action-btn seller-action" href="#/seller">Become a Seller</a>
 <div class="more-wrap"><button class="action-btn header-more" id="moreBtn">More</button><div class="drop more-menu" id="moreMenu"><a href="#/support">Customer Care</a><a href="#/advertise">Advertise</a><a href="#/digital-services">Digital Services</a><button type="button" class="theme-toggle" id="themeToggle"><span aria-hidden="true">☾</span><span>Dark mode</span></button></div></div>
 <a class="action-btn header-cart" href="#/cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h2l2.2 9h9.7l2-7H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></svg><span>Cart</span><span class="cart-badge">${cartCount()}</span></a></div></div></header>`;
}
function cats(){const current=route().startsWith('/category/')?decodeURIComponent(route().split('/')[2]):route()==='/'?'foryou':'';return `<nav class="cats" aria-label="Shop categories"><div class="cats-inner">${categories.map(c=>{const active=c[2]===current;return `<a class="cat${active?' active':''}" ${active?'aria-current="page"':''} href="#/category/${encodeURIComponent(c[2])}">${catIcon(c[1])}<span>${c[0]}</span></a>`}).join('')}</div></nav>`}
function footer(){
 const cols=[
 ['ABOUT',['Contact Us','About Us','Our Stories','Careers','Press','Corporate Information']],
 ['GROUP COMPANIES',['Fashion','Electronics','Grocery','Travel','Digital Services']],
 ['HELP',['Payments','Shipping','Cancellations','FAQ','Customer Support']],
 ['CONSUMER POLICY',['Terms of Use','Security','Privacy','Sitemap','Grievance Redressal']]
 ];
 return `<footer class="footer"><div class="footer-grid">${cols.map(c=>`<div><h4>${c[0]}</h4>${c[1].map(x=>`<a href="#/${x.toLowerCase().replaceAll(' ','-')}">${x}</a>`).join('')}</div>`).join('')}<div><h4>MAIL US</h4><p>ShopKart Internet Private Limited<br>Bengaluru, Karnataka 560001<br>support@shopkart.demo</p></div></div><div class="footer-bottom">Become a Seller · Advertise · Gift Cards · Help Center · © 2026 ShopKart Demo</div></footer>`
}
function productCard(p){
 const wished=state.wishlist.includes(p.id);
 const cartAction=p.id==='fashion-w-kurtas'?`<a class="primary" href="#/product/${encodeURIComponent(p.id)}">Choose Size</a>`:`<button class="primary" data-add="${p.id}">Add to Cart</button>`;
 const rating=p.rating?`★ ${p.rating}`:'No verified rating or review count';
 const specs=Array.isArray(p.specs)?p.specs.slice(0,4):Array.isArray(p.features)?p.features.slice(0,4):[];
 return `<article class="card"><a class="product-card-image" href="#/product/${encodeURIComponent(p.id)}"><img src="${p.image}" alt="${p.demo?'Illustrative demo image for ':''}${escapeHtml(p.name)}" loading="lazy"></a><div class="card-body"><a href="#/product/${encodeURIComponent(p.id)}"><b>${escapeHtml(p.name)}</b></a><div class="muted">${escapeHtml(p.brand||'')} · ${rating}</div>${specs.length?`<div class="card-spec-chips">${specs.map(spec=>`<span>${escapeHtml(spec)}</span>`).join('')}</div>`:''}<div><span class="price">${p.demo?'Demo price ':''}₹${p.price.toLocaleString('en-IN')}</span> ${p.old?`<small class="muted"><s>${p.demo?'Demo MRP ':''}₹${p.old.toLocaleString('en-IN')}</s></small>`:''}</div>${p.discount?`<div class="discount">${escapeHtml(p.discount)}</div>`:''}${p.demo?'<small class="catalog-demo-note">Sample/demo listing; specifications, reviews and official pricing are unverified.</small>':''}<div class="card-actions">${cartAction}<button class="heart" data-wish="${p.id}" title="Wishlist" aria-label="${wished?'Remove from':'Add to'} wishlist">${wished?'♥':'♡'}</button></div></div></article>`
}
function shell(content,withCats=true){return header()+ (withCats?cats():'')+content+footer()+'<div class="toast" id="toast"></div>'}
function home(){
 return shell(`<main class="home-main"><div class="reference-container">
 <section class="main-banners"><a class="phone-banner samsung-banner" href="#/category/beauty"><div class="banner-copy"><h2>The Global Luxe Store</h2><b>Explore now →</b></div><img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=92&sat=-12&con=8&sharp=20" alt="ShopKart promotional collection"></a></section>
 <section class="offer-cards"><a class="offer-card" href="#/category/beauty"><div class="offer-image"><small>AD</small><img src="assets/promo-bellavita-fragrance-set.png" alt="BellaVita fragrance gift set with four perfume bottles and a box"></div><div class="offer-strip red">Up to 30% Off</div><p>Signature fragrance</p></a>
 <a class="offer-card" href="#/category/electronics"><div class="offer-image"><small>AD</small><img src="https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=700&q=92&sat=-8&con=10&sharp=20" alt="Home audio speakers"></div><div class="offer-strip green">Up to 86% Off</div><p>Deal of the Day</p></a>
 <a class="offer-card" href="#/category/electronics"><div class="offer-image"><small>AD</small><img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=92&sat=-8&con=10&sharp=20" alt="Wireless earbuds"></div><div class="offer-strip orange">Flat 85% Off</div><p>Lowest price ever</p></a></section>
 <section class="suggested"><div class="suggested-head"><h2>Suggested For You</h2><div><button id="carouselPrev" aria-label="Previous">‹</button><button id="carouselNext" aria-label="Next">›</button></div></div><div class="product-carousel" id="productCarousel">${products.map(p=>`<article class="carousel-card">${productCard(p)}</article>`).join('')}</div></section>
 </div></main>`);
}
function catalog(name){
 const key=decodeURIComponent(name||'foryou').toLowerCase();
 const title=categories.find(c=>c[2]===key)?.[0]||name;
 let list=key==='foryou'||key==='all'?products:key==='mobiles'?mobileProducts:products.filter(p=>p.category===key);
 if(key==='foryou') return shell(forYouHome());
 if(key==='mobiles') return shell(mobileCatalog());
 if(key==='laptops') return shell(laptopCatalog());
 if(key==='appliances') return shell(appliancesCatalog());
 if(key==='food') return shell(groceryCatalog());
 if(key==='auto accessories') return shell(autoAccessoriesCatalog());
 if(['beauty','sports'].includes(key)) return shell(premiumCategoryCatalog(key));
 if(['fashion','electronics'].includes(key)) return shell(referenceCategory(key,title,list));
 if(key==='foryou'||key==='toys'||key==='home'||key==='furniture') return shell(referenceCategory(key,title,list));
 return shell(`<main class="container"><div class="page-head"><h1>${escapeHtml(title)}</h1><p>Curated products, offers and fast delivery.</p></div><div class="catalog-layout"><aside class="filters"><h3>Filters</h3><label><input type="checkbox"> 4★ & above</label><h4>Price</h4><input id="priceFilter" type="range" min="500" max="100000" value="100000" style="width:100%"><h4>Category</h4>${categories.slice(1).map(c=>`<a href="#/category/${c[2]}"><div>${c[0]}</div></a>`).join('')}</aside><div><div class="toolbar"><select id="sort"><option value="">Sort: Recommended</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="rating">Top Rated</option></select></div><div class="product-grid" id="catalogGrid">${list.length?list.map(productCard).join(''):`<div class="empty">No products in this demo category yet.</div>`}</div></div></div></main>`)
}
function forYouHome(){
 return `<main class="for-you-page"><div class="for-you-container">
 ${typeof homeWeatherHtml==='function'?homeWeatherHtml():''}
 <section class="for-you-banners" aria-label="Featured promotions">
 <a href="#/fashion/women-kurtas" class="foryou-banner kurta-banner promo-card promo-hero" aria-label="Shop GRWM kurta sets, minimum 75 percent off">
  <img class="promo-image" src="assets/promo-kurta-sets.jpg" alt="Model wearing a pink embroidered kurta set" width="1200" height="520" fetchpriority="high">
  <div class="promo-copy"><small class="promo-kicker">GRWM &bull; GRWM</small><h2>Kurta sets</h2><p class="promo-offer">Minimum 75% Off</p><span class="promo-support">Hurry, stocks dropping!</span><span class="promo-cta">Explore &rarr;</span></div>
 </a>
 <a href="#/mobiles-listing" class="foryou-banner vivo-banner promo-card promo-hero" aria-label="Explore vivo V80 FE smartphones">
  <img class="promo-image" src="assets/promo-vivo-v80-fe.png" alt="Red vivo V80 FE smartphone viewed from the back" width="190" height="190">
  <div class="promo-copy"><small class="promo-kicker">vivo</small><h2>vivo V80 FE</h2><span class="promo-support"><i class="promo-live-dot" aria-hidden="true"></i>Launching today, 12 PM</span><span class="promo-cta">Explore &rarr;</span></div>
 </a>
 </section>
 ${typeof recommendationSectionHtml==='function'?recommendationSectionHtml():''}
 <section class="for-you-deals" aria-label="Editorial deals">
  <a class="promo-card promo-deal" href="#/category/beauty" aria-label="Shop signature fragrance, up to 30 percent off">
   <img class="promo-image" src="assets/promo-bellavita-fragrance-set.png" alt="BellaVita fragrance gift set with four perfume bottles and a box" width="422" height="264" loading="lazy" decoding="async">
   <div class="promo-copy promo-deal-copy"><span class="promo-ad-badge">AD</span><h3>Signature fragrance</h3><span class="promo-offer">Up to 30% Off</span><span class="promo-cta">Shop Deal &rarr;</span></div>
  </a>
  <a class="promo-card promo-deal" href="#/category/electronics" aria-label="Shop premium speakers, up to 86 percent off">
   <img class="promo-image" src="assets/promo-speaker.jpg" alt="Premium bookshelf speaker" width="960" height="560" loading="lazy" decoding="async">
   <div class="promo-copy promo-deal-copy"><span class="promo-ad-badge">AD</span><h3>Biggest price drop</h3><span class="promo-offer">Up to 86% Off</span><span class="promo-cta">Shop Deal &rarr;</span></div>
  </a>
  <a class="promo-card promo-deal" href="#/product/p16" aria-label="Shop wireless earbuds, flat 85 percent off">
   <img class="promo-image" src="assets/promo-wireless-earbuds.jpg" alt="Wireless earbuds and charging cases" width="960" height="560" loading="lazy" decoding="async">
   <div class="promo-copy promo-deal-copy"><span class="promo-ad-badge">AD</span><h3>Lowest price ever</h3><span class="promo-offer">Flat 85% Off</span><span class="promo-cta">Shop Deal &rarr;</span></div>
  </a>
 </section>
 ${typeof homeFestiveHtml==='function'?homeFestiveHtml():''}
 </div></main>`;
}
const groceryProducts=[
 {id:'grocery-essentials-combo-demo',name:'Premium Grocery Essentials Combo',brand:'ShopKart Demo',price:1499,priceLabel:'₹1,499',category:'food',demo:true,image:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&h=900&q=90',desc:'A demo everyday combination featuring Basmati Rice, Whole Wheat Atta, Toor Dal, Cooking Oil and everyday spices. Pack sizes, brands, availability and pricing are not verified.',included:['Basmati Rice','Whole Wheat Atta','Toor Dal','Cooking Oil','Everyday Spices']}
];
function groceryCatalog(){
 return premiumCategoryCatalog('food');
}
const autoAccessories=[
 {id:'auto-accessories-combo-demo',name:'Premium Car Accessories Combo',brand:'ShopKart Demo',price:1999,priceLabel:'₹1,999',category:'auto accessories',demo:true,image:'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&h=900&q=90',desc:'Demo product concept for a coordinated set of everyday car accessories. Vehicle compatibility, included items, specifications, availability and pricing are not verified.'}
];
function autoAccessoriesCatalog(){
 return premiumCategoryCatalog('auto accessories');
}
function premiumCategoryCatalog(key){
 const categories={
  beauty:{
   title:'Beauty & Personal Care',label:'MYSHOPKART BEAUTY',heading:'Your Beauty, Your Signature',subtitle:'Discover everyday beauty essentials and elevate your self-care routine.',cta:'Explore Beauty',image:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&h=900&q=90',imageAlt:'Coordinated beauty and makeup collection',productId:'beauty-makeup-box-demo',
   filters:['Brand','Product Type','Skin Type','Makeup Category','Colour','Price Range','Customer Ratings','Discount','Availability']
  },
  food:{
   title:'Food & Grocery',label:'MYSHOPKART FOOD & GROCERY',heading:'Fresh Essentials, Every Day',subtitle:'Everything you need for your kitchen and everyday lifestyle, all in one place.',cta:'Shop Grocery',image:'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&h=900&q=90',imageAlt:'Fresh grocery produce and kitchen essentials',productId:'grocery-essentials-combo-demo',
   filters:['Category','Brand','Grocery Type','Food Preference','Pack Size','Price Range','Customer Ratings','Discount','Availability']
  },
  'auto accessories':{
   title:'Auto Accessories',label:'MYSHOPKART AUTO ACCESSORIES',heading:'Upgrade Your Drive',subtitle:'Discover smart car essentials, stylish accessories and everyday driving upgrades.',cta:'Explore Accessories',image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&h=900&q=90',imageAlt:'Premium car with a refined automotive interior',productId:'auto-accessories-combo-demo',
   filters:['Category','Brand','Vehicle Type','Car Compatibility','Product Type','Colour','Price Range','Customer Ratings','Discount','Availability']
  },
  sports:{
   title:'Sports & Fitness',label:'MYSHOPKART SPORTS & FITNESS',heading:'Move Stronger. Live Better.',subtitle:'Discover fitness essentials and sports gear for every active lifestyle.',cta:'Explore Sports',image:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&h=900&q=90',imageAlt:'Premium fitness equipment in a modern gym',productId:'sports-fitness-combo-demo',
   filters:['Sports Category','Brand','Activity Type','Equipment Type','Size','Material','Price Range','Customer Ratings','Discount','Availability']
  }
 };
 const category=categories[key];
 const p=getCatalogProduct(category.productId);
 if(!p) return `<main class="premium-category"><div class="premium-category-shell"><div class="empty" role="status"><p>This demo category product is unavailable.</p></div></div></main>`;
 const unavailable='No verified catalogue details are available for this filter.';
 const filters=category.filters.map(title=>`<details><summary>${escapeHtml(title)}</summary><p>${unavailable}</p></details>`).join('');
 const included=Array.isArray(p.included)?`<ul class="premium-product-included" aria-label="Combo contents">${p.included.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul>`:'';
 const rating=p.rating?`★ ${escapeHtml(p.rating)} · verified catalogue rating`:'No verified rating or review count';
 return `<main class="premium-category premium-category--${key==='auto accessories'?'auto':key}" id="premiumCategory">
  <div class="premium-category-shell">
   <section class="premium-category-hero" aria-labelledby="premiumCategoryHeroTitle">
    <div class="premium-category-hero-copy"><small>${escapeHtml(category.label)}</small><h1 id="premiumCategoryHeroTitle">${escapeHtml(category.heading)}</h1><p>${escapeHtml(category.subtitle)}</p><a href="#/category/${encodeURIComponent(key)}" class="premium-category-cta" data-premium-scroll>${escapeHtml(category.cta)} <span aria-hidden="true">→</span></a></div>
    <img src="${category.image}" alt="${escapeHtml(category.imageAlt)}" width="1400" height="900" fetchpriority="high">
   </section>
   <nav class="premium-category-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><span aria-current="page">${escapeHtml(category.title)}</span></nav>
   <header class="premium-category-heading"><div><p class="feature-eyebrow">${escapeHtml(category.label)}</p><h2>${escapeHtml(category.title)}</h2><p>Showing 1 product</p></div></header>
   <div class="premium-category-layout">
    <details class="premium-category-filters" open><summary><span>Filters</span><span aria-hidden="true">⌄</span></summary><div class="premium-category-filter-content">${filters}</div></details>
    <section class="premium-category-results" id="premiumListing" aria-label="${escapeHtml(category.title)} products">
     <div class="premium-category-sort"><span>Sort by</span><label><input type="radio" name="premiumSort" value="popularity" checked> Popularity</label><label><input type="radio" name="premiumSort" value="price-low"> Price – Low to High</label><label><input type="radio" name="premiumSort" value="price-high"> Price – High to Low</label><label><input type="radio" name="premiumSort" value="newest"> Newest First</label><label class="premium-sort-unavailable" title="Discount sorting is unavailable because verified discount data is not listed."><input type="radio" name="premiumSort" value="discount" disabled> Discount</label></div>
     <p class="premium-category-note">One demo product is available. Price, discount, rating, stock and product-specific details are not independently verified.</p>
     <article class="premium-product-row" data-premium-product="${escapeHtml(p.id)}">
      <a class="premium-product-image" href="#/product/${encodeURIComponent(p.id)}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="900" height="800"></a>
      <div class="premium-product-details"><p class="premium-demo-badge">DEMO PRODUCT · DETAILS UNVERIFIED</p><h3><a href="#/product/${encodeURIComponent(p.id)}">${escapeHtml(p.name)}</a></h3><p class="premium-product-description">${escapeHtml(p.desc)}</p>${included}<p class="premium-product-rating">${rating}</p></div>
      <div class="premium-product-actions"><p><small>Demo price</small><strong>₹${Number(p.price).toLocaleString('en-IN')}</strong></p><button type="button" class="premium-add-button" data-add="${escapeHtml(p.id)}">Add to Cart</button><a href="#/product/${encodeURIComponent(p.id)}">View Details</a><button type="button" data-compare="${escapeHtml(p.id)}">Compare</button><button type="button" class="premium-wishlist-button" data-wish="${escapeHtml(p.id)}" aria-label="${state.wishlist.includes(p.id)?'Remove from':'Add to'} wishlist">${state.wishlist.includes(p.id)?'♥':'♡'} <span>Wishlist</span></button></div>
     </article>
    </section>
   </div>
  </div>
 </main>`;
}
function mobileCatalog(){
 const phones=mobileProducts.filter(p=>p.subcategory==='smartphones');
 const cards=phones.map(p=>`<article class="mobile-phone-card" data-phone-brand="${p.brand==='Apple'?'iPhone':p.brand==='Google'?'Google Pixel':p.brand}" data-phone-id="${p.id}">${mobilePhoneCard(p)}</article>`).join('');
 return `<main class="mobile-category">
  <section class="mobile-hero-banner" aria-labelledby="mobileHeroTitle"><div class="mobile-hero-copy"><small>ShopKart Mobiles</small><h2 id="mobileHeroTitle">Upgrade to Flagship</h2><p>iPhone 18 Pro Max — Titanium design, pro camera system.</p></div></section>
  <section class="mobile-results"><div class="mobile-results-head"><h1 id="mobileResultsHeading">All Mobiles</h1><span id="mobileProductCount">${phones.length} ${phones.length===1?'product':'products'}</span></div><div class="mobile-phone-grid" id="mobilePhoneGrid">${cards||'<div class="empty">No products available in this category right now.</div>'}</div></section>
 </main>`;
}
function laptopCatalog(){
 const p=laptopProducts[0];
 const filters=[
  ['Brand','Only one promotional listing is available; no additional brand filter options are verified.'],
  ['Processor','Processor information is not provided in the catalogue.'],
  ['RAM','RAM information is not provided in the catalogue.'],
  ['Storage','Storage information is not provided in the catalogue.'],
  ['Screen Size','Screen size is not provided in the catalogue.'],
  ['Display Type','Display type is not provided in the catalogue.'],
  ['Graphics','Graphics information is not provided in the catalogue.'],
  ['Operating System','Operating system information is not provided in the catalogue.'],
  ['Price Range','This is a promotional starting price, not a verified SKU price. Price filtering is unavailable.'],
  ['Customer Ratings','No verified rating data is available.'],
  ['Discount','No verified discount data is available.'],
  ['Availability','Live inventory and availability are not connected.']
 ];
 return `<main class="laptop-category" id="laptopCategory">
  <div class="laptop-page-shell">
   <section class="laptop-hero" aria-labelledby="laptopHeroTitle">
    <div class="laptop-hero-copy"><small>MYSHOPKART LAPTOPS</small><h1 id="laptopHeroTitle">Power Your Productivity</h1><p>Discover premium laptops designed for performance, creativity and everyday excellence.</p><a class="laptop-hero-cta" href="#/category/laptops" data-laptop-scroll>Explore Laptop <span aria-hidden="true">→</span></a></div>
    <img src="${p.image}" alt="Illustrative laptop image for the Galaxy Book4 demo promotion" width="1200" height="800" fetchpriority="high">
    <span class="laptop-hero-glow" aria-hidden="true"></span>
   </section>
   <nav class="laptop-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="#/category/electronics">Electronics</a><span>›</span><span aria-current="page">Laptops</span></nav>
   <header class="laptop-listing-heading"><div><p class="feature-eyebrow">ELECTRONICS</p><h2>Laptops</h2><p id="laptopProductCount">Showing 1 product</p></div></header>
   <div class="laptop-listing-layout">
    <details class="laptop-filter-drawer" open><summary><span>Filters</span><span aria-hidden="true">⌄</span></summary><div class="laptop-filter-content">${filters.map(([title,note])=>`<details><summary>${title}</summary><p>${note}</p></details>`).join('')}</div></details>
    <section class="laptop-listing-results" id="laptopListing" aria-label="Laptops">
     <div class="laptop-sort-bar"><span>Sort by</span><label class="laptop-sort-option"><input type="radio" name="laptopSort" value="popularity" checked> Popularity</label><label class="laptop-sort-option"><input type="radio" name="laptopSort" value="price-low"> Price – Low to High</label><label class="laptop-sort-option"><input type="radio" name="laptopSort" value="price-high"> Price – High to Low</label><label class="laptop-sort-option"><input type="radio" name="laptopSort" value="newest"> Newest First</label><label class="laptop-sort-option is-unavailable" title="Discount sorting is unavailable because verified discount data is not listed."><input type="radio" name="laptopSort" value="discount" disabled> Discount</label></div>
     <p class="laptop-listing-note">One promotional demo listing is available. Sorting has no effect with one item; technical specifications, exact SKU price, discount, ratings, and inventory are not verified.</p>
     <article class="laptop-product-row" data-laptop-product="${p.id}">
      <a class="laptop-product-image" href="#/product/${encodeURIComponent(p.id)}"><img src="${p.image}" alt="Illustrative laptop image for ${p.name}"></a>
      <div class="laptop-product-details"><p class="laptop-demo-badge">DEMO PROMOTION · SPECIFICATIONS UNVERIFIED</p><h3><a href="#/product/${encodeURIComponent(p.id)}">${p.name}</a></h3><p class="laptop-product-brand">${p.brand} · Galaxy Book4</p><p class="laptop-product-desc">${p.desc}</p><dl class="laptop-spec-list">${[['Processor'],['RAM'],['Storage'],['Display size'],['Graphics'],['Operating system']].map(([name])=>`<div><dt>${name}</dt><dd>Not specified in catalogue</dd></div>`).join('')}</dl><p class="laptop-rating-note">No verified rating or review count</p></div>
      <div class="laptop-product-actions"><p class="laptop-starting-price"><small>Demo starting price</small><strong>${p.priceLabel}</strong></p><button type="button" class="laptop-add-button" data-add="${p.id}">Add to Cart</button><a class="laptop-details-button" href="#/product/${encodeURIComponent(p.id)}">View Details</a><button type="button" class="laptop-compare-button" data-compare="${p.id}">Compare</button><button type="button" class="laptop-wishlist-button" data-wish="${p.id}" aria-label="Add to wishlist">${state.wishlist.includes(p.id)?'♥':'♡'} <span>Add to Wishlist</span></button></div>
     </article>
    </section>
   </div>
  </div>
 </main>`;
}
function laptopProductDetail(p){
 const specifications=['Processor','RAM','Storage','Display size','Display type','Graphics','Operating system'];
 const rows=specifications.map(label=>`<div><dt>${label}</dt><dd>Not provided in the catalogue</dd></div>`).join('');
 return shell(`<main class="container laptop-detail-page">
  <nav class="laptop-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="#/category/electronics">Electronics</a><span>›</span><a href="#/category/laptops">Laptops</a><span>›</span><span aria-current="page">${p.name}</span></nav>
  <div class="laptop-detail-layout">
   <section class="laptop-detail-gallery" aria-label="Product image gallery"><div class="laptop-detail-main-image"><img src="${p.image}" alt="Illustrative laptop image for the Galaxy Book4 demo promotion"></div><p>Only one promotional image is available; it is illustrative, not a verified product photo.</p></section>
   <section class="laptop-detail-info"><p class="laptop-demo-badge">DEMO PROMOTION · SPECIFICATIONS UNVERIFIED</p><h1>${p.name}</h1><p class="laptop-detail-brand">${p.brand} · Galaxy Book4</p><p class="laptop-detail-price"><small>Demo starting price</small><strong>${p.priceLabel}</strong></p><p class="laptop-detail-disclaimer">The advertised starting price comes from the existing Electronics promotion. Exact SKU pricing, configuration, availability, ratings, discounts and warranty are not verified.</p><p>${p.desc}</p>
    <section class="laptop-specifications"><h2>Specifications</h2><dl>${rows}</dl><p>Warranty information is not provided in the catalogue.</p></section>
    <form class="laptop-delivery-form" id="laptopDeliveryForm"><label for="laptopPin">Check delivery PIN code</label><div><input id="laptopPin" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="6-digit PIN code" required><button type="submit">Check</button></div><p id="laptopDeliveryStatus" aria-live="polite">Demo validation checks PIN format only; delivery service is not connected.</p></form>
    <label class="laptop-quantity" for="laptopQuantity">Quantity<select id="laptopQuantity">${[1,2,3,4,5].map(qty=>`<option value="${qty}">${qty}</option>`).join('')}</select></label>
    <div class="laptop-detail-actions"><button type="button" id="laptopAddCart">Add to Cart</button><button type="button" id="laptopBuyNow">Buy Now</button><button type="button" data-compare="${p.id}">Compare</button><button type="button" data-wish="${p.id}" aria-label="Add to wishlist">${state.wishlist.includes(p.id)?'♥':'♡'} Wishlist</button></div><p id="laptopCartStatus" aria-live="polite"></p>
   </section>
  </div>
  ${typeof productRecommendationsHtml==='function'?productRecommendationsHtml(p):''}
  ${typeof productReviewsHtml==='function'?productReviewsHtml(p):''}
 </main>`);
}
function mobilePhoneCard(p){
 const wished=state.wishlist.includes(p.id);
 const demo=p.demo;
 return `<div class="mobile-phone-card-inner"><button class="mobile-phone-wish ${wished?'active':''}" data-wish="${p.id}" aria-label="${wished?'Remove from':'Add to'} wishlist">${wished?'♥':'♡'}</button><a href="#/product/${encodeURIComponent(p.id)}" class="mobile-phone-image"><img src="${p.image}" alt="Illustrative smartphone image for the demo ${escapeHtml(p.name)} listing"></a><div class="mobile-phone-info"><small>${escapeHtml(p.brand)}</small><h3>${escapeHtml(p.name)}</h3><p class="mobile-phone-specs">Specifications: RAM, storage, display, camera and battery are not verified (demo).</p><div class="mobile-phone-rating">${p.rating?`★ ${p.rating}`:'No verified rating or review count'}</div><div class="mobile-phone-price"><strong>${demo?'Demo price ':''}₹${p.price.toLocaleString('en-IN')}</strong><s>${demo?'Demo MRP ':''}₹${p.old.toLocaleString('en-IN')}</s><em>${escapeHtml(p.discount)}</em></div>${demo?'<p class="mobile-demo-note">Sample/demo product. Pricing and availability are not verified.</p>':''}<div class="mobile-phone-actions"><button data-add="${p.id}">Add to Cart</button><a href="#/product/${encodeURIComponent(p.id)}">View Details</a></div></div></div>`;
}
function appliancesCatalog(){
 return `<main class="appliance-category"><section class="appliance-hero"><div><small>ShopKart Appliances</small><h1>Upgrade Every Room</h1><p>Premium TVs, cooling, laundry and kitchen essentials.</p></div></section></main>`;
}
function trendCard(p){
 const wished=state.wishlist.includes(p.id);
 return `<article class="trend-card" data-trend-view="${p.id}">
  <button class="trend-heart ${wished?'active':''}" data-trend-wish="${p.id}" aria-label="Wishlist">${wished?'♥':'♡'}</button>
  <img src="${p.image}" alt="${escapeHtml(p.name)}">
  <strong>${p.discount}</strong>
  <h3>${escapeHtml(p.name)}</h3>
  <div class="trend-price">₹${p.price.toLocaleString('en-IN')} <s>₹${p.old.toLocaleString('en-IN')}</s></div>
  <button class="trend-add" data-trend-add="${p.id}">Add to Cart</button>
 </article>`;
}
function trendSection(id,title,items,theme){
 return `<section class="trend-section ${theme}" id="${id}"><h2>${title}</h2><div class="trend-strip-wrap"><div class="trend-strip">${items.map(trendCard).join('')}</div><button class="trend-next" data-trend-next="${id}" aria-label="Scroll ${title}">›</button></div></section>`;
}
function openTrendModal(id){
 const p=getCatalogProduct(id);if(!p)return;
 document.querySelector('.trend-modal-backdrop')?.remove();
 const name=p.name||p.title,discount=p.discount||p.off||'',old=p.old,desc=p.desc||'Premium curated festive wear.',image=p.image||(p.img?`https://images.unsplash.com/${p.img}?auto=format&fit=crop&w=600&h=750&q=92`:'');
 document.body.insertAdjacentHTML('beforeend',`<div class="trend-modal-backdrop open"><div class="trend-modal"><button class="trend-modal-close" aria-label="Close">×</button><div class="trend-modal-image"><img src="${image}" alt="${escapeHtml(name)}"></div><div class="trend-modal-info"><h2>${escapeHtml(name)}</h2><p class="muted">${escapeHtml(p.brand)} · ★ ${p.rating}</p><div class="trend-modal-price">₹${typeof p.price==='number'?p.price.toLocaleString('en-IN'):p.price} <s>₹${typeof old==='number'?old.toLocaleString('en-IN'):old}</s> <em>${discount}</em></div><p>${escapeHtml(desc)}</p><label>Size<select><option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option></select></label><div class="trend-modal-actions"><button class="primary" data-modal-add="${p.id}">Add to Cart</button><button class="trend-buy" data-modal-buy="${p.id}">Buy Now</button></div></div></div></div>`);
 $('.trend-modal-close').onclick=()=>$('.trend-modal-backdrop').remove();
 $('[data-modal-add]').onclick=e=>{addCart(e.currentTarget.dataset.modalAdd);$('.trend-modal-backdrop')?.remove()};
 $('[data-modal-buy]').onclick=e=>{addCart(e.currentTarget.dataset.modalBuy);$('.trend-modal-backdrop')?.remove();go('/checkout')};
}
function openSaleModal(id){
 const p=getCatalogProduct(id);if(!p)return;
 openTrendModal(id);
}
function referenceCategory(key,title,list){
 const fashion=key==='fashion';
 const beauty=key==='beauty';
 const electronics=key==='electronics'||key==='mobiles';
 const banners=fashion?
 [['https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=85','Servin’ Hot Deals','60–90% OFF'],['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85','Swag on the move','Min. 75% Off'],['https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85','Women’s analog watches','Shop now']]:
 beauty?
 [['https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85','The Global Luxe Store','Explore now'],['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85','Beauty offers','Up to 80% Off'],['https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=85','Glam essentials','Watch & shop']]:
 electronics?
 [['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85','Galaxy Book4','From ₹54,490'],['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85','Top-rated earphones','From ₹1,399'],['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85','Bikes & scooters','From ₹39,999']]:
 [['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85',title,'Top deals'],['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85','Popular picks','Best prices'],['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85','Daily essentials','Shop now']];
 const tiles=fashion?['Wedding store','Jackets','Shirts & tees','Sports shoes','Watches','Jewellery','Sarees','Jeans','Dresses','Kurta sets','Winter store','Casual shoes']:
 beauty?['Makeup','Skincare','Fragrance','Hair care','Bath & body','Beauty tools','Lipsticks','Face creams','Perfumes','Men’s grooming','Combos','New arrivals']:
 electronics?['Software & Games','Earphones','2 Wheelers','Grooming','Mobile covers','Storage','Chargers','Gaming','Healthcare','Printers','Laptops','Accessories']:
 ['Popular','Top rated','New arrivals','Best sellers','Deals','Combos','Premium','Budget','Brands','Accessories','Today’s deals','More'];
 const tileImages=['photo-1523275335684-37898b6baf30','photo-1505740420928-5e560c06d30e','photo-1496181133206-80ce9b88a853','photo-1526170375885-4d8ecf77b99f','photo-1556228578-8c89e6adf883','photo-1542291026-7eec264c27ff'];
 return `<main class="category-main${fashion?' fashion-page':''}"><div class="category-container">
 ${electronics||key==='foryou'?`<section class="category-promos">${banners.map((b,i)=>`<a class="category-promo ${i?'':'featured'}" href="${key==='electronics'&&b[1]==='Galaxy Book4'?'#/category/laptops':'#/category/'+key}"><img src="${b[0]}" alt="${b[1]}"><div><h2>${b[1]}</h2><b>${b[2]}</b></div></a>`).join('')}</section>`:`<section class="category-banners">${banners.map((b,i)=>`<a class="category-banner" href="${fashion?['#/category/fashion','#/fashion/women-handbags','#/fashion/women-watches'][i]:'#/category/'+key}"><img src="${b[0]}" alt="${b[1]}"><div><h2>${b[1]}</h2><b>${b[2]}</b></div></a>`).join('')}</section>`}
 ${fashion&&typeof fashionExperienceHtml==='function'?fashionExperienceHtml():''}
 ${electronics?`<section class="category-tiles laptop-category-shortcut" aria-label="Electronics categories"><a href="#/category/laptops"><img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=500&h=350&q=85" alt="Laptop"><span>Laptops</span></a></section>`:fashion?'':key==='beauty'?'':`<section class="category-tiles">${tiles.map((t,i)=>`<a href="#/category/${key}"><img src="https://images.unsplash.com/${tileImages[i%tileImages.length]}?auto=format&fit=crop&w=280&h=220&q=92&sat=-12&con=8&sharp=20" alt="${t}"><span>${t}</span></a>`).join('')}</section>`}
 ${(key==='beauty'||key==='fashion')?'':`<section class="category-results"><div class="category-section-head"><h2>${escapeHtml(title)} top picks</h2></div><div class="product-grid">${(list.length?list:products.slice(0,8)).map(productCard).join('')}</div></section>`}
 </div></main>`;
}
function fashionCategoryGrid(){
 const row1=['Wedding store','Jackets','Shirts & tees','Sports shoes','Watches','Jewellery','Sarees','Jeans & trousers','Dresses','Kurtis'];
 const row2=['Winter store','Kurta sets','Jackets','Casual shoes','Trolley bags','Backpacks','Kurta pajama',"Kids' clothing",'Suits & blazers','Women shoes'];
 const images=['photo-1529139574466-a303027c1d8b','photo-1551028719-00167b16eac5','photo-1607345366928-199ea26cfe3e','photo-1542291026-7eec264c27ff','photo-1523275335684-37898b6baf30','photo-1599643478518-a784e5dc4c8f','photo-1610030469983-98e550d6193c','photo-1542272604-787c3835535d','photo-1595777457583-95e059d581b8','photo-1591238372338-22d30c883a86'];
 const current=route().startsWith('/fashion/')?decodeURIComponent(route().slice('/fashion/'.length)): '';
 const card=(name,i)=>{const slug=name.toLowerCase().replaceAll(' ','-').replaceAll('&','and').replaceAll("'","");return `<a class="fashion-grid-card${current===slug?' active':''}" href="#/fashion/${encodeURIComponent(slug)}" title="${escapeHtml(name)}" ${current===slug?'aria-current="page"':''}><div><img src="https://images.unsplash.com/${images[i%images.length]}?auto=format&fit=crop&w=260&h=220&q=92&sat=-12&con=8&sharp=20" alt="${escapeHtml(name)}"></div><span>${escapeHtml(name)}</span></a>`};
 return `<section class="fashion-grid-wrap"><h2>Shopping for others?</h2><div class="fashion-grid-scroll"><div class="fashion-grid-row">${row1.map((x,i)=>card(x,i)).join('')}</div><div class="fashion-grid-row">${row2.map((x,i)=>card(x,i+10)).join('')}</div></div></section>`;
}
function winterPage(){
 const winter=['Sweaters','Jackets','Sweatshirts','Shrugs','Hoodies','Jeans','Blazers','Shawls & Mufflers','Boots','Caps','Gloves','Thermals'];
 const imgs=['photo-1576566588028-4147f3842f27','photo-1551028719-00167b16eac5','photo-1556821840-3a63f95609a7','photo-1544027993-37dbfe43562a','photo-1556821840-3a63f95609a7','photo-1542272604-787c3835535d','photo-1507679799987-c73779587ccf','photo-1543163521-1bf539c55dd2','photo-1542840843-3349799cded6','photo-1521369909029-2afed882baee','photo-1515347619252-60a4bf4fff4f','photo-1576566588028-4147f3842f27'];
 return shell(`<main class="winter-page"><section class="winter-hero"><img src="assets/winter-reference.png" alt="Winter wardrobe"><div><small>GRWM · WINTER WARDROBE</small><h1>WINTER WARDROBE</h1></div></section><section class="winter-cats"><h2>Shop by category</h2><div>${winter.map((x,i)=>`<a href="#/fashion/winter-${encodeURIComponent(x.toLowerCase().replaceAll(' ','-'))}"><img src="https://images.unsplash.com/${imgs[i]}?auto=format&fit=crop&w=240&h=220&q=92&sat=-12&con=8&sharp=20" alt="${x}"><span>${x}</span></a>`).join('')}</div></section><section class="winter-editorial"><img src="assets/winter-reference.png" alt="Winter wardrobe showcase"><div><h2>WINTER WARDROBE</h2><p>Layer up in style</p></div></section></main>`,true);
}
function fashionSubPage(slug){
 const raw=decodeURIComponent(slug||'');
 const name=raw.replaceAll('-',' ').replace(/\band\b/g,'&').replace(/\b\w/g,c=>c.toUpperCase());
 if(name.toLowerCase().includes('winter')) return winterPage();
 if(typeof renderFashionSubsection==='function') return renderFashionSubsection(raw,name);
 return shell(`<main class="fashion-subpage"><section class="fashion-subpage-hero"><h1>${escapeHtml(name)}</h1><p>No products available in this category</p></section></main>`,true);
}
function fashionKurtaProductDetail(p){
 const recommendations=typeof productRecommendationsHtml==='function'?productRecommendationsHtml(p):'';
 const reviews=typeof productReviewsHtml==='function'?productReviewsHtml(p):'';
 return shell(`<main class="fashion-kurta-detail-page" id="fashionKurtaDetail">
  <nav class="fashion-kurta-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="#/category/fashion">Fashion</a><span>›</span><a href="#/fashion/women-kurtas">Women's Kurtas</a><span>›</span><span>${escapeHtml(p.name)}</span></nav>
  <div class="fashion-kurta-layout">
   <section class="fashion-kurta-gallery" aria-label="Product images">
    <button class="fashion-kurta-main-image" id="kurtaZoom" type="button" aria-label="Enlarge product image"><img id="kurtaMainImage" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" fetchpriority="high"></button>
    <div class="fashion-kurta-thumbnails"><button type="button" class="active" data-kurta-image="${escapeHtml(p.image)}" aria-label="Show main product image"><img src="${escapeHtml(p.image)}" alt=""></button></div>
    <p class="fashion-kurta-image-note">Only the supplied product photo is available.</p>
   </section>
   <section class="fashion-kurta-info">
    <p class="feature-eyebrow">WOMEN'S ETHNIC WEAR</p><h1>${escapeHtml(p.name)}</h1>
    <p class="fashion-kurta-rating">No verified product rating is available.</p>
    <div class="fashion-kurta-price"><strong>₹${Number(p.price).toLocaleString('en-IN')}</strong><span>Catalogue selling price</span></div>
    <p class="fashion-kurta-tax">MRP and discount information are not provided. Inclusive of applicable taxes.</p>
    <fieldset class="fashion-kurta-sizes"><legend>Select size <span id="kurtaSelectedSize">Required</span></legend><div>${['XS','S','M','L','XL','XXL'].map(size=>`<button type="button" data-kurta-size="${size}" aria-pressed="false">${size}</button>`).join('')}</div><p id="kurtaSizeError" aria-live="polite"></p></fieldset>
    <details class="fashion-kurta-size-guide"><summary>Size chart</summary><p>Approximate body measurement guidance only; this is not a verified garment chart. Please confirm garment measurements before ordering.</p><div class="fashion-size-chart"><span>XS · 76–81 cm</span><span>S · 81–86 cm</span><span>M · 86–91 cm</span><span>L · 91–97 cm</span><span>XL · 97–102 cm</span><span>XXL · 102–107 cm</span></div></details>
    <label class="fashion-kurta-quantity" for="kurtaQuantity">Quantity<select id="kurtaQuantity">${[1,2,3,4,5].map(count=>`<option value="${count}">${count}</option>`).join('')}</select></label>
    <div class="fashion-kurta-actions"><button type="button" class="primary" id="kurtaAddCart">Add to Cart</button><button type="button" class="secondary" id="kurtaBuyNow">Buy Now</button><button type="button" class="secondary" data-compare="${escapeHtml(p.id)}">Compare</button><button type="button" class="heart" data-wish="${escapeHtml(p.id)}" aria-label="Add to wishlist">${state.wishlist.includes(p.id)?'♥':'♡'}</button></div>
    <form class="fashion-kurta-delivery" id="kurtaDeliveryForm"><label for="kurtaPin">Check delivery PIN code</label><div><input id="kurtaPin" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="6-digit PIN code" required><button type="submit" class="secondary">Check</button></div><p id="kurtaDeliveryStatus" aria-live="polite">Demo validation checks PIN format only; delivery service is not connected.</p></form>
    <div class="fashion-kurta-accordions">
     <details open><summary>Product Description</summary><p>${escapeHtml(p.desc)} Brand, fabric composition, and garment measurements are not specified in the catalogue.</p></details>
     <details><summary>Material &amp; Care</summary><p>Material and care instructions have not been provided. Check the garment label before washing.</p></details>
     <details><summary>Specifications</summary><p>Colour: purple (visual description). Set: kurta with matching bottoms, as pictured. Other specifications are not provided.</p></details>
     <details><summary>Size &amp; Fit</summary><p>Select one of XS, S, M, L, XL or XXL. The size guide is approximate body-measurement guidance and is not SKU-verified.</p></details>
     <details><summary>Seller Information</summary><p>Seller details are not available for this catalogue item.</p></details>
     <details><summary>Return &amp; Exchange Policy</summary><p>Product-specific return and exchange terms are not available in this demo. Confirm the current policy before placing an order.</p></details>
    </div>
   </section>
  </div>
  ${recommendations}
  ${reviews}
  <div class="fashion-image-modal" id="kurtaImageModal" role="dialog" aria-modal="true" aria-label="Enlarged product image" aria-hidden="true" hidden><button type="button" id="kurtaImageClose" aria-label="Close enlarged image">×</button><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"></div>
 </main>`,true);
}
function productDetail(id){
 const p=getCatalogProduct(id);
 if(!p)return shell(`<main class="container"><div class="empty"><h1>Product unavailable</h1><p>This product is no longer available in the ShopKart catalogue.</p><a class="primary" href="#/">Continue Shopping</a></div></main>`);
 if(typeof noteRecent==='function') noteRecent(id);
 if(p.id==='fashion-w-kurtas') return fashionKurtaProductDetail(p);
 if(p.id==='laptop-galaxy-book4-demo') return laptopProductDetail(p);
 if(['beauty-makeup-box-demo','grocery-essentials-combo-demo','auto-accessories-combo-demo','sports-fitness-combo-demo'].includes(p.id)) return premiumCategoryProductDetail(p);
 const specifications=Array.isArray(p.specs)?`<div class="detail-specs"><h3>Specifications</h3><ul>${p.specs.map(spec=>`<li>${escapeHtml(spec)}</li>`).join('')}</ul></div>`:p.demo?'<p><b>Specifications:</b> RAM, storage, display, camera and battery details are not verified (demo).</p>':'';
 const demoNotice=p.demo?`Sample/demo listing only. ${p.specs?'Product specifications are user-supplied sample data and unverified. ':''}Pricing, ratings and availability are not verified.`:'Bank offers and Pay Later are not connected. The price above is the catalogue price.';
 const categorySlug=p.category?encodeURIComponent(p.category):'';
 const breadcrumb=`<nav class="premium-category-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span>${p.category?`<a href="#/category/${categorySlug}">${escapeHtml(p.category)}</a><span>›</span>`:''}<span aria-current="page">${escapeHtml(p.name)}</span></nav>`;
 return shell(`<main class="container product-detail-page">${breadcrumb}<div class="detail-layout"><img src="${p.image}" alt="${p.demo?'Illustrative image for demo listing: ':''}${escapeHtml(p.name)}"><div><h1>${escapeHtml(p.name)}</h1><div class="muted">${escapeHtml(p.brand||'ShopKart')} · ${p.rating?`★ ${p.rating} ratings`:'No verified rating or review count'}</div><h2>${p.demo?'Demo price ':''}₹${Number(p.price).toLocaleString('en-IN')} ${p.old?`<small class="muted"><s>${p.demo?'Demo MRP ':''}₹${Number(p.old).toLocaleString('en-IN')}</s></small>`:''}</h2><div class="discount">${escapeHtml(p.discount||p.off||'')}</div><h3>Offers</h3><p class="demo-note">${demoNotice}</p><p>${escapeHtml(p.desc||'Product description is not provided in the catalogue.')}</p>${specifications}<label class="premium-detail-quantity" for="detailQuantity">Quantity <select id="detailQuantity">${[1,2,3,4,5].map(n=>`<option value="${n}">${n}</option>`).join('')}</select></label><form class="premium-delivery-form" id="detailPinForm"><label for="detailPin">Check delivery PIN code</label><div><input id="detailPin" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="6-digit PIN code" required><button type="submit">Check</button></div><p id="detailPinStatus" aria-live="polite">Delivering to ${escapeHtml(state.location)}. Enter a 6-digit PIN to check.</p></form><div class="detail-specs"><h3>Return &amp; Warranty</h3><p>${p.demo?'Return and warranty terms are not provided for demo listings.':'7-day replacement policy. Manufacturer warranty applies where stated.'}</p></div><div class="card-actions detail-actions"><button class="primary" data-add="${p.id}">Add to Cart</button><button type="button" class="compare-btn" data-compare="${p.id}">Compare</button><button class="secondary" data-buy="${p.id}">Buy Now</button><button class="heart" data-wish="${p.id}" aria-label="Wishlist">${state.wishlist.includes(p.id)?'♥':'♡'}</button></div>${typeof priceAlertBlock==='function'?priceAlertBlock(p):''}</div></div>${typeof productRecommendationsHtml==='function'?productRecommendationsHtml(p):''}${typeof productReviewsHtml==='function'?productReviewsHtml(p):''}</main>`);
}
function premiumCategoryProductDetail(p){
 const categoryPath=p.category==='food'?'food':p.category==='auto accessories'?'auto%20accessories':p.category;
 const categoryTitle=p.category==='beauty'?'Beauty & Personal Care':p.category==='food'?'Food & Grocery':p.category==='auto accessories'?'Auto Accessories':'Sports & Fitness';
 const included=Array.isArray(p.included)?`<ul>${p.included.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul>`:'';
 return shell(`<main class="container premium-product-detail" id="premiumProductDetail" data-product-id="${escapeHtml(p.id)}">
  <nav class="premium-category-breadcrumb" aria-label="Breadcrumb"><a href="#/">Home</a><span>›</span><a href="#/category/${categoryPath}">${categoryTitle}</a><span>›</span><span aria-current="page">${escapeHtml(p.name)}</span></nav>
  <div class="premium-detail-layout">
   <section class="premium-detail-gallery" aria-label="Product image"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="1000" height="900"><p>Illustrative demo product image.</p></section>
   <section class="premium-detail-info">
    <p class="premium-demo-badge">DEMO PRODUCT · DETAILS UNVERIFIED</p><h1>${escapeHtml(p.name)}</h1><p class="premium-product-rating">No verified rating or review count</p>
    <div class="premium-detail-price"><small>Demo price · not a verified offer</small><strong>₹${Number(p.price).toLocaleString('en-IN')}</strong></div>
    <p>${escapeHtml(p.desc)}</p>${included?`<div class="premium-detail-specs"><h2>Combo contents</h2>${included}</div>`:''}
    <label class="premium-detail-quantity" for="premiumQuantity">Quantity<select id="premiumQuantity">${[1,2,3,4,5].map(count=>`<option value="${count}">${count}</option>`).join('')}</select></label>
    <div class="premium-detail-actions"><button type="button" id="premiumAddCart">Add to Cart</button><button type="button" id="premiumBuyNow">Buy Now</button><button type="button" data-compare="${escapeHtml(p.id)}">Compare</button><button type="button" data-wish="${escapeHtml(p.id)}">${state.wishlist.includes(p.id)?'♥':'♡'} Wishlist</button></div>
    <form class="premium-delivery-form" id="premiumDeliveryForm"><label for="premiumPin">Check delivery PIN code</label><div><input id="premiumPin" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="6-digit PIN code" required><button type="submit">Check</button></div><p id="premiumDeliveryStatus" aria-live="polite">Demo validation checks PIN format only; delivery service is not connected.</p></form>
    <section class="premium-detail-specs"><h2>Product information</h2><p>Specifications and included product details have not been independently verified.</p><p>Return, warranty, availability and delivery terms are not provided in this demo.</p></section>
    <p id="premiumCartStatus" aria-live="polite"></p>
   </section>
  </div>
 </main>`);
}
function bindFashionKurtaDetail(){
 const page=$('#fashionKurtaDetail');
 if(!page)return;
 let selectedSize='';
 const sizeButtons=page.querySelectorAll('[data-kurta-size]');
 const addSelected=(buyNow)=>{
  const error=$('#kurtaSizeError');
  if(!selectedSize){error.textContent='Please select a size before continuing.';sizeButtons[0]?.focus();return}
  const quantity=Number($('#kurtaQuantity').value);
  if(!Number.isInteger(quantity)||quantity<1||quantity>5){error.textContent='Choose a quantity from 1 to 5.';return}
  error.textContent='';
  addCart('fashion-w-kurtas',selectedSize,quantity);
  if(buyNow)go('/checkout');
 };
 sizeButtons.forEach(button=>button.addEventListener('click',()=>{
  selectedSize=button.dataset.kurtaSize;
  sizeButtons.forEach(item=>{item.classList.toggle('selected',item===button);item.setAttribute('aria-pressed',String(item===button))});
  $('#kurtaSelectedSize').textContent=selectedSize;
  $('#kurtaSizeError').textContent='';
 }));
 $('#kurtaAddCart')?.addEventListener('click',()=>addSelected(false));
 $('#kurtaBuyNow')?.addEventListener('click',()=>addSelected(true));
 const modal=$('#kurtaImageModal'),zoom=$('#kurtaZoom'),close=$('#kurtaImageClose');
 const closeImage=()=>{modal.hidden=true;modal.setAttribute('aria-hidden','true');zoom.focus()};
 zoom?.addEventListener('click',()=>{modal.hidden=false;modal.setAttribute('aria-hidden','false');close.focus()});
 close?.addEventListener('click',closeImage);
 modal?.addEventListener('click',event=>{if(event.target===modal)closeImage()});
 modal?.addEventListener('keydown',event=>{if(event.key==='Escape'&&!modal.hidden)closeImage()});
 page.querySelectorAll('[data-kurta-image]').forEach(button=>button.addEventListener('click',()=>{
  $('#kurtaMainImage').src=button.dataset.kurtaImage;
  page.querySelectorAll('[data-kurta-image]').forEach(item=>item.classList.toggle('active',item===button));
 }));
 $('#kurtaDeliveryForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const pin=$('#kurtaPin').value.trim();
  const status=$('#kurtaDeliveryStatus');
  status.textContent=/^\d{6}$/.test(pin)
   ?'PIN format looks valid. Live delivery availability is not connected.'
   :'Enter a valid 6-digit PIN code.';
 });
}
function bindLaptopDetail(){
 const page=$('.laptop-detail-page');
 if(!page)return;
 const addSelected=(buyNow)=>{
  const quantity=Number($('#laptopQuantity')?.value);
  const status=$('#laptopCartStatus');
  if(!Number.isInteger(quantity)||quantity<1||quantity>5){if(status)status.textContent='Choose a quantity from 1 to 5.';return}
  addCart('laptop-galaxy-book4-demo','',quantity);
  if(buyNow)go('/checkout');
 };
 $('#laptopAddCart')?.addEventListener('click',()=>addSelected(false));
 $('#laptopBuyNow')?.addEventListener('click',()=>addSelected(true));
 $('#laptopDeliveryForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const pin=$('#laptopPin').value.trim();
  $('#laptopDeliveryStatus').textContent=/^\d{6}$/.test(pin)
   ?'PIN format looks valid. Live delivery availability is not connected.'
   :'Enter a valid 6-digit PIN code.';
 });
}
function bindPremiumCategoryDetail(){
 const page=$('#premiumProductDetail');
 if(!page)return;
 const addSelected=(buyNow)=>{
  const quantity=Number($('#premiumQuantity')?.value);
  const status=$('#premiumCartStatus');
  if(!Number.isInteger(quantity)||quantity<1||quantity>5){if(status)status.textContent='Choose a quantity from 1 to 5.';return}
  addCart(page.dataset.productId,'',quantity);
  if(buyNow)go('/checkout');
 };
 $('#premiumAddCart')?.addEventListener('click',()=>addSelected(false));
 $('#premiumBuyNow')?.addEventListener('click',()=>addSelected(true));
 $('#premiumDeliveryForm')?.addEventListener('submit',event=>{
  event.preventDefault();
  const pin=$('#premiumPin').value.trim();
  $('#premiumDeliveryStatus').textContent=/^\d{6}$/.test(pin)
   ?'PIN format looks valid. Live delivery availability is not connected.'
   :'Enter a valid 6-digit PIN code.';
 });
}
function login(){
 const gate=sessionStorage.getItem('sk-login-return');
 return shell(`<main class="login-page">${gate?'<div class="login-gate">Please log in first to continue. <b>Use the Login form below</b> <span>↑</span></div>':''}<div class="login-card" id="authPanel">
 <section class="login-info"><h1>Login</h1><p>Login to access your orders, exclusive offers, rewards and recommendations.</p><div class="login-illustration" aria-hidden="true"><div class="laptop"><span></span></div><div class="bag">♥</div><div class="box"></div></div></section>
 <section class="login-form"><h2>Log in for the best experience</h2><label class="login-field-label" for="authValue">Enter your phone number or email</label>
 <div class="phone-row" id="phoneRow"><input id="authValue" type="tel" inputmode="numeric" autocomplete="tel" maxlength="10" placeholder="Phone Number"></div>
 <button type="button" class="email-mode" id="emailMode">Use Email-ID</button>
 <p class="login-error" id="authMsg" aria-live="polite"></p>
 <p class="terms">By continuing, you confirm that you are above 18 years of age and agree to ShopKart's <a href="#/terms-of-use">Terms of Use</a> and <a href="#/privacy">Privacy Policy</a>.</p>
 <button class="primary login-continue" id="authContinue" type="button" disabled>Continue</button>
 </section></div></main>`,false)
}
function cartPage(){
 if(!state.cart.length)return shell(`<main class="container"><div class="empty"><div style="font-size:70px">🛒</div><h1>Missing Cart Items?</h1><p>Your cart is empty.</p><a class="primary" href="#/login">Login</a> <a class="secondary" href="#/">Continue Shopping</a></div></main>`);
 let subtotal=0;const items=state.cart.map((x,index)=>{const p=getCatalogProduct(x.id);if(!p)return '';const name=p.name||p.title;subtotal+=p.price*x.qty;return `<article class="cart-item"><a class="cart-item-image" href="#/product/${p.id}"><img src="${p.image||('https://images.unsplash.com/'+p.img+'?auto=format&fit=crop&w=160&h=160&q=85')}" alt="${escapeHtml(name)}"></a><div class="cart-item-info"><h2><a href="#/product/${p.id}">${escapeHtml(name)}</a></h2>${p.brand?`<div class="muted">${escapeHtml(p.brand)}</div>`:''}${x.size?`<div class="muted cart-item-size">Size: ${escapeHtml(x.size)}</div>`:''}${p.offerLabel?`<div class="cart-item-offer"><b>${escapeHtml(p.offerLabel)}</b><span>${escapeHtml(p.offerDetails)}</span></div>`:''}<div class="price">${p.priceLabel?`Demo · ${escapeHtml(p.priceLabel)}`:`₹${Number(p.price).toLocaleString('en-IN')}`}</div>${p.priceLabel?'<small class="catalog-demo-note">Promotional starting price only; exact SKU price is not verified.</small>':''}${p.discount||p.off?`<div class="discount">${escapeHtml(p.discount||p.off)}</div>`:''}<div class="cart-item-actions"><button type="button" data-save="${p.id}" data-cart-index="${index}">Save for Later</button><button type="button" data-remove="${p.id}" data-cart-index="${index}">Remove</button></div></div><div class="cart-item-controls"><span>${p.offerLabel?'BOGO sets':'Quantity'}</span><div class="qty"><button type="button" aria-label="Decrease ${escapeHtml(name)} quantity" data-dec="${p.id}" data-cart-index="${index}">−</button><span>${x.qty}</span><button type="button" aria-label="Increase ${escapeHtml(name)} quantity" data-inc="${p.id}" data-cart-index="${index}">+</button></div></div></article>`}).join('');
 const delivery=subtotal>=999||subtotal===0?0:99;
 return shell(`<main class="container cart-page-container"><header class="cart-page-heading"><h1>Your Cart</h1></header><div class="cart-layout"><section class="cart-products" aria-label="Cart products">${items}</section><aside class="summary"><h2>Price Details</h2><p><span>Subtotal</span><b>₹${subtotal.toLocaleString('en-IN')}</b></p><p><span>Delivery</span><b>${delivery?'₹'+delivery:'FREE'}</b></p><hr><p class="cart-total"><span>Total</span><b>₹${(subtotal+delivery).toLocaleString('en-IN')}</b></p><button class="primary cart-checkout" id="cartCheckout">Checkout</button></aside></div></main>`);
}
function checkout(){
 if(!state.cart.length)return shell(`<main class="container"><div class="empty"><h2>Your cart is empty. Please add products before checkout.</h2><a class="primary" href="#/">Continue Shopping</a></div></main>`);
 const subtotal=state.cart.reduce((n,x)=>n+(getCatalogProduct(x.id)?.price||0)*x.qty,0),delivery=subtotal>=999?0:99,total=subtotal+delivery;
 const items=state.cart.map(x=>{const p=getCatalogProduct(x.id);return p?`<div class="checkout-item"><img src="${p.image||('https://images.unsplash.com/'+p.img+'?auto=format&fit=crop&w=100&h=100&q=85')}" alt=""><div><b>${escapeHtml(p.name||p.title)}</b><small>${x.size?`Size: ${escapeHtml(x.size)} · `:''}${p.offerLabel?'BOGO sets: ':'Qty: '}${x.qty}</small>${p.offerLabel?`<small class="cart-item-offer">${escapeHtml(p.offerLabel)} · ${escapeHtml(p.offerDetails)}</small>`:''}</div><strong>₹${(p.price*x.qty).toLocaleString('en-IN')}</strong></div>`:''}).join('');
 return shell(`<main class="container checkout"><h1>Checkout</h1><section class="step"><h3>1. Login / Account</h3><label><input type="radio" name="checkoutLogin" checked> Continue as Guest (demo)</label><br><a href="#/login">Login / Sign Up</a></section><section class="step"><h3>2. Delivery Address</h3><form id="addressForm" class="checkout-address"><input name="fullName" placeholder="Full Name" required><input name="mobile" placeholder="Mobile Number" required><input name="pin" placeholder="PIN Code" required><input name="house" placeholder="House Number / Street" required><input name="locality" placeholder="Locality" required><input name="city" placeholder="City" required><input name="state" placeholder="State" required><button type="submit" class="secondary">Save Address</button></form></section><section class="step"><h3>3. Order Summary</h3>${items}<p>Delivery <b style="float:right">${delivery?'₹'+delivery:'FREE'}</b></p><h3>Total <b style="float:right">₹${total.toLocaleString('en-IN')}</b></h3></section><section class="step"><h3>4. Payment</h3><label><input type="radio" name="pay" value="UPI" checked> UPI</label> <label><input type="radio" name="pay" value="Credit Card"> Credit Card</label> <label><input type="radio" name="pay" value="Debit Card"> Debit Card</label> <label><input type="radio" name="pay" value="Net Banking"> Net Banking</label> <label><input type="radio" name="pay" value="COD"> Cash on Delivery (demo)</label><p class="notice">Demo checkout only. No real payment is processed.</p><button class="primary" id="checkoutPlace" type="button">Place Order</button></section></main>`);
}
const travelDestinationData=[
 {slug:'bali',name:'Bali',country:'Indonesia',image:'photo-1537996194471-e657df975ab4',intro:'A tropical Indonesian island known for temple landscapes, creative towns and surf-lined beaches.',bestTime:'April to October is generally drier; seasonal guidance only.',currency:'Indonesian rupiah (IDR)',transport:'Licensed taxis, ride-hailing where available, and pre-arranged local drivers. Journey times vary by traffic.',weather:'Tropical conditions with wetter and drier seasons. Check a current local forecast before travelling.',visa:'Entry rules depend on your passport and travel dates. Confirm current requirements with an official Indonesian immigration source.',tip:'Dress respectfully at temples and check local opening hours and access rules.',hotels:[
  {name:'Ubud Garden Retreat',location:'Ubud',facilities:['Pool','Breakfast','Wi-Fi'],room:'Garden-view room',price:8500,image:'photo-1530789253388-582c481c54b0',detail:'A demo stay concept near Ubud’s arts and cultural district.'},
  {name:'Seminyak Coast House',location:'Seminyak',facilities:['Beach access','Restaurant','Wi-Fi'],room:'Deluxe room',price:11200,image:'photo-1571896349842-33c89424de2d',detail:'A demo coastal stay concept for beach and dining access.'}
 ],packages:[
  {id:'bali-3',duration:'3 Days / 2 Nights',name:'Bali Temple & Ubud Escape',stay:'Two nights in a demo garden-view stay in Ubud.',activities:['Ubud town visit','Temple and rice-terrace sightseeing'],price:28999,image:'photo-1518548419970-58e3b4079ab2'},
  {id:'bali-5',duration:'5 Days / 4 Nights',name:'Bali Culture & Coast',stay:'Four nights split between Ubud and Seminyak (demo itinerary).',activities:['Ubud cultural walk','Coastal sunset stop','Local food experience'],price:46999,image:'photo-1537996194471-e657df975ab4'},
  {id:'bali-7',duration:'7 Days / 6 Nights',name:'Bali Island Discovery',stay:'Six nights in demo city and coast accommodation.',activities:['Temple visits','Rice terrace sightseeing','Beach day','Craft and food experiences'],price:68999,image:'photo-1518548419970-58e3b4079ab2'}
 ],attractions:[
  {name:'Ubud Rice Terraces',image:'photo-1518548419970-58e3b4079ab2',description:'Terraced landscapes and village scenery around Ubud; access and local fees can vary.'},
  {name:'Tanah Lot',image:'photo-1537996194471-e657df975ab4',description:'A coastal temple setting known for ocean views; check tide and access conditions.'},
  {name:'Ubud Art & Market District',image:'photo-1530789253388-582c481c54b0',description:'A popular area for local crafts, galleries, cafes and cultural experiences.'}
 ],things:['Sightseeing: explore Ubud and coastal viewpoints.','Adventure: look for guided hikes, surf lessons or snorkelling with local operators.','Shopping: browse craft markets and locally made goods.','Food: try regional dishes and book a cooking experience.']},
 {slug:'maldives',name:'Maldives',country:'Maldives',image:'photo-1514282401047-d79a71a590e8',intro:'An Indian Ocean archipelago of coral islands, lagoon scenery and marine-life experiences.',bestTime:'November to April is commonly the drier period; seasonal guidance only.',currency:'Maldivian rufiyaa (MVR); some resorts may quote in other currencies.',transport:'Transfers may use speedboats or seaplanes and depend on the island and resort. Confirm arrangements before travel.',weather:'Tropical island climate with seasonal rain. Check a current forecast and transfer conditions.',visa:'Entry rules depend on passport and itinerary. Confirm current requirements with official Maldives immigration guidance.',tip:'Confirm island transfers, baggage limits and resort inclusions directly before booking.',hotels:[
  {name:'Lagoon View Island Stay',location:'North Malé Atoll',facilities:['Lagoon access','Dining','Wi-Fi'],room:'Waterfront villa',price:24500,image:'photo-1519046904884-53103b34b206',detail:'A demo island-resort concept; transfers and inclusions are not confirmed.'},
  {name:'Coral Garden Retreat',location:'South Malé Atoll',facilities:['Pool','Snorkelling desk','Restaurant'],room:'Island room',price:19800,image:'photo-1571896349842-33c89424de2d',detail:'A demo island stay concept near reef and lagoon excursions.'}
 ],packages:[
  {id:'maldives-3',duration:'3 Days / 2 Nights',name:'Maldives Lagoon Break',stay:'Two nights in a demo island room; transfers excluded from this estimate.',activities:['Lagoon time','Optional guided snorkelling'],price:42999,image:'photo-1519046904884-53103b34b206'},
  {id:'maldives-5',duration:'5 Days / 4 Nights',name:'Maldives Reef & Relax',stay:'Four nights in a demo island stay; verify board and transfer plans.',activities:['Reef introduction','Island leisure day','Sunset cruise concept'],price:76999,image:'photo-1514282401047-d79a71a590e8'},
  {id:'maldives-7',duration:'7 Days / 6 Nights',name:'Maldives Island Escape',stay:'Six nights in demo island accommodation; no live inventory is connected.',activities:['Snorkelling options','Local island visit','Lagoon and beach time'],price:108999,image:'photo-1519046904884-53103b34b206'}
 ],attractions:[
  {name:'Malé',image:'photo-1500375592092-40eb2168fd21',description:'The compact capital offers local markets, waterfront walks and cultural stops.'},
  {name:'North Malé Atoll',image:'photo-1514282401047-d79a71a590e8',description:'An atoll region with island and marine excursions; access depends on your stay.'},
  {name:'Baa Atoll Biosphere Reserve',image:'photo-1519046904884-53103b34b206',description:'A protected marine area recognised for reef ecosystems; seasonal sightings are not guaranteed.'}
 ],things:['Sightseeing: visit Malé or arrange a locally operated island excursion.','Adventure: choose guided snorkelling or diving suited to your experience.','Shopping: browse local crafts and island-made souvenirs.','Food: sample Maldivian seafood and local cafés; check resort meal plans.']},
 {slug:'dubai',name:'Dubai',country:'United Arab Emirates',image:'photo-1512453979798-5ea266f8880c',intro:'A UAE city destination combining contemporary architecture, historic creek districts and desert landscapes.',bestTime:'November to March is usually more comfortable outdoors; seasonal guidance only.',currency:'UAE dirham (AED). Check current exchange rates before travel.',transport:'Metro, tram, public buses, taxis and ride-hailing serve different areas.',weather:'Hot desert climate; outdoor conditions vary by season. Review a current forecast and heat guidance.',visa:'Visa and transit rules depend on nationality and itinerary. Check official UAE government guidance before departure.',tip:'Plan outdoor activities around seasonal heat and check local customs and site rules.',hotels:[
  {name:'Downtown Skyline Hotel',location:'Downtown Dubai',facilities:['Pool','Metro access','Wi-Fi'],room:'City-view room',price:13900,image:'photo-1518684079-3c830dcef090',detail:'A demo city-hotel concept near central attractions and transit.'},
  {name:'Marina Promenade Stay',location:'Dubai Marina',facilities:['Marina views','Restaurant','Gym'],room:'Deluxe room',price:12100,image:'photo-1542314831-068cd1dbfeeb',detail:'A demo waterfront stay concept in the Marina district.'}
 ],packages:[
  {id:'dubai-3',duration:'3 Days / 2 Nights',name:'Dubai City Highlights',stay:'Two nights in a demo Downtown hotel concept.',activities:['Downtown sightseeing','Creek district walk'],price:32999,image:'photo-1512453979798-5ea266f8880c'},
  {id:'dubai-5',duration:'5 Days / 4 Nights',name:'Dubai City & Desert',stay:'Four nights in demo city accommodation.',activities:['Museum or heritage visit','Desert excursion concept','Marina evening'],price:54999,image:'photo-1518684079-3c830dcef090'},
  {id:'dubai-7',duration:'7 Days / 6 Nights',name:'Dubai Extended Discovery',stay:'Six nights in demo city accommodation; availability unverified.',activities:['Downtown landmarks','Creek and souk visit','Desert activity option','Beach and Marina time'],price:78999,image:'photo-1542314831-068cd1dbfeeb'}
 ],attractions:[
  {name:'Burj Khalifa & Downtown',image:'photo-1512453979798-5ea266f8880c',description:'A prominent skyline district with timed attractions; ticket availability is not checked here.'},
  {name:'Al Fahidi Historical Neighbourhood',image:'photo-1518684079-3c830dcef090',description:'A heritage area with museums, lanes and cultural spaces; check current opening schedules.'},
  {name:'Dubai Marina',image:'photo-1542314831-068cd1dbfeeb',description:'A waterfront district for promenades, dining and boat-tour options.'}
 ],things:['Sightseeing: visit Downtown landmarks and heritage neighbourhoods.','Adventure: consider a licensed desert tour or water activities.','Shopping: explore souks, malls and local markets.','Food: sample Emirati dishes alongside the city’s international dining.']},
 {slug:'singapore',name:'Singapore',country:'Singapore',image:'photo-1525625293386-3f8f99389edd',intro:'A compact city-state known for gardens, diverse neighbourhoods, food centres and efficient public transport.',bestTime:'Year-round travel is common; rainfall and humidity can occur in every season.',currency:'Singapore dollar (SGD). Check current exchange rates before travel.',transport:'MRT rail, public buses, taxis and ride-hailing connect major areas.',weather:'Equatorial climate with warm, humid conditions and year-round showers. Check a current forecast.',visa:'Entry requirements depend on passport and stay duration. Check official Singapore ICA guidance before travel.',tip:'Follow posted rules in public spaces and check attraction opening times and ticket requirements.',hotels:[
  {name:'Marina Bay City Stay',location:'Marina Bay',facilities:['Pool','Transit access','Wi-Fi'],room:'Bay-view room',price:18200,image:'photo-1508964942454-1a56651d54ac',detail:'A demo city-hotel concept close to waterfront attractions.'},
  {name:'Garden District Hotel',location:'Orchard Road',facilities:['Restaurant','Shopping access','Gym'],room:'Superior room',price:15400,image:'photo-1566073771259-6a8506099945',detail:'A demo central-stay concept with shopping and transit nearby.'}
 ],packages:[
  {id:'singapore-3',duration:'3 Days / 2 Nights',name:'Singapore City Sampler',stay:'Two nights in a demo Marina Bay accommodation concept.',activities:['Gardens by the Bay visit','Kampong Glam walk'],price:34999,image:'photo-1508964942454-1a56651d54ac'},
  {id:'singapore-5',duration:'5 Days / 4 Nights',name:'Singapore Gardens & Neighbourhoods',stay:'Four nights in demo central accommodation.',activities:['Garden attractions','Chinatown and Little India','Local food-centre experience'],price:58999,image:'photo-1525625293386-3f8f99389edd'},
  {id:'singapore-7',duration:'7 Days / 6 Nights',name:'Singapore Family Discovery',stay:'Six nights in a demo city stay; tickets and availability unverified.',activities:['City landmarks','Gardens and waterfront','Neighbourhood food tour concept','Free exploration day'],price:82999,image:'photo-1566073771259-6a8506099945'}
 ],attractions:[
  {name:'Gardens by the Bay',image:'photo-1508964942454-1a56651d54ac',description:'A major garden attraction with conservatories and outdoor spaces; check ticketing and opening hours.'},
  {name:'Merlion Park & Marina Bay',image:'photo-1525625293386-3f8f99389edd',description:'A central waterfront area with city views and nearby public spaces.'},
  {name:'Chinatown',image:'photo-1566073771259-6a8506099945',description:'A historic neighbourhood known for temples, shops, heritage lanes and food.'}
 ],things:['Sightseeing: explore Marina Bay, gardens and heritage districts.','Adventure: try cycling routes or guided nature walks.','Shopping: visit Orchard Road or neighbourhood markets.','Food: sample hawker-centre dishes and regional cuisine.']},
 {slug:'thailand',name:'Thailand',country:'Thailand',image:'photo-1507525428034-b723cf961d3e',intro:'A varied Southeast Asian destination with historic cities, northern culture, island coastlines and regional food.',bestTime:'November to February is often cooler and drier in many regions; conditions vary by region.',currency:'Thai baht (THB). Check current exchange rates before travel.',transport:'Options include metro and rail in Bangkok, taxis, buses, ferries and domestic connections.',weather:'Tropical climate with regional wet and dry seasons. Check forecasts for each stop in your itinerary.',visa:'Entry rules depend on nationality, arrival point and travel dates. Confirm current requirements with official Thai immigration sources.',tip:'Plan intercity and island transfers ahead and respect local temple etiquette.',hotels:[
  {name:'Bangkok Riverside House',location:'Bangkok riverside',facilities:['River views','Restaurant','Wi-Fi'],room:'Deluxe city room',price:9200,image:'photo-1528181304800-259b08848526',detail:'A demo riverside-city stay concept; no rooms are being held.'},
  {name:'Phuket Beach Retreat',location:'Phuket',facilities:['Pool','Beach access','Breakfast'],room:'Garden room',price:10800,image:'photo-1571896349842-33c89424de2d',detail:'A demo coastal stay concept; transport and room availability are unverified.'}
 ],packages:[
  {id:'thailand-3',duration:'3 Days / 2 Nights',name:'Bangkok City Weekend',stay:'Two nights in a demo Bangkok city stay.',activities:['Old city sightseeing','Local food walk'],price:24999,image:'photo-1528181304800-259b08848526'},
  {id:'thailand-5',duration:'5 Days / 4 Nights',name:'Thailand City & Coast',stay:'Four nights split across demo Bangkok and Phuket stays.',activities:['Bangkok heritage visit','Beach day','Thai cooking experience concept'],price:42999,image:'photo-1507525428034-b723cf961d3e'},
  {id:'thailand-7',duration:'7 Days / 6 Nights',name:'Thailand Highlights Journey',stay:'Six nights in demo accommodation across two regions.',activities:['City sightseeing','Northern or coastal excursion option','Market visit','Regional food experience'],price:61999,image:'photo-1528181304800-259b08848526'}
 ],attractions:[
  {name:'Grand Palace, Bangkok',image:'photo-1528181304800-259b08848526',description:'A landmark complex with visitor rules and hours that should be checked before arrival.'},
  {name:'Phuket Coast',image:'photo-1507525428034-b723cf961d3e',description:'Beaches and island excursions; sea conditions and tour schedules vary by season.'},
  {name:'Chiang Mai Old City',image:'photo-1518548419970-58e3b4079ab2',description:'A northern city district known for temples, markets and cultural activities.'}
 ],things:['Sightseeing: combine city temples with a regional or island day trip.','Adventure: consider guided hikes, snorkelling or kayaking with local operators.','Shopping: browse night markets and craft districts.','Food: explore regional dishes, street-food areas and cooking classes.']},
 {slug:'paris',name:'Paris',country:'France',image:'photo-1502602898657-3e91760cbb34',intro:'France’s capital brings together landmark architecture, museums, neighbourhood cafés and riverfront walks.',bestTime:'April to June and September to October are often mild; seasonal guidance only.',currency:'Euro (EUR). Check current exchange rates before travel.',transport:'Metro, RER, buses, trams, taxis and walking serve central areas.',weather:'Temperate climate with changeable conditions. Check a current forecast for your dates.',visa:'Visa and Schengen entry rules depend on nationality and itinerary. Confirm current requirements with official French or EU sources.',tip:'Book timed-entry attractions through official channels and keep an eye on belongings in busy areas.',hotels:[
  {name:'Left Bank Boutique Stay',location:'Saint-Germain-des-Prés',facilities:['Breakfast','Metro access','Wi-Fi'],room:'Classic double room',price:16900,image:'photo-1499856871958-5b962ba132bc',detail:'A demo Left Bank hotel concept within a walkable central district.'},
  {name:'Canal Quarter Hotel',location:'Canal Saint-Martin',facilities:['Cafe','Transit access','Wi-Fi'],room:'Superior room',price:13700,image:'photo-1542314831-068cd1dbfeeb',detail:'A demo neighbourhood stay concept; no live rooms or rates are connected.'}
 ],packages:[
  {id:'paris-3',duration:'3 Days / 2 Nights',name:'Paris First Look',stay:'Two nights in a demo central hotel concept.',activities:['Seine riverside walk','Historic-centre sightseeing'],price:38999,image:'photo-1499856871958-5b962ba132bc'},
  {id:'paris-5',duration:'5 Days / 4 Nights',name:'Paris Art & Neighbourhoods',stay:'Four nights in a demo Left Bank stay.',activities:['Museum visit concept','Montmartre walk','Market and cafe stops'],price:64999,image:'photo-1502602898657-3e91760cbb34'},
  {id:'paris-7',duration:'7 Days / 6 Nights',name:'Paris & Culture Week',stay:'Six nights in demo city accommodation; entry tickets not included.',activities:['Landmark sightseeing','Museum and gallery time','Neighbourhood food walk','Free day for local discovery'],price:89999,image:'photo-1499856871958-5b962ba132bc'}
 ],attractions:[
  {name:'Eiffel Tower & Champ de Mars',image:'photo-1502602898657-3e91760cbb34',description:'A signature landmark; reserve through official channels and check current visiting information.'},
  {name:'Louvre Museum',image:'photo-1499856871958-5b962ba132bc',description:'A major art museum; opening days, entry times and ticket rules may change.'},
  {name:'Montmartre',image:'photo-1502602898657-3e91760cbb34',description:'A hilltop neighbourhood with artistic history, cafes and city views.'}
 ],things:['Sightseeing: walk along the Seine and explore historic districts.','Adventure: try a guided cycling tour or a day trip by rail.','Shopping: browse department stores, bookshops and local markets.','Food: enjoy bakeries, cafes and regional French cuisine.']}
];

function travel(){
 const destinations=travelDestinationData.map(d=>{const title=d.name===d.country?d.name:`${d.name}, ${d.country}`;return `<a class="destination-card" href="#/travel/destination/${d.slug}" aria-label="Explore ${escapeHtml(title)}">
  <img src="https://images.unsplash.com/${d.image}?auto=format&fit=crop&w=800&h=520&q=88" alt="${escapeHtml(title)}" loading="lazy">
  <span class="destination-card-copy"><b>${escapeHtml(d.name)}</b>${d.name!==d.country?`<small>${escapeHtml(d.country)}</small>`:''}<span>${escapeHtml(d.intro)}</span><strong>Explore Now <span aria-hidden="true">→</span></strong></span>
 </a>`}).join('');
 return shell(`<main class="travel-page">
 <div class="travel-brandbar"><div><a href="#/" class="travel-logo">S ShopKart</a><a class="travel-active" href="#/travel">✈ Travel</a></div><div><a href="#/my-trips">▱ My trips</a><a href="#/login">Login / Account</a><a href="#/cart">🛒 Cart</a></div></div>
 <section class="travel-offers-hero"><div><small>ShopKart Travel</small><h1>Discover Your Next Destination</h1><p>Explore destination guides and sample itineraries. Live flights and hotel inventory are not connected.</p></div></section>
 <section class="travel-booking" id="travelBooking"><nav class="travel-tabs-nav"><button class="active" data-travel-mode="Flights">✈ Flights</button><button data-travel-mode="Trains">🚆 Trains</button><button data-travel-mode="Buses">🚌 Buses</button><button data-travel-mode="Hotels">🏨 Hotels</button></nav><div id="travelBookingForm">${travelBookingForm('Flights')}</div></section>
 <section class="travel-flash"><div><h2>TRAVEL IDEAS</h2><p>Find inspiration for your next trip</p><b>Sample travel content only · no booking provider is connected</b></div></section>
 <section class="travel-section"><h2>Popular destinations</h2><div class="destination-grid">${destinations}</div></section>
 <section class="travel-section"><h2>Popular flight routes</h2><p class="travel-demo-notice">Route shortcuts only. Live schedules and fares are unavailable.</p><div class="route-grid">${[['Delhi','Mumbai'],['Delhi','Goa'],['Mumbai','Dubai'],['Delhi','Bangalore'],['Chandigarh','Delhi'],['Amritsar','Dubai']].map(r=>`<article><b>${r[0]} → ${r[1]}</b><strong>Live fares unavailable</strong><button type="button" data-route-book="${r[0]}|${r[1]}">Search route</button></article>`).join('')}</div></section>
 <section class="travel-section"><h2>Payment information</h2><p>Current bank promotions and payment plans are not connected. Check directly with your payment provider for active terms.</p></section>
 <section class="travel-section why-travel"><h2>ShopKart Travel demo</h2><div>${['Destination guides','Sample hotel details','Demo itineraries','Flight search form','No live bookings','No payment processing'].map(x=>`<article><b>✓</b><span>${x}</span></article>`).join('')}</div></section>
 <section class="travel-support"><h2>Need Support? Reach Out to Us.</h2><div><a href="tel:+911800000000">Call Us</a><a href="mailto:travel@shopkart.demo">Email Us</a><a href="tel:+911800000001">Contact Travel Expert</a></div></section>
 </main>`,false)
}
function travelPrice(value){return `₹${Number(value).toLocaleString('en-IN')}`}
function travelDestinationPage(slug){
 const destination=travelDestinationData.find(item=>item.slug===slug);
 if(!destination)return shell('<main class="container"><div class="empty"><h1>Destination not found</h1><a class="primary" href="#/travel">Back to Travel</a></div></main>',false);
 const destinationTitle=destination.name===destination.country?destination.name:`${destination.name}, ${destination.country}`;
 const today=new Date().toISOString().slice(0,10);
 const hotelCards=destination.hotels.map((hotel,index)=>`<article class="travel-detail-card travel-hotel-card">
  <img src="https://images.unsplash.com/${hotel.image}?auto=format&fit=crop&w=800&h=520&q=88" alt="${escapeHtml(hotel.name)} in ${escapeHtml(hotel.location)}" loading="lazy">
  <div class="travel-detail-card-body"><p class="travel-detail-eyebrow">HOTEL · DEMO LISTING</p><h3>${escapeHtml(hotel.name)}</h3><p>${escapeHtml(hotel.location)}</p>
   <p><b>Facilities:</b> ${hotel.facilities.map(escapeHtml).join(' · ')}</p><p><b>Room type:</b> ${escapeHtml(hotel.room)}</p>
   <strong>${travelPrice(hotel.price)} / night <small>Demo estimate, not a live rate</small></strong>
   <div class="travel-detail-actions"><button type="button" class="secondary" data-travel-details="hotel-${index}" aria-expanded="false">View Hotel</button><button type="button" class="primary" data-travel-book="hotel" data-travel-item="${escapeHtml(hotel.name)}" data-travel-price="${hotel.price}" data-travel-unit="per night demo estimate">Book Now</button></div>
   <div class="travel-card-extra" id="hotel-${index}" hidden><p>${escapeHtml(hotel.detail)}</p><p>No hotel inventory, rates or reservations are connected.</p></div>
  </div></article>`).join('');
 const packageCards=destination.packages.map((pkg,index)=>`<article class="travel-detail-card travel-package-card">
  <img src="https://images.unsplash.com/${pkg.image}?auto=format&fit=crop&w=800&h=520&q=88" alt="${escapeHtml(pkg.name)}" loading="lazy">
  <div class="travel-detail-card-body"><p class="travel-detail-eyebrow">HOLIDAY PACKAGE · DEMO</p><h3>${escapeHtml(pkg.name)}</h3><p class="travel-duration">${escapeHtml(pkg.duration)}</p>
   <p><b>Activities:</b> ${pkg.activities.map(escapeHtml).join(' · ')}</p><p><b>Accommodation:</b> ${escapeHtml(pkg.stay)}</p>
   <strong>${travelPrice(pkg.price)} <small>Demo estimate; inclusions and availability are not verified</small></strong>
   <div class="travel-detail-actions"><button type="button" class="secondary" data-travel-details="package-${index}" aria-expanded="false">View Package</button><button type="button" class="primary" data-travel-book="package" data-travel-item="${escapeHtml(pkg.name)}" data-travel-price="${pkg.price}" data-travel-unit="demo package estimate">Book Now</button></div>
   <div class="travel-card-extra" id="package-${index}" hidden><p>This sample itinerary is for planning only. Activities, accommodation and transport are not reserved.</p><p>Package duration: ${escapeHtml(pkg.duration)}.</p></div>
  </div></article>`).join('');
 const attractionCards=destination.attractions.map(item=>`<article class="travel-attraction-card"><img src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=700&h=460&q=88" alt="${escapeHtml(item.name)}" loading="lazy"><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p></div></article>`).join('');
 return shell(`<main class="travel-destination-page" data-destination="${destination.slug}">
  <div class="travel-destination-top"><a class="travel-back-link" href="#/travel">← Back to Travel</a>
   <nav class="travel-destination-nav" aria-label="Destination sections">${[['destination-overview','Overview'],['destination-flights','Flights'],['destination-hotels','Hotels'],['travel-packages','Packages'],['destination-attractions','Attractions'],['destination-guide','Travel Guide']].map(([id,label])=>`<a href="#${id}">${label}</a>`).join('')}</nav>
  </div>
  <header class="travel-destination-hero" id="destination-overview">
   <img src="https://images.unsplash.com/${destination.image}?auto=format&fit=crop&w=1800&h=900&q=90" alt="${escapeHtml(destinationTitle)}" fetchpriority="high">
   <div class="travel-destination-hero-copy"><p class="travel-detail-eyebrow">SHOPKART TRAVEL · DESTINATION GUIDE</p><h1>${escapeHtml(destinationTitle)}</h1><p>${escapeHtml(destination.intro)}</p><span>Best time to visit: ${escapeHtml(destination.bestTime)}</span><a class="primary" href="#travel-packages">Explore Packages</a></div>
  </header>
  <section class="travel-destination-section" id="destination-flights"><div class="travel-destination-heading"><div><p class="travel-detail-eyebrow">PLAN YOUR JOURNEY</p><h2>Search Flights</h2></div><small>Live airline inventory is not connected.</small></div>
   <form class="destination-flight-form" id="destinationFlightSearch">
    <label>Departure city<input name="departureCity" placeholder="e.g. Delhi" required></label>
    <label>Destination<input name="destination" value="${escapeHtml(destinationTitle)}" readonly required></label>
    <label>Departure date<input name="departureDate" type="date" min="${today}" required></label>
    <label>Return date<input name="returnDate" type="date" min="${today}" required></label>
    <label>Number of travellers<select name="travellers">${Array.from({length:6},(_,i)=>`<option value="${i+1}">${i+1} ${i===0?'traveller':'travellers'}</option>`).join('')}</select></label>
    <label>Travel class<select name="travelClass"><option>Economy</option><option>Premium Economy</option><option>Business</option><option>First Class</option></select></label>
    <button class="primary" type="submit">Search Flights</button>
   </form><p class="travel-demo-notice" id="destinationFlightResults" aria-live="polite">Searches do not access airline schedules or show live fares. No flight will be booked.</p>
  </section>
  <section class="travel-destination-section" id="destination-hotels"><div class="travel-destination-heading"><div><p class="travel-detail-eyebrow">STAYS IN ${escapeHtml(destination.name.toUpperCase())}</p><h2>Hotels &amp; Resorts</h2></div><small>Demo listings; no availability is checked.</small></div><div class="travel-detail-grid">${hotelCards}</div></section>
  <section class="travel-destination-section" id="travel-packages"><div class="travel-destination-heading"><div><p class="travel-detail-eyebrow">PLAN A GETAWAY</p><h2>Holiday Packages</h2></div><small>Sample itineraries and demo estimates only.</small></div><div class="travel-detail-grid">${packageCards}</div></section>
  <section class="travel-destination-section" id="destination-attractions"><div class="travel-destination-heading"><div><p class="travel-detail-eyebrow">PLACES TO DISCOVER</p><h2>Popular Attractions</h2></div></div><div class="travel-attraction-grid">${attractionCards}</div></section>
  <section class="travel-destination-section" id="destination-things"><div class="travel-destination-heading"><div><p class="travel-detail-eyebrow">MAKE IT YOUR TRIP</p><h2>Things to Do</h2></div></div><ul class="travel-things-list">${destination.things.map(item=>`<li>${escapeHtml(item)}</li>`).join('')}</ul></section>
  <section class="travel-destination-section travel-guide-section" id="destination-guide"><div class="travel-destination-heading"><div><p class="travel-detail-eyebrow">BEFORE YOU GO</p><h2>Travel Guide</h2></div><small>General guidance only; check official and current sources.</small></div>
   <div class="travel-guide-grid"><article><h3>Visa &amp; entry</h3><p>${escapeHtml(destination.visa)}</p></article><article><h3>Currency</h3><p>${escapeHtml(destination.currency)}</p></article><article><h3>Local transport</h3><p>${escapeHtml(destination.transport)}</p></article><article><h3>Weather</h3><p>${escapeHtml(destination.weather)}</p></article><article><h3>Best time to visit</h3><p>${escapeHtml(destination.bestTime)}</p></article><article><h3>Travel tips</h3><p>${escapeHtml(destination.tip)}</p></article></div>
  </section>
  <div class="travel-demo-disclaimer">Demo travel information only. Prices, schedules, hotel availability and reservations are not connected or verified.</div>
  <div class="travel-booking-backdrop" id="travelBookingModal" aria-hidden="true"><section class="travel-booking-dialog" role="dialog" aria-modal="true" aria-labelledby="travelBookingTitle">
   <header><div><p class="travel-detail-eyebrow">DEMO BOOKING</p><h2 id="travelBookingTitle">Your trip details</h2></div><button type="button" class="travel-modal-close" data-travel-close aria-label="Close booking form">×</button></header>
   <p class="travel-demo-notice">This is a demo flow. Your details are not sent to a travel provider, and nothing will be reserved.</p>
   <div id="travelBookingStep"><p id="travelBookingSelection" class="travel-booking-selection"></p><form id="travelBookingForm">
    <label>Traveller name<input name="name" autocomplete="name" required></label><label>Email address<input name="email" type="email" autocomplete="email" required></label><label>Contact number<input name="phone" type="tel" autocomplete="tel" required></label>
    <div class="travel-booking-dates"><label>Departure date<input name="departureDate" type="date" min="${today}" required></label><label>Return date<input name="returnDate" type="date" min="${today}" required></label></div>
    <label>Number of travellers<select name="travellers">${Array.from({length:6},(_,i)=>`<option value="${i+1}">${i+1} ${i===0?'traveller':'travellers'}</option>`).join('')}</select></label>
    <button class="primary" type="submit">Proceed to Demo Checkout</button>
   </form></div><div id="travelDemoCheckout" hidden></div>
  </section></div>
 </main>`,false);
}
let travelBookingTrigger=null;
function bindTravelDestination(){
 const page=document.querySelector('.travel-destination-page');
 if(!page)return;
 const bookingModal=document.querySelector('#travelBookingModal');
 const closeBooking=()=>{
  bookingModal.classList.remove('open');
  bookingModal.setAttribute('aria-hidden','true');
  travelBookingTrigger?.focus();
 };
 page.addEventListener('click',event=>{
  const sectionLink=event.target.closest('a[href^="#destination-"],a[href="#travel-packages"]');
  if(sectionLink){
   event.preventDefault();
   document.getElementById(sectionLink.getAttribute('href').slice(1))?.scrollIntoView({behavior:'smooth',block:'start'});
   return;
  }
  const button=event.target.closest('button');
  if(!button)return;
  if(button.dataset.travelDetails){
   const detail=document.getElementById(button.dataset.travelDetails);
   if(!detail)return;
   detail.hidden=!detail.hidden;
   button.setAttribute('aria-expanded',String(!detail.hidden));
   button.textContent=detail.hidden?button.dataset.travelDetails.startsWith('hotel-')?'View Hotel':'View Package':'Hide Details';
  }else if(button.dataset.travelBook){
   travelBookingTrigger=button;
   document.querySelector('#travelBookingTitle').textContent=button.dataset.travelBook==='hotel'?'Hotel enquiry':'Package enquiry';
   document.querySelector('#travelBookingSelection').textContent=
    `${page.querySelector('h1').textContent} · ${button.dataset.travelItem} · ${travelPrice(button.dataset.travelPrice)} ${button.dataset.travelUnit} (demo)`;
   document.querySelector('#travelBookingStep').hidden=false;
   document.querySelector('#travelDemoCheckout').hidden=true;
   document.querySelector('#travelBookingForm').reset();
   bookingModal.classList.add('open');
   bookingModal.setAttribute('aria-hidden','false');
   document.querySelector('#travelBookingForm [name="name"]').focus();
  }else if(button.matches('[data-travel-close]')){
   closeBooking();
  }else if(button.matches('[data-travel-checkout-back]')){
   document.querySelector('#travelDemoCheckout').hidden=true;
   document.querySelector('#travelBookingStep').hidden=false;
  }else if(button.matches('[data-travel-checkout-finish]')){
   document.querySelector('#travelCheckoutStatus').textContent='Demo checkout ended. No reservation was made and no payment was processed.';
   button.disabled=true;
  }
 });
 bookingModal.addEventListener('click',event=>{
  if(event.target===bookingModal)closeBooking();
 });
 page.addEventListener('submit',event=>{
  if(event.target.id==='destinationFlightSearch'){
   event.preventDefault();
   const form=event.target;
   const departure=form.elements.departureDate;
   const returning=form.elements.returnDate;
   returning.setCustomValidity(returning.value<departure.value?'Return date must be on or after the departure date.':'');
   if(!form.reportValidity())return;
   document.querySelector('#destinationFlightResults').textContent=
    `No live flight inventory is connected for ${form.elements.departureCity.value} to ${form.elements.destination.value}. No availability or fare is being shown.`;
  }else if(event.target.id==='travelBookingForm'){
   event.preventDefault();
   const form=event.target;
   const departure=form.elements.departureDate;
   const returning=form.elements.returnDate;
   returning.setCustomValidity(returning.value<departure.value?'Return date must be on or after the departure date.':'');
   if(!form.reportValidity())return;
   const values=Object.fromEntries(new FormData(form).entries());
   document.querySelector('#travelBookingStep').hidden=true;
   const checkout=document.querySelector('#travelDemoCheckout');
   checkout.hidden=false;
   checkout.innerHTML=`<h3>Review demo checkout</h3><dl class="travel-checkout-summary">
    <dt>Destination and selection</dt><dd>${escapeHtml(document.querySelector('#travelBookingSelection').textContent)}</dd>
    <dt>Traveller</dt><dd>${escapeHtml(values.name)}</dd><dt>Contact</dt><dd>${escapeHtml(values.email)} · ${escapeHtml(values.phone)}</dd>
    <dt>Travel dates</dt><dd>${escapeHtml(values.departureDate)} to ${escapeHtml(values.returnDate)}</dd>
    <dt>Travellers</dt><dd>${escapeHtml(values.travellers)}</dd>
   </dl><p class="travel-demo-notice">Demo only. No booking provider, payment processing or reservation is connected.</p>
   <div class="travel-detail-actions"><button type="button" class="secondary" data-travel-checkout-back>Back to details</button><button type="button" class="primary" data-travel-checkout-finish>Finish Demo Checkout</button></div><p id="travelCheckoutStatus" aria-live="polite"></p>`;
  }
 });
}
function travelBookingForm(type){
 const today=new Date().toISOString().split('T')[0];
 const cities=['Delhi','Amritsar','Chandigarh','Mumbai','Bengaluru','Hyderabad','Pune','Chennai','Goa','Kolkata','Jaipur'];
 const cityList=`<datalist id="travelCityList">${cities.map(c=>`<option value="${c}">`).join('')}</datalist>`;
 if(type==='Hotels')return `<div class="travel-hotel-form"><label>Destination<input placeholder="City or hotel"></label><label>Check-in<input type="date" min="${today}"></label><label>Check-out<input type="date" min="${today}"></label><label>Guests<select><option>2 Guests</option><option>1 Guest</option><option>3 Guests</option></select></label><button class="travel-search" data-search-type="Hotels">Search Hotels</button></div><div class="travel-results" id="travelResults"></div>`;
 if(type==='Trains')return `${cityList}<div class="travel-bus-form"><label>From Railway Station<input id="trainFrom" list="travelCityList" value="Delhi" placeholder="From station"></label><button type="button" id="swapTrainBtn" class="secondary" title="Swap stations" style="align-self:end;padding:9px 12px">⇄</button><label>To Railway Station<input id="trainTo" list="travelCityList" placeholder="To station"></label><label>Travel Date<input id="trainDate" type="date" min="${today}" value="${today}"></label><label>Passengers &amp; Class<select id="trainClass"><option>1 Adult · Sleeper (SL)</option><option>1 Adult · 3A AC</option><option>1 Adult · 2A AC</option><option>2 Adults · 3A AC</option></select></label><button type="button" class="travel-search" data-search-type="Trains">SEARCH TRAINS</button></div><div class="travel-results" id="travelResults"></div>`;
 if(type==='Buses')return `${cityList}<div class="travel-bus-form"><label>From City<input id="busFrom" list="travelCityList" value="Delhi" placeholder="Departure city"></label><button type="button" id="swapBusBtn" class="secondary" title="Swap cities" style="align-self:end;padding:9px 12px">⇄</button><label>To City<input id="busTo" list="travelCityList" placeholder="Arrival city"></label><label>Journey Date<input id="busDate" type="date" min="${today}" value="${today}"></label><label>Passengers<select id="busPax"><option>1 Adult</option><option>2 Adults</option><option>3 Adults</option></select></label><button type="button" class="travel-search" data-search-type="Buses">SEARCH BUSES</button></div><div class="travel-results" id="travelResults"></div>`;
 const today=new Date().toISOString().split('T')[0];
 const airports=['Delhi (DEL)','Amritsar (ATQ)','Chandigarh (IXC)','Mumbai (BOM)','Bengaluru (BLR)','Hyderabad (HYD)','Pune (PNQ)','Chennai (MAA)','Goa (GOI)','Kolkata (CCU)','Jaipur (JAI)','Dubai (DXB)'];
 const datalist=`<datalist id="airportCities">${airports.map(a=>`<option value="${a}">`).join('')}</datalist>`;
 return `${datalist}<div class="flight-trip"><label><input type="radio" name="trip" value="oneway" checked> One Way</label><label><input type="radio" name="trip" value="roundtrip"> Round Trip</label></div><div class="flight-fields"><label>From<input id="flightFrom" list="airportCities" value="Delhi (DEL)" placeholder="From city or airport" required></label><button type="button" id="swapCitiesBtn" class="secondary" title="Swap cities" aria-label="Swap From and To cities" style="align-self:end;padding:9px 12px">⇄</button><label>To<input id="flightTo" list="airportCities" placeholder="Destination city or airport" required></label><label>Departure<input id="flightDep" type="date" min="${today}" value="${today}" required></label><label id="flightRetWrap" style="display:none">Return<input id="flightRet" type="date" min="${today}"></label><label>Travellers &amp; Class<select id="flightTravellers"><option>1 Adult, Economy</option><option>2 Adults, Economy</option><option>1 Adult, Premium Economy</option><option>1 Adult, Business</option><option>1 Adult, First Class</option></select></label></div><div class="fare-row"><b>Special fares</b><button type="button" class="active" data-fare="Regular Fare">Regular Fare</button><button type="button" data-fare="Student">Student</button><button type="button" data-fare="Senior Citizen">Senior Citizen</button><button type="button" data-fare="Armed Forces">Armed Forces</button><button type="button" class="travel-search" id="searchFlightsBtn" data-search-type="Flights">Search Flights</button></div><p id="flightValidationMsg" class="muted" style="color:#c62828;margin:6px 20px;font-size:13px" aria-live="polite"></p><div class="travel-results" id="travelResults"></div>`;
}
function travelForm(type){
 if(type==='Hotels')return `<div class="travel-form"><input placeholder="Destination"><input type="date"><input type="date"><select><option>2 Guests</option></select><select><option>1 Room</option></select></div><button class="primary" data-search-travel="Hotels">Search Hotels</button>`;
 if(type==='Buses')return `<div class="travel-form"><input placeholder="From"><input placeholder="To"><input type="date"><select><option>1 Passenger</option></select></div><button class="primary" data-search-travel="Buses">Search Buses</button>`;
 return `<label><input type="radio" name="trip" checked> One Way</label> <label><input type="radio" name="trip"> Round Trip</label><div class="travel-form" style="margin-top:12px"><input placeholder="From"><input placeholder="To"><input type="date"><select><option>1 Traveller · Economy</option><option>2 Travellers · Economy</option><option>Business Class</option></select><button class="primary" data-search-travel="Flights">Search Flights</button></div>`;
}
function searchPage(q){
 if(typeof smartSearchPage==='function') return smartSearchPage(q);
 const query=(q||'').toLowerCase();const found=products.filter(p=>[p.name,p.brand,p.category].join(' ').toLowerCase().includes(query));
 return shell(`<main class="container search-results"><div class="page-head"><h1>Search results for “${escapeHtml(q||'')}”</h1></div>${found.length?`<div class="product-grid">${found.map(productCard).join('')}</div>`:`<div class="empty"><h2>No matches found</h2><p>Try another product, brand or category.</p></div>`}</main>`);
}
function genericPage(key){
 const title=key.split('-').map(x=>x[0]?.toUpperCase()+x.slice(1)).join(' ');
 const copy={
 'customer-support':'Find answers, track orders and contact our support team.',
 'about-us':'ShopKart is an original demo marketplace built for convenient, responsible shopping.',
 'contact-us':'Email support@shopkart.demo or call 1800-DEMO-KART.',
 'seller':'Start selling on ShopKart. Submit your catalogue and business details.',
 'my-orders':'Your demo orders and shipment status.',
 'my-wishlist':'Saved items you want to return to.',
 'my-account':'Manage your profile, addresses and preferences.',
 'my-trips':'View your demo travel searches and bookings.',
 'minutes':'Fast everyday essentials, delivered in minutes.',
 'grocery':'Fresh groceries and household essentials.',
 'gift-cards':'Choose a value and send a digital gift.',
 'credit-cards':'Compare original demo card offers.',
 'personal-loans':'Explore estimated demo loan options.',
 'digital-services':'Software subscriptions and digital tools.',
 'rewards':'Earn and redeem ShopKart demo rewards.',
 'advertise':'Explore advertising opportunities on ShopKart.'
 };
 let body=copy[key]||'Explore this ShopKart service. This demo page provides relevant information and actions.';
 if(key==='my-wishlist'){const found=state.wishlist.map(getCatalogProduct).filter(Boolean);body=found.length?`<div class="product-grid">${found.map(productCard).join('')}</div>`:`<div class="empty">Your wishlist is empty.</div>`}
 if(key==='my-orders')body=`<div class="section"><h3>Demo order SK-${Date.now().toString().slice(-6)}</h3><p>Status: Confirmed · This is a demo order.</p></div>`;
 if(key==='my-trips')body=`<div class="section"><h3>No bookings yet</h3><p>Demo travel searches do not create confirmed bookings.</p><a class="primary" href="#/travel">Search travel</a></div>`;
 if(key==='gift-cards')return shell(giftCardsPage(),false);
 if(key==='two-wheelers')return shell(twoWheelersPage(),false);
 if(key==='reset'||key==='sell-phone')return shell(resetPage(),false);
 return shell(`<main class="container"><div class="page-head"><h1>${escapeHtml(title)}</h1><p>${body}</p></div><div class="generic-grid"><div class="service-card"><h3>Learn more</h3><p>Discover options and details for this ShopKart service.</p></div><div class="service-card"><h3>Get started</h3><button class="primary" onclick="location.hash='#/support'">Contact Us</button></div><div class="service-card"><h3>Need help?</h3><p>Our demo support team is available 24/7.</p></div></div></main>`);
}
function giftCardsPage(){return `<main class="special-page gift-page"><section class="gift-promos"><div>Get Up to 2% Off via UPI<small>On gift cards · Buy now</small></div><div>ShopKart Exclusive Physical Gift Card<small>Season's best gift</small></div><div>Looking for bulk gift cards?<small>Get flat 0.5% discount</small></div></section><section class="gift-actions">${[['Occasion Gift Cards','🎁'],['Physical Gift Cards','💳'],['Add / redeem Gift Cards','▣'],['Bulk Orders','🎁']].map(x=>`<a><span>${x[1]}</span><b>${x[0]}</b><i>→</i></a>`).join('')}</section><section class="wedding-banner"><h2>Pick exclusive<br>Wedding Gift Cards</h2></section></main>`}
function twoWheelersPage(){return `<main class="special-page two-page"><section class="bike-banners"><div><b>Hero Xtreme 125R</b><span>From ₹92,999</span></div><div><b>TVS Raider 125</b><span>From ₹90,999</span></div></section><section class="trust-row"><div>No cost EMI options</div><div>0 paperwork loans</div><div>24/7 on-call assistance</div><div>On-road price transparency</div></section><section class="bike-promos"><div><b>Credit up to ₹2L</b><small>+ No Cost EMI</small></div><div><b>Get ₹4,000 Cashback</b><small>Axis Bank Credit Card</small></div></section><h2>Top deals of the sale</h2><section class="bike-grid">${[['Hero','₹89,999'],['Bajaj','₹74,599'],['TVS','₹75,990'],['Ather','₹1,05,999']].map(x=>`<article><div class="bike-image">🛵</div><b>${x[0]}</b><strong>${x[1]}</strong></article>`).join('')}</section><h2>Newly launched</h2><section class="bike-strip">Electric and petrol launches · View all</section><h2>Petrol scooters</h2><section class="bike-grid">${['Jupiter','Destini 125','Platina','TVS Zest','Xoom 125'].map(x=>`<article><div class="bike-image">🛵</div><b>${x}</b><strong>From ₹74,990</strong></article>`).join('')}</section></main>`}
function resetPage(){return `<main class="special-page reset-page"><section class="reset-hero"><div><h1>Say Bye-Bye to your old phone</h1><h2>SELL & GET PAID INSTANTLY VIA GIFT CARD!!</h2></div><div class="qr">QR<br><small>Scan & Sell</small></div></section><section class="reset-features"><div>Instant payment</div><div>Assured data safety</div><div>Free doorstep pickup</div></section><section class="gift-only"><h2>Currently paying out in<br>ShopKart Gift Cards only</h2></section><h2>Sell for extra only on Reset</h2><section class="phone-grid">${[['iPhone 12','₹19,550'],['iPhone 13','₹27,100'],['iPhone 14','₹30,950']].map(x=>`<article><div class="phone-image">▯</div><b>${x[0]}</b><strong>Get up to ${x[1]}</strong></article>`).join('')}</section></main>`}
function sellerPage(){
 return shell(`<main class="seller-page"><section class="seller-hero"><div><small>SHOPKART SELLER HUB</small><h1>Become a Seller on ShopKart</h1><p>Start selling your products and grow your business with ShopKart.</p></div></section>
 <form class="seller-form" id="sellerForm" novalidate>
  <section><h2>Personal Details</h2><div class="seller-grid">
   <label>Full Name<input name="fullName" required></label><label>Mobile Number<div class="seller-phone"><select name="countryCode"><option>+91</option><option>+1</option><option>+44</option><option>+971</option></select><input name="mobile" inputmode="numeric" maxlength="10" required></div></label>
   <label>Email Address<input name="email" type="email" required></label><div class="seller-otp"><label>OTP Verification<input name="otp" inputmode="numeric" maxlength="6" placeholder="Demo 6-digit OTP" required></label><button type="button" id="sellerOtp">Send Demo OTP</button></div>
  </div></section>
  <section><h2>Business Details</h2><div class="seller-grid">
   <label>Business / Store Name<input name="storeName" required></label><label>Business Type<select name="businessType"><option>Individual</option><option>Proprietorship</option><option>Partnership</option><option>Private Limited</option></select></label>
   <label>Business Category<select name="category"><option>Fashion</option><option>Electronics</option><option>Home & Furniture</option><option>Beauty</option><option>Grocery</option><option>Other</option></select></label><label>Business Address<input name="address" required></label><label>City<input name="city" required></label><label>State<input name="state" required></label><label>PIN Code<input name="pin" inputmode="numeric" maxlength="6" required></label>
  </div></section>
  <section><h2>Business Verification</h2><div class="seller-grid"><label>GSTIN (optional)<input name="gstin"></label><label>PAN Number<input name="pan" maxlength="10" required></label><label>Business Registration Number (optional)<input name="registration"></label></div></section>
  <section><h2>Bank Details</h2><div class="seller-grid"><label>Account Holder Name<input name="accountName" required></label><label>Bank Name<input name="bank" required></label><label>Account Number<input name="accountNumber" inputmode="numeric" required></label><label>IFSC Code<input name="ifsc" maxlength="11" required></label></div></section>
  <section><h2>Document Upload</h2><div class="seller-uploads">${['PAN Card','GST Certificate (if applicable)','Cancelled Cheque / Bank Proof','Business Address Proof'].map((x,i)=>`<label>${x}<input type="file" name="document${i}" accept=".pdf,.jpg,.jpeg,.png"><small>No file selected</small></label>`).join('')}</div></section>
  <label class="seller-terms"><input type="checkbox" name="terms" required> I agree to the ShopKart Seller Terms and Privacy Policy.</label>
  <p class="seller-error" id="sellerError"></p><button class="seller-submit" type="submit">Submit Registration</button>
 </form></main>`,false);
}
function minutes(){
 const items=products.filter(p=>['beauty','home'].includes(p.category));
 return shell(`<main class="container"><div class="hero" style="background:linear-gradient(90deg,#f05a28dd,#ffcf33aa),url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600') center/cover"><h1>Everything in Minutes</h1><p>Fast everyday essentials and home picks.</p></div><div class="section"><h2>Popular in Minutes</h2><div class="product-grid">${items.length?items.map(productCard).join(''):'<div class="empty">No products available right now.</div>'}</div></div></main>`);
}
function grocery(){
 return shell(groceryCatalog());
}
function brandPage(name){
 const b=decodeURIComponent(name);const found=products.filter(p=>p.brand.toLowerCase()===b.toLowerCase());
 return shell(`<main class="container"><div class="page-head"><h1>${escapeHtml(b)}</h1><p>Brand spotlight collection</p></div><div class="product-grid">${(found.length?found:products.slice(0,4)).map(productCard).join('')}</div></main>`);
}
function listingLayout(type){
 const women=type==='women';
 if(!women)return shell(mobileCatalog());
 const items=[
 {brand:'BIBA',title:'Chikankari Kurta Set',price:'₹1,249',old:'₹3,499',off:'64% off',tag:'Festive Deal',img:'photo-1594633312681-425c7b97ccd1'},
 {brand:'Sangria',title:'Banarasi Silk Saree',price:'₹899',old:'₹2,999',off:'70% off',tag:'Wedding Edit',img:'photo-1610030469983-98e550d6193c'},
 {brand:'Koskii',title:'Embroidered Lehenga Choli',price:'₹3,499',old:'₹9,999',off:'65% off',tag:'Wedding Special',img:'photo-1595777457583-95e059d581b8'}
 ];
 const title="Women's Ethnic Sets";
 const filters=['Categories','Brand','Kurta Tradition','Saree Tradition','Fabric','Color','Gender','Indian Wear Type','Occasion','Size'];
 const womenMain=`<section class="listing-main"><div class="breadcrumbs">Home &gt; Clothing &gt; Kurtas, Ethnic Sets &amp; Sarees &gt; Women's Ethnic Sets</div><h1>${title}</h1><div class="traditional-chips"><button class="active">All Indian Wear</button><button>Chikankari</button><button>Banarasi</button><button>Ikat</button><button>Lehenga</button><button>Sarees</button></div></section>`;
 return shell(`<main class="listing-page"><aside class="listing-filters"><h2>Filters</h2><div class="applied"><b>Applied Filters</b><button>CLEAR ALL</button><span>70% or more ×</span></div>${filters.map(f=>`<div class="filter-section"><b>${f}</b><span>⌄</span>${f==='Categories'?'<div class="filter-tree">‹ Clothing and Accessories<br>‹ Kurtas, Ethnic Sets & Sarees...<br><b>'+title+'</b></div>':''}</div>`).join('')}</aside>${womenMain}</main>`);
}
function contactPage(){
 return shell(`<main class="contact-page"><section class="contact-hero"><small>ShopKart Customer Care</small><h1>Get in Touch with ShopKart</h1><p>We're here to help! Have a question, suggestion, or issue? Send us a message.</p></section><div class="contact-layout"><form class="contact-form" id="contactForm" novalidate><h2>Send us a message</h2><p class="demo-note">Demo form: no email service is connected, so messages are not delivered.</p><div class="contact-fields"><label>Full Name<input name="name" required></label><label>Email Address<input name="email" type="email" required></label><label>Mobile Number<div class="contact-phone"><select name="countryCode"><option>+91</option><option>+1</option><option>+44</option><option>+971</option></select><input name="mobile" inputmode="numeric" maxlength="15" required></div></label><label>Subject<select name="subject" required><option value="">Select subject</option><option>Order Issue</option><option>Return & Refund</option><option>Payment Problem</option><option>Product Enquiry</option><option>Delivery Issue</option><option>Other</option></select></label><label>Order ID (optional)<input name="orderId"></label><label class="contact-message">Message<textarea name="message" rows="6" required></textarea></label></div><p class="contact-status" id="contactStatus" aria-live="polite"></p><button class="contact-submit" type="submit">Submit Message</button></form><aside class="contact-cards"><article><b>✉</b><h3>Email Support</h3><p>support@shopkart.com</p></article><article><b>☎</b><h3>Phone Support</h3><p>+91 XXXXX XXXXX<br><small>Placeholder — not configured</small></p></article><article><b>◷</b><h3>Business Hours</h3><p>Monday–Saturday, 9 AM–6 PM</p></article><article><b>⌖</b><h3>Location</h3><p>India</p></article><a href="#/faq">View FAQ</a></aside></div></main>`,true);
}
function render(){
 pruneUnavailableCatalogueState();
 const r=route();let html='';
 const protectedRoutes=['/gift-cards','/two-wheelers','/sell-phone','/reset'];
 if(protectedRoutes.includes(r)&&localStorage.getItem('sk-logged-in')!=='1'){sessionStorage.setItem('sk-login-return',r);html=login();$('#app').innerHTML=html;bind();return}
 if(r==='/'||r==='')html=shell(forYouHome());
 else if(r==='/festive-combos')html=shell(typeof festiveCollectionHtml==='function'?festiveCollectionHtml():'<main class="festive-collection-page"><h1>Festive combos are unavailable.</h1><a href="#/">Back to Homepage</a></main>');
 else if(r.startsWith('/appliances/'))html=shell(appliancesCatalog(r.split('/')[2]),false);
 else if(r.startsWith('/edit/')){const parts=r.split('/');html=parts.length>=3&&editCollections[parts[2]]?editListing(parts[2]):(editCollections[parts[1]]?editListing(parts[1]):shell('<main class="container"><h1>Collection not found</h1></main>'))}
 else if(r.startsWith('/category/'))html=catalog(r.split('/')[2]);
 else if(r.startsWith('/fashion/'))html=fashionSubPage(r.split('/fashion/')[1]);
 else if(r==='/women-kurtas')html=fashionSubPage('women-kurtas');
 else if(r==='/mobiles-listing')html=listingLayout('mobiles');
 else if(r.startsWith('/product/'))html=productDetail(r.split('/')[2]);
 else if(r==='/'+'login')html=login();
 else if(r==='/'+'cart')html=cartPage();
 else if(r==='/'+'checkout')html=checkout();
 else if(r==='/'+'order-confirmation')html=orderConfirmation();
 else if(r.startsWith('/travel/destination/'))html=travelDestinationPage(r.split('/')[3]);
 else if(r==='/'+'travel')html=travel();
 else if(r==='/'+'minutes')html=minutes();
 else if(r==='/'+'grocery')html=grocery();
 else if(r==='/'+'seller'||r==='/'+'become-a-seller')html=sellerPage();
 else if(r==='/'+'contact-us')html=contactPage();
 else if(r.startsWith('/brand/'))html=brandPage(r.split('/')[2]);
 else if(r.startsWith('/search')){const q=new URLSearchParams(r.split('?')[1]||'').get('q')||'';html=searchPage(q)}
 else {html=genericPage(r.slice(1))}
 $('#app').innerHTML=html;
 bind();
}
let catalogueStatePruned=false;
function pruneUnavailableCatalogueState(){
 if(catalogueStatePruned)return;
 catalogueStatePruned=true;
 const available=new Set([
  ...products,...trendProducts,...mobileProducts,...laptopProducts,...applianceProducts,...groceryProducts,...editProducts,...autoAccessories,
  ...(typeof fashionCatalog!=='undefined'?fashionCatalog:[]),
  ...(Array.isArray(window.shopKartFestiveCombos)?window.shopKartFestiveCombos:[])
 ].map(p=>p.id));
 const cart=state.cart.filter(item=>available.has(item.id));
 const wishlist=state.wishlist.filter(id=>available.has(id));
 if(cart.length!==state.cart.length||wishlist.length!==state.wishlist.length){
  state.cart=cart;state.wishlist=wishlist;save();
 }
}
function orderConfirmation(){
 const order=JSON.parse(localStorage.getItem('sk-last-confirmation')||'{}');
 if(!order.id)return shell(`<main class="container"><div class="empty"><h2>No recent demo order found.</h2><a class="primary" href="#/">Continue Shopping</a></div></main>`);
 const items=(order.items||[]).map(x=>{const p=getCatalogProduct(x.id);return p?`<div class="checkout-item"><span>${escapeHtml(p.name||p.title)}${x.size?` · Size ${escapeHtml(x.size)}`:''} × ${x.qty}${p.offerLabel?`<small class="cart-item-offer">${escapeHtml(p.offerLabel)} · ${escapeHtml(p.offerDetails)}</small>`:''}</span><strong>₹${(p.price*x.qty).toLocaleString('en-IN')}</strong></div>`:''}).join('');
 return shell(`<main class="container order-confirmation"><div class="empty"><h1>Congratulations! Your Order Has Been Placed Successfully.</h1><p>This is a demo confirmation. No real payment or order was processed.</p><p><b>Demo Order ID:</b> ${order.id}<br><b>Order date:</b> ${order.date}</p><div class="confirmation-items">${items}</div><p><b>Delivery address:</b><br>${[order.address.fullName,order.address.house,order.address.locality,order.address.city,order.address.state,order.address.pin].filter(Boolean).join(', ')}</p><h2>Total: ₹${order.total.toLocaleString('en-IN')}</h2><a class="primary" href="#/my-orders">View My Orders</a> <a class="secondary" href="#/">Continue Shopping</a></div></main>`);
}
function bind(){
 $('#marketBtn')?.addEventListener('click',()=>$('#marketDrop')?.classList.toggle('open'));
 $('#moreBtn')?.addEventListener('click',()=>$('#moreMenu')?.classList.toggle('open'));
 $('#locationBtn')?.addEventListener('click',locationModal);
 bindSearch();
 bindPromoShowcase();
 bindContactPage();
 bindSellerPage();
 bindHomepageExperience();
 document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addCart(b.dataset.add));
 document.querySelectorAll('[data-edit-add]').forEach(b=>b.onclick=()=>addCart(b.dataset.editAdd));
 document.querySelectorAll('[data-wish]').forEach(b=>b.onclick=()=>toggleWish(b.dataset.wish));
 document.querySelectorAll('[data-trend-add]').forEach(b=>b.onclick=e=>{e.stopPropagation();addCart(b.dataset.trendAdd)});
 document.querySelectorAll('[data-trend-wish]').forEach(b=>b.onclick=e=>{e.stopPropagation();toggleWish(b.dataset.trendWish)});
 document.querySelectorAll('[data-trend-view]').forEach(card=>card.onclick=e=>{if(e.target.closest('[data-trend-add],[data-trend-wish]'))return;openTrendModal(card.dataset.trendView)});
 document.querySelectorAll('[data-trend-next]').forEach(b=>b.onclick=()=>{const section=$('#'+b.dataset.trendNext);section?.querySelector('.trend-strip')?.scrollBy({left:260,behavior:'smooth'})});
 document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{addCart(b.dataset.buy);go('/checkout')});
 document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{state.cart=b.dataset.cartIndex!==undefined?state.cart.filter((_,index)=>index!==Number(b.dataset.cartIndex)):state.cart.filter(x=>x.id!==b.dataset.remove);save();render()});
 document.querySelectorAll('[data-inc]').forEach(b=>b.onclick=()=>{const x=b.dataset.cartIndex!==undefined?state.cart[Number(b.dataset.cartIndex)]:state.cart.find(item=>item.id===b.dataset.inc);if(x){x.qty++;save();render()}});
 document.querySelectorAll('[data-dec]').forEach(b=>b.onclick=()=>{const index=b.dataset.cartIndex!==undefined?Number(b.dataset.cartIndex):-1;const x=index>=0?state.cart[index]:state.cart.find(item=>item.id===b.dataset.dec);if(!x)return;x.qty--;if(x.qty<=0)state.cart=index>=0?state.cart.filter((_,i)=>i!==index):state.cart.filter(item=>item.id!==x.id);save();render()});
 document.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{const id=b.dataset.save;if(!state.wishlist.includes(id))state.wishlist.push(id);const index=b.dataset.cartIndex!==undefined?Number(b.dataset.cartIndex):-1;state.cart=index>=0?state.cart.filter((_,i)=>i!==index):state.cart.filter(item=>item.id!==id);save();render();toast('Saved for later')});
 bindFashionKurtaDetail();
 bindLaptopDetail();
 bindPremiumCategoryDetail();
 document.querySelector('[data-laptop-scroll]')?.addEventListener('click',event=>{
  event.preventDefault();
  document.querySelector('#laptopListing')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 });
 document.querySelector('[data-premium-scroll]')?.addEventListener('click',event=>{
  event.preventDefault();
  document.querySelector('#premiumListing')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 });
 $('#cartCheckout')?.addEventListener('click',()=>{if(!state.cart.length){toast('Your cart is empty. Please add products before checkout.');return}go('/checkout')});
 $('#addressForm')?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(e.currentTarget);sessionStorage.setItem('sk-checkout-address',JSON.stringify(Object.fromEntries(data.entries())));toast('Address saved')});
 $('#checkoutPlace')?.addEventListener('click',()=>{
  if(!state.cart.length){alert('Your cart is empty. Please add products before checkout.');go('/cart');return}
  const form=$('#addressForm'),address={};
  if(form){const data=new FormData(form);data.forEach((v,k)=>address[k]=v);if(!Object.values(address).every(v=>String(v).trim())){alert('Please complete and save your delivery address.');form.reportValidity();return}}
  const subtotal=state.cart.reduce((n,x)=>n+(getCatalogProduct(x.id)?.price||0)*x.qty,0),delivery=subtotal>=999?0:99;
  const confirmation={id:'SKD-'+Date.now().toString().slice(-8),date:new Date().toLocaleString(),items:state.cart.map(x=>({...x})),address,total:subtotal+delivery};
  localStorage.setItem('sk-last-confirmation',JSON.stringify(confirmation));state.cart=[];save();go('/order-confirmation');
 });
 $('#placeDemo')?.addEventListener('click',()=>{if(!state.cart.length)return;localStorage.setItem('sk-last-order',JSON.stringify(state.cart));state.cart=[];save();alert('Demo order placed. No real payment was processed.');go('/my-orders')});
 document.querySelectorAll('[data-travel-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-travel-tab]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#travelPanel').innerHTML=travelForm(b.dataset.travelTab);bindTravelSearch()});
  document.querySelectorAll('[data-travel-mode]').forEach(b=>b.onclick=()=>{
   document.querySelectorAll('[data-travel-mode]').forEach(x=>x.classList.remove('active'));b.classList.add('active');
   $('#travelBookingForm').innerHTML=travelBookingForm(b.dataset.travelMode);bindTravelHomeActions();
  });
  document.querySelectorAll('[data-route-book]').forEach(button=>button.onclick=()=>{
  const [from,to]=button.dataset.routeBook.split('|');
  const fields=document.querySelectorAll('.flight-fields label input');
  if(fields.length<2)return;
  fields[0].value=from;fields[1].value=to;
  $('#travelBooking')?.scrollIntoView({behavior:'smooth',block:'center'});
  fields[0].focus({preventScroll:true});
  });
  bindTravelHomeActions();
 bindTravelDestination();
 bindTravelSearch();
 $('#carouselPrev')?.addEventListener('click',()=>$('#productCarousel').scrollBy({left:-220,behavior:'smooth'}));
 $('#carouselNext')?.addEventListener('click',()=>$('#productCarousel').scrollBy({left:220,behavior:'smooth'}));
 $('#utilityNext')?.addEventListener('click',()=>$('#utilityViewport')?.scrollBy({left:180,behavior:'smooth'}));
 document.querySelectorAll('.cats .cat').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.cats .cat').forEach(x=>{x.classList.remove('active');x.removeAttribute('aria-current')});
  tab.classList.add('active');tab.setAttribute('aria-current','page');tab.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
 }));
 document.querySelectorAll('[data-fashion-tab]').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('[data-fashion-tab]').forEach(x=>x.classList.remove('active'));
  tab.classList.add('active');
  if(typeof setFashionGroup==='function') setFashionGroup(tab.dataset.fashionTab);
 }));
 if(typeof bindSmartFeatures==='function') bindSmartFeatures();
 $('#detailPinForm')?.addEventListener('submit',e=>{
  e.preventDefault();
  const pin=($('#detailPin')?.value||'').trim(),status=$('#detailPinStatus');
  if(!status)return;
  status.textContent=/^\d{6}$/.test(pin)?`Delivery available to ${pin} (demo check · 3-5 business days).`:'Please enter a valid 6-digit PIN code.';
 });
 setupLogin();
 updateCount();
}
let loginMode='phone';
function setupLogin(){
 if(!$('#authValue')||$('#authValue').dataset.ready)return;
 const input=$('#authValue'),button=$('#authContinue'),msg=$('#authMsg'),toggle=$('#emailMode');
 input.dataset.ready='1';loginMode='phone';
 if(window.intlTelInput)window.authIti=intlTelInput(input,{initialCountry:'in',preferredCountries:['in','us','gb','ca','au','ae','sa','sg'],countrySearch:true,utilsScript:'https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js'});
 const validate=()=>{
   const value=input.value.trim();
   if(loginMode==='phone'){const valid=/^\d{10}$/.test(value);button.disabled=!valid;msg.textContent=value&&!valid?'Please enter a valid 10-digit phone number':''}
   else{const valid=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);button.disabled=!valid;msg.textContent=value&&!valid?'Please enter a valid email address':''}
 };
 input.addEventListener('input',()=>{if(loginMode==='phone')input.value=input.value.replace(/\D/g,'').slice(0,10);validate()});
 toggle.addEventListener('click',()=>{
   if(loginMode==='phone'){
     if(window.authIti){window.authIti.destroy();window.authIti=null}
     loginMode='email';input.type='email';input.inputMode='email';input.removeAttribute('maxlength');input.value='';input.placeholder='Email address';$('#phoneRow').classList.add('email-field');toggle.textContent='Use Phone Number';
   }else{
     loginMode='phone';input.type='tel';input.inputMode='numeric';input.maxLength=10;input.value='';input.placeholder='Phone Number';$('#phoneRow').classList.remove('email-field');
     if(window.intlTelInput)window.authIti=intlTelInput(input,{initialCountry:'in',preferredCountries:['in','us','gb','ca','au','ae','sa','sg'],countrySearch:true,utilsScript:'https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js'});
     toggle.textContent='Use Email-ID';
   }
   validate();
 });
 button.addEventListener('click',demoAuth);
 validate();
}
function bindPromoShowcase(){
 const showcase=$('#promoShowcase');if(!showcase)return;
 const top=$('#promoTopTrack'),bottom=$('#promoBottomTrack');
 let topIndex=0,bottomIndex=0,timer;
 const scrollToIndex=(track,index)=>{const card=track?.querySelector(':scope > *');if(card)track.scrollTo({left:index* (card.getBounding.scrollWidth+12),behavior:'smooth'})};
 const advance=()=>{topIndex=(topIndex+1)%3;bottomIndex=(bottomIndex+1)%3;scrollToIndex(top,topIndex);scrollToIndex(bottom,bottomIndex)};
 const start=()=>{clearInterval(timer);timer=setInterval(advance,4000)};
 showcase.querySelectorAll('[data-promo-next="top"]').forEach(b=>b.onclick=()=>{topIndex=(topIndex+1)%3;scrollToIndex(top,topIndex);start()});
 showcase.querySelectorAll('[data-promo-prev="top"]').forEach(b=>b.onclick=()=>{topIndex=(topIndex+2)%3;scrollToIndex(top,topIndex);start()});
 showcase.querySelectorAll('[data-promo-next="bottom"]').forEach(b=>b.onclick=()=>{bottomIndex=(bottomIndex+1)%3;scrollToIndex(bottom,bottomIndex);start()});
 showcase.querySelectorAll('[data-promo-prev="bottom"]').forEach(b=>b.onclick=()=>{bottomIndex=(bottomIndex+2)%3;scrollToIndex(bottom,bottomIndex);start()});
 showcase.addEventListener('mouseenter',()=>clearInterval(timer));showcase.addEventListener('mouseleave',start);start();
}
function bindHomepageExperience(){
 const slider=$('#homepageSlider');
 if(slider){
  const slides=[...slider.querySelectorAll('.homepage-slide')],dots=[...slider.querySelectorAll('[data-slider-dot]')];
  let index=0,timer;
  const show=i=>{index=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===index));dots.forEach((d,n)=>d.classList.toggle('active',n===index));};
  const start=()=>{clearInterval(timer);timer=setInterval(()=>show(index+1),3500)};
  slider.querySelector('[data-slider-prev]')?.addEventListener('click',()=>{show(index-1);start()});
  slider.querySelector('[data-slider-next]')?.addEventListener('click',()=>{show(index+1);start()});
  dots.forEach(d=>d.addEventListener('click',()=>{show(Number(d.dataset.sliderDot));start()}));
  slider.addEventListener('mouseenter',()=>clearInterval(timer));slider.addEventListener('mouseleave',start);start();
 }
 document.querySelectorAll('[data-edit-prev]').forEach(b=>b.onclick=()=>$('#edit-'+b.dataset.editPrev)?.scrollBy({left:-420,behavior:'smooth'}));
 document.querySelectorAll('[data-edit-next]').forEach(b=>b.onclick=()=>$('#edit-'+b.dataset.editNext)?.scrollBy({left:420,behavior:'smooth'}));
 document.querySelectorAll('[data-edit-add]').forEach(b=>b.onclick=()=>addCart(b.dataset.editAdd));
}
function bindSellerPage(){
 if(!$('#sellerForm'))return;
 const form=$('#sellerForm'),error=$('#sellerError');
 $('#sellerOtp')?.addEventListener('click',()=>{const mobile=form.elements.mobile.value;error.textContent=/^\d{10}$/.test(mobile)?'Demo OTP sent. No real SMS was sent.':'Enter a valid 10-digit mobile number.'});
 form.querySelectorAll('input[type=file]').forEach(input=>input.addEventListener('change',()=>{input.closest('label').querySelector('small').textContent=input.files[0]?.name||'No file selected'}));
 form.addEventListener('submit',e=>{
  e.preventDefault();error.textContent='';
  const required=[...form.querySelectorAll('[required]')];const invalid=required.find(x=>!x.value.trim());
  if(invalid){error.textContent='Please complete all required fields.';invalid.focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.elements.email.value)){error.textContent='Enter a valid email address.';return}
  if(!/^\d{6}$/.test(form.elements.pin.value)){error.textContent='PIN Code must be 6 digits.';return}
  if(!/^\d{10}$/.test(form.elements.mobile.value)){error.textContent='Mobile Number must be 10 digits.';return}
  if(!/^\d{6}$/.test(form.elements.otp.value)){error.textContent='Enter the 6-digit demo OTP.';return}
  if(!/[A-Z]{5}[0-9]{4}[A-Z]/i.test(form.elements.pan.value)){error.textContent='Enter a valid PAN number.';return}
  alert('Seller registration submitted in demo mode. No real account/application was created.');
 });
}
function bindContactPage(){
 const form=$('#contactForm');if(!form)return;
 form.addEventListener('submit',e=>{
  e.preventDefault();const status=$('#contactStatus');
  const data=new FormData(form),required=['name','email','mobile','subject','message'];
  if(required.some(k=>!String(data.get(k)||'').trim())){status.textContent='Please complete all required fields.';status.className='contact-status error';return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.get('email'))){status.textContent='Please enter a valid email address.';status.className='contact-status error';return}
  if(!/^\d{7,15}$/.test(data.get('mobile'))){status.textContent='Please enter a valid mobile number.';status.className='contact-status error';return}
  status.textContent='Demo submission recorded locally. No message was delivered.';status.className='contact-status success';form.reset();
 });
}
function bindTravelSearch(){document.querySelectorAll('[data-search-travel]').forEach(b=>b.onclick=()=>{const type=b.dataset.searchTravel;$('#travelPanel')?.insertAdjacentHTML('beforeend',`<div class="results-table notice"><b>${type} search unavailable</b><p>No live ${type.toLowerCase()} schedules, inventory or pricing are connected. Please use the destination guides for sample trip ideas.</p></div>`);});}
function bindTravelHomeActions(){
 document.querySelectorAll('input[name="trip"]').forEach(r=>r.addEventListener('change',()=>{
  const retWrap=$('#flightRetWrap'),ret=$('#flightRet');
  if(!retWrap||!ret)return;
  const isRound=r.value==='roundtrip'&&r.checked;
  retWrap.style.display=isRound?'':'none';
  ret.required=isRound;
  if(isRound&&!ret.value&&$('#flightDep')?.value)ret.value=$('#flightDep').value;
 }));
 $('#swapCitiesBtn')?.addEventListener('click',()=>{
  const from=$('#flightFrom'),to=$('#flightTo');
  if(!from||!to)return;
  const tmp=from.value;from.value=to.value;to.value=tmp;
 });
 $('#swapTrainBtn')?.addEventListener('click',()=>{
  const from=$('#trainFrom'),to=$('#trainTo');
  if(!from||!to)return;
  const tmp=from.value;from.value=to.value;to.value=tmp;
 });
 $('#swapBusBtn')?.addEventListener('click',()=>{
  const from=$('#busFrom'),to=$('#busTo');
  if(!from||!to)return;
  const tmp=from.value;from.value=to.value;to.value=tmp;
 });
 $('#flightDep')?.addEventListener('change',()=>{
  const dep=$('#flightDep'),ret=$('#flightRet');
  if(dep&&ret){ret.min=dep.value;if(ret.value&&ret.value<dep.value)ret.value=dep.value}
 });
 document.querySelectorAll('[data-fare]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-fare]').forEach(x=>x.classList.remove('active'));
  btn.classList.add('active');
 }));
 document.querySelectorAll('[data-search-type]').forEach(b=>b.onclick=()=>{
  const type=b.dataset.searchType,box=$('#travelResults');if(!box)return;
  if(type==='Flights'){
   const msg=$('#flightValidationMsg');
   const from=($('#flightFrom')?.value||'').trim(),to=($('#flightTo')?.value||'').trim();
   const dep=$('#flightDep')?.value||'',ret=$('#flightRet')?.value||'';
   const isRound=document.querySelector('input[name="trip"][value="roundtrip"]')?.checked;
   const travellers=$('#flightTravellers')?.value||'1 Adult, Economy';
   const fare=document.querySelector('[data-fare].active')?.dataset.fare||'Regular Fare';
   if(!from||!to){if(msg)msg.textContent='Please enter both From and To cities.';return}
   if(from.toLowerCase()===to.toLowerCase()){if(msg)msg.textContent='From and To cities must be different.';return}
   if(!dep){if(msg)msg.textContent='Please select a valid departure date.';return}
   if(isRound&&(!ret||ret<dep)){if(msg)msg.textContent='Please select a return date on or after the departure date.';return}
   if(msg)msg.textContent='';
   box.innerHTML=`<div class="demo-result"><b>${escapeHtml(from)} → ${escapeHtml(to)} (${isRound?'Round Trip':'One Way'})</b><p>Departure: ${escapeHtml(dep)}${isRound?` · Return: ${escapeHtml(ret)}`:''} · ${escapeHtml(travellers)} · ${escapeHtml(fare)}</p><p class="muted">Live airline schedules and fares are not connected in this demo.</p></div>`;
   return;
  }
  if(type==='Trains'||type==='Buses'){
   const isTrain=type==='Trains';
   const from=($(isTrain?'#trainFrom':'#busFrom')?.value||'').trim();
   const to=($(isTrain?'#trainTo':'#busTo')?.value||'').trim();
   const date=$(isTrain?'#trainDate':'#busDate')?.value||'';
   const extra=$(isTrain?'#trainClass':'#busPax')?.value||'1 Adult';
   if(!from||!to||from.toLowerCase()===to.toLowerCase()||!date){
    box.innerHTML=`<div class="demo-result"><b>Please check your ${isTrain?'train':'bus'} search</b><p>Enter distinct From and To locations and a valid travel date.</p></div>`;
    return;
   }
   box.innerHTML=`<div class="demo-result"><b>${escapeHtml(from)} → ${escapeHtml(to)} (${type})</b><p>Date: ${escapeHtml(date)} · ${escapeHtml(extra)}</p><p class="muted">Live ${type.toLowerCase()} schedules and fares are not connected in this demo.</p></div>`;
   return;
  }
  box.innerHTML=`<div class="demo-result"><b>${type} search unavailable</b><p>No live ${type.toLowerCase()} schedules, inventory or pricing are connected. No availability or fare is being shown.</p></div>`;
 });
}
function setSearchSuggestionsOpen(open){
 const input=$('#searchInput'),box=$('#suggestions');
 if(!input||!box)return;
 box.classList.toggle('open',open);
 input.setAttribute('aria-expanded',String(open));
 if(!open){input.removeAttribute('aria-activedescendant');box.dataset.active='-1'}
}
function searchNow(){
 const input=$('#searchInput'),q=input?.value.trim();
 if(q){setSearchSuggestionsOpen(false);go('/search?q='+encodeURIComponent(q))}
}
function searchImage(p){
 const image=String(p.image||p.img||'');
 if(!image)return '';
 if(/^(?:https?:|data:|\/|assets\/)/i.test(image))return image;
 return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=160&h=160&q=80`;
}
function highlightSearchMatch(value,query){
 const escaped=String(value||'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 if(!escaped)return escapeHtml(value||'');
 return String(value||'').split(new RegExp(`(${escaped})`,'ig')).map(part=>
  part.toLowerCase()===String(query).toLowerCase()?`<mark>${escapeHtml(part)}</mark>`:escapeHtml(part)
 ).join('');
}
function suggest(){
 const input=$('#searchInput'),box=$('#suggestions'),clear=$('#searchClear');
 if(!input||!box)return;
 const query=input.value.trim();
 if(clear)clear.hidden=!query;
 if(!query){box.innerHTML='';setSearchSuggestionsOpen(false);return}
 const q=query.toLowerCase();
 const matches=allCatalogProducts().filter(p=>
  `${p.name||p.title||''} ${p.brand||''} ${p.category||''} ${p.subcategory||''} ${p.desc||''}`.toLowerCase().includes(q)
 ).sort((a,b)=>{
  const aStarts=String(a.name||a.title||'').toLowerCase().startsWith(q);
  const bStarts=String(b.name||b.title||'').toLowerCase().startsWith(q);
  return Number(bStarts)-Number(aStarts);
 }).slice(0,7);
 box.dataset.active='-1';
 box.innerHTML=matches.length?matches.map((p,index)=>{
  const title=p.name||p.title||'Product';
  const image=searchImage(p);
  return `<button class="search-suggestion" id="search-option-${index}" type="button" role="option" aria-selected="false" data-search-product="${escapeHtml(p.id)}">
   ${image?`<img class="search-suggestion-image" src="${escapeHtml(image)}" alt="" loading="lazy">`:'<span class="search-suggestion-image search-suggestion-placeholder" aria-hidden="true">◇</span>'}
   <span class="search-suggestion-copy"><strong>${highlightSearchMatch(title,query)}</strong><small>${escapeHtml(p.brand||p.category||'ShopKart product')}</small></span>
   <strong class="search-suggestion-price">${p.demo?'Demo price ':''}₹${Number(p.price||0).toLocaleString('en-IN')}</strong>
  </button>`;
 }).join(''):'<p class="search-empty" role="status">No products found. Try another product, brand or category.</p>';
 setSearchSuggestionsOpen(true);
 box.querySelectorAll('[data-search-product]').forEach(button=>button.addEventListener('click',()=>{
  const product=getCatalogProduct(button.dataset.searchProduct);
  input.value=product?.name||product?.title||query;
  searchNow();
 }));
}
function moveSearchSelection(direction){
 const box=$('#suggestions'),input=$('#searchInput');
 if(!box?.classList.contains('open')||!input)return false;
 const options=[...box.querySelectorAll('[role="option"]')];
 if(!options.length)return false;
 let active=Number(box.dataset.active||-1);
 active=(active+direction+options.length)%options.length;
 options.forEach((option,index)=>option.setAttribute('aria-selected',String(index===active)));
 box.dataset.active=String(active);
 input.setAttribute('aria-activedescendant',options[active].id);
 return true;
}
function bindSearch(){
 const input=$('#searchInput'),box=$('#suggestions');
 if(!input||!box)return;
 $('#searchBtn')?.addEventListener('click',searchNow);
 $('#searchClear')?.addEventListener('click',()=>{
  input.value='';
  suggest();
  input.focus();
 });
 input.addEventListener('input',suggest);
 input.addEventListener('keydown',event=>{
  if(event.key==='ArrowDown'){event.preventDefault();moveSearchSelection(1)}
  else if(event.key==='ArrowUp'){event.preventDefault();moveSearchSelection(-1)}
  else if(event.key==='Escape'){setSearchSuggestionsOpen(false)}
  else if(event.key==='Enter'){
   event.preventDefault();
   const active=box.querySelector(`[id="${CSS.escape(input.getAttribute('aria-activedescendant')||'')}"]`);
   if(active)active.click();else searchNow();
  }
 });
 if(!window.shopKartSearchOutsideClickBound){
  document.addEventListener('click',event=>{
   if(!event.target.closest('.search-wrap'))setSearchSuggestionsOpen(false);
  });
  window.shopKartSearchOutsideClickBound=true;
 }
}
function locationModal(){
 const old=$('.modal-backdrop');if(old)old.remove();
 document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop open" id="locModal"><div class="modal"><button class="close-modal">×</button><h2>Delivery Location</h2><p id="locationStatus">Choose a location</p><button class="primary" id="useCurrentLocation">Use Your Current Location</button><input id="pinInput" placeholder="Enter area, city or PIN code"><button class="secondary" id="saveLocation">Save Manual Location</button></div></div>`);
 $('#locModal .close-modal').onclick=()=>$('#locModal').remove();
 $('#useCurrentLocation').onclick=()=>{
  const status=$('#locationStatus');status.textContent='Detecting your location...';
  if(!navigator.geolocation){status.textContent='Unable to detect your location. Please try again.';return}
  navigator.geolocation.getCurrentPosition(async pos=>{
   try{
    const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
    const data=await r.json();const a=data.address||{};const area=a.suburb||a.neighbourhood||a.city_district||a.town||a.village||'';const city=a.city||a.town||a.village||a.county||'';const stateName=a.state||'';const location=[area,city,stateName].filter(Boolean).join(', ');
    state.location=location||'Detected location';localStorage.setItem('sk-location',state.location);status.textContent=`Deliver to: ${state.location}`;setTimeout(()=>{$('#locModal')?.remove();render()},500);
   }catch(e){status.textContent='Unable to detect your location. Please try again.'}
  },err=>{status.textContent=err.code===1?'Location access denied. Please allow location permission or enter your address manually.':'Unable to detect your location. Please try again.'},{enableHighAccuracy:false,timeout:12000,maximumAge:300000});
 };
 $('#saveLocation').onclick=()=>{const v=$('#pinInput').value.trim();if(!v){alert('Enter an area, city or PIN code.');return}state.location=v;localStorage.setItem('sk-location',v);$('#locModal').remove();render()};
}
function demoAuth(){
 const v=$('#authValue').value.trim(),button=$('#authContinue'),msg=$('#authMsg');
 if(loginMode==='email'){
   button.disabled=true;button.textContent='Sending…';msg.textContent='';
   fetch('/api/auth/send-email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:v})})
     .then(async r=>{const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||'Unable to send verification email')})
     .then(()=>{msg.textContent='Verification email sent. Check your inbox.'})
     .catch(e=>{msg.textContent=e.message||'Unable to send verification email.'})
     .finally(()=>{button.textContent='Continue';button.disabled=false});
   return;
 }
 msg.textContent='Demo OTP mode: enter any 6-digit OTP.';
 const old=$('.login-form').querySelector('.otp-demo');
 if(!old)$('.login-form').insertAdjacentHTML('beforeend','<div class="otp-demo"><input id="otp" maxlength="6" inputmode="numeric" placeholder="Enter 6-digit OTP"><button class="primary" id="verifyOtp" type="button">Verify OTP</button></div>');
 $('#verifyOtp').onclick=()=>{if(!/^\d{6}$/.test($('#otp').value)){msg.textContent='Enter a valid 6-digit OTP.';return}localStorage.setItem('sk-demo-user',v);localStorage.setItem('sk-logged-in','1');const next=sessionStorage.getItem('sk-login-return');sessionStorage.removeItem('sk-login-return');go(next||'/my-account')};
}
window.addEventListener('hashchange',render);
