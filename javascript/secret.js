const plantMinWeights = {
  easteregg: 2.85, moonflower: 1.90, starfruit: 2.85, pepper: 4.75, grape: 2.85,
  nightshade: 0.48, mint: 0.95, glowshroom: 0.70, bloodbanana: 1.42, beanstalk: 9.5,
  coconut: 13.31, candyblossom: 2.85, carrot: 0.24, strawberry: 0.28, blueberry: 0.19,
  orangetulip: 0.0499, tomato: 0.44, daffodil: 0.16, watermelon: 7.3, pumpkin: 6.9,
  mushroom: 25.9, bamboo: 3.80, apple: 2.85, corn: 1.90, cactus: 6.65, cranberry: 0.95,
  moonmelon: 7.6, durian: 7.6, peach: 1.90, cacao: 7.6, moonglow: 6.65,
  dragonfruit: 11.38, mango: 14.28, moonblossom: 2.85, raspberry: 0.71, eggplant: 4.75,
  papaya: 2.86, celestiberry: 1.90, moonmango: 14.25, passionfruit: 2.867,
  soulfruit: 23.75, chocolatecarrot: 0.2616, redlolipop: 3.7988, candysunflower: 1.428,
  lotus: 18.99, pineapple: 2.85, hive: 7.59, lilac: 2.846, rose: 0.95, foxglove: 1.9,
  purpledahlia: 11.4, sunflower: 15.65, pinklily: 5.699, nectarine: 2.807 ,honeysuckle: 11.4,
 lavender: 0.25, venusflytrap: 9.5,nectarshade: 0.75, manuka: 0.289,emberlily: 11.40,
 dandelion: 3.79,lumira: 5.69 , cocovine: 13.3,succulent: 4.75, beebalm: 0.94, 
 nectarthorn: 5.76 , violetcorn: 2.85, bendboo: 17.09, crocus: 0.285, sugarapple: 8.55,
 cursedfruit: 22.9, suncoil: 9.5, dragonpepper: 5.69,
 cauliflower: 4.74,avocado: 3.32,kiwi: 4.75,greenapple: 2.85,
 banana: 1.42,pricklypear: 6.65,feijoa: 9.5,loquat: 6.17,
 wildcarrot: 0.286, pear: 2.85, cantaloupe: 5.22,parasolflower: 5.7,
 rosydelight: 9.5, elephantears: 17.1,bellpepper: 7.61,
 aloevera: 5.22,peacelily: 0.5,travelersfruit: 11.4,delphinium: 0.285,
 lilyofthevalley: 5.69,guanabana: 3.80,pitcherplant: 11.4,rafflesia:7.6,
 fireworkflower: 19,libertylily: 6.176,boneblossom:2.85,
 horneddinoshroom: 4.94,fireflyfern: 4.77,stonebite: 0.94,
 boneboo: 14.5, paradisepetal: 2.85,burningbud:11.40,fossilight:3.79,
 amberspine: 5.7,grandvolcania: 6.65,lingonberry:0.485,
 giantpinecone:5.14,horsetail:2.85,monoblooma:0.477,spikedmango:14.25 ,
 taroflower:6.64 , serenity:0.24 ,zenflare:1.34 ,zenrocks:17.1 ,hinomai:9.5 ,mapleapple:2.85 ,
 softsunshine: 1.90,elderstrawberry: 5.70,tranquilbloom: 3.79,luckybamboo: 4.75,
 dezen: 1.90,sakurabush:1.42 ,enkaku: 4.75 ,fruitball: 5.72,
 twistedtangle:2.85 ,veinpetal: 7.8, grandtomato:7.60 ,sugarglaze:1.00 , artichoke:1.43 ,
 tallasparagus: 6.5,
 jalapeno:3.81 ,crownmelon: 4.28,tacofern:8.96,
 rhubarb: 1.90,springonion: 1.42, pricklefruit: 7.5, bittermelon: 2.85,badlandpepper: 3.33,butternutsquash: 4.5,
 kingcabbage: 7.5,onion:1.42,
 mandrake:2.85 ,mangosteen:1.42 ,goldenegg:7.6 ,poseidonplant:2.85 ,gleamroot:2.375 , 
 canarymelon:7.60 ,
 duskpuff: 2.85,amberheart:3.80 ,princessthorn:11.40 ,romanesco:7.60,flaredaisy: 1.43,
 flaremelon: 3.56,crownofthorn:0.763,callalily:7.04,glowpod:2.80,willowberry:3.80,cyclamen: 8.56,
 potato:3.80,lightshoot:1.90,glowthorn:2.85,briarrose:6.651,brusselsprouts:2.85,cocomango:14.25,sunbulb:2.85,
 broccoli:3.73,spiritflower:5.70,wispwing:9.5,auroravine: 4.27,
 pyracontha: 3.80,radish: 2.00, urchinplant: 1.00,emeraldbud: 4.75,untoldbell: 2.85,
 aetherfruit:8.56,pixiefaern:2.85,ackee:1.5,blueraspberry:0.75,hornedmelon:2.85,
 turnip:1.90 ,parsley:1.90 ,meyerlemon:0.95 ,kniphofia:6.65 ,goldenpeach:1.90 ,carnivalpumpkin:4.75 ,mapleresin:1.90 ,
 mangrove:1.57,
 frostspike:3.80,auburnpine:2.37,autumnshroom:2.85,torchflare:2.85,speargrass:2.85,firewell:4.27,fallberry:2.85,
 sundew:1.90,blackbatflower:1.66,corpseflower:7.60,infernoquince:2.85,multitrap:8.55,evomushroom:2.85,crimsonthorn:5.70,
 evobeetroot:0.95, evopumpkin:2.85,evoblueberry:1.90,navalwart:7.60,
 evo1mushroom:2.85,evo2mushroom:4.75,evo3mushroom:6.65,evo4mushroom:2.85,
 evo1beetroot:0.95,evo2beetroot:1.42,evo1beetroot:1.90,evo4beetroot:5.70,
 evo1pumpkin:2.85, evo2pumpkin:3.80,evo3pumpkin:3.80, evo4pumpkin:7.60,
 evo1blueberry:1.90,evo2blueberry:4.75, evo3blueberry:7.60,evo4blueberry:5.70,
 evo1apple:0.71 ,evo2apple:0.85 ,evo3apple:1.33 ,evo4apple:4.41,hazelnut:1.90 ,persimmon:1.90 ,acorn:5.70 ,
 acornsquash:2.85 ,ferntail:6.65 ,pecan:4.03 , fissureberry: 3.80,
 bloodredmushroom:2.85 ,jackolantern:4.27 ,ghoulroot:3.80 ,chickenfeed:5.70 ,seervine:2.61 ,
 poisonapple:3.56 ,greatpumpkin:19,banesberry:2.37,hexberry:3.80,
 bloodorange:2.85,candycornflower:0.95,wispflower:1.90,zombiefruit:2.85 ,mummyshand:4.27,weepingbranch:7.60,
 glasskiwi:3.80,severedspine:8.55,wereplant:7.60,ghostbush:4.75,devilroot:3.32,spidervine:3.80,monsterflower:5.03,
 hornedrose:1.26,buttercup:0.19,orangedelight:1.90,bananaorchid:1.90,viburnumberry:1.90,buddhashand:1.42,
 ghostpepper:3.80,baobab:6.65,trinityfruit:4.75,zebrazinkle:10.45,protea:4.75,wyrmvine:6.65,thornspire:4.27,
 daisy:1.42,bambootree:4,amberfruitshrub:4,castorbean:1.90,javabanana:2.85,peacocktail:6.65
 
};
window.plantMinWeights = plantMinWeights;
let showPriceRange = false;

let starfishActive = false;
let mouseBoosts = {
  brown: false,
  grey: false
};

function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

const debouncedCalculateValue = debounce(calculateValue, 1000);

function updateSliderLabel() {
  const slider = document.getElementById("weightSlider");
  const label = document.getElementById("sliderValueLabel");
  const multipliers = [0, 10, 20, 30, 40, 50];
  if (label && slider) {
   label.textContent = `${multipliers[parseInt(slider.value)]}%`;
  }
}

function togglePlant(changed) {
  Object.keys(plantMinWeights).forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      if (id !== changed) {
        btn.classList.remove("active");
      }
    }
  });

  const changedBtn = document.getElementById(changed);
  if (changedBtn) changedBtn.classList.add("active");

  if (plantMinWeights.hasOwnProperty(changed)) {
    const weightInput = document.getElementById("weight");
    if (weightInput) {
      weightInput.value = plantMinWeights[changed];
      weightInput.dispatchEvent(new Event('input'));
    }
  }
}

function togglePriceRange() {
  showPriceRange = !showPriceRange;
  const btn = document.getElementById("togglePriceRangeBtn");
  if (btn) {
    btn.classList.toggle("active", showPriceRange);
    btn.innerText = showPriceRange ? "Showing Price Range" : "Toggle Price Range";
  }
  debouncedCalculateValue();
}

function calculateValue() {
  let weightInput = document.getElementById('weight');
  let weight = parseFloat(weightInput?.value) || 0;


  const isActive = id => document.getElementById(id)?.classList.contains("active");

  let modifierMultiplier = 0;
  const modifiers = {'shocked':100,'frozen':10,'wet':2,'chilled':2,'choc':2,'moonlit':2,'bloodlit':4,
  'celestial':120,'disco':125,'zombified':25,'plasma':5,'voidtouched':135,'pollinated':3,'honeyglazed':5,
  'dawnbound':150,'heavenly':5,'cooked':10,'burnt':4,'molten':25,'meteoric':125,
'verdant':4,'sundried':85,'windstruck':2,'alienlike':100,'paradisal':100,'twisted':5,'galactic':120,
'aurora':90,'drenched': 5,'cloudtouched':5,'fried':8,'sandy':3,'amber':10,'clay':5,'ceramic':32,
'ancientamber':50,'oldamber':20,'friendbound':70,'tempestous':12,'infected':75,
'tranquil':20,'chakra':15,'corruptchakra':15,'toxic':15,'radioactive':55,'foxfire':90,'corruptfoxfire':90,'corrupt':20,'subzero':40,
'jackpot':15,'blitzshock':50,'touchdown':105,'static':8,'harmonisedfoxfire':190,'harmonisedchakra':35,
'sliced':50,'sauce':3,'pasta':3,'meatball':3,'acidic':15,'spaghetti':15,'aromatic':3,'oil':15,'boil':15,
'junkshock':45,'bloom':8,'eclipsed':20,'fortune':50,'lightcycle':50,'cyclonic':50,'brainrot':100,'rot':8,
'warped':75,'gnomed':15,'beanbound':100,'gloom':30,'maelstrom':100,'cosmic':240,'stormcharged':180,
'glitched':85,'glimmering':2,'corrosive':40,'abyssal':240,'flaming':25,'blazing':52,'infernal':180,'luminous':50,
'cracked':4,'ascendedchakra':230,'fall':4,'graceful':77,'gilded':15,'severed':40,'azure':75,'astral':365,'sizzled':18,
'plagued':102,'wiltproof':4,'enlightened':35,'slashbound':95,'gourmet':37,'biohazard':157,'oilboil':30,
'ghostly':25,'spooky':8,'vamp':3,'enchanted':50,'umbral':30,'shadowbound':70,'moonbled':25,
'contagion':205,'blackout':95,'blight':8,'pestilent':8,'wilted':10,'withered':20,'desolate':50,'necrotic':8,'glossy':30,
'batty':45,'leeched':70,'terran':75,'stampede':50,'arid':6,'mirage':25,'nocturnal':4,'volcanic':25,'brewed':7,'lush':3,
'monsoon':50,'wildfast':7,'twilight':4
};
  for (let mod in modifiers) {
    modifierMultiplier += isActive(mod) ? modifiers[mod] : 0;
  }

  const activePlantId = Object.keys(plantMinWeights).find(id =>
    document.getElementById(id)?.classList.contains("active")
  );

  let baseValue = activePlantId
    ? calculateBaseValueForPlant(activePlantId, weight)
    : Math.pow(weight, 2);

  let fruitMultiplier = isActive('rainbow') ? 50 : isActive('gold') ? 20 : isActive('silver') ? 5: 1;

  let modifierSum = modifierMultiplier;
  let modifierCount = Object.keys(modifiers).filter(mod => isActive(mod)).length;
  let result = Math.ceil(baseValue * fruitMultiplier * (modifierSum - modifierCount + 1));
  const plantAmount = parseInt(document.getElementById("plantAmount")?.value) || 1;
  result *= plantAmount;

  const sliderValue = parseInt(document.getElementById("weightSlider")?.value);
  const sliderMultipliers = [1.0, 1.1, 1.2, 1.3, 1.4, 1.5];
  result *= sliderMultipliers[sliderValue];

  
    const shortValue = formatShortNumber(result);
    const valueElem = document.getElementById("value");
    if (valueElem) {
      valueElem.innerText = `≈$${result.toLocaleString()} (${shortValue})`;
  }
}

let plantEntries = []; // stores added plant values for final calculation

document.getElementById("addToListBtn").addEventListener("click", () => {
  const weightInput = document.getElementById("weight");
  const plantAmountInput = document.getElementById("plantAmount");
  const weightSlider = document.getElementById("weightSlider");
  const plantList = document.getElementById("plantList");
  const finalValueDisplay = document.getElementById("finalValueDisplay");

  if (!weightInput || !plantAmountInput || !weightSlider || !plantList || !finalValueDisplay) {
    alert("Missing input fields.");
    return;
  }

  const weight = parseFloat(weightInput.value) || 0;
  const amount = parseInt(plantAmountInput.value) || 1;
  const sliderValue = parseInt(weightSlider.value) || 0;
  const sliderMultipliers = [1.0, 1.1, 1.2, 1.3, 1.4, 1.5];
  const friendMultiplier = sliderMultipliers[sliderValue];

  const isActive = id => document.getElementById(id)?.classList.contains("active");
  const fruitMultiplier = isActive("rainbow") ? 50 : isActive("gold") ? 20 : isActive('silver') ? 5 : 1;

  const activePlantId = Object.keys(plantMinWeights).find(id =>
    document.getElementById(id)?.classList.contains("active")
  );

  if (!activePlantId) {
    alert("Select a plant first!");
    return;
  }

  const baseValue = calculateBaseValueForPlant(activePlantId, weight);
  const modifiers = {
    shocked: 100, frozen: 10, wet: 2, chilled: 2, choc: 2, moonlit: 2, bloodlit: 4,
    celestial: 120, disco: 125, zombified: 25, plasma: 5, voidtouched: 135,
    pollinated: 3, honeyglazed: 5, dawnbound: 150, heavenly: 5, cooked: 10,
    burnt: 4, molten: 25, meteoric: 125, windstruck: 2, alienlike: 100, sundried: 85,
    verdant: 4, paradisal: 100, twisted: 5,corruptchakra:15,
	galactic: 120, aurora: 90,foxfire: 90,corruptfoxfire: 90,chakra: 15,
    cloudtouched: 5, drenched: 5, fried: 8, amber: 10, ceramic: 32, ancientamber: 50,
    sandy: 3, clay: 5, oldamber: 20,friendbound: 70,tempestous: 12,infected: 75,toxic: 15,
	jackpot:15, subzero:40,blitzshock: 50,touchdown: 105,static: 8,harmonisedfoxfire: 190,
	harmonisedchakra: 35,sliced: 50,acidic: 15,meatball: 3,spaghetti: 15,aromatic: 3,oil: 15,boil: 15,
	junkshock: 45,bloom: 8,eclipsed: 20,fortune: 50,lightcycle: 50,cyclonic:50,brainrot:100,rot:8,
    warped:75,gnomed:15,beanbound: 100,gloom: 30,maelstrom: 100,radioactive: 55,cosmic: 240,glitched: 85,
    glimmering: 2,corrosive: 40,stormcharged: 180,abyssal:240,flaming: 25,blazing:52,infernal:180,luminous: 50,
	cracked: 4,ascendedchakra: 230,fall:4,graceful:77,gilded:15,severed:40,azure:75,astral:365,sizzled:18,
    plagued:102,wiltproof:4,enlightened:35,slashbound:95,gourmet:37,biohazard:157,oilboil:30,ghostly:25,spooky:8,
	vamp:3,enchanted:50,umbral:30,shadowbound:70,moonbled:25,contagion:205,blackout:95,blight: 8,pestilent:8,
	wilted:10,withered:20,desolate:50,necrotic:8,glossy:30,batty:45,leeched:70,terran:75,stampede:50,arid:6,
	mirage:25,nocturnal:4,volcanic:25,brewed:7,lush:3,monsoon:50,wildfast:7,twilight:4
	
  };

  const modColors = {
    shocked: '#ffe66d', frozen: '#72bff5', wet: '#66b6e3', chilled: '#72bff5', choc: '#3d2218',
    moonlit: '#999dff', bloodlit: '#B00000', celestial: '#f04ac3', disco: '#f48fd6', zombified: '#4bb973',
    plasma: '#9d2d6f', voidtouched: '#D24CFF', pollinated: '#ffaa1c', honeyglazed: '#ffc94d',
    dawnbound: '#ffccff', heavenly: '#F2EB99', cooked: '#cc6600', burnt: '#1e1e1e',
    molten: '#e76a0b', meteoric: '#403483', windstruck: '#a2b9d1', sundried: '#cf5d00',
    alienlike: '#5cc6b1', verdant: '#386f28', paradisal: '#9dc237', twisted: '#b8b8b8',
    galactic: '#a96cd4', sandy: '#d4bf8d', clay: '#966450', ceramic: '#eab892',
    aurora: '#6258ac', cloudtouched: '#defcfc', drenched: '#5ab7eb', fried: '#974d1c',
    amber: '#ffc000', ancientamber: '#893314', oldamber: '#ac6e5e',friendbound: '#e9267e',
	infected: '#43a700',tranquil: '#ffffff',radioactive:'#62ff00',corrupt:'#b0171a',sliced:'#dfdfdf',
	junkshock:'#93f700',oil:'#32324b',subzero:'#00ffff',jackpot:'#84f570',silver:'#c0c0c0',acidic:'#8cf947',
	sauce: '#c62d23',boil: '#8aa4cf',aromatic: '#8d8130',touchdown: '#cb5f00',meatball :'#843431',
	blitzshock: '#00bbef',pasta:  '#e5cc84',static: '#fdfddf',fortune:'#FFD700',spaghetti: '#f8ba8e',
	bloom: '#97c738',eclipsed: '#24405a',lightcycle: '#ffffff',brainrot: '#fd6b6d', warped: '#bd33fb',
	maelstrom:' #0f43d7',gloom: '#444564', cosmic: '#8b8eca',stormcharged: '#8cbed5',glitched: '#d053c6',
    glimmering: '#ff87f5',abyssal: '#44136e',infernal: '#81dd62',flaming:'#B44419',cracked:'#70695F',luminous: '#5A90D1',
	corrosive:'#69DC3D',gnomed:'#3D8CBC'
  };

  const activeModifiers = Object.keys(modifiers).filter(mod => isActive(mod));
  const modSum = activeModifiers.reduce((sum, mod) => sum + modifiers[mod], 0);
  const modCount = activeModifiers.length;
  const modifierMultiplier = modSum - modCount + 1;

  const totalValue = Math.ceil(baseValue * fruitMultiplier * modifierMultiplier * amount * friendMultiplier);

  const modDisplay = activeModifiers.map(m => {
    const color = modColors[m] || "#ccc";
    const name = m.charAt(0).toUpperCase() + m.slice(1);
    return `<span style="color:${color}">${name}</span>`;
  }).join(" + ");

  const line = `${amount}x (${modDisplay}) ${weight.toFixed(2)}kg ${activePlantId} = $${totalValue.toLocaleString()}`;

  // Store + Display
  plantEntries.push(totalValue);
  const li = document.createElement("li");
li.innerHTML = `
  ${line}
  <button style="margin-left:10px; background:#444; color:white; border:none; border-radius:4px; cursor:pointer;" class="deleteBtn">🗑</button>
`;
plantList.appendChild(li);


  li.querySelector(".deleteBtn").addEventListener("click", () => {
    // Use the actual total value to remove it from the array
    const plantValue = totalValue;
    const index = plantEntries.indexOf(plantValue); // Get the correct index of the value

    if (index > -1) {
      plantEntries.splice(index, 1);  // Remove the entry from the array
    }

    li.remove();
  
  const newTotal = plantEntries.reduce((a, b) => a + b, 0);
  finalValueDisplay.innerHTML = `<strong>Total Value:</strong> $${newTotal.toLocaleString()}`;
});

  const totalSum = plantEntries.reduce((a, b) => a + b, 0);
  finalValueDisplay.innerHTML = `<strong>Total Value:</strong> $${totalSum.toLocaleString()}`;
});

function calculateBaseValueForPlant(plantId, weight) {
  switch (plantId) {
    case "easteregg": return (weight <= 2.85) ? 2256 : 277.825 * Math.pow(weight, 2);
    case "moonflower": return (weight <= 1.90) ? 8574 : 2381 * Math.pow(weight, 2);
    case "starfruit": return (weight <= 2.85) ? 13538 : 1666.6 * Math.pow(weight, 2);
    case "pepper": return (weight <= 4.75) ? 7220 : 320 * Math.pow(weight, 2);
    case "grape": return (weight <= 2.85) ? 7085 : 872 * Math.pow(weight, 2);
    case "nightshade": return (weight <= 0.48) ? 3159 : 13850 * Math.pow(weight, 2);
    case "mint": return (weight <= 0.95) ? 4738 : 5230 * Math.pow(weight, 2);
    case "glowshroom": return (weight <= 0.70) ? 271 : 532.5 * Math.pow(weight, 2);
    case "bloodbanana": return (weight <= 1.42) ? 5415 : 2670 * Math.pow(weight, 2);
    case "beanstalk": return (weight <= 9.5) ? 25270 : 280 * Math.pow(weight, 2);
    case "coconut": return (weight <= 13.31) ? 361 : 2.04 * Math.pow(weight, 2);
    case "candyblossom": return (weight <= 2.85) ? 90250 : 11111.11111 * Math.pow(weight, 2);
    case "carrot": return (weight <= 0.24) ? 18 : 275 * Math.pow(weight, 2);
    case "strawberry": return (weight <= 0.28) ? 14 : 179 * Math.pow(weight, 2);
    case "blueberry": return (weight <= 0.19) ? 18 : 500 * Math.pow(weight, 2);
    case "orangetulip": return (weight <= 0.0499) ? 767 : 300000 * Math.pow(weight, 2);
    case "tomato": return (weight <= 0.44) ? 27 : 120 * Math.pow(weight, 2);
    case "daffodil": return (weight <= 0.16) ? 903 : 25000 * Math.pow(weight, 2);
    case "watermelon": return (weight <= 7.3) ? 2708 : 61.25 * Math.pow(weight, 2);
    case "pumpkin": return (weight <= 6.90) ? 3069 : 64 * Math.pow(weight, 2);
    case "mushroom": return (weight <= 23.75) ? 136278 : 241.5 * Math.pow(weight, 2);
    case "bamboo": return (weight <= 3.80) ? 3610 : 250 * Math.pow(weight, 2);
    case "apple": return (weight <= 2.85) ? 248 : 30.53 * Math.pow(weight, 2);
    case "corn": return (weight <= 1.90) ? 36 : 10.00 * Math.pow(weight, 2);
    case "cactus": return (weight <= 6.65) ? 3069 : 69.4 * Math.pow(weight, 2);
    case "cranberry": return (weight <= 0.95) ? 1805 : 2000 * Math.pow(weight, 2);
    case "moonmelon": return (weight <= 7.6) ? 16245 : 281.2 * Math.pow(weight, 2);
    case "durian": return (weight <= 7.60) ? 6317 : 109.37 * Math.pow(weight, 2);
    case "peach": return (weight <= 1.90) ? 271 : 75 * Math.pow(weight, 2);
    case "cacao": return (weight <= 7.6) ? 10830 : 187.5 * Math.pow(weight, 2);
    case "moonglow": return (weight <= 6.65) ? 18050 : 408.45 * Math.pow(weight, 2);
    case "dragonfruit": return (weight <= 11.38) ? 4287 : 32.99 * Math.pow(weight, 2);
    case "mango": return (weight <= 14.28) ? 5866 : 28.89 * Math.pow(weight, 2);
    case "moonblossom": return (weight <= 2.85) ? 60166 : 7407.4 * Math.pow(weight, 2);
    case "raspberry": return (weight <= 0.71) ? 90 : 177.5 * Math.pow(weight, 2);
    case "eggplant": return (weight <= 4.75) ? 6769 : 300 * Math.pow(weight, 2);
    case "papaya": return (weight <= 2.86) ? 903 : 111.11 * Math.pow(weight, 2);
    case "celestiberry": return (weight <= 1.90) ? 9025 : 2500 * Math.pow(weight, 2);
    case "moonmango": return (weight <= 14.25) ? 45125 : 222.22 * Math.pow(weight, 2);
    case "passionfruit": return (weight <= 2.867) ? 3204 : 395 * Math.pow(weight, 2);
    case "soulfruit": return (weight <= 23.75) ? 6994 : 12.4 * Math.pow(weight, 2);
    case "chocolatecarrot": return (weight <= 0.2616) ? 9928 : 145096 * Math.pow(weight, 2);
    case "redlolipop": return (weight <= 3.7988) ? 45125 : 3125 * Math.pow(weight, 2);
    case "candysunflower": return (weight <= 1.428) ? 72200 : 35413 * Math.pow(weight, 2);
    case "lotus": return (weight <= 18.99) ? 15343 : 42.5 * Math.pow(weight, 2);
    case "pineapple": return (weight <= 2.85) ? 1805 : 222.5 * Math.pow(weight, 2);
    case "hive": return (weight <= 7.59) ? 55955 : 969 * Math.pow(weight, 2);
    case "lilac": return (weight <= 2.846) ? 31588 : 3899 * Math.pow(weight, 2);
    case "rose": return (weight <= 0.95) ? 4513 : 5000 * Math.pow(weight, 2);
    case "foxglove": return (weight <= 1.9) ? 18050 : 5000 * Math.pow(weight, 2);
    case "purpledahlia": return (weight <= 11.4) ? 67688 : 522 * Math.pow(weight, 2);
    case "sunflower": return (weight <= 15.65) ? 144000 : 587.78 * Math.pow(weight, 2);
    case "pinklily": return (weight <= 5.699) ? 58663 : 1806.5 * Math.pow(weight, 2);
    case "nectarine": return (weight <= 2.807) ? 35000 : 4440 * Math.pow(weight, 2);
    case "lavender": return (weight<=0.25) ? 22563 : 361008 * Math.pow(weight,2);
    case "honeysuckle": return ( weight<=11.4) ? 90250 : 694.3 * Math.pow(weight,2);
   case "venusflytrap": return (weight<=9.5) ? 76712 : 850 * Math.pow(weight,2);
case "nectarshade": return(weight<=0.75) ? 45125 : 78500 * Math.pow(weight,2);
case "manuka": return(weight<=0.289) ? 22563 : 270000 * Math.pow(weight,2);
case "emberlily": return(weight<=11.40) ? 50138 : 385.6 * Math.pow(weight,2);
case "dandelion": return(weight<=3.79) ? 45125 : 3130 * Math.pow(weight,2);
case "lumira": return(weight<=5.69) ? 76713 : 2362.5 * Math.pow(weight,2);
case "crocus": return(weight<=0.285) ? 27075 : 333333 * Math.pow(weight,2);
case "suncoil": return(weight<=9.5) ? 72200 : 800 * Math.pow(weight,2);
case "beebalm": return(weight<=0.94) ? 16245 : 18033.333*Math.pow(weight,2);
case "nectarthorn": return(weight<=5.76) ? 30083 : 906.36 * Math.pow(weight,2);
case "violetcorn": return(weight<=2.85) ? 45125 : 5555.555 * Math.pow(weight,2);
case "bendboo": return(weight<=17.09) ? 138988 : 478.5 * Math.pow(weight,2);
case "succulent": return(weight<=4.75) ? 22563 : 1000 * Math.pow(weight,2);
case "sugarapple": return(weight<=8.55) ? 43320 : 592.6 * Math.pow(weight,2);
case "cursedfruit": return(weight<=22.9) ? 15000 : 28.6 * Math.pow(weight,2);
case "cocovine": return(weight<=13.3) ? 60166 : 340 * Math.pow(weight,2);
case "dragonpepper": return(weight<= 5.69) ? 80000 : 2470 * Math.pow(weight,2);
case "cauliflower": return(weight<= 4.74) ? 36 : 1.6 * Math.pow(weight,2);
case "avocado": return(weight<= 3.32) ? 125 : 11.34 * Math.pow(weight,2);
case "greenapple": return(weight<= 2.85) ? 271 : 33.36 * Math.pow(weight,2);
case "kiwi": return(weight<= 4.75) ? 2482 : 110 * Math.pow(weight,2);
case "banana": return(weight<= 1.42) ? 1805 : 893.3 * Math.pow(weight,2);
case "pricklypear": return(weight<= 6.65) ? 6319 : 142.9 * Math.pow(weight,2);
case "feijoa": return(weight<= 9.50) ? 11733 : 130 * Math.pow(weight,2);
case "loquat": return(weight<= 6.17) ? 7220 : 189.65 * Math.pow(weight,2);
case "wildcarrot": return(weight<= 0.286) ? 22563 : 275000 * Math.pow(weight,2);
case "pear": return (weight <= 2.85) ? 18050 : 2217.5 * Math.pow(weight, 2);
case "cantaloupe": return(weight<= 5.22) ?  30685 : 1124 * Math.pow(weight,2);
case "parasolflower": return(weight<= 5.7) ? 180500 : 5555.555 * Math.pow(weight,2);
case "rosydelight": return(weight<= 9.5) ? 62273 : 690 * Math.pow(weight,2);
case "elephantears": return(weight<= 17.1) ? 69492 : 237.6 * Math.pow(weight,2);
case "bellpepper": return(weight<= 7.61) ? 4964 : 85.6 * Math.pow(weight,2);
case "aloevera": return(weight<=5.22) ? 56858 : 2085.25 * Math.pow(weight,2);
case "peacelily": return(weight<=0.5) ? 16666 : 66666 * Math.pow(weight,2);
case "travelersfruit": return(weight<=11.4) ? 48085 : 261 * Math.pow(weight,2);
case "delphinium": return(weight<=0.285) ? 21660 : 266666 * Math.pow(weight,2);
case "lilyofthevalley": return(weight<=5.69) ? 44331 : 1365 * Math.pow(weight,2);
case "guanabana": return(weight<=3.80) ? 63626 : 4406.23 * Math.pow(weight,2);
case "pitcherplant": return(weight<=11.4) ? 28800 : 222.222 * Math.pow(weight,2);
case "rafflesia": return(weight<=7.6) ? 3159 : 54.65 * Math.pow(weight,2); 
case "libertylily": return(weight<=6.176) ? 27075 : 710 * Math.pow(weight,2);
case "fireworkflower": return(weight<=19) ? 136278 : 377.5 * Math.pow(weight,2);
case "boneblossom": return(weight<=2.85) ? 180500 : 22222.22222 * Math.pow(weight,2);
case "horneddinoshroom" : return(weight<=4.94) ? 67218 : 2760 * Math.pow(weight,2);
case "fireflyfern" : return(weight<=4.75) ? 64980 : 2880 * Math.pow(weight,2);
case "stonebite" : return(weight<=0.94) ? 31545 : 35175 * Math.pow(weight,2);
case "boneboo" : return(weight<=14.5) ? 131967 : 627.5 * Math.pow(weight,2);
case "paradisepetal" : return(weight<=2.61) ? 22563 : 3305 * Math.pow(weight,2);
case "burningbud" : return(weight<=11.40) ? 63175 : 486 * Math.pow(weight,2);
case "fossilight" : return(weight<=3.79) ? 79420 : 5505 * Math.pow(weight,2);
case "horsetail" : return(weight<=2.85) ? 27075 : 3333.33333 * Math.pow(weight,2);
case "giantpinecone" : return(weight<=5.14) ? 64980 : 2875 * Math.pow(weight,2);
case "lingonberry" : return(weight<=0.485) ? 31588 : 139000 * Math.pow(weight,2);
case "grandvolcania" : return(weight<=6.65) ? 63676 : 1440 * Math.pow(weight,2);
case "amberspine" : return(weight<=5.7) ? 49638 : 1527.5 * Math.pow(weight,2);
case "monoblooma" : return(weight<=0.477) ? 19855 : 88250 * Math.pow(weight,2);
case "serenity" : return(weight<=0.24) ? 31588 : 560000 * Math.pow(weight,2);
case "softsunshine" : return(weight<=1.90) ? 40613 : 11250 * Math.pow(weight,2);
case "taroflower" : return(weight<=6.64) ? 108300 : 2451 * Math.pow(weight,2);
case "spikedmango" : return(weight<=14.25) ? 60919 : 300 * Math.pow(weight,2);
case "zenrocks" : return(weight<=17.1) ? 135375 : 462.78 * Math.pow(weight,2);
case "hinomai" : return(weight<=9.5) ? 72200: 800 * Math.pow(weight,2);
case "mapleapple" : return(weight<=2.85) ? 51521 : 6343 * Math.pow(weight,2);
case "zenflare" : return(weight<=1.34) ? 22563 : 12771 * Math.pow(weight,2);
case "dezen" : return(weight<=1.90) ? 26398 : 7325 * Math.pow(weight,2);
case "enkaku" : return(weight<=4.75) ? 55955 : 2475 * Math.pow(weight,2);
case "tranquilbloom" : return(weight<=3.79) ? 84223 : 5841 * Math.pow(weight,2);
case "sakurabush" : return(weight<=1.42) ? 25789 : 12742 * Math.pow(weight,2);
case "luckybamboo" : return(weight<=4.75) ? 58663 : 2600 * Math.pow(weight,2);
case "elderstrawberry" : return(weight<=5.7) ? 81225 : 2500 * Math.pow(weight,2);
case "fruitball" : return(weight<=5.72) ? 31588 : 972 * Math.pow(weight,2);
case "twistedtangle" : return(weight<=2.85) ? 18050 : 2222 * Math.pow(weight,2);
case "veinpetal" : return(weight<=7.8) ? 45125 : 741 * Math.pow(weight,2);
case "artichoke" : return(weight<=1.43) ? 27075 : 13365 * Math.pow(weight,2);
case "crownmelon" : return(weight<=4.28) ? 45125 : 2471 * Math.pow(weight,2);
case "sugarglaze" : return(weight<=1.00) ? 30000 : 2785 * Math.pow(weight,2);
case "jalapeno" : return(weight<=3.81) ? 27075 : 1871 * Math.pow(weight,2);
case "onion" : return(weight<=1.42) ? 9025 : 4474 * Math.pow(weight,2);
case "tallasparagus" : return(weight<=6.5) ? 65952 : 1563 * Math.pow(weight,2);
case "grandtomato" : return(weight<=7.6) ? 79420 : 1375 * Math.pow(weight,2);
case "tacofern" : return(weight<=8.96) ? 74252 : 926 * Math.pow(weight,2);
case "rhubarb" : return(weight<=1.90) ? 13538 : 3762 * Math.pow(weight,2);
case "badlandpepper" : return(weight<=3.33) ? 40613 : 3671 * Math.pow(weight,2);
case "pricklefruit" : return(weight<=7.5) ? 70312 : 1250 * Math.pow(weight,2);
case "springonion" : return(weight<=1.42) ? 27075 : 13370 * Math.pow(weight,2);
case "butternutsquash" : return(weight<=4.5) ? 28309 : 1398 * Math.pow(weight,2);
case "kingcabbage" : return(weight<=7.5) ? 83250 : 1480 * Math.pow(weight,2);
case "bittermelon" : return(weight<=2.85) ? 50960 : 6274 * Math.pow(weight,2);
case "mandrake" : return(weight<=2.85) ? 45125 : 5567 * Math.pow(weight,2);
case "mangosteen" : return(weight<=1.42) ? 45125 : 22300 * Math.pow(weight,2);
case "goldenegg" : return(weight<=7.60) ? 225625 : 3910 * Math.pow(weight,2);
case "poseidonplant" : return(weight<=2.85) ? 59163 : 7300 * Math.pow(weight,2);
case "canarymelon" : return(weight<=7.60) ? 58663 : 1016 * Math.pow(weight,2);
case "gleamroot" : return(weight<=2.375) ? 67688 : 12000 * Math.pow(weight,2);
case "duskpuff" : return(weight<=2.85) ? 31588 : 3888.888 * Math.pow(weight,2);
case "amberheart" : return(weight<=3.80) ? 157938 : 10920 * Math.pow(weight,2);
case "princessthorn" : return(weight<=11.4) ? 100278 : 771 * Math.pow(weight,2);
case "flaredaisy" : return(weight<=1.43) ? 22563 : 11085 * Math.pow(weight,2);
case "romanesco" : return(weight<=7.60) ? 149815 : 2591 * Math.pow(weight,2);
case "flaremelon" : return(weight<=3.56) ? 45125 : 3545.56 * Math.pow(weight,2);
case "crownofthorn" : return(weight<=0.763) ? 22563 : 38682 * Math.pow(weight,2);
case "callalily" : return(weight<=7.04) ? 61078 : 1232 * Math.pow(weight,2);
case "glowpod" : return(weight<=2.80) ? 27075 : 3435 * Math.pow(weight,2);
case "willowberry" : return(weight<=3.80) ? 66334 : 4596 * Math.pow(weight,2);
case "cyclamen" : return(weight<=8.56) ? 85738 : 1172 * Math.pow(weight,2);
case "potato" : return(weight<=3.80) ? 81225 : 5613 * Math.pow(weight,2);
case "broccoli" : return(weight<=3.73) ? 50138 : 3607 * Math.pow(weight,2);
case "cocomango" : return(weight<=14.25) ? 162450 : 800 * Math.pow(weight,2);
case "glowthorn" : return(weight<=2.85) ? 31588 : 1890 * Math.pow(weight,2);
case "brusselsprouts" : return(weight<=2.85) ? 108300 : 13300 * Math.pow(weight,2);
case "briarrose" : return(weight<=6.651) ? 67688 : 1530 * Math.pow(weight,2);
case "sunbulb" : return(weight<=2.85) ? 18050 : 2222.222 * Math.pow(weight,2);
case "lightshoot" : return(weight<=1.90) ? 36501 : 10080 * Math.pow(weight,2);
case "spiritflower" : return(weight<=5.70) ? 121838 : 3750 * Math.pow(weight,2);
case "wispwing" : return(weight<=9.5) ? 162450 : 1800 * Math.pow(weight,2);
case "auroravine" : return(weight<=4.27) ? 108300 : 5922 * Math.pow(weight,2);
case "pyracontha" : return(weight<=3.80) ? 37905 : 2622 * Math.pow(weight,2);
case "radish" : return(weight<=2.00) ? 40000 : 10000 * Math.pow(weight,2);
case "urchinplant" : return(weight<=8.00) ? 111111 : 1736 * Math.pow(weight,2);
case "emeraldbud" : return(weight<=4.75) ? 31866 : 1000  * Math.pow(weight,2);
case "untoldbell" : return(weight<=2.85) ? 84835 : 10455 * Math.pow(weight,2);
case "aetherfruit" : return(weight<=8.56) ? 90250 : 1234 * Math.pow(weight,2);
case "pixiefaern" : return(weight<=2.85) ? 27075 : 3333 * Math.pow(weight,2);
case "ackee" : return(weight<=1.5) ? 88888 : 39505 * Math.pow(weight,2);
case "blueraspberry" : return(weight<=0.75) ? 45000 : 80000 * Math.pow(weight,2);
case "hornedmelon" : return(weight<=2.85) ? 60166 : 7407 * Math.pow(weight,2);
case "turnip" : return(weight<=1.90) ? 10830 : 3000 * Math.pow(weight,2);
case "parsley" : return(weight<=1.90) ? 18050 : 5000 * Math.pow(weight,2);
case "meyerlemon" : return(weight<=0.95) ? 31588 : 6250 * Math.pow(weight,2);
case "kniphofia" : return(weight<=6.65) ? 99275 : 2242 * Math.pow(weight,2);
case "carnivalpumpkin" : return(weight<=4.75) ? 43320 : 1922 * Math.pow(weight,2);
case "goldenpeach" : return(weight<=1.90) ? 79420 : 21932 * Math.pow(weight,2);
case "mapleresin" : return(weight<=1.90) ? 171475 : 47337 * Math.pow(weight,2);
case "mangrove" : return(weight<=1.57) ? 135375 : 55083 * Math.pow(weight,2);
case "frostspike" : return(weight<=3.80) ? 40612 : 2812 * Math.pow(weight,2);
case "auburnpine" : return(weight<=2.37) ? 66383 : 11793 * Math.pow(weight,2);
case "autumnshroom" : return(weight<=2.85) ? 22563 : 2770 * Math.pow(weight,2);
case "speargrass" : return(weight<=2.85) ? 46028 : 5666 * Math.pow(weight,2);
case "firewell" : return(weight<=4.27) ? 101180 : 5542 * Math.pow(weight,2);
case "fallberry" : return(weight<=2.85) ? 40813 : 5017 * Math.pow(weight,2);
case "torchflare" : return(weight<=2.85) ? 59791 : 7364 * Math.pow(weight,2);
case "crimsonthorn" : return(weight<=5.70) ? 189525 : 5833 * Math.pow(weight,2);
case "sundew" : return(weight<=1.90) ? 36100 : 10000 * Math.pow(weight,2);
case "blackbatflower" : return(weight<=1.66) ? 63175 : 22900 * Math.pow(weight,2);
case "corpseflower" : return(weight<=7.60) ? 76712 : 16250 * Math.pow(weight,2);
case "infernoquince" : return(weight<=2.85) ? 117325 : 14444.4 * Math.pow(weight,2);
case "multitrap" : return(weight<=8.55) ? 162450 : 2222.22 * Math.pow(weight,2);
case "evomushroom" : return(weight<=2.85) ? 36100 : 4444.44 * Math.pow(weight,2);
case "evobeetroot" : return(weight<=0.95) ? 22562 : 25000 * Math.pow(weight,2);
case "evopumpkin" : return(weight<=2.85) ? 31588 : 3888.8 * Math.pow(weight,2);
case "evoblueberry" : return(weight<=1.90) ? 27075 : 7500 * Math.pow(weight,2);
case "navalwart" : return(weight<=7.6) ? 135375 : 2343.75 * Math.pow(weight,2);
case "evo1beetroot" : return(weight<=0.95) ? 22562 : 24999.45 * Math.pow(weight,2);
case "evo2beetroot" : return(weight<=1.42) ? 27075 : 13427.4 * Math.pow(weight,2);
case "evo3beetroot" : return(weight<=1.90) ? 31587 : 8749.86 * Math.pow(weight,2);
case "evo4beetroot" : return(weight<=5.70) ? 45125 : 1388.89 * Math.pow(weight,2);
case "evo1blueberry" : return(weight<=1.90) ? 27075 : 7500.00 * Math.pow(weight,2);
case "evo2blueberry" : return(weight<=4.75) ? 31587 : 1399.98 * Math.pow(weight,2);
case "evo3blueberry" : return(weight<=7.60) ? 36100 : 625.00 * Math.pow(weight,2);
case "evo4blueberry" : return(weight<=5.70) ? 54150 : 1666.67 * Math.pow(weight,2);
case "evo1mushroom" : return(weight<=2.85) ? 36100 : 4444.44 * Math.pow(weight,2);
case "evo2mushroom" : return(weight<=4.75) ? 40612 : 1799.98 * Math.pow(weight,2);
case "evo3mushroom" : return(weight<=6.65) ? 45125 : 1020.41 * Math.pow(weight,2);
case "evo4mushroom" : return(weight<=2.85) ? 72200 : 8888.89 * Math.pow(weight,2);
case "evo1pumpkin" : return(weight<=2.85) ? 31587 : 3888.83 * Math.pow(weight,2);
case "evo2pumpkin" : return(weight<=3.80) ? 36100 : 2500.00 * Math.pow(weight,2);
case "evo3pumpkin" : return(weight<=3.80) ? 40612 : 2812.47 * Math.pow(weight,2);
case "evo4pumpkin" : return(weight<=7.60) ? 63175 : 1093.75 * Math.pow(weight,2);
case "evo1apple" : return(weight<=0.71) ? 54150 : 106666 * Math.pow(weight,2);
case "evo2apple" : return(weight<=0.85) ? 67867 : 92592 * Math.pow(weight,2);
case "evo3apple" : return(weight<1.33) ? 81225 : 46000 * Math.pow(weight,2);
case "evo4apple" : return(weight<=4.41) ? 148912 : 7630 * Math.pow(weight,2);
case "hazelnut" : return(weight<=1.90) ? 22562 : 6250 * Math.pow(weight,2);
case "persimmon" : return(weight<=1.90) ? 54150 : 15000 * Math.pow(weight,2);
case "acorn" : return(weight<=5.70) ? 111118 : 3420 * Math.pow(weight,2);
case "acornsquash" : return(weight<=2.85) ? 14038 : 1728 * Math.pow(weight,2);
case "ferntail" : return(weight<=6.65) ? 1805 : 40.8 * Math.pow(weight,2);
case "pecan" : return(weight<=4.03) ? 90250 : 5536 * Math.pow(weight,2);
case "fissureberry" : return(weight<=3.80) ? 11732 : 812.5 * Math.pow(weight,2);
case "bloodredmushroom" : return(weight<=2.85) ? 20055 : 2469.111 * Math.pow(weight,2);
case "jackolantern" : return(weight<=4.27) ? 30083 : 1646 * Math.pow(weight,2);
case "ghoulroot" : return(weight<=3.80) ? 50138 : 3472 * Math.pow(weight,2);
case "chickenfeed" : return(weight<=3.80) ? 70193 : 2160.5 * Math.pow(weight,2);
case "seervine" : return(weight<=2.61) ? 80221 : 11753 * Math.pow(weight,2);
case "poisonapple" : return(weight<=3.56) ? 100277 : 7901 * Math.pow(weight,2);
case "greatpumpkin" : return(weight<=19) ? 162450 : 450 * Math.pow(weight,2);
case "banesberry" : return(weight<=2.37) ? 30083 : 5333.222 * Math.pow(weight,2);
case "hexberry" : return(weight<=3.80) ? 45125 : 3125 * Math.pow(weight,2);
case "bloodorange" : return(weight<=2.85) ? 126350 : 15842 * Math.pow(weight,2);
case "candycornflower" : return(weight<=0.95) ? 40111 : 44414 * Math.pow(weight,2);
case "wispflower" : return(weight<=1.90) ? 63175 : 17508 * Math.pow(weight,2);
case "zombiefruit" : return(weight<=2.85) ? 54150 : 6676 * Math.pow(weight,2);
case "mummyshand" : return(weight<=4.27) ? 100278 : 5462 * Math.pow(weight,2);
case "weepingbranch" : return(weight<=7.60) ? 140388 : 2432 * Math.pow(weight,2);
case "ghostbush" : return(weight<=4.75) ? 27526 : 1220 * Math.pow(weight,2);
case "wereplant" : return(weight<=7.60) ? 153425 : 2656.25 * Math.pow(weight,2);
case "glasskiwi" : return(weight<=3.80) ? 58663 : 1221 * Math.pow(weight,2);
case "severedspine" : return(weight<=8.55) ? 89329 : 4062.5 * Math.pow(weight,2);
case "devilroot" : return(weight<=3.32) ? 60166 : 5442 * Math.pow(weight,2);
case "spidervine" : return(weight<=3.80) ? 40111 : 2777.75 * Math.pow(weight,2);
case "monsterflower" : return(weight<=5.03) ? 61069 : 2408.89 * Math.pow(weight,2);
case "hornedrose" : return (weight <= 1.26) ? 16245  : 10175.75 * Math.pow(weight, 2);
case "buttercup": return (weight <= 0.19) ? 541    : 15000 * Math.pow(weight, 2);
case "orangedelight" : return (weight <= 1.90) ? 22562  : 6250 * Math.pow(weight, 2);
case "bananaorchid"  : return (weight <= 1.90) ? 21660  : 6000 * Math.pow(weight, 2);
case "viburnumberry": return (weight <= 1.90) ? 31587  : 8750 * Math.pow(weight, 2);
case "buddhashand": return (weight <= 1.42) ? 43320  : 21333.25 * Math.pow(weight, 2);
case "ghostpepper": return (weight <= 3.80) ? 70193  : 4861.0625 * Math.pow(weight, 2);
case "baobab": return (weight <= 6.65) ? 108300 : 2448.97959184 * Math.pow(weight, 2);
case "trinityfruit": return (weight <= 4.75) ? 140388 : 6222.2 * Math.pow(weight, 2);
case "zebrazinkle" : return (weight <= 10.45) ? 234650 : 2148 * Math.pow(weight, 2);
case "wyrmvine" : return (weight <= 6.65) ? 108300 : 2449 * Math.pow(weight, 2);
case "protea" : return (weight <= 4.75) ? 45125 : 2000 * Math.pow(weight, 2);
case "thornspire" : return (weight <= 4.27) ? 90250 : 4950 * Math.pow(weight, 2);
case "daisy": return (weight <= 1.42) ? 18050  : 8888.75 * Math.pow(weight, 2);
case "bambotree": return (weight <= 4.00) ? 35000  : 2187.48 * Math.pow(weight, 2);
case "amberfruitshrub" : return (weight <= 4.00) ? 40500  : 2552.84 * Math.pow(weight, 2);
case "castorbean" : return (weight <= 1.90) ? 48133  : 13333.25 * Math.pow(weight, 2);
case "javabanana": return (weight <= 2.85) ? 83230  : 10247 * Math.pow(weight, 2);
case "peacocktail" : return (weight <= 6.65) ? 135375 : 3061 * Math.pow(weight, 2);



    default: return Math.pow(weight, 2);
  }
}



function formatShortNumber(num) {
  const units = ["", "Thousand", "Million", "Billion", "Trillion", "Quadrillion", "Quintillion", "Sextillion", "Septillion", "Octillion", "Nonillion", "Decillion"];
  let unitIndex = 0;

  while (num >= 1000 && unitIndex < units.length - 1) {
    num /= 1000;
    unitIndex++;
  }

  return `${num.toFixed(3)} ${units[unitIndex]}`;
}


function calculatePetGrowth() {
  const targetAge = parseInt(document.getElementById('targetAge').value);
  const currentAge = parseInt(document.getElementById('currentAge').value);
  const owlCount = parseInt(document.getElementById('owlCount').value) || 0;
  const owlXp = parseFloat(document.getElementById("owlXpPerSecond")?.value);

  if (
    isNaN(targetAge) || isNaN(currentAge) ||
    targetAge < 1 || targetAge > 100 || currentAge < 1 || currentAge >= targetAge
  ) {
    document.getElementById('petGrowthResult').innerText = "Please enter valid ages (1–100) and ensure target age > current age.";
    return;
  }
const mouseSelected = mouseBoosts.brown || mouseBoosts.grey || starfishActive;
const maxOwls = (mouseBoosts.brown || mouseBoosts.grey || starfishActive) ? 7 : 8;

if (owlCount > maxOwls) {
  document.getElementById('petGrowthResult').innerText = 
    `You can only have up to ${maxOwls} owls in total${mouseSelected ? " when a mouse or starfish is selected." : "."};`
  return;
}
function xpForAge(age) {
  // XP required at a given age to reach the next age
  if (age === 1) return 20;
  if (age === 2) return 81;

  let xpPrev2 = 20; // XP to go from age 1 → 2
  let xpPrev1 = 81; // XP to go from age 2 → 3
  let xpCurrent = 0;

  for (let i = 3; i <= age; i++) {
    xpCurrent = 2 * xpPrev1 - xpPrev2 + 43;
    xpPrev2 = xpPrev1;
    xpPrev1 = xpCurrent;
  }

  return xpCurrent;
}
function sumXpBetweenLevels(startAge, targetAge) {
  let totalXp = 0;
  for (let age = startAge ; age <= targetAge-1; age++) {
    totalXp += xpForAge(age);
  }
  return totalXp;
}
  const xpStart = xpForAge(currentAge);
  const xpEnd = xpForAge(targetAge);
  const totalXpRequired = sumXpBetweenLevels(currentAge, targetAge);
const baseXpRate = 0.52;
let totalXpRate = 0.52;

  if (document.getElementById('smallPetTreat').checked) {
    totalXpRate += 2.2; // Small Pet Treat XP boost
  }

  if (document.getElementById('mediumPetTreat').checked) {
    totalXpRate += 4.4; // Medium Pet Treat XP boost
  }

const extraXpPercent = parseFloat(document.getElementById("additionalXpPercent")?.value) || 0;

for (let i = 0; i < owlCount; i++) {
  const owlInput = document.getElementById(`owlXp_${i}`);
  const xp = parseFloat(owlInput?.value);
  if (!isNaN(xp)) {
    totalXpRate += xp;
  }
}

const brownXp = parseFloat(document.getElementById("brownMouseXp")?.value);
if (!isNaN(brownXp) && mouseBoosts.brown) totalXpRate += brownXp / (8 * 60);

const greyXp = parseFloat(document.getElementById("greyMouseXp")?.value);
if (!isNaN(greyXp) && mouseBoosts.grey) totalXpRate += greyXp / (10 * 60);

const starfishXp = parseFloat(document.getElementById("starfishXp")?.value);
if (!isNaN(starfishXp) && starfishActive) totalXpRate += starfishXp;

const customXp = parseFloat(document.getElementById("customXpPerSecond")?.value);
if (!isNaN(customXp)) totalXpRate += customXp;

// Apply percentage bonus
totalXpRate *= 1 + (extraXpPercent / 100);




 let timeInSeconds = totalXpRequired / totalXpRate;

let totalMouseXpPerSec = 0;
if (mouseBoosts.brown) {
  totalMouseXpPerSec += 750 / (8 * 60);  // every 8 minutes
}
if (mouseBoosts.grey) {
  totalMouseXpPerSec += 500 / (10 * 60); // every 10 minutes
}

if (totalMouseXpPerSec > 0) {
  
  timeInSeconds = totalXpRequired / (totalXpRate + totalMouseXpPerSec);
}
  const timeInHours = timeInSeconds / 3600;

  document.getElementById('petGrowthResult').innerHTML = 
    `XP Rate: <strong>≈${totalXpRate.toFixed(2)} XP/s</strong><br>
Total XP Required: <strong>${totalXpRequired}</strong><br>
Time: <strong>${timeInSeconds.toFixed(0)}s</strong> (${timeInHours.toFixed(2)} hrs)`
  ;
}


window.calculatePetGrowth = calculatePetGrowth;

function toggleStarfish() {
  const btn = document.getElementById("starfishBtn");
  const brownBtn = document.getElementById("brownMouseBtn");
  const greyBtn = document.getElementById("greyMouseBtn");

  starfishActive = !starfishActive;

  if (starfishActive) {
    mouseBoosts.brown = false;
    mouseBoosts.grey = false;
    brownBtn?.classList.remove("active");
    greyBtn?.classList.remove("active");
  }

  btn?.classList.toggle("active", starfishActive);
}
window.toggleStarfish = toggleStarfish;

function toggleMouse(type) {
  const brownBtn = document.getElementById("brownMouseBtn");
  const greyBtn = document.getElementById("greyMouseBtn");

if (type === "brown") {
  const willBeActive = !mouseBoosts.brown;
  mouseBoosts.brown = willBeActive;
  mouseBoosts.grey = false;

  brownBtn.classList.toggle("active", willBeActive);
  greyBtn.classList.remove("active");

  starfishActive = false;
  const starfishBtn = document.getElementById("starfishBtn");
  starfishBtn?.classList.remove("active");
}

if (type === "grey") {
  const willBeActive = !mouseBoosts.grey;
  mouseBoosts.grey = willBeActive;
  mouseBoosts.brown = false;

  greyBtn.classList.toggle("active", willBeActive);
  brownBtn.classList.remove("active");

  starfishActive = false;
  const starfishBtn = document.getElementById("starfishBtn");
  starfishBtn?.classList.remove("active");
}
}
window.toggleMouse = toggleMouse;

function clearMutations() {
  document.querySelectorAll('.modifier-button').forEach(btn => {
    btn.classList.remove("active", "disabled");
  });

  updateSelectedModifiersDisplay();
  debouncedCalculateValue();
}

document.addEventListener("DOMContentLoaded", () => {
  const weightInput = document.getElementById("weight");
  if (weightInput) {
    weightInput.addEventListener("blur", function () {
      const val = parseFloat(this.value);
      if (!isNaN(val)) {
        this.value = val.toFixed(3);
      }
    });
  }
});


function calculateWeightFromValue() {
const rawInput = document.getElementById("valueInput")?.value || "";
const cleanedInput = rawInput.replace(/,/g, '');
const valueInput = parseFloat(cleanedInput);
  const amount = 1; // assuming single plant
  const sliderValue = parseInt(document.getElementById("weightSlider")?.value) || 0;
  const sliderMultipliers = [1.0, 1.1, 1.2, 1.3, 1.4, 1.5];
  const multiplier = sliderMultipliers[sliderValue];

  const isActive = id => document.getElementById(id)?.classList.contains("active");
  const fruitMultiplier = isActive('rainbow') ? 50 : isActive('gold') ? 20 : isActive('silver') ? 5 : 1;

  const modifiers = {
shocked: 100, frozen: 10, wet: 2, chilled: 2, choc: 2, moonlit: 2, bloodlit: 4,
    celestial: 120, disco: 125, zombified: 25, plasma: 5, voidtouched: 135,
    pollinated: 3, honeyglazed: 5, dawnbound: 150, heavenly: 5, cooked: 10,
    burnt: 4, molten: 25, meteoric: 125, windstruck: 2, alienlike: 100, sundried: 85,
    verdant: 4, paradisal: 100, twisted: 5,corruptchakra:15,
	galactic: 120, aurora: 90,foxfire: 90,corruptfoxfire: 90,chakra: 15,
    cloudtouched: 5, drenched: 5, fried: 8, amber: 10, ceramic: 32, ancientamber: 50,
    sandy: 3, clay: 5, oldamber: 20,friendbound: 70,tempestous: 12,infected: 75,toxic: 15,
	jackpot:15, subzero:40,blitzshock: 50,touchdown: 105,static: 8,harmonisedfoxfire: 190,
	harmonisedchakra: 35,sliced: 50,acidic: 15,meatball: 3,spaghetti: 15,aromatic: 3,oil: 15,boil: 15,
	junkshock: 45,bloom: 8,eclipsed: 20,fortune: 50,lightcycle: 50,cyclonic:50,brainrot:100,rot:8,
    warped:75,gnomed:15,beanbound: 100,gloom: 30,maelstrom: 100,radioactive: 55,cosmic: 240,glitched: 85,
    glimmering: 2,corrosive: 40,stormcharged: 180,abyssal:240,flaming: 25,blazing:52,infernal:180,luminous: 50,
	cracked: 4,ascendedchakra: 230,fall:4,graceful:77,gilded:15,severed:40,azure:75,astral: 365,sizzled:18,
    plagued: 102,wiltproof: 4,enlightened:35,slashbound:95,gourmet:37,biohazard:157,oilboil:30,ghostly:25,spooky:8,
	vamp:3,enchanted: 50,umbral:30,shadowbound:70,moonbled:25,contagion:205,blackout:95,blight: 8,pestilent:8,
	wilted:10,withered:20,desolate:50,necrotic:8,glossy:30,batty: 45,leeched:70,terran:75,stampede:50,arid:6,
	mirage:25,nocturnal:4,volcanic:25,brewed:7,lush:3,monsoon:50,wildfast:7,twilight:4
};
  let modifierMultiplier = 0;
  for (let mod in modifiers) {
    if (isActive(mod)) modifierMultiplier += modifiers[mod];
  }

  const activePlantId = Object.keys(plantMinWeights).find(id =>
    document.getElementById(id)?.classList.contains("active")
  );
  if (!activePlantId || isNaN(valueInput) || valueInput <= 0) {
    document.getElementById("weightFromValue").innerText = "Please select a plant and input a valid value.";
    return;
  }

  const modifierCount = Object.keys(modifiers).filter(mod => isActive(mod)).length;
  const divisor = fruitMultiplier * (modifierMultiplier - modifierCount + 1) * amount * multiplier;
  const baseValue = valueInput / divisor;

  let weightSquared = baseValue / getPlantBaseMultiplier(activePlantId);
  let weight = Math.sqrt(weightSquared);
 const minWeight = plantMinWeights[activePlantId];
if (weight < minWeight) {
  document.getElementById("weightFromValue").innerText = `Estimated weight: ≤${minWeight.toFixed(3)} kg`;
} else {
  document.getElementById("weightFromValue").innerText = `Estimated weight: ≈${weight.toFixed(3)} kg`;
}
}
function getPlantBaseMultiplier(plantId) {
  const testWeight = (plantMinWeights[plantId] ?? 1) + 1;
  const value = calculateBaseValueForPlant(plantId, testWeight);
  return value / Math.pow(testWeight, 2);
}

function generateOwlInputs() {
  const count = parseInt(document.getElementById("owlCount").value) || 0;
  const container = document.getElementById("owlXpInputs");
  container.innerHTML = "<label>Owls Individual XP/s:</label>";
  
   if (count > 8) {
    count = 8;
    document.getElementById("owlCount").value = 8; // reflect corrected value in UI
  }

  for (let i = 0; i < count; i++) {
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = `Owl ${i + 1} XP/s`;
    input.id = `owlXp_${i}`;
    input.value = "0.25";
    input.style.width = "120px";
    container.appendChild(input);
  }
}
window.generateOwlInputs = generateOwlInputs;

function generateKiwiInputs() {
  let kiwiCount = parseInt(document.getElementById("kiwiCount").value) || 0;
  let eagleCount = parseInt(document.getElementById("eagleCount").value) || 0;

  // Clamp total to 8
  if (kiwiCount + eagleCount > 8) {
    kiwiCount = Math.max(0, 8 - eagleCount);
    document.getElementById("kiwiCount").value = kiwiCount;
  }

  const container = document.getElementById("kiwiFirstRow");
  container.innerHTML = "";

  for (let i = 0; i < kiwiCount; i++) {
    const div = document.createElement("div");
    div.innerHTML = `
      Kiwi ${i + 1}: Every 
      <input type="number" id="kiwiCooldown_${i}" placeholder="Cooldown (s)" style="width: 80px;" />s,
      reduce by 
      <input type="number" id="kiwiReduction_${i}" placeholder="Reduce (s)" style="width: 80px;" />s
    `;
    container.appendChild(div);
  }
}
function generateEagleInputs() {
  let eagleCount = parseInt(document.getElementById("eagleCount").value) || 0;
  let kiwiCount = parseInt(document.getElementById("kiwiCount").value) || 0;

  if (kiwiCount + eagleCount > 8) {
    eagleCount = Math.max(0, 8 - kiwiCount);
    document.getElementById("eagleCount").value = eagleCount;
  }

  const container = document.getElementById("eagleFirstRow");
  container.innerHTML = "";

  for (let i = 0; i < eagleCount; i++) {
    const div = document.createElement("div");
    div.innerHTML = `
      Eagle ${i + 1}: Every 424s,reduce by 70.4s,70.4% chance to reduce by:,
      <input type="number" id="eagleMultiplier_${i}" placeholder="x" style="width: 60px;" />
    `;
    container.appendChild(div);
  }
}

function calculateEggHatch() {
  const hours = parseFloat(document.getElementById("eggHatchHours").value) || 0;
  const minutes = parseFloat(document.getElementById("eggHatchMinutes").value) || 0;
  let hatchTime = (hours * 3600) + (minutes * 60); // seconds left

  const speedBonus = parseFloat(document.getElementById("hatchSpeedBonus").value) || 0;
  const speedMultiplier = 1 + speedBonus / 100;

  // Gather Kiwi data
  const kiwiCount = parseInt(document.getElementById("kiwiCount").value) || 0;
  let kiwis = [];
  for (let i = 0; i < kiwiCount; i++) {
    const cooldown = parseFloat(document.getElementById(`kiwiCooldown_${i}`)?.value) || 0;
    const reduction = parseFloat(document.getElementById(`kiwiReduction_${i}`)?.value) || 0;
    if (cooldown > 0 && reduction > 0) {
      kiwis.push({ cooldown, reduction, next: cooldown });
    }
  }

  const eagleCount = parseInt(document.getElementById("eagleCount").value) || 0;
  let totalEagleReduction = 0;
  for (let i = 0; i < eagleCount; i++) {
    const multiplier = parseFloat(document.getElementById(`eagleMultiplier_${i}`).value) || 1; // user input multiplier

    // Calculate reduction for each eagle and sum them
    totalEagleReduction += 70.4 * (0.704 * multiplier);
  }

  // Simulate per second
  let realTime = 0;
  while (hatchTime > 0 && realTime < 999999) {
    realTime++;

    // Tick hatch time by hatch speed
    hatchTime -= speedMultiplier;

    // Apply Kiwi effects
    for (const kiwi of kiwis) {
      kiwi.next--;
      if (kiwi.next <= 0) {
        hatchTime -= kiwi.reduction;
        kiwi.next = kiwi.cooldown;
      }
    }

if (realTime % 424 === 0) {
      hatchTime -= totalEagleReduction;
    }

    // Clamp to 0
    hatchTime = Math.max(0, hatchTime);
  }

  const finalH = Math.floor(realTime / 3600);
  const finalM = Math.floor((realTime % 3600) / 60);
  const finalS = Math.floor(realTime % 60);

  document.getElementById("eggHatchResult").innerHTML = `
    Final hatch time: <strong>${finalH}h ${finalM}min ${finalS}s</strong>
  `;
}

function resetEggHatchForm() {
  // Reset static inputs
  document.getElementById("eggHatchHours").value = "";
  document.getElementById("eggHatchMinutes").value = "";
  document.getElementById("hatchSpeedBonus").value = 0;
  document.getElementById("kiwiCount").value = 0;
  document.getElementById("eagleCount").value = 0;

  // Clear result
  document.getElementById("eggHatchResult").innerHTML = "";

  // Clear generated rows
  document.getElementById("kiwiFirstRow").innerHTML = "";
  document.getElementById("eagleFirstRow").innerHTML = "";
}


function applyElephantToBase(base, mode) {
  const STEP = 0.1;
  let cap;

  if (mode === "normal") {
    cap = 3.5;
  } else if (mode === "rainbow") {
    cap = 5.5;
  } else {
    // No Elephant
    return base;
  }

  const round2 = (x) => Math.round(x * 100) / 100;
  let current = base;

  // If it *already* displays as >= cap, no boost
  if (round2(current) >= cap) {
    return Number(current.toFixed(3));
  }

  // Otherwise, keep adding 0.1 until the DISPLAYED value hits the cap
  while (round2(current) < cap) {
    current += STEP;
    if (current > cap + 1) break; // safety guard
  }

  return Number(current.toFixed(3));
}

function calculatePetWeights() {
  const age = parseInt(document.getElementById('petWeightAge').value);
  const weight = parseFloat(document.getElementById('petWeightCurrent').value);

  if (isNaN(age) || isNaN(weight) || age < 1 || age > 125 || weight < 0) {
    document.getElementById('petWeightResults').innerText = "Please enter valid inputs.";
    return;
  }

  // Growth multiplier: each age adds +10% of base (so Age 1 weight = base * 1.1)
  const multiplier = 0.1;

  // Reconstruct "Age 0" base from (age, weight)
  // weight_at_age = base0 * (1 + multiplier * age)
  const baseAge0 = weight / (1 + multiplier * age);

  // Read Elephant bonus amount from input (kg)
  const elephantBonus = parseFloat(document.getElementById('elephantBonus')?.value || "0");

  // --- Simple elephant bonus logic: add the bonus directly to the base ---
  function applyElephantToBase(base, bonus) {
    const round2 = x => Math.round(x * 100) / 100;
    return round2(base + bonus);
  }

  const baseForCurve = applyElephantToBase(baseAge0, elephantBonus);

  // Generate weights for Age 0–125 using the (possibly boosted) base
  const resultLines = [];

  for (let a = 0; a <= 125; a++) {
    const w = baseForCurve * (1 + multiplier * a);
    resultLines.push(`Age ${a}: ${w.toFixed(2)} kg`);
  }

  // Weight class line uses Age 1 **after** Elephant
  const age1Weight = baseForCurve * (1 + multiplier * 1);
  const tierInfo = classifyWeightAge1(age1Weight);

  const tierSpan = document.getElementById('age1TierText');
  if (tierSpan) {
    tierSpan.textContent = `${tierInfo.label} · Age 1 ≈ ${age1Weight.toFixed(2)} kg`;
  }

  // Show list in the scrollable box with HTML line breaks
  const resultBox = document.getElementById('ageListDisplay');
  if (resultBox) {
    resultBox.innerHTML = resultLines.map(line => `<div>${line}</div>`).join('');
    resultBox.style.display = "block";
    document.getElementById('toggleAgeListBtn').textContent = "Hide Age 1–125";
  }

  document.getElementById('petWeightResults').innerHTML =
    `<span style="color:#ffd700;">THESE ARE APPROXIMATIONS!!!</span>`;
}

window.calculatePetWeights = calculatePetWeights;

// helper stays the same
function age1BaseWeight(age, currentWeight) {
  const multiplier = 0.1;
  return currentWeight / (1 + multiplier * age);
}



function updateAge1TierLabel() {
  const ageInput = document.getElementById('petWeightAge');
  const weightInput = document.getElementById('petWeightCurrent');
  const labelSpan = document.getElementById('age1TierText');

  if (!ageInput || !weightInput || !labelSpan) return;

  const age = parseInt(ageInput.value);
  const weight = parseFloat(weightInput.value);

  if (isNaN(age) || isNaN(weight) || age < 1 || age > 125 || weight < 0) {
    labelSpan.textContent = '—';
    return;
  }

  const multiplier = 0.1;

  // Reconstruct Age 0 base
  const baseAge0 = weight / (1 + multiplier * age);

  const elephantBonus = parseFloat(document.getElementById('elephantBonus')?.value || "0");

  function applyElephantToBase(base, bonus) {
    const round2 = x => Math.round(x * 100) / 100;
    return round2(base + bonus);
  }

  const baseForCurve = applyElephantToBase(baseAge0, elephantBonus);

  const age1Weight = baseForCurve * (1 + multiplier * 1);
  const tierInfo = classifyWeightAge1(age1Weight);

  labelSpan.textContent = `${tierInfo.label} · Age 1 ≈ ${age1Weight.toFixed(2)} kg`;
}


function classifyWeightAge1(w1) {
  if (w1 >= 10) return { label: "Godly",        color: "#ffd700" };
  if (w1 >= 8)  return { label: "Titanic",      color: "#ff6b6b" };
  if (w1 >= 7)  return { label: "Semi Titanic", color: "#ffb3b3" };
  if (w1 >= 5)  return { label: "Huge",         color: "#74c0fc" };
  if (w1 >= 4)  return { label: "Semi Huge",    color: "#b2f2bb" };
  return          { label: "Normal",            color: "#ced4da" };
}

function wirePetWeightAgeTier() {
  const ageEl = document.getElementById('petWeightAge');
  const wEl   = document.getElementById('petWeightCurrent');
  if (!ageEl || !wEl) return;

  // Use property handlers to avoid stacking multiple listeners on re-render
  ageEl.oninput = updateAge1TierLabelDebounced;
  wEl.oninput   = updateAge1TierLabelDebounced;

  // Immediate update when value committed (e.g., arrow-step, blur)
  ageEl.onchange = updateAge1TierLabel;
  wEl.onchange   = updateAge1TierLabel;

  // Initial render
  updateAge1TierLabel();
}
