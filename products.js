const PHONE = "27790857139"; // WhatsApp number from the flyer
const CATEGORIES = [
  {id:"face", name:"Face", img:"images/products/glow-serum.jpg", blurb:"Serum, cream and sun care"},
  {id:"body", name:"Body", img:"images/products/body-lotion-bottle.jpg", blurb:"Lotion, soap and inner cream"},
  {id:"wellness", name:"Oils & Wellness", img:"images/products/herbal-massage-oil.jpg", blurb:"Massage oil and herbal tea"}
];
const PRODUCTS = [
 {id:"glow-serum",cat:"face",name:"Glow Serum",size:"30ml",desc:"A light serum in a dropper bottle for your face.",img:"images/products/glow-serum.jpg",details:["30ml dropper bottle","Use on the face after cleansing"]},
 {id:"face-cream",cat:"face",name:"Face Cream",size:"Jar",desc:"Your everyday cream for the face.",img:"images/products/face-cream.jpg",details:["Everyday face moisturiser","Comes in a jar"]},
 {id:"sunscreen-spf-50",cat:"face",name:"Sunscreen SPF 50",size:"100ml",desc:"UV protection for all skin types.",img:"images/products/sunscreen-spf-50.jpg",details:["Sun protection rated SPF 50","Suitable for all skin types","100ml bottle"]},
 {id:"dark-inner-cream",cat:"face",name:"Dark Inner Cream",size:"Jar",desc:"A cream made for the darker areas of the body.",img:"images/products/dark-inner-cream.jpg",details:["Made for darker areas of the body","Comes in a jar"]},
 {id:"body-lotion",cat:"body",name:"Body Lotion",size:"250ml – 400ml",desc:"Everyday body lotion to moisturise and nourish, in a jar or a pump bottle.",img:"images/products/body-lotion-bottle.jpg",
  variants:[
   {id:"bottle",label:"400ml pump bottle",img:"images/products/body-lotion-bottle.jpg"},
   {id:"bottle-all",label:"400ml pump bottle · all skin types",img:"images/products/body-lotion-bottle-allskin.jpg"},
   {id:"jar",label:"250ml gold-lid jar",img:"images/products/body-lotion-jar.jpg"}],
  details:["Moisturises and nourishes","Available as a 400ml pump bottle or a 250ml jar","Pump bottle for easy everyday use"]},
 {id:"turmeric-soap",cat:"body",name:"Turmeric Soap",size:"120g",desc:"A bar for clearer, brighter skin.",img:"images/products/turmeric-soap.jpg",details:["Brightens and evens skin tone","Reduces dark spots, acne scars and pigmentation","Fights inflammation and soothes irritated skin","Helps prevent and treat acne","Improves skin texture and radiance","Natural antibacterial properties"]},
 {id:"herbal-massage-oil",cat:"wellness",name:"Herbal Massage Oil",size:"100ml",desc:"A golden herbal oil in a pump bottle. Relax, rejuvenate and nourish.",img:"images/products/herbal-massage-oil.jpg",details:["100ml pump bottle","Relax · Rejuvenate · Nourish"]},
 {id:"herbal-tea",cat:"wellness",name:"Herbal Tea",size:"100ml",desc:"Eden glow herbal tea in a 100ml bottle. Relax, refresh and rejuvenate.",img:"images/products/herbal-tea.jpg",details:["100ml bottle","Relax · Refresh · Rejuvenate"]}
];
