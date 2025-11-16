function formatSeconds(sec) {
  const minutes = Math.floor(sec / 60);
  const seconds = Math.round(sec % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}


window.isGold = false;
window.isRainbow = false;


window.pets = {
  lobster: {
    name: 'lobster',
    variables: 4,
    text: `Every DisplayBox1m, DisplayBox2 chance a nearby plant becomes molten.
           Every DisplayBox3m, DisplayBox4 chance a nearby plant becomes Meteoric.`,
    formulas: [
 { id: 'DisplayBox1', formula: (w) => {
 const toybase =900;
  const base = window.isRainbow ? 720 : (window.isGold ? 810 : 900);
  return toyMinus(base,toybase) - (w * 4.5);
}},
{ id: 'DisplayBox2', formula: (w) => {
const toybase=20;
  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
  return toyPlus(base,toybase) + (w * 0.10);
}},
{ id: 'DisplayBox3', formula: (w) => {
const toybase=1800;
  const base = window.isRainbow ? 1440 : (window.isGold ? 1620 : 1800);
  return toyMinus(base,toybase) - (w * 9);
}},
{ id: 'DisplayBox4', formula: (w) => {
const toybase=10;
  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
  return toyPlus(base,toybase) + (w * 0.10);
}}
    ]
  },
  kiwi: {
    name: 'kiwi',
    variables: 2,
    text: `Every DisplayBox1s, goes to the egg with the highest hatch time,
	and reduces its hatch time by DisplayBox2`,
    formulas: [
{ id: 'DisplayBox1', formula: (w) => {
const toybase=60;
  const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);
  return Math.max(5, toyMinus(base,toybase) - w);
}},
{ id: 'DisplayBox2', formula: (w) => {
const toybase=25;
	  const base=window.isRainbow ? 30 : (window.isGold ? 27.5 : 25);
      return toyPlus(base,toybase) + (w * 0.25); 
	  } }
    ]
  },
  bloodkiwi: {
    name: 'bloodkiwi',
    variables: 3,
    text: `Every DisplayBox1s, goes to the egg with the highest hatch time,
	and reduces its hatch time by DisplayBox2.Increase egg hatchspeed by DisplayBox3 `,
    formulas: [
     { id: 'DisplayBox1', formula: (w) => {
	 const toybase=60;
    const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);
    return Math.max(10, toyMinus(base,toybase) - w);
  }},
  { id: 'DisplayBox2', formula: (w) => {
  const toybase=45;
    const base = window.isRainbow ? 54 : (window.isGold ? 49.5 : 45);
    return toyPlus(base,toybase) + (w * 0.45);
  }},
  { id: 'DisplayBox3', formula: (w) => {
  const toybase=20;
    const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
    return toyPlus(base,toybase) + (w * 0.22);
  }}
    ]
  },
   mimic: {
    name: 'mimic',
    variables: 1,
    text: `Every DisplayBox1m, Mimics and copies an ability
from another pet and performs its ability.`,
    formulas: [
     { id: 'DisplayBox1', formula: (w) => {
	 const toybase=1212;
    const base = window.isRainbow ? 969.6 : (window.isGold ? 1090.8 : 1212);
    return Math.max(15, toyMinus(base,toybase) - (w * 12));
  }}
    ]
  },
  capybara: {
    name: 'capybara',
    variables: 2,
    text: `All pets within DisplayBox1 studs , won't lose hunger and
will gain DisplayBox2 XP every second!.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=14.5;
    const base = window.isRainbow ? 17.4 : (window.isGold ? 15.95 : 14.5);
    return toyPlus(base,toybase) + (w * 0.25);
  }},
  { id: 'DisplayBox2', formula: (w) => {
  const toybase=3.0;
    const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3.0);
    return Math.min(30, toyPlus(base,toybase) + (w * 0.3));
  }}
    ]
  },
   sloth: {
    name: 'sloth',
    variables: 1,
    text: `Every DisplayBox1m, goes to a nearby fruit and does-a-cooking!
	Applying Pasta,Sauce or Meatball mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=840;
	  const base = window.isRainbow ? 672 : (window.isGold ? 756 : 840);
       return Math.max(15, toyMinus(base,toybase) - (w * 3.33)); }
	  }
    ]
  },
   dilo: {
    name: 'dilo',
    variables: 4,
    text: `Every DisplayBox1m, Opens its frills and spits out venom!The venom spreads to DisplayBox2,
	other random pets, advancing cooldowns by DisplayBox3 OR granting DisplayBox4 XP!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=845;
	  const base = window.isRainbow ? 672 : (window.isGold ? 760.5 : 845);
       return Math.max(60, toyMinus(base,toybase) - (w * 8.38)); }  
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=3;
	   const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
       return Math.min(5, toyPlus(base,toybase) + (w * 0.20)); } 
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=40;
	 const base = window.isRainbow ? 48 : (window.isGold ? 44 : 40);
       return toyPlus(base,toybase) + (w * 0.25); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=500;
	  const base = window.isRainbow ? 600 : (window.isGold ? 550: 500);
       return Math.min(2500, toyPlus(base,toybase) + (w * 40)); }
	  }
    ]
  },
  rainbowdilo: {
    name: 'rainbowdilo',
    variables: 4,
    text: `Every DisplayBox1m, Opens its frills and spits out venom!The venom spreads to DisplayBox2,
	other random pets, advancing cooldowns by DisplayBox3 OR granting DisplayBox4 XP!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=642;
	  const base = window.isRainbow ? 513.6 : (window.isGold ? 577.8 : 642);
       return Math.max(60,toyMinus(base,toybase) - (w * 6.36)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=3.0;
	 const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3.0);
       return Math.min(12, toyPlus(base,toybase) + (w * 0.20)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=80;
	  const base = window.isRainbow ? 96 : (window.isGold ? 88 : 80);
       return Math.min(160,toyPlus(base,toybase) + w); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=1000;
	   const base = window.isRainbow ? 1200 : (window.isGold ? 1100 : 1000);
       return Math.min(6000,toyPlus(base,toybase) + (w * 80)); }
	  }
    ]
  },
  peacock: {
    name: 'peacock',
    variables: 3,
    text: `Every DisplayBox1m, Fans its feathers and all active pets within DisplayBox2 studs will advance 
	cooldowns for their abilities by DisplayBox3`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=605.4;
	    const base = window.isRainbow ? 484.32 : (window.isGold ? 544.86 : 605.4);
       return Math.max(15, toyMinus(base,toybase) - (w * 6)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	 const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return toyPlus(base,toybase) + (w * 0.2); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=65;
	 const base = window.isRainbow ? 78 : (window.isGold ? 71.5 : 65);
       return toyPlus(base,toybase) + (w * 0.6); }
	  },
    ]
  },
  mooncat: {
    name: 'mooncat',
    variables: 4,
    text: `Every DisplayBox1s,naps for DisplayBox2s ,new fruit within DisplayBox2 will be
	DisplayBox3x Larger!.DisplayBox4% Chance Night Type fruit stays after harvest`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=69.1;
	  const base = window.isRainbow ? 55.28 : (window.isGold ? 62.19 : 69.1);
       return Math.max(5, toyMinus(base,toybase) - (w * 0.8)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=20.20;
	  const base = window.isRainbow ? 24.24 : (window.isGold ? 22.22 : 20.20);
       return  toyPlus(base,toybase) + (w * 0.15); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=1.51;
	 const base = window.isRainbow ? 1.81 : (window.isGold ? 1.66 : 1.51);
       return toyPlus(base,toybase) + (w * 0.02); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	   const toybase=6.3;
	  const base = window.isRainbow ? 7.56 : (window.isGold ? 6.93 : 6.3);
       return Math.min(25, toyPlus(base,toybase) + (w * 0.53)); }
	  },
    ]
  },
   seaturtle: {
    name: 'seaturtle',
    variables: 4,
    text: `Every DisplayBox1m,Shares its wisdom with a random pet,granting DisplayBox2
	bonus experience!
	Every DisplayBox3s,splashes water at a nearby fruit and it has a DisplayBox4% chance to become wet!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=720;
	  const base = window.isRainbow ? 576 : (window.isGold ? 648 : 720);
       return Math.max(20, toyMinus(base,toybase) - (w * 6.5)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=990;
	  const base = window.isRainbow ? 1188 : (window.isGold ? 1089 : 990);
       return  toyPlus(base,toybase) + (w * 14); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=164;
	 const base = window.isRainbow ? 131.2 : (window.isGold ? 147.6 : 164);
       return Math.max(15,toyMinus(base,toybase) - (w * 3.00)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	   const toybase=12;
	  const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return toyPlus(base,toybase) + (w * 0.2); }
	  },
    ]
  },
    frog: {
    name: 'frog',
    variables: 1,
    text: `Every DisplayBox1m, Croaks and a random nearby plant will advance
	growth by 24h`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=604;
	  const base = window.isRainbow ? 483.2 : (window.isGold ? 543.6 : 604);
       return Math.max(15, toyMinus(base,toybase) - (w * 6)); }
	  }
    ]
  },
    brontosaurus: {
    name: 'brontosaurus',
    variables: 1,
    text: `Pets hatched from eggs have a DisplayBox1% increase in base size
	and weight! This size bonus is capped at 30% per egg and does not
	apply to Brontosauruses`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=5.25;
	  const base = window.isRainbow ? 6.3 : (window.isGold ? 5.775 : 5.25);
       return Math.min(30, toyPlus(base,toybase) +(w * 0.1)); }
	  }
    ]
  },
    queenbee: {
    name: 'queenbee',
    variables: 2,
    text: `Every DisplayBox1, a nearby fruit gets magically pollinated, applying Pollinated
	mutation! Every DisplayBox2, the pet with the highest cooldown refreshes its ability!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1220;
	  const base = window.isRainbow ? 976 : (window.isGold ? 1098 : 1220);
       return Math.max(60,  toyMinus(base,toybase) - (w * 15.95)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1327;
	 const base = window.isRainbow ? 1061.6 : (window.isGold ? 1194.3 : 1327);
       return Math.max(60, toyMinus(base,toybase)  -(w * 15.95)); }
	  }
    ]
  },
    starfish: {
    name: 'starfish',
    variables: 1,
    text: `Gain an additional DisplayBox1 XP Per second`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=5;
	   const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return Math.min(25, toyPlus(base,toybase) + (w * 0.5)); }  
	   }
    ]
  },
  spinosaurus: {
  name: 'spinosaurus',
  variables: 2,
  text: `Every DisplayBox1m, devours a random mutation from DisplayBox2 fruits in your
  garden each,then roars,spreading those mutations to 1 random fruit in your garden!Prioritizes
  applying mutations to a favorited fruit.`,
  formulas: [
    {
      id: 'DisplayBox1', formula: (w) => {
	  const toybase=1223.04;
       const base = window.isRainbow ? 978.43 : (window.isGold ? 1100.74 : 1223.04);
        return Math.max(15, toyMinus(base,toybase) - (w * 12));
      }
    },
    {
      id: 'DisplayBox2', formula: (w) => {
	  const toybase=3;
        const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
        return toyPlus(base,toybase) + (w * 0.2);
      }
    }
  ]
},
 echofrog: {
    name: 'echofrog',
    variables: 1,
    text: `Every DisplayBox1m, Croaks and a random nearby plant will advance
	growth by 24h`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=302;
	  const base = window.isRainbow ? 241.6 : (window.isGold ? 271.8 : 302);
       return Math.max(15, toyMinus(base,toybase) - (w * 6)); }
	  }
    ]
  },
  ckitsune: {
  name: 'ckitsune',
  variables: 2,
  text: `Every DisplayBox1m, Launches cursed energy at 9 different fruit,each fruit has a DisplayBox2%
  chance to mutate with CorruptChakra with a very rare chance for Corrupt Foxfire Chakra instead`,
  formulas: [
    {
      id: 'DisplayBox1',
      formula: (w) => {
	  const toybase=1260;
       const base = window.isRainbow ? 1008 : (window.isGold ? 1134 : 1260);
        return Math.max(180, toyMinus(base,toybase) - (w * 4.00));
      }
    },
    {
      id: 'DisplayBox2',
      formula: (w) => {
	  const toybase=20;
         const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
        return toyPlus(base,toybase) + (w * 0.2);
      }
    }
  ]
},
  rainbowckitsune: {
  name: 'rainbowckitsune',
  variables: 2,
  text: `Every DisplayBox1m, Launches cursed energy at 9 different fruit,each fruit has a DisplayBox2%
  chance to mutate with CorruptChakra with a very rare chance for Corrupt Foxfire Chakra instead`,
  formulas: [
    {
      id: 'DisplayBox1',
      formula: (w) => {
	  const toybase=630;
       const base = window.isRainbow ? 630 * 0.8 : (window.isGold ? 630 * 0.9 : 630);
        return Math.max(30, toyMinus(base,toybase) - (w * 3.5));
      }
    },
    {
      id: 'DisplayBox2',
      formula: (w) => {
	  const toybase=27;
         const base = window.isRainbow ? 32.4 : (window.isGold ? 29.7 : 27);
        return Math.min(50, toyPlus(base,toybase) + (w * 0.2));
      }
    }
  ]
},
frenchfryferret: {
    name: 'frenchfryferret',
    variables: 1,
    text: `Every DisplayBox1m, Increase a random pets level by 1! Ability cannot
	be mimicked or refreshed.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=3632;
	   const base = window.isRainbow ? 3632 * 0.8 : (window.isGold ? 3632 * 0.9 : 3632);
       return Math.max(1200, toyMinus(base,toybase) - (w * 36)); }
	  }
    ]
  },
  goldengoose: {
    name: 'goldengoose',
    variables: 1,
    text: `Every DisplayBox1m, Lays a Golden Egg plant that starts with the Fortune
	mutation. It can be harvested and mutates like other plants.Selling it may
	apply fortune mutation to a fruit in your garden.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=785;
	const base = window.isRainbow ? 628 : (window.isGold ? 706.5 : 785);
       return Math.max(60, toyMinus(base,toybase) - (w * 1.415)); }
	  }
    ]
  },
   kitsune: {
    name: 'kitsune',
    variables: 1,
    text: `Every DisplayBox1m, goes to another player's crop,mutates it with Chakra then 
	steals (duplicate) and gives it to you! Very rare chance to mutate with Foxfire Chakra mutation instead!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1344.51;
	const base = window.isRainbow ? 1075.60 : (window.isGold ? 1210.059 : 1344.51);
       return Math.max(60, toyMinus(base,toybase) - (w * 6.1455)); }
	  }
    ]
  },
    seal: {
    name: 'seal',
    variables: 1,
    text: `When selling pets, has a DisplayBox1% chance to get the pet back as its egg equivalent
	Cannot get Premium/Exotic/Rainbow Eggs back.This bonus is capped at 50% per pet sold.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=2.5;
	 const base = window.isRainbow ? 3 : (window.isGold ? 2.75 : 2.5);
       return Math.min(8, toyPlus(base,toybase) + (w * 0.22)); }
	  }
    ]
  },
    koi: {
    name: 'koi',
    variables: 1,
    text: `When hatching eggs, there is a DisplayBox1% chance to get the egg back. 
	Cannot recover Premium/Exotic Eggs`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=3.0;
	   const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3.0);
       return Math.min(8, toyPlus(base,toybase) + (w * 0.22)); }
	  }
    ]
  },
    wasp: {
    name: 'wasp',
    variables: 3,
    text: `Every DisplayBox1m,flies to a nearby fruit and polinates it,applying
	Pollinated mutation,every DisplayBox2m,stings a random pet and
	advances its ability cooldown by DisplayBox3s`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1800;
	   const base = window.isRainbow ? 1440 : (window.isGold ? 1620 : 1800);
       return Math.max(60,toyMinus(base,toybase) - (w * 18)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=600;
	   const base = window.isRainbow ? 480 : (window.isGold ? 540 : 600);
       return Math.max(60, toyMinus(base,toybase) - (w * 6)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=60;
       const base = window.isRainbow ? 72 : (window.isGold ? 66 : 60);
       return toyPlus(base,toybase) + (w * 0.6); }
	  },
    ]
  },
   nightowl: {
    name: 'nightowl',
    variables: 1,
    text: `All active pets gain an additional DisplayBox1 XP per second`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.20;
	  const base = window.isRainbow ? 0.24 : (window.isGold ? 0.22 : 0.20);
       return toyPlus(base,toybase) + (w * 0.04); }
	  }
    ]
  },
   bloodowl: {
    name: 'bloodowl',
    variables: 1,
    text: `All active pets gain an additional DisplayBox1 XP per second`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.5;
	  const base = window.isRainbow ? 0.60 : (window.isGold ? 0.55 : 0.5);
       return toyPlus(base,toybase) + (w * 0.08); }
	  }
    ]
  },
  owl: {
    name: 'owl',
    variables: 1,
    text: `All active pets gain an additional DisplayBox1 XP per second`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.20;
	  const base = window.isRainbow ? 0.24 : (window.isGold ? 0.22 : 0.20);
       return toyPlus(base,toybase) + (w * 0.04); }
	  }
    ]
  },
  cookedowl: {
  name: 'cookedowl',
  variables: 2,
  text: `Every DisplayBox1m, DisplayBox2% chance to cook a neraby fruit,Usually Burnt
  ,but ocassionally Cooked! All active pets gain an additional DisplayBox3 XP/s!Also very
  tasty!`,
  formulas: [
    {
      id: 'DisplayBox1', formula: (w) => {
	  const toybase=805;
        const base = window.isRainbow ? 644 : (window.isGold ? 724.5 : 805);
        return Math.max(15, toyMinus(base,toybase) - (w * 12.1));
      }
    },
    {
      id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
         const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
        return toyPlus(base,toybase) + (w * 0.25);
      }
    },
	{
	id: 'DisplayBox3',   formula: (w) => {
	const toybase=1.14;
          const base = window.isRainbow ? 0.168 : (window.isGold ? 0.154 : 1.14);
        return toyPlus(base,toybase) + (w * 0.0315); 
		
      }
    }
  ]
},
  orangetabby: {
    name: 'orangetabby',
    variables: 3,
    text: `Every DisplayBox1s,naps for DisplayBox2s ,New fruit within
	DisplayBox2 studs will be DisplayBox3x larger!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=90;
	  const base = window.isRainbow ? 72 : (window.isGold ? 81 : 90);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
	 const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return  Math.min(30,toyPlus(base,toybase) + (w * 0.15)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=1.5;
	  const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(5, toyPlus(base,toybase) + (w * 0.01)); }
	  },
    ]
  },
  butterfly: {
    name: 'butterfly',
    variables: 1,
    text: `Every DisplayBox1m , flies to a nearby fruit with 5+ mutations,removes all mutations
	from it and turns it Rainbow! Ignores favorited fruit.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1807;
	 	  const base = window.isRainbow ? 1445.6 : (window.isGold ? 1626.3 : 1807);
       return Math.max(15 , toyMinus(base,toybase) - (w * 18)); }
	  }
    ]
  },
    trex: {
  name: 'trex',
  variables: 2,
  text: `Every DisplayBox1, devours a random mutation from your garden, then roars,
  spreading that mutation to DisplayBox2 other random fruits in your garden!`,
  formulas: [
    {
      id: 'DisplayBox1',
      formula: (w) => {
	  const toybase=1223;
       const base = window.isRainbow ? 978.4 : (window.isGold ? 1100.7 : 1223);
        return Math.max(15, toyMinus(base,toybase) - (w * 12));
      }
    },
    {
      id: 'DisplayBox2',
      formula: (w) => {
	  const toybase=3.0;
         const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3.0);
        return toyPlus(base,toybase) + (w * 0.2);
      }
    }
  ]
},
  mole: {
    name: 'mole',
    variables: 1,
    text: `Every DisplayBox1s ,Digs down underground to find treasure. Can dig up gear or sheckles`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	  const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(10 , toyMinus(base,toybase) - w); }
	  }
    ]
  },
    pancakemole: {
    name: 'pancakemole',
    variables: 1,
    text: `Every DisplayBox1s ,Digs down underground to find treasure. Can dig up gear or sheckles`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	  const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(10 , toyMinus(base,toybase) - w); }
	  }
    ]
  },
    golem: {
    name: 'golem',
    variables: 2,
    text: `Every DisplayBox1 goes to the mutation machine and tinkers with it to advance its time by DisplayBox2 !`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=400;
	   const base = window.isRainbow ? 320 : (window.isGold ? 360 : 400);
       return Math.max(80, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=40;
     const base = window.isRainbow ? 48 : (window.isGold ? 44 : 40);
       return Math.min(80,toyPlus(base,toybase) + (w*0.5)); }
	  }
    ]
  },
      dragonfly: {
    name: 'dragonfly',
    variables: 1,
    text: `Every DisplayBox1 ,turns one random fruit gold!`,
    formulas: [
	  { id: 'DisplayBox1', formula: (w) => {
	  const toybase=300;
	  const base = window.isRainbow ? 240 : (window.isGold ? 270 : 300);
       return Math.max(60, toyMinus(base,toybase) - (w*3.03)); }
	  }
    ]
  },
  triceratops: {
    name: 'triceratops',
    variables: 1,
    text: `Every 3:33m ,rams into 3 random plants and advances their growth by 33:33m.
	Has a DisplayBox1 chance to do it again each time`,
    formulas: [
	  { id: 'DisplayBox1', formula: (w) => {
	  const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(30, toyPlus(base,toybase) + (w*0.15)); }
	  }
    ]
  },
      chickenzombie: {
    name: 'chickenzombie',
    variables: 3,
    text: `Every DisplayBox1 , DisplayBox2 chance a nearby fruit becomes Zombified!
	Increase egg hatch speed by DisplayBox3`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1600;
	  const base = window.isRainbow ? 1280 : (window.isGold ? 1440 : 1600);
       return Math.max(60,toyMinus(base,toybase) - (w * 18)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return  toyPlus(base,toybase) + (w * 0.2); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=10;
	 const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
    ]
  },
    raptor: {
    name: 'raptor',
    variables: 2,
    text: `DisplayBox1 chance fruit gets Amber mutation after collecting! Rarer plants
	have lesser chance to mutate.Grants additional DisplayBox2 increase to player movement speed!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=2;
	 const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
       return toyPlus(base,toybase) + (w * 0.2); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=14;
	  const base = window.isRainbow ? 16.8 : (window.isGold ? 15.4 : 14);
       return toyPlus(base,toybase) + (w*0.25); }
	  }
    ]
  },
  redfox: {
    name: 'redfox',
    variables: 1,
    text: `Every DisplayBox1, Goes to another players random crop tries to get a seed from it and 
	gives it to you. If it succeeds it will try to steal again.Rarer seeds have less chance to succeed stealing!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=447;
	  const base = window.isRainbow ? 357.6 : (window.isGold ? 402.3 : 447);
       return Math.max(15, toyMinus(base,toybase) - (w * 5.2)); }
	  }
    ]
  },
  meerkat: {
    name: 'meerkat',
    variables: 3,
    text: `Every DisplayBox1 ,goes to another pet and does a lookout.That pet advances
	cooldown by DisplayBox2 ! Has a DisplayBox3% chance to do it again after each lookout.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=444;
      const base = window.isRainbow ? 356 : (window.isGold ? 400 : 444);
       return Math.max(15, toyMinus(base,toybase) - (w * 4.42)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return  toyPlus(base,toybase) + (w * 0.5); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
	   return toyPlus(base,toybase) + (w * 0.25); }
	  },
    ]
  },
   fennecfox: {
    name: 'fennecfox',
    variables: 2,
    text: `Every DisplayBox1, goes to another player's random fruit,has a DisplayBox2% chance to copy 1 random
	mutations and apply it to random fruit you own! The higher mutation multiplier the rarer
	the chance to copy.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1110;
	  const base = window.isRainbow ? 888 : (window.isGold ? 999 : 1110);
       return Math.max(15, toyMinus(base,toybase) - (w * 15)); }
	  },
	      { id: 'DisplayBox2', formula: (w) => {
	  const toybase=18;
	  const base = window.isRainbow ? 21.6 : (window.isGold ? 19.8 : 18);
       return Math.min(36, toyPlus(base,toybase) + (w * 0.18)); }
	  }
    ]
  },
  kappa: {
    name: 'kappa',
    variables: 3,
    text: `Every DisplayBox1 ,sprays water on all fruits within DisplayBox2 studs applying Wet mutation.
	Has a DisplayBox3 chance to replace wet mutations already on fruit with bloodlit!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=514;
	    const base = window.isRainbow ? 411.2 : (window.isGold ? 462.6 : 514);
       return Math.max(15, toyMinus(base,toybase) - (w * 4)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return  toyPlus(base,toybase) + (w * 0.25); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
	   return toyPlus(base,toybase) + (w * 0.1); }
	  },
    ]
  },
    tarantulahawk: {
    name: 'tarantulahawk',
    variables: 3,
    text: `Every DisplayBox1 , flies to a nearby fruit and pollinates it,applying Pollinated mutation!
	Every DisplayBox2 ,stings a random pet and advances its abiltiy cooldown by DisplayBox3`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1510;
	  const base = window.isRainbow ? 1208 : (window.isGold ? 1359 : 1510);
       return Math.max(60, toyMinus(base,toybase) - (w * 16)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=301.58;
	   const base = window.isRainbow ? 241.264 : (window.isGold ? 271.42 : 301.58);
       return  Math.max(60, toyMinus(base,toybase) - (w * 3.02)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=80;
	  const base = window.isRainbow ? 96 : (window.isGold ? 88 : 80);
	   return toyPlus(base,toybase) + (w * 0.80); }
	  },
    ]
  },
    spriggan: {
    name: 'spriggan',
    variables: 3,
    text: `Every DisplayBox1,spreads its roots and all fruit within DisplayBox2 have a 
	DisplayBox3% to get the Bloom Mutation`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1327;
	const base = window.isRainbow ? 1061.6 : (window.isGold ? 1194.3 : 1327);
       return Math.max(60, toyMinus(base,toybase) - (w * 5.25)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=30;
	 const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return  toyPlus(base,toybase) + (w * 0.3); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=15;
	const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
	   return toyPlus(base,toybase) + (w * 0.15); }
	  },
    ]
  },
     rooster: {
    name: 'rooster',
    variables: 1,
    text: `Increase egg hatch speed by DisplayBox1%`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=20;
	 const base = window.isRainbow ? 22 : (window.isGold ? 21 : 20);
       return toyPlus(base,toybase) + (w * 0.2); }
	  }
    ]
  },
       baldeagle: {
    name: 'baldeagle',
    variables: 1,
    text: `Every 7:04m, takes flight and spreads its wings. All eggs advanced their
	 hatch time by 70.4s! There's a 70.4% chance for the time advance to be multiplied by DisplayBox1`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1.8;
	 const base = window.isRainbow ? 2.16 : (window.isGold ? 1.98 : 1.8);
       return toyPlus(base,toybase) + (w * 0.18); }
	  }
    ]
  },
         gorillachef: {
    name: 'gorillachef',
    variables: 1,
    text: `As long as you have a Cooking Pot or Cooking Cauldron in your garden: The Gorilla cooks in it 
	and grants DisplayBox1% to duplicate food on cook!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=5;
	  const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return toyPlus(base,toybase) + (w * 0.1); }
	  }
    ]
  },
      raccoon: {
    name: 'raccoon',
    variables: 1,
    text: `Every DisplayBox1,goes to another player's plot and steals(duplicate) a random crop 
	and gives it to you`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=904;
	   const base = window.isRainbow ? 723.2 : (window.isGold ? 813.6 : 904);
       return Math.max(60, toyMinus(base,toybase) - (w * 4)); }
	  }
    ]
  },
      ostrich: {
    name: 'ostrich',
    variables: 1,
    text: `Pets hatched from eggs have a bonus 1 - DisplayBox1 age to their age value!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=4.85;
	const base = window.isRainbow ? 5.40 : (window.isGold ? 4.95 : 4.5);
       return Math.min(10 , toyPlus(base,toybase) + (w * 0.5)); }
	  }
    ]
  },
     discobee: {
    name: 'discobee',
    variables: 2,
    text: `Every DisplayBox1, DisplayBox2 chance a nearby fruit becomes Disco!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=906;
	   const base = window.isRainbow ? 724 : (window.isGold ? 815.4 : 906);
       return Math.max(15 , toyMinus(base,toybase) - (w * 12)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=14;
	    const base = window.isRainbow ? 16.8 : (window.isGold ? 15.4 : 14);
       return Math.min(100 ,toyPlus(base,toybase) +w ) ; }
	  }
    ]
  },
       hotdog: {
    name: 'hotdog',
    variables: 5,
    text: `Every DisplayBox1m, drops a DisplayBox2 stud mustard or ketchup puddle that lasts 
	DisplayBox3 seconds. Pets on mustard have their cooldowns tick by DisplayBox4x faster and 
	pets on ketchup gain DisplayBox5% more experience!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=240;
	  const base = window.isRainbow ? 192 : (window.isGold ? 216 : 240);
       return Math.max(80 , toyMinus(base,toybase) - (w * 1.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=8;
	  const base = window.isRainbow ? 9.6 : (window.isGold ? 8.8 : 8);
       return Math.min(16, toyPlus(base,toybase) + (w * 0.08)) ; }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=30;
  const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(45,toyPlus(base,toybase) + ( w * 0.15)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	   const toybase=0.06;
	  const base = window.isRainbow ? 0.072 : (window.isGold ? 0.066 : 0.06);
       return Math.min(0.5 , toyPlus(base,toybase) + (w * 0.05)) ; }
	  },
	   { id: 'DisplayBox5', formula: (w) => {
	   const toybase=20;
	 const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(40,toyPlus(base,toybase) +w); }
	  },	 
    ]
  },
   rainbowhotdog: {
    name: 'rainbowhotdog',
    variables: 5,
    text: `Every DisplayBox1m, drops a DisplayBox2 stud mustard or ketchup puddle that lasts 
	DisplayBox3 seconds. Pets on mustard have their cooldowns tick by DisplayBox4 faster and 
	pets on ketchup gain DisplayBox5% more experience!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=200;
	  const base = window.isRainbow ? 160 : (window.isGold ? 180 : 200);
       return Math.max(60 , toyMinus(base,toybase) - (w * 1.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=16;
	  const base = window.isRainbow ? 19.2 : (window.isGold ? 17.6 : 16);
       return Math.min(32, toyPlus(base,toybase) + (w * 0.08)) ; }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=45;
  const base = window.isRainbow ? 54 : (window.isGold ? 49.5 : 45);
       return Math.min(60, toyPlus(base,toybase) + ( w * 0.15)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	   const toybase=0.15;
	  const base = window.isRainbow ? 0.18 : (window.isGold ? 0.165 : 0.15);
       return Math.min(0.75 , toyPlus(base,toybase) + (w * 0.075)) ; }
	  },
	   { id: 'DisplayBox5', formula: (w) => {
	   const toybase=30;
	 const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(40, toyPlus(base,toybase) +w); }
	  },	 
    ]
  },
      greenbean: {
    name: 'greenbean',
    variables: 2,
    text: `Every DisplayBox1m,sacrifices a random Beanstalk fruit in your garden to
	instantly grow a random plant withDisplayBox2x Fruit size bonus!Ability cannot be mimicked or refreshed.`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=1799;
	 const base = window.isRainbow ? 1439.2 : (window.isGold ? 1619.1 : 1799);
       return Math.max(600, toyMinus(base,toybase) - (w * 9)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=5;
	const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return toyPlus(base,toybase) + (w*0.1); }
	  }
    ]
  },
   lemonlion: {
    name: 'lemonlion',
    variables: 2,
    text: `Every 5:00m,Roars whilst applying the Brainrot mutation to a random fruit!
Every DisplayBox1,roars and infuse a random pet with citrus,granting DisplayBox2 bonus experience!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=600;
	 const base = window.isRainbow ? 480 : (window.isGold ? 540 : 600);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1500;
	 const base = window.isRainbow ? 1800 : (window.isGold ? 1650 : 1500);
       return toyPlus(base,toybase) + (w*15); }
	  }
    ]
  },
      iguanodon: {
    name: 'iguanodon',
    variables: 1,
    text: `All active dinosaur type pets gain an additional DisplayBox1 XP per second!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.06;
	  const base = window.isRainbow ? 0.66 : (window.isGold ? 0.63 : 0.6);
       return toyPlus(base,toybase) + (w * 0.06); }
	  }
    ]
  },
      rainbowiguanodon: {
    name: 'rainbowiguanodon',
    variables: 1,
    text: `All active dinosaur type pets gain an additional DisplayBox1 XP per second!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1.2;
	  const base = window.isRainbow ? 1.44 : (window.isGold ? 1.32 : 1.2);
       return toyPlus(base,toybase) + (w * 0.12); }
	  }
    ]
  },
     applegazelle: {
    name: 'applegazelle',
    variables: 2,
    text: `Fruits that have Apple in the name have a DisplayBox1% chance to duplicate when collected.Harvesting sugar apple crops have a
DisplayBox2% chance to apply warped mutation to a random fruit in your garden!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=4;
	  const base = window.isRainbow ? 4.8 : (window.isGold ? 4.4 : 4);
      if (window.isGold) return  4.4 + ( w * 0.025);
       return toyPlus(base,toybase) + (w * 0.025); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=2;
	 const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
       return toyPlus(base,toybase) + (w * 0.05); }
	  }
    ]
  },
  peachwasp: {
    name: 'peachwasp',
    variables: 3,
    text: `Every DisplayBox1m, flies to a nearby fruit and Plasmafies it,applying Plasma mutation!
Every DisplayBox2m, stings a random pet and advances its ability cooldown by DisplayBox3s!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1500;
	const base = window.isRainbow ? 1200 : (window.isGold ? 1350 : 1500);
       return Math.max(60, toyMinus(base,toybase) - (w * 6.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=600;
	const base = window.isRainbow ? 480 : (window.isGold ? 540 : 600);
       return  Math.max(15 ,toyMinus(base,toybase) - (w * 3.5)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=60;
	const base = window.isRainbow ? 72 : (window.isGold ? 66 : 60);
	   return toyPlus(base,toybase) + (w * 0.6); }
	  },
    ]
  },
   squirrel: {
    name: 'squirrel',
    variables: 2,
    text: `DisplayBox1% chance to not consume a use when using the reclaimer!Gains an additional
	DisplayBox2 xp per second!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=10;
	const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.3); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=3;
	const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
       return toyPlus(base,toybase) + (w * 0.3); }
	  }
    ]
  },
    shibainu: {
    name: 'shibainu',
    variables: 2,
    text: `Every DisplayBox1s , DisplayBox2 % chance to dig up a random seed!`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=60;
	 	const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);
       return Math.max(5, (toyMinus(base,toybase) - w)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
	 const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
      snail: {
    name: 'snail',
    variables: 1,
    text: `DisplayBox1 extra chance harvested plants drop seeds.Rarer plants have lower chance to duplicate.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=5;
    const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return toyPlus(base,toybase) + (w * 0.05); }
	  }
    ]
  },
        tanuki: {
    name: 'tanuki',
    variables: 1,
    text: `Every DisplayBox1m,causes mischief,doing random different actions in your garden!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=640;
      const base = window.isRainbow ? 512 : (window.isGold ? 576 : 640);
       return Math.max(15, toyMinus(base,toybase) - (w * 3.63)); }
	  }
    ]
  },
      orangutan: {
    name: 'orangutan',
    variables: 1,
    text: `When crafting,each material used in the recipe has a DisplayBox1% chance to not get consumed!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=3;
	  const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
       return Math.min(7, toyPlus(base,toybase) + (w * 0.33)); }
	  }
    ]
   },	 
   pachycephalo: {
    name: 'pachycephalo',
    variables: 1,
    text: `Grants a DisplayBox1% chance to duplicate a crafted item!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=6;
	   const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return Math.min(25, toyPlus(base,toybase) + (w * 0.3)); }
	  }
    ]
  },
	 rainbowpachycephalo: {
    name: 'rainbowpachycephalo',
    variables: 1,
    text: `Grants a DisplayBox1% chance to duplicate a crafted item!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=12;
	   const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return Math.min(50, toyPlus(base,toybase) + (w * 0.6)); }
	  }
    ]
  },
  
     goldenlab: {
    name: 'goldenlab',
    variables: 2,
    text: `Every DisplayBox1, DisplayBox2% chance to dig up a random Seed shop seed`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
		const toybase=60;
	  const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);   
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w*0.1); }
	  }
    ]
  },
   dog: {
    name: 'dog',
    variables: 2,
    text: `Every DisplayBox1s, DisplayBox2% chance to dig up a random seed!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=60;
	  const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);
       return Math.max(5,  toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=5;
       const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return toyPlus(base,toybase) + (w * 0.05); }
	  }
    ]
  },
  flamingo: {
  name: 'flamingo',
  variables: 4,
  text: `Every DisplayBox1m,stands on one leg for DisplayBox2s.All plants and fruits within DisplayBox3 studs 
  will grow DisplayBox4x faster!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
	const toybase=240;
        const base = window.isRainbow ? 192 : (window.isGold ? 216 : 240);  
        return Math.max(15, toyMinus(base,toybase) - (w * 2)); 
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
	const toybase=15;
        const base = window.isRainbow ? 18 : (window.isGold ? 16.5 :15);  
        return toyPlus(base,toybase) + (w * 0.5); 
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
	const toybase=13;
        const base = window.isRainbow ? 15.6 : (window.isGold ? 14.3 :13); 
        return toyPlus(base,toybase) + (w * 0.3);
      }
    },
    { id: 'DisplayBox4', formula: (w) => {
	const toybase=15;
        const base = window.isRainbow ? 18 : (window.isGold ? 16.5 :15); 
        return toyPlus(base,toybase) + (w * 0.25); 
      }
    }
   ]
  },
   bee: {
    name: 'bee',
    variables: 1,
    text: `Every DisplayBox1m,flies to a nearby fruit and pollinates it,applying Pollinated mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1510;
	   const base = window.isRainbow ? 1208 : (window.isGold ? 1359 : 1510);
       return Math.max(60, toyMinus(base,toybase) - (w * 16.66)); }
	  }
    ]
  },
  ant: {
  name: 'ant',
  variables: 2,
  text: `DisplayBox1% chance harvested fruit duplicate! Rarer crops have lower chance to duplicate.
  DisplayBox2% extra chance for Candy type fruit to duplicate!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
	const toybase=10;
        const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
        return toyMinus(base,toybase) + (w * 0.10);
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
	const toybase=5;
        const base =window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
        return toyPlus(base,toybase) + (w * 0.15);
      }
    }
  ]
},
toucan: {
  name: 'toucan',
  variables: 4,
  text: `Grants all tropical plants within DisplayBox1 studs,a DisplayBox2x size bonus!
  Grants all tropical plants within DisplayBox3 studs,a DisplayBox4x variant chance bonus!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
	const toybase=25;
	 const base =window.isRainbow ? 30 : (window.isGold ? 27.5 : 25);
	return toyPlus(base,toybase) + (w * 0.25); 
	}},
    { id: 'DisplayBox2', formula: (w) => {
	const toybase=1.21;
	 const base =window.isRainbow ? 1.452 : (window.isGold ? 1.331 : 1.21);
	return Math.min(2.1, toyPlus(base,toybase) + (w * 0.04));
	}},
    { id: 'DisplayBox3', formula: (w) => {
	const toybase=25;
	const base =window.isRainbow ? 30 : (window.isGold ? 27.5 : 25);
	return toyPlus(base,toybase) + (w * 0.25); 
	}},
    { id: 'DisplayBox4', formula: (w) => {
	const toybase=1.16;
	const base =window.isRainbow ? 1.392 : (window.isGold ? 1.276 : 1.16);
	return Math.min(8 ,toyPlus(base,toybase) + (w * 0.1)); 
	}}
  ]
},
   moth: {
    name: 'moth',
    variables: 1,
    text: `Every DisplayBox1m ,Sings to a random pet and restores its hunger by 100%!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=762;
	  const base = window.isRainbow ? 609.6 : (window.isGold ? 685.8 : 762);
       return Math.max(15 , toyMinus(base,toybase) - (w * 7)); }
	  }
    ]
 },
  crab: {
    name: 'crab',
    variables: 3,
    text: `Every DisplayBox1m goes to another random player and pinches them for their money and grants you
	DisplayBox2 - DisplayBox3 sheckles. Pinched player does not lose sheckles.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=377;
	const base = window.isRainbow ? 301.6 : (window.isGold ? 339.3 : 377);
       return Math.max(15, toyMinus(base,toybase) - (w * 4)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=225;
	const base = window.isRainbow ? 270 : (window.isGold ? 247.5 : 225);
       return  toyPlus(base,toybase) + (w * 25); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=425;
	const base = window.isRainbow ? 510 : (window.isGold ? 467.5 : 425);
	   return toyPlus(base,toybase) + (w * 25); }
	  },
    ]
  },
  
  cockatrice: {
    name: 'cockatrice',
    variables: 8,
    text: `Every DisplayBox1m,screeches and all fruits within DisplayBox2 studs have a DisplayBox3%
	chance to turn Silver; DisplayBox4% chance to turn gold!
	Every DisplayBox5m spits at DisplayBox6 different fruits/eggs/plants/pets.
	Fruits get Toxic mutation,eggs advance by DisplayBox7 seconds,pets gain DisplayBox8 XP`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1000;
	  const base = window.isRainbow ? 800 : (window.isGold ? 900 : 1000);
       return Math.max(340,toyMinus(base,toybase) - (w * 5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	 const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return toyPlus(base,toybase) + (w * 0.25); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return toyPlus(base,toybase) + (w * 0.05); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=1;
	   const base = window.isRainbow ? 1.2 : (window.isGold ? 1.1 : 1);
       return toyPlus(base,toybase) + (w * 0.01); }
	  },
	   { id: 'DisplayBox5', formula: (w) => {
	   const toybase=625;
	  const base = window.isRainbow ? 500 : (window.isGold ? 562.5 : 625);
       return Math.max(60,toyMinus(base,toybase) - (w * 3.5)); }
	  },
	  { id: 'DisplayBox6', formula: (w) => {
	  const toybase=5;
	 const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return Math.min(10 ,toyPlus(base,toybase) + (w * 0.1)); }
	  },
	  { id: 'DisplayBox7', formula: (w) => {
	  const toybase=80;
	  const base = window.isRainbow ? 96 : (window.isGold ? 88 : 80);
       return toyPlus(base,toybase) + (w * 0.5); }
	  },
	  { id: 'DisplayBox8', formula: (w) => {
	  const toybase=800;
	   const base = window.isRainbow ? 960 : (window.isGold ? 880 : 800);
       return toyPlus(base,toybase) + (w * 2.5); }
	  }
    ]
  },
     imp: {
    name: 'imp',
    variables: 1,
    text: `Every 6:66m,the Imp will playfully invite you to chase it.Catching the imp will grant a random reward!
	The imp has a DisplayBox1% to play again on successful chase!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return toyPlus(base,toybase) + (w * 0.5); }
	  }
    ]
 },
 pixie: {
    name: 'pixie',
    variables: 3,
    text: `Every DisplayBox1m ,spreads pixie dust for DisplayBox2s.All plants within DisplayBox3 studs will advance
	growth by an extra 30 seconds every second!Also makes nearby players levitate.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=221;
	  const base = window.isRainbow ? 176.8 : (window.isGold ? 198.9 : 221);
       return Math.max(100, toyMinus(base,toybase) - (w * 2.4)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return toyPlus(base,toybase) + (w * 0.05); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(30, toyPlus(base,toybase) + (w * 0.25)); }
	  }
    ]
 },
  pterodactyl: {
    name: 'pterodactyl',
    variables: 3,
    text: `Every DisplayBox1m,flaps its wings and sends out ripples of wind,causing DisplayBox2 random fruit to
	get Windstruck,with a DisplayBox3% chance for Twisted to be applied as well!.
	Grants additional DisplayBox4% Increase to player jump height!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=665;
	  const base = window.isRainbow ? 532: (window.isGold ? 598.5 : 665);
       return Math.max(15, toyMinus(base,toybase) - (w * 6)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=3;
	  const base = window.isRainbow ? 6 : (window.isGold ? 4.5 : 3);
       return toyPlus(base,toybase) + (w * 0.15); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=18.20;
	  const base = window.isRainbow ? 21.84 : (window.isGold ? 20.02 : 18.20);
       return toyPlus(base,toybase) + (w * 0.25); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=14;
	  const base = window.isRainbow ? 16.8 : (window.isGold ? 15.4 : 14);
       return toyPlus(base,toybase) + (w * 0.25); }
	  }
    ]
 },
  hamster: {
    name: 'hamster',
    variables: 3,
    text: `Every DisplayBox1m, runs in a hamster wheel and boosts crafting speed by DisplayBox2% for DisplayBox3s!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=187.5;
	  const base = window.isRainbow ? 150 : (window.isGold ? 168.75 : 187.5);
       return Math.max(15, toyMinus(base,toybase) - (w * 1.6)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=30;
	  const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return toyPlus(base,toybase) + (w * 0.3); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=18;
	  const base = window.isRainbow ? 21.6 : (window.isGold ? 19.8 : 18);
       return toyPlus(base,toybase) + (w * 0.5); }
	  }
    ]
 },
    honeybee: {
    name: 'honeybee',
    variables: 1,
    text: `Every DisplayBox1m ,flies to a nearby fruit and pollinates it, applying Pollinated mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1209;
	  const base = window.isRainbow ? 967.2 : (window.isGold ? 1088.1 : 1209);
       return Math.max(60,toyMinus(base,toybase) - (w * 12)); }
	  }
    ]
 },
  griffin: {
    name: 'griffin',
    variables: 3,
    text: `Every DisplayBox1m ,flaunts its wings and releases a Cyclone.Pets struck have cooldown advanced
	by DisplayBox2s and fruits struck have a DisplayBox3% chance to get the Cyclonic mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=934.5;
	  const base = window.isRainbow ? 747.6 : (window.isGold ? 841.05 : 934.5);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.33)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=65;
	  const base = window.isRainbow ? 78 : (window.isGold ? 71.5 : 65);
       return toyPlus(base,toybase) + w; }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.15); }
	  }
    ]
 },
   rainbowgriffin: {
    name: 'rainbowgriffin',
    variables: 3,
    text: `Every DisplayBox1m ,flaunts its wings and releases Cyclones.Pets struck have cooldown advanced
	by DisplayBox2s and fruits struck have a DisplayBox3% chance to get the Cyclonic mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=614.5;
	  const base = window.isRainbow ? 491.6 : (window.isGold ? 533.05 : 614.5);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.33)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	   const toybase=100;
	  const base = window.isRainbow ? 120 : (window.isGold ? 110 : 100);
       return toyPlus(base,toybase) + (w * 1.5); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=18;
	  const base = window.isRainbow ? 21.6 : (window.isGold ? 19.6 : 18);
       return toyPlus(base,toybase) + (w * 0.18); }
	  }
    ]
 },
   giantant: {
    name: 'giantant',
    variables: 1,
    text: `DisplayBox1% chance harvested fruit duplicate!Rarer crops have lower chance to duplicate.
	DisplayBox2% extra chance for Candy type fruit to duplicate!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=5;
	  const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return toyPlus(base,toybase) + (w * 0.15); }
	  }
    ]
 },
  raiju: {
    name: 'raiju',
    variables: 3,
    text: `Every DisplayBox1m, devours a fruit with Shocked mutation for 1.5x sheckle value to summon a chain
	of lightning to mutate DisplayBox2 fruits with Static! During a thunderstorm: 
	DisplayBox3% chance for Shocked instead!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase = 621;
	  const base = window.isRainbow ? 496.8 : (window.isGold ? 558.9 : 621);
       return toyMinus(base,toybase) - (w * 2.6); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase = 4;
	  const base = window.isRainbow ? 4.8 : (window.isGold ? 4.4 : 4);
       return toyPlus(base,toybase) + (w * 0.15); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return toyPlus(base,toybase) + (w * 0.15); }
	  }
    ]
 },
   cat: {
    name: 'cat',
    variables: 4,
    text: `Every DisplayBox1s,naps for DisplayBox2s,New fruit within DisplayBox3 studs will be DisplayBox4x larger!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase = 80;
	  const base = window.isRainbow ? 64 : (window.isGold ?  72 : 80);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase = 10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	    { id: 'DisplayBox4', formula: (w) => {
	   const toybase=1.25;
	  const base = window.isRainbow ? 1.5 : (window.isGold ? 1.375 : 1.25);
       return toyPlus(base,toybase) + (w * 0.0025); }
	  }
    ]
 },
    phoenix: {
    name: 'phoenix',
    variables: 4,
    text: `Pets taken from the pet mutation machine have a bonus 1 - DisplayBox1 age to their age value!
	Every DisplayBox2m, travels between DisplayBox3 random fruit in your garden which get the Flaming mutation!
	Fruits pased have DisplayBox4% chance to be mutated aswell!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase = 4.80;
	  const base = window.isRainbow ? 5.76 : (window.isGold ?  5.28 : 4.80);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase = 399;
	  const base = window.isRainbow ? 319.2 : (window.isGold ?  359.1 : 399);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.5)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase = 4;
	  const base = window.isRainbow ? 4.8 : (window.isGold ? 4.4 : 4);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	   const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return toyPlus(base,toybase) + (w * 0.2); }
	  }	   
    ]
 },
  rainbowphoenix: {
    name: 'rainbowphoenix',
    variables: 4,
    text: `Pets taken from the pet mutation machine have a bonus 2 - DisplayBox1 age to their age value!
	Every DisplayBox2m, travels between DisplayBox3 random fruit in your garden which get the Flaming mutation!
	Fruits pased have DisplayBox4% chance to be mutated aswell!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase = 5.80;
	  const base = window.isRainbow ? 6.96 : (window.isGold ?  6.38 : 5.80);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase = 199;
	  const base = window.isRainbow ? 159.2 : (window.isGold ? 179.1 : 199);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.5)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase = 6;
	  const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return toyPlus(base,toybase) + (w * 0.2); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	   const toybase=30;
	  const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return toyPlus(base,toybase) + (w * 0.3); }
	  }	   
    ]
 },
    tanchozuru: {
    name: 'tanchozuru',
    variables: 4,
    text: `Every DisplayBox1m ,meditates for DisplayBox2s,nearby fruits in a DisplayBox3 studs have a DisplayBox4%
	chance every second to mutate into Tranquill!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase = 626;
	  const base = window.isRainbow ? 500.8 : (window.isGold ?  563.4 : 626);
       return Math.max(60, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase = 10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	   const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	    { id: 'DisplayBox4', formula: (w) => {
	   const toybase=5;
	  const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return toyPlus(base,toybase) + (w * 0.05); }
	  }
    ]
 },
     wisp: {
    name: 'wisp',
    variables: 1,
    text: `As long as you have a Wisp Well in your garden: The wisp wilL go to it and grant all the pets
	an additional bonus DisplayBox1 xp per second`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.64;
	  const base = window.isRainbow ? 0.768 : (window.isGold ? 0.704 : 0.64);
       return Math.min(6.5, toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
 },
     glimmeringsprite: {
    name: 'glimmeringsprite',
    variables: 1,
    text: `Every DisplayBox1m ,flies to a nearby fruit and enchants it,applying Glimmering mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=220;
	  const base = window.isRainbow ? 176 : (window.isGold ? 198 : 220);
       return toyMinus(base,toybase) - w; }
	  }
    ]
 },
   seedling: {
    name: 'seedling',
    variables: 1,
    text: `Every DisplayBox1m,swaps mutations between two different random fruits.Ignores favorited fruit.`,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=552;
	  const base = window.isRainbow ? 441.6 : (window.isGold ? 496.8 : 552);
       return Math.max(60, toyMinus(base,toybase) - w); }
	  }
    ]
  },
  sandsnake: {
    name: 'sandsnake',
    variables: 1,
    text: `Buying from the seed/gear shop has a DisplayBox1% chance to duplicate the bought item!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1;
	  const base = window.isRainbow ? 1.2 : (window.isGold ? 1.1 : 1);
       return Math.min(6, toyPlus(base,toybase) + (w*0.25)); }
	  }
    ]
  },
    rainbowspinosaurus: {
    name: 'rainbowspinosaurus',
    variables: 2,
    text: `Every DisplayBox1m, devours a random mutation from DisplayBox2 fruits in your garden each,
	then roars,spreading those mutations to 1 random fruit in your garden! Prioritizes applying mutations to
	a favorited fruit.` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=911.32;
	  const base = window.isRainbow ? 729.05 : (window.isGold ? 820.18 : 911.32);
       return Math.max(15, toyMinus(base,toybase) - (w * 6)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=6;
	  const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return toyPlus(base,toybase) + (w * 0.4); }
	  }
    ]
  },
  drake: {
    name: 'drake',
    variables: 2,
    text: `Goes to any active Cooking Kit and breathes fire on it,helping the cooking process and boosting cooking
	speed by DisplayBox1%!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(100, toyPlus(base,toybase) + (w * 1)); }
	  }
    ]
  },
    otter: {
    name: 'otter',
    variables: 1,
    text: `Every DisplayBox1s,sprays water on a nearby plant` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=30;
	  const base = window.isRainbow ? 24 : (window.isGold ? 27 : 30);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  }
    ]
  },
     luminoussprite: {
    name: 'luminoussprite',
    variables: 1,
    text: `Every DisplayBox1m, flies to a nearby fruit and enchants it,applying Luminous mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=920;
	  const base = window.isRainbow ? 736 : (window.isGold ? 828 : 920);
       return Math.max(60, toyMinus(base,toybase) - (w * 3.6)); }
	  }
    ]
  },
      polarbear: {
    name: 'polarbear',
    variables: 2,
    text: `Every DisplayBox1s, DisplayBox2% chance a nearby fruit becomes Chilled or Frozen` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	  const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(10, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  }
    ]
  },
   petalbee: {
    name: 'petalbee',
    variables: 2,
    text: `
Every DisplayBox1 minutes, it flies to a nearby fruit and pollinates it, applying Pollinated mutation. 
DisplayBox2% chance Flower type fruit stays after harvest` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1509		;
	  const base = window.isRainbow ? 1207.2 : (window.isGold ? 1358.1 : 1509);
       return Math.max(60, toyMinus(base,toybase) - (w * 16)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1;
	  const base = window.isRainbow ? 1.2 : (window.isGold ? 1.1 : 1);
       return toyPlus(base,toybase) + (w * 0.1); }
	  }
    ]
  },
      robin: {
    name: 'robin',
    variables: 1,
    text: `Grants DisplayBox1% Decreased player size!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) +(w * 0.1); }
	  }
    ]
  },
     giantrobin: {
    name: 'giantrobin',
    variables: 1,
    text: `Grants DisplayBox1% Decreased player size!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return toyPlus(base,toybase) +(w * 0.2); }
	  }
    ]
  },
     swan: {
    name: 'swan',
    variables: 2,
    text: `Every DisplayBox1m, Goes to another players pet and befriends it and performs its ability.
	Every DisplayBox2m,graces a fruit with Graceful mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1500		;
	  const base = window.isRainbow ? 1200 : (window.isGold ? 1350 : 1500);
       return Math.max(750, toyMinus(base,toybase) - (w * 7.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=360;
	  const base = window.isRainbow ? 288 : (window.isGold ? 324 : 360);
       return Math.max(120, toyMinus(base,toybase) - (w * 2)); }
	  }
    ]
  },
       giantswan: {
    name: 'giantswan',
    variables: 2,
    text: `Every DisplayBox1m, Goes to another players pet and befriends it and performs its ability.
	Every DisplayBox2m,graces a fruit with Graceful mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=790;
	  const base = window.isRainbow ? 632 : (window.isGold ? 711 : 790);
       return Math.max(300, toyMinus(base,toybase) - (w * 4.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=150;
	  const base = window.isRainbow ? 120 : (window.isGold ? 135 : 150);
       return Math.max(65, toyMinus(base,toybase) - (w * 3.5)); }
	  }
    ]
  },
     greymouse: {
    name: 'greymouse',
    variables: 3,
    text: `Every DisplayBox1m,gains an additional DisplayBox2 bonus experience!
	Grants additional DisplayBox3% increase to player movement speed!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=604		;
	  const base = window.isRainbow ? 482.75 : (window.isGold ? 543.15 : 603.5);
       return Math.max(60, toyMinus(base,toybase) - (w * 8)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=500;
	  const base = window.isRainbow ? 600 : (window.isGold ? 550 : 500);
       return  toyPlus(base,toybase) + (w * 8); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=12;
	  const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return toyPlus(base,toybase) + (w * 0.1); }
	  }
    ]
  },
       brownmouse: {
    name: 'brownmouse',
    variables: 3,
    text: `Every DisplayBox1m,gains additional DisplayBox2 bonus experience!
	Grants additional DisplayBox3% increase to player jump height!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=502		;
	  const base = window.isRainbow ? 401.6 : (window.isGold ? 451.8 : 502);
       return Math.max(60, toyMinus(base,toybase) - (w * 7)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=750;
	  const base = window.isRainbow ? 900 : (window.isGold ? 825 : 750);
       return  toyPlus(base,toybase) + (w * 11); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=12;
	  const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return toyPlus(base,toybase) + (w * 0.1); }
	  }
    ]
  },
     marmot: {
    name: 'marmot',
    variables: 2,
    text: `Every DisplayBox1m,burrows down in the ground and hides in a random mound!Finding the marmot will grant
	a fall related reward!Has a DisplayBox2% chance to burrow again!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=540;
	  const base = window.isRainbow ? 436 : (window.isGold ? 486 : 540);
       return Math.max(60, toyMinus(base,toybase) - (w * 3.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return  toyPlus(base,toybase) + (w * 0.05); }
	  }
    ]
  },
   chipmunk: {
    name: 'chipmunk',
    variables: 1,
    text: `DisplayBox1% chance to  not consume a use when using a Harvest tool!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=6;
	  const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return Math.min(50, toyPlus(base,toybase) + (w * 0.25)); }
	  }
    ]
  },
  sugarglider: {
    name: 'sugarglider',
    variables: 1,
    text: `Every DisplayBox1 minutes,glides from 3 different fruits.Copies 1 mutation form each fruit and applies
	it to the next.` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1200;
	  const base = window.isRainbow ? 960 : (window.isGold ? 1080 : 1200);
       return Math.max(60, toyMinus(base,toybase) - (w * 4.2)); }
	  }
    ]
  },
    redsquirrel: {
    name: 'redsquirrel',
    variables: 1,
    text: `When Fall type pets finish their abilities,they start their cooldown with DisplayBox1 seconds less!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=14;
	  const base = window.isRainbow ? 16.8 : (window.isGold ? 15.4 : 14);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.4)); }
	  }
    ]
  },
    spacesquirrel: {
    name: 'spacesquirrel',
    variables: 2,
    text: `Every DisplayBox1 minutes,has DisplayBox2% chance to apply the Voidtouched mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1080;
	  const base = window.isRainbow ? 864 : (window.isGold ? 972 : 1080);
       return Math.max(60, toyMinus(base,toybase) - (w * 4.76)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=14;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.3)); }
	  }
    ]
  },
      barnowl: {
    name: 'barnowl',
    variables: 2,
    text: `Pets bought directly from shops have a bonus 0.1 - DisplayBox1 KG to their base weight! (Max 3 KG)
	All active Fall type pets gain an additional DisplayBox2 XP/s!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.18;
	  const base = window.isRainbow ? 0.216 : (window.isGold ? 0.198 : 0.18);
       return Math.min(0.4, toyPlus(base,toybase) + (w * 0.02)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.6;
	  const base = window.isRainbow ? 0.72 : (window.isGold ? 0.66 : 0.6);
       return Math.min(2, toyPlus(base,toybase) + (w * 0.06)); }
	  }
    ]
  },
      giantbarnowl: {
    name: 'giantbarnowl',
    variables: 2,
    text: `Pets bought directly from shops have a bonus 0.1 - DisplayBox1 KG to their base weight! (Max 3 KG)
	All active Fall type pets gain an additional DisplayBox2 XP/s!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.36;
	  const base = window.isRainbow ? 0.432 : (window.isGold ? 0.396 : 0.36);
       return Math.min(0.8, toyPlus(base,toybase) + (w * 0.04)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.2;
	  const base = window.isRainbow ? 1.44 : (window.isGold ? 1.32 : 1.2);
       return Math.min(4, toyPlus(base,toybase) + (w * 0.12)); }
	  }
    ]
  },
    grizzlybear: {
    name: 'grizzlybear',
    variables: 3,
    text: `Every DisplayBox1m,DisplayBox2% chance a nearby fruit gets the Fall mutation!
	Grants DisplayBox3% increased player size!`,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=240;
	  const base = window.isRainbow ? 192 : (window.isGold ? 216 : 240);
       return Math.max(15, toyMinus(base,toybase) - (w * 2.015)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return toyPlus(base,toybase) + (w * 0.1); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=8;
	  const base = window.isRainbow ? 9.6 : (window.isGold ? 8.8 : 8);
       return toyPlus(base,toybase) + (w * 0.1); }
	  }
    ]
  },
     bunny: {
    name: 'bunny',
    variables: 2,
    text: `Every DisplayBox1s,eats a carrot for DisplayBox2x value bonus!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=45;
	  const base = window.isRainbow ? 36 : (window.isGold ? 40.5 : 45);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.5;
	  const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.015)); }
	  }
    ]
  },
     bagelbunny: {
    name: 'bagelbunny',
    variables: 2,
    text: `Every DisplayBox1s,eats a carrot for DisplayBox2x value bonus!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=45;
	  const base = window.isRainbow ? 36 : (window.isGold ? 40.5 : 45);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=5;
	  const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
     scarletmacaw: {
    name: 'scarletmacaw',
    variables: 2,
    text: `Every DisplayBox1m,DisplayBox2% chance to mutate a nearby fruit,applying the Verdant mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=540;
	  const base = window.isRainbow ? 432 : (window.isGold ? 486 : 540);
       return Math.max(15, toyMinus(base,toybase) - (w * 5.2)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
	  const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.5)); }
	  }
    ]
  },
      shroomie: {
    name: 'shroomie',
    variables: 2,
    text: `All nearby plants within DisplayBox1 studs will have increased DisplayBox2x size bonus for every Fungus
	type plant planted in your garden! (Max 300)` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=14.75;
	  const base = window.isRainbow ? 14.75 * 1.2 : (window.isGold ? 14.75 * 1.1  : 14.75);
       return toyPlus(base,toybase) + (w * 0.25); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.007;
	  const base = window.isRainbow ? 0.0084 : (window.isGold ? 0.0077 : 0.007);
       return Math.min(0.01, toyPlus(base,toybase) + (w * 0.003)); }
	  }
    ]
  },
    gnome: {
    name: 'gnome',
    variables: 2,
    text: `Every DisplayBox1m,has a DisplayBox2% chance  to mutate a random fruit with the Gnomed mutation.
	Gains an additional 1% chance for every Gnome cosmetic in your garden.` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=600;
	  const base = window.isRainbow ? 480 : (window.isGold ? 540  : 600);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1;
	  const base = window.isRainbow ? 1.2  : (window.isGold ? 1.1 : 1);
       return Math.min(3,toyPlus(base,toybase) + (w * 0.025)); }
	  }
    ]
  },
  ladybug: {
    name: 'ladybug',
    variables: 1,
    text: `All flower type plants grow DisplayBox1x faster.` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1.5;
	  const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65  : 1.5);
       return Math.min(4, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
   panda: {
    name: 'panda',
    variables: 2,
    text: `Every DisplayBox1m,Eats bamboo for DisplayBox2x value bonus!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=180;
	  const base = window.isRainbow ? 144 : (window.isGold ? 162  : 180);
       return Math.max(60, toyMinus(base,toybase) - w ); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.5;
	  const base = window.isRainbow ? 1.8  : (window.isGold ? 1.65 : 1.5);
       return Math.min(3,toyPlus(base,toybase) + (w * 0.015)); }
	  }
    ]
  },
   jackalope: {
    name: 'jackalope',
    variables: 2,
    text: `Every DisplayBox1s thumps its feet and has a DisplayBox2% chance to mutate a nearby fruit,applying the Sandy mutation.` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=100;
	  const base = window.isRainbow ? 80 : (window.isGold ? 90  : 100);
       return Math.max(50, toyMinus(base,toybase) - (w * 0.25) ); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
	  const base = window.isRainbow ? 18  : (window.isGold ? 16.5 : 15);
       return Math.min(100,toyPlus(base,toybase) + (w * 0.25)); }
	  }
    ]
  },
    badger: {
    name: 'badger',
    variables: 4,
    text: `Every DisplayBox1m,digs around for DisplayBox2s,displacing the ground. 
	Nearby fruits within DisplayBox3 studs have a DisplayBox4% chance every second to get Cracked mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=312;
	  const base = window.isRainbow ? 249.6 : (window.isGold ? 280.8  : 312);
       return Math.max(80, toyMinus(base,toybase) - (w * 3) ); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12  : (window.isGold ? 11 : 10);
       return Math.min(20,toyPlus(base,toybase) + (w * 0.1)); }
	  },
	     { id: 'DisplayBox3', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22  : 20);
       return Math.min(40, toyPlus(base,toybase) + (w * 0.25) ); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12  : (window.isGold ? 11 : 10);
       return Math.min(20,toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
  },
  giantbadger: {
    name: 'giantbadger',
    variables: 4,
    text: `Every DisplayBox1m,digs around for DisplayBox2s,displacing the ground. 
	Nearby fruits within DisplayBox3 studs have a DisplayBox4% chance every second to get Cracked mutation!` ,
    formulas: [
   { id: 'DisplayBox1', formula: (w) => {
	  const toybase=150;
	  const base = window.isRainbow ? 150 * 0.8 : (window.isGold ? 150 * 0.9  : 150);
       return Math.max(40, toyMinus(base,toybase) - (w * 3) ); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24  : (window.isGold ? 22 : 20);
       return Math.min(40,toyPlus(base,toybase) + (w * 0.2)); }
	  },
	     { id: 'DisplayBox3', formula: (w) => {
	  const toybase=20;
	  const base = window.isRainbow ? 24 : (window.isGold ? 22  : 40);
       return Math.min(80, toyPlus(base,toybase) + (w * 0.5) ); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=10;
	  const base = window.isRainbow ? 12  : (window.isGold ? 11 : 10);
       return Math.min(20,toyPlus(base,toybase) + (w * 0.2)); }
	  }
    ]
  },
   silvermonkey: {
    name: 'silvermonkey',
    variables: 1,
    text: `DisplayBox1% chance to refund fruit back to your inventory.Rarer plants have lower chance to refund`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=7.5;
	 	  const base = window.isRainbow ? 9 : (window.isGold ? 8.25 : 7.5);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.075)); }
	  }
    ]
  },
    dairycow: {
    name: 'dairycow',
    variables: 2,
    text: `All plants within DisplayBox1 studs grow DisplayBox2x faster! When selling this pet has a small chance to get a Beanstalk seed!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=10;
	 	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.1)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.25;
	 	  const base = window.isRainbow ? 9 : (window.isGold ? 8.25 : 1.25);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.0125)); }
	  }
    ]
  },
    prayingmantis: {
    name: 'prayingmantis',
    variables: 4,
    text: `Every DisplayBox1s, prays for DisplayBox2s granting DisplayBox3x variant chance within DisplayBox4 studs!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	 	  const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(5 , toyMinus(base,toybase) - w); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10;
	 	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.1)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=1.5;
	 	  const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.05)); }
	  },
	    { id: 'DisplayBox4', formula: (w) => {
	  const toybase=10;
	 	  const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
  },
    redpanda: {
    name: 'redpanda',
    variables: 1,
    text: `Every DisplayBox1m, goes to the Gear, Seed or Pet Shop and restocks 1 random stock. 
	Rarer items have rarer chance to stock. Ability cannot be mimicked or refreshed.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=720;
	 	  const base = window.isRainbow ? 576 : (window.isGold ? 648 : 720);
       return Math.max(300 , toyMinus(base,toybase) - (w * 6.75)); }
	  }
    ]
  },
    mallard: {
    name: 'mallard',
    variables: 0,
    text: `Flies south for the winter every half hour in a day, leaving you with a random reward before returning to your inventory.`,
    formulas: [
      
    ]
  },
   salmon: {
    name: 'salmon',
    variables: 1,
    text: `For every other Salmon in your garden gains an aditional DisplayBox1 XP per second!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=4;
	 	  const base = window.isRainbow ? 4.8 : (window.isGold ? 4.4 : 4);
       return Math.min(8 , toyPlus(base,toybase) + (w * 0.04)); }
	  }
    ]
  },
     woodpecker: {
    name: 'woodpecker',
    variables: 1,
    text: `Every DisplayBox1m, goes to a Woody type plant and pecks at it for DisplayBox2 seconds, which grants DisplayBox3% chance for Woody type fruit to duplicate! 
	Rarer crops have lower chance to duplicate.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=120;
	 	  const base = window.isRainbow ? 96 : (window.isGold ? 108 : 120);
       return Math.max(60 , toyMinus(base,toybase) - (w * 0.5)); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=30;
	 	  const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(150 , toyPlus(base,toybase) + (w * 0.5)); }
	  },
	    { id: 'DisplayBox3', formula: (w) => {
	  const toybase=6;
	 	  const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return Math.min(8 , toyPlus(base,toybase) + (w * 0.04)); }
	  }
    ]
  },
    hedgehog: {
    name: 'hedgehog',
    variables: 1,
    text: `Grants prickly plants in DisplayBox1 studs a DisplayBox2 size bonus!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=30;
	 	  const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.2)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.5;
	 	  const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(3.2 , toyPlus(base,toybase) + (w * 0.015)); }
	  }
    ]
  },
     bloodhedgehog: {
    name: 'bloodhedgehog',
    variables: 4,
    text: `Grants prickly plants in DisplayBox1 studs a DisplayBox2x size bonus!
Grants prickly plants in DisplayBox3 studs a DisplayBox4x variant chance bonus!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=30;
	 	  const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(100 , toyMinus(base,toybase) + (w * 0.2)); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=2;
	 	  const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
       return Math.min(3.2 , toyPlus(base,toybase) + (w * 0.02)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=22;
	 	  const base = window.isRainbow ? 26.44 : (window.isGold ? 24.22 : 22);
       return Math.min(100 , toyPlus(base,toybase) + (w * 0.2)); }
	  },
	    { id: 'DisplayBox4', formula: (w) => {
	  const toybase=2.0;
	 	  const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2.0);
       return Math.min(2.2 , toyPlus(base,toybase) + (w * 0.015)); }
	  }
    ]
  },
     cardinal: {
    name: 'cardinal',
    variables: 1,
    text: `All Magical type plants grow DisplayBox1x Faster! `,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1.5;
	   const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(4, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
      hummingbird: {
    name: 'hummingbird',
    variables: 1,
    text: `Every DisplayBox1s, converts a random single-harvest plant into its seed equivalent. Ignores favorited plants.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=60;
	   const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);
       return Math.max(5, toyMinus(base,toybase) - (w * 0.6)); }
	  }
    ]
  },
     treefrog: {
    name: 'treefrog',
    variables: 1,
    text: `Every DisplayBox1 minutes, advances the growth of a random plant by 15 minutes.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=188;
	   const base = window.isRainbow ? 150.4 : (window.isGold ? 169.2 : 188);
       return Math.max(30, toyMinus(base,toybase) - (w * 1.86)); }
	  }
    ]
  },
       tiger: {
    name: 'tiger',
    variables: 3,
    text: `Every DisplayBox1m, the Tiger roars, calls all pets in your garden to move toward it. DisplayBox2 total XP is shared across each pet (max 800 XP per pet).
Every DisplayBox3m, roars and DisplayBox4	 random mutations from your garden will be replaced with another random mutation. Ignores favorited fruit.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=780;
	   const base = window.isRainbow ? 624 : (window.isGold ? 702 : 780);
       return Math.max(15, toyMinus(base,toybase) - (w * 5)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=5000;
	   const base = window.isRainbow ? 6000 : (window.isGold ? 5500 : 5000);
       return Math.min(30000, toyPlus(base,toybase) + (w * 50)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=362;
	   const base = window.isRainbow ? 289.6 : (window.isGold ? 325.8 : 362);
       return Math.max(15, toyMinus(base,toybase) - (w * 3.62)); }
	  },
	  { id: 'DisplayBox4', formula: (w) => {
	  const toybase=3;
	   const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
       return Math.min(6, toyPlus(base,toybase) + (w * 0.3)); }
	  }
    ]
  },
   iguana: {
    name: 'iguana',
    variables: 1,
    text: `Every DisplayBox1s, goes to a random fruit with Frozen mutation and melts it back to Chilled or Wet. Ignores favorited fruit.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	   const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(30, toyMinus(base,toybase) - (w * 0.8)); }
	  }
    ]
  },
 chimpanzee: {
    name: 'chimpanzee',
    variables: 1,
    text: `Every DisplayBox1m, grabs a random fruit from your garden and goes to the sell stall and sells it for you. 
	There is a DisplayBox2% chance the fruit does not get collected.`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=120;
	   const base = window.isRainbow ? 96 : (window.isGold ? 108 : 120);
       return Math.max(15, toyMinus(base,toybase) - (w * 1.2)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=6;
	   const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.5)); }
	  }
    ]
  },
   silverdragonfly: {
    name: 'silverdragonfly',
    variables: 1,
    text: `Every DisplayBox1m, turns one random fruit Silver!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=484;
	   const base = window.isRainbow ? 387.2 : (window.isGold ? 435.6 : 484);
       return Math.max(60, toyMinus(base,toybase) - (w * 4)); }
	  }
    ]
  },
     giantsilverdragonfly: {
    name: 'giantsilverdragonfly',
    variables: 1,
    text: `Every DisplayBox1m, turns one random fruit Silver!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=244;
	   const base = window.isRainbow ? 195.2 : (window.isGold ? 219.6 : 244);
       return Math.max(60, toyMinus(base,toybase) - (w * 2)); }
	  }
    ]
  },
       firefly: {
    name: 'firefly',
    variables: 2,
    text: `Every DisplayBox1s, DisplayBox2% chance a nearby fruit becomes Shocked!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=545;
	   const base = window.isRainbow ? 436 : (window.isGold ? 490.5 : 545);
       return Math.max(15, toyMinus(base,toybase) - (w * 5)); }
	  },
	     { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10.25;
	   const base = window.isRainbow ? 12.3 : (window.isGold ? 11.275 : 10.25);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
  },
       giantfirefly: {
    name: 'giantfirefly',
    variables: 2,
    text: `Every DisplayBox1s, DisplayBox2% chance a nearby fruit becomes Shocked!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=225;
	   const base = window.isRainbow ? 180 : (window.isGold ? 202.5 : 225);
       return Math.max(15, toyMinus(base,toybase) - (w * 2)); }
	  },
	     { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20.25;
	   const base = window.isRainbow ? 24.3 : (window.isGold ? 22.275 : 20.25);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
  },
      mizuchi: {
    name: 'mizuchi',
    variables: 3,
    text: `When selling fruits with Azure mutation: There is a DisplayBox1% chance a random mutation from that fruit will be applied to a fruit in your garden!
Every DisplayBox2m, DisplayBox3% chance a nearby fruit becomes Azure!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=6;
	   const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	     { id: 'DisplayBox2', formula: (w) => {
	  const toybase=545;
	   const base = window.isRainbow ? 436 : (window.isGold ? 490.5 : 545);
       return Math.max(60, toyMinus(base,toybase) - (w * 3.5)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=12;
	   const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.12)); }
	  }
    ]
  },
      rainbowmizuchi: {
    name: 'rainbowmizuchi',
    variables: 3,
    text: `When selling fruits with Azure mutation: There is a DisplayBox1% chance a random mutation from that fruit will be applied to a fruit in your garden!
Every DisplayBox2m, DisplayBox3% chance a nearby fruit becomes Azure!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=12;
	   const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.12)); }
	  },
	     { id: 'DisplayBox2', formula: (w) => {
	  const toybase=225;
	   const base = window.isRainbow ? 180 : (window.isGold ? 202.5 : 225);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.5)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=24;
	   const base = window.isRainbow ? 28.8 : (window.isGold ? 26.4 : 24);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.24)); }
	  }
    ]
  },
     parasaurolophus: {
    name: 'parasaurolophus',
    variables: 3,
    text: `Every DisplayBox1s, goes to the cosmetic crate with the highest open time, and reduces its open time by DisplayBox2s!
	There is a DisplayBox3% chance for open time reduction to be multiplied by DisplayBox4x`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=82;
	   const base = window.isRainbow ? 65.6 : (window.isGold ? 73.8 : 82);
       return Math.max(10, toyMinus(base,toybase) - (w * 0.8)); }
	  },
	     { id: 'DisplayBox2', formula: (w) => {
	  const toybase=80;
	   const base = window.isRainbow ? 96 : (window.isGold ? 88 : 80);
       return Math.min(200, toyPlus(base,toybase) + (w * 0.65)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=25.5;
	   const base = window.isRainbow ? 30.6 : (window.isGold ? 28.05 : 25.5);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.25)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=1.5;
	   const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.2)); }
	  }
    ]
  },
     rainbowparasaurolophus: {
    name: 'rainbowparasaurolophus',
    variables: 3,
    text: `Every DisplayBox1s, goes to the cosmetic crate with the highest open time, and reduces its open time by DisplayBox2s!
	There is a DisplayBox3% chance for open time reduction to be multiplied by DisplayBox4x`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=41;	
	   const base = window.isRainbow ? 32.8 : (window.isGold ? 36.9 : 41);
       return Math.max(10, toyMinus(base,toybase) - (w * 0.9)); }
	  },
	     { id: 'DisplayBox2', formula: (w) => {
	  const toybase=160;
	   const base = window.isRainbow ? 192 : (window.isGold ? 176 : 160);
       return Math.min(400, toyPlus(base,toybase) + (w * 0.3)); }
	  },
	  { id: 'DisplayBox3', formula: (w) => {
	  const toybase=51;
	   const base = window.isRainbow ? 61.2 : (window.isGold ? 56.1 : 51);
       return Math.min(200, toyPlus(base,toybase) + (w * 0.5)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=1.5;
	   const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.4)); }
	  }
    ]
  },
    turtle: {
    name: 'turtle',
    variables: 1,
    text: `All Sprinklers last DisplayBox1% longer`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=20;
	   const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.2)); }
	  }
    ]
  },
    hyrax: {
    name: 'hyrax',
    variables: 1,
    text: `Every DisplayBox1m, consumes a random fruit in your garden and converts it into a Fissure Berry seed! Ignores favorited fruit!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=300;
	   const base = window.isRainbow ? 240 : (window.isGold ? 270 : 300);
       return Math.max(60, toyMinus(base,toybase) - (w * 3)); }
	  }
    ]
  },
      fortunesquirrel: {
    name: 'fortunesquirrel',
    variables: 1,
    text: `Every DisplayBox1m, has DisplayBox2% chance to apply the Jackpot mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=420;
	   const base = window.isRainbow ? 336 : (window.isGold ? 378 : 420);
       return Math.max(60, toyMinus(base,toybase) - (w * 2.5)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=17;
	   const base = window.isRainbow ? 20.4 : (window.isGold ? 18.7 : 17);
       return Math.min(34, toyPlus(base,toybase) + (w * 0.17)); }
	  }
    ]
  },
    chubbychipmunk: {
    name: 'chubbychipmunk',
    variables: 2,
    text: `DisplayBox1m, eats a fruit in your garden and gains DisplayBox2 KG weight! (Ignores favorited or single-harvest fruits) 
After eating, an Acorn will spawn somewhere!. Collecting it grants a random reward!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=120;
	   const base = window.isRainbow ? 96 : (window.isGold ? 108 : 120);
       return Math.max(35, toyPlus(base,toybase) - (w * 1.5)); }
	  },
	        { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.01;
	   const base = window.isRainbow ? 0.0107 : (window.isGold ? 0.0098 : 0.009);
       return Math.min(0.06, toyPlus(base,toybase) + (w * 0.001)); }
	  }
    ]
  },
   idolchipmunk: {
    name: 'idolchipmunk',
    variables: 1,
    text: `Every DisplayBox1m, performs a song for DisplayBox2s and all other pets in your garden restore DisplayBox3% hunger per second!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=720;
	   const base = window.isRainbow ? 576 : (window.isGold ? 648 : 720);
       return Math.max(200, toyMinus(base,toybase) - (w * 0.3)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=8;
	   const base = window.isRainbow ? 9.6 : (window.isGold ? 8.8 : 8);
       return Math.min(25, toyPlus(base,toybase) + (w * 0.4)); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=1;
	   const base = window.isRainbow ? 1.2 : (window.isGold ? 1.1 : 1);
       return Math.min(3, toyPlus(base,toybase) + (w * 0.4)); }
	  }
    ]
  },
   farmerchipmunk: {
    name: 'farmerchipmunk',
    variables: 1,
    text: `All Nut type plants grow DisplayBox1x faster!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1.5;
	   const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
       return Math.min(4, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
   chinchilla: {
    name: 'chinchilla',
    variables: 1,
    text: `Every DisplayBox1m, goes to another pet, rolls around in dust and makes that pet perform its ability DisplayBox2 times in a row!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=2400;
	   const base = window.isRainbow ? 1920 : (window.isGold ? 2160 : 2400);
       return Math.max(1000, toyMinus(base,toybase) - (w * 12)); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=3;
	   const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
       return Math.min(6, toyPlus(base,toybase) + (w * 0.02)); }
	  }
    ]
  },
   rainbowchinchilla: {
    name: 'rainbowchinchilla',
    variables: 2,
    text: `Every DisplayBox1m, goes to another pet, rolls around in dust and makes that pet perform its ability DisplayBox2 times in a row!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1820;
	   const base = window.isRainbow ? 1456 : (window.isGold ? 1638 : 1820);
       return Math.max(1000, toyMinus(base,toybase) - (w * 6)); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=3;
	   const base = window.isRainbow ? 4.8 : (window.isGold ? 4.4 : 4);
       return Math.min(8, toyPlus(base,toybase) + (w * 0.04)); }
	  }
    ]
  },
     football: {
    name: 'football',
    variables: 1,
    text: `Every 87s, runs to the Gear Shop or Seed Shop (whichever is farther) and does a touchdown which awards you with 870 Sheckles 
	or DisplayBox1% chance for a Watering Can instead!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=24;
	   const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.33)); }
	  }
    ]
  },
    bat: {
    name: 'bat',
    variables: 2,
    text: `Grants Spooky plants in DisplayBox1 studs a DisplayBox2x variant chance bonus!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=32;
	   const base = window.isRainbow ? 38.4 : (window.isGold ? 35.2 : 32);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.25)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.6;
	   const base = window.isRainbow ? 0.72 : (window.isGold ? 0.66 : 0.6);
       return Math.min(1.5, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
      ghostlybat: {
    name: 'ghostlybat',
    variables: 2,
    text: `Grants Spooky plants in DisplayBox1 studs a DisplayBox2x variant chance bonus!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=50;
	   const base = window.isRainbow ? 60 : (window.isGold ? 55 : 50);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.25)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.2;
	   const base = window.isRainbow ? 1.44 : (window.isGold ? 1.32 : 1.2);
       return Math.min(3.4, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
    bonedog: {
    name: 'bonedog',
    variables: 2,
    text: `Every DisplayBox1, DisplayBox2% chance to dig up a random seed!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	   const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=15;
	   const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
  ghostlybonedog: {
    name: 'ghostlybonedog',
    variables: 2,
    text: `Every DisplayBox1, DisplayBox2% chance to dig up a random seed!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=40;
	   const base = window.isRainbow ? 32 : (window.isGold ? 36 : 40);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=30;
	   const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
  spider: {
    name: 'spider',
    variables: 5,
    text: `Every DisplayBox1m, weaves a DisplayBox2 stud web that lasts for DisplayBox3s. Pets 
	on the web advance cooldown an extra DisplayBox4s every second & plants grow an additional DisplayBox5s every second!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=488;
	   const base = window.isRainbow ? 390.4 : (window.isGold ? 439.2 : 488);
       return Math.max(200, toyMinus(base,toybase) - (w * 5)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=18;
	   const base = window.isRainbow ? 21.6 : (window.isGold ? 19.8 : 18);
       return Math.min(36, toyPlus(base,toybase) + (w * 0.18)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=10;
	   const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(20, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=1;
	   const base = window.isRainbow ? 1.2 : (window.isGold ? 1.1 : 1);
       return Math.min(1.5, toyPlus(base,toybase) + (w * 0.01)); }
	  },
	        { id: 'DisplayBox5', formula: (w) => {
	  const toybase=15;
	   const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(30, toyPlus(base,toybase) + (w * 0.15)); }
	  },
    ]
  },
    ghostlyspider: {
    name: 'ghostlyspider',
    variables: 5,
    text: `Every DisplayBox1m, weaves a 40 stud web that lasts for DisplayBox3s. Pets 
	on the web advance cooldown an extra DisplayBox4s every second & plants grow an additional DisplayBox5s every second!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=244;
	   const base = window.isRainbow ? 195.2 : (window.isGold ? 219.6 : 244);
       return Math.max(100, toyMinus(base,toybase) - (w * 3)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=20;
	   const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(40, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=2;
	   const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
       return Math.min(2.5, toyPlus(base,toybase) + (w * 0.01)); }
	  },
	        { id: 'DisplayBox5', formula: (w) => {
	  const toybase=30;
	   const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.15)); }
	  },
    ]
  },
    wolf: {
    name: 'wolf',
    variables: 6,
    text: `Every DisplayBox1m, howls: Fruits in DisplayBox2 studs have a DisplayBox3% get Moonlit mutation and turns you
	into a Werewolf for DisplayBox4s! Granting bonus DisplayBox5% movement speed & DisplayBox6% jump height!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=244;
	   const base = window.isRainbow ? 195.2 : (window.isGold ? 219.6 : 244);
       return Math.max(120, toyMinus(base,toybase) - (w * 2)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=20;
	   const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.2)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=15;
	   const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(50, toyPlus(base,toybase) + (w * 0.15)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=35;
	   const base = window.isRainbow ? 42 : (window.isGold ? 38.5 : 35);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.01)); }
	  },
	        { id: 'DisplayBox5', formula: (w) => {
	  const toybase=40.4;
	   const base = window.isRainbow ? 48.48 : (window.isGold ? 44.44 : 40.4);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.15)); }
	  },
	        { id: 'DisplayBox6', formula: (w) => {
	  const toybase=80.4;
	   const base = window.isRainbow ? 96.48 : (window.isGold ? 88.44 : 80.4);
       return Math.min(200, toyPlus(base,toybase) + (w * 0.15)); }
	  },
    ]
  },
    blackcat: {
    name: 'blackcat',
    variables: 4,
    text: `Every DisplayBox1m, goes to a Witch's Cauldron cosmetic and naps near it for DisplayBox2s. 
	New fruit within DisplayBox3 studs will be DisplayBox4x larger`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
	  const toybase=244;
	   const base = window.isRainbow ? 195.2 : (window.isGold ? 219.6 : 244);
       return Math.max(120, toyMinus(base,toybase) - (w * 2)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=14.5;
	   const base = window.isRainbow ? 17.4 : (window.isGold ? 15.95 : 14.5);
       return Math.min(28, toyPlus(base,toybase) + (w * 0.15)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=10;
	   const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(20, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=1;
	   const base = window.isRainbow ? 1.2 : (window.isGold ? 1.1 : 1);
       return Math.min(2, toyPlus(base,toybase) + (w * 0.1)); }
	  },
    ]
  },
   ghostlyblackcat: {
    name: 'ghostlyblackcat',
    variables: 4,
    text: `Every DisplayBox1m, goes to a Witch's Cauldron cosmetic and naps near it for DisplayBox2s. 
	New fruit within DisplayBox3 studs will be DisplayBox4x larger`,
    formulas: [
        { id: 'DisplayBox1', formula: (w) => {
	  const toybase=111;
	   const base = window.isRainbow ? 88.8 : (window.isGold ? 99.9 : 111);
       return Math.max(70, toyMinus(base,toybase) - (w * 2)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=29.5;
	   const base = window.isRainbow ? 35.4 : (window.isGold ? 32.45 : 29.5);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.15)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=20;
	   const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(40, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=2;
	   const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
       return Math.min(3.5, toyPlus(base,toybase) + (w * 0.1)); }
	  },
    ]
  },
    headlesshorseman: {
    name: 'headlesshorseman',
    variables: 3,
    text: `Every DisplayBox1m, haunts a random level DisplayBox2 pet without a mutation, resetting it to level 1 and 
	bestowing one of four chaotic mutations: Dreadbound, Soulflame, or Spectral — with a rare DisplayBox3% 
	chance for Nightmare!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=2444;
	   const base = window.isRainbow ? 1955.2 : (window.isGold ? 2199.6 : 2444);
       return Math.max(1000, toyMinus(base,toybase) - (w * 24)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=50.5;
	   const base = window.isRainbow ? 40.4 : (window.isGold ? 45.45 : 50.5);
       return Math.max(30, toyMinus(base,toybase) - (w * 0.5)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=6;
	   const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6 : 6);
       return Math.min(12, toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
  },
    ghostlyheadlesshorseman: {
    name: 'ghostlyheadlesshorseman',
    variables: 3,
    text: `Every DisplayBox1m, haunts a random level DisplayBox2 pet without a mutation, resetting it to level 1 and 
	bestowing one of four chaotic mutations: Dreadbound, Soulflame, or Spectral — with a rare DisplayBox3% 
	chance for Nightmare!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1222;
	   const base = window.isRainbow ? 977.6 : (window.isGold ? 1099.8 : 1222);
       return Math.max(500, toyMinus(base,toybase) - (w *12)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=30.5;
	   const base = window.isRainbow ? 24.4 : (window.isGold ? 27.45 : 30.5);
       return Math.max(20, toyMinus(base,toybase) - (w * 0.5)); }
	  },
	        { id: 'DisplayBox3', formula: (w) => {
	  const toybase=12;
	   const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2 : 12);
       return Math.min(24, toyPlus(base,toybase) + (w * 0.2)); }
	  },
	  ]
  },
    pumpkinrat: {
    name: 'pumpkinrat',
    variables: 1,
    text: `Every DisplayBox1m, converts a pumpkin into a random Jack-O-Lantern cosmetic! Collect all 5 variants!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=422;
	   const base = window.isRainbow ? 337.6 : (window.isGold ? 379.8 : 422);
       return Math.max(100, toyMinus(base,toybase) - (w * 4.22)); }
	  }
    ]
  },
    ghostbear: {
    name: 'ghostbear',
    variables: 1,
    text: `Every DisplayBox1m, goes to a nearby fruit and scares it! Applies the Spooky mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1111;
	   const base = window.isRainbow ? 888.8 : (window.isGold ? 999.9 : 1111);
       return Math.max(400, toyMinus(base,toybase) - (w * 8)); }
	  }
    ]
  },
    reaper: {
    name: 'reaper',
    variables: 1,
    text: `Every DisplayBox1m, sacrifices 4 fruit in your garden to apply a 
	medium Passive boost or medium XP Boost to a random pet in your garden!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1320;
	   const base = window.isRainbow ? 1056 : (window.isGold ? 1188 : 1320);
       return Math.max(720, toyMinus(base,toybase) - (w * 6.5)); }
	  }
    ]
  },
    ankylosaurus: {
    name: 'ankylosaurus',
    variables: 1,
    text: `When another player steals fruit from you, grants a DisplayBox1% chance you get the stolen fruit as well!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=18.7;
	   const base = window.isRainbow ? 22.44 : (window.isGold ? 20.57 : 18.7);
       return Math.min(35, toyPlus(base,toybase) + (w * 0.25)); }
	  }
    ]
  },
    rainbowankylosaurus: {
    name: 'rainbowankylosaurus',
    variables: 1,
    text: `When another player steals fruit from you, grants a DisplayBox1% chance you get the stolen fruit as well!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=31.4;
	   const base = window.isRainbow ? 37.68 : (window.isGold ? 34.54 : 31.4);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.5)); }
	  }
    ]
  },
   crow: {
    name: 'crow',
    variables: 1,
    text: `Spooky type plants within DisplayBox1 studs have DisplayBox2x increased growth speed!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=32;
	   const base = window.isRainbow ? 38.4 : (window.isGold ? 35.2 : 32);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.5)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=1.4;
	   const base = window.isRainbow ? 1.68 : (window.isGold ? 1.54 : 1.4);
       return Math.min(3, toyPlus(base,toybase) + (w * 0.1)); }
	  }
    ]
  },
     goblin: {
    name: 'goblin',
    variables: 1,
    text: `Every DisplayBox1m, goes to another random player and carries them and brings them to you! Player can jump to be released!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=300;
	   const base = window.isRainbow ? 240 : (window.isGold ? 270 : 300);
       return Math.max(120, toyMinus(base,toybase) - (w * 0.5)); }
	  }
    ]
  },
     hexserpent: {
    name: 'hexserpent',
    variables: 1,
    text: `You must plant 5 single-harvest plants in a Hex Circle cosmetic and every DisplayBox1m: The Hex Serpent will perform a ritual, 
	consuming the plants, granting random rewards! The rarer plants and better variants grants better effects!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=720;
	   const base = window.isRainbow ? 576 : (window.isGold ? 34.54 : 720);
       return Math.max(240, toyMinus(base,toybase) - (w * 3.5)); }
	  }
    ]
  },
     goat: {
    name: 'goat',
    variables: 1,
    text: `Every DisplayBox1m, goes to a random player and rams them, knocking and launching them away!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=422;
	   const base = window.isRainbow ? 337.6 : (window.isGold ? 379.8 : 422);
       return Math.max(211, toyMinus(base,toybase) - (w * 2.2)); }
	  }
    ]
  },
       darkspriggan: {
    name: 'darkspriggan',
    variables: 1,
    text: `Every DisplayBox1m, spreads its roots and nearest DisplayBox2 fruit within DisplayBox3 studs have a DisplayBox4% to get the Blight mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1330;
	   const base = window.isRainbow ? 1064 : (window.isGold ? 1197 : 1330);
       return Math.max(600, toyMinus(base,toybase) - (w * 6)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=35;
	   const base = window.isRainbow ? 42 : (window.isGold ? 38.5 : 35);
       return Math.min(50, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=29.75;
	   const base = window.isRainbow ? 29.75 * 1.2 : (window.isGold ? 29.75 * 1.1 : 29.75);
       return Math.min(90, toyPlus(base,toybase) + (w * 0.45)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=14.85;
	   const base = window.isRainbow ? 14.85 * 1.2 : (window.isGold ? 14.85 * 1.1 : 14.85);
       return Math.min(30, toyPlus(base,toybase) + (w * 0.3)); }
	  }
    ]
  },
         ghostlydarkspriggan: {
    name: 'ghostlydarkspriggan',
    variables: 1,
    text: `Every DisplayBox1m, spreads its roots and the nearest DisplayBox2 fruit within DisplayBox3 studs have a DisplayBox4% to get the Blight 
	or a rare chance for Necrotic mutation instead`,
    formulas: [
         { id: 'DisplayBox1', formula: (w) => {
	  const toybase=665;
	   const base = window.isRainbow ? 665 * 0.8 : (window.isGold ? 665 * 0.9 : 665);
       return Math.max(300, toyMinus(base,toybase) - (w * 3.5)); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=30;
	   const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(90, toyPlus(base,toybase) + (w * 0.45)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=15;
	   const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(30, toyPlus(base,toybase) + (w * 0.3)); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=55;
	   const base = window.isRainbow ? 66 : (window.isGold ? 60.5 : 55);
       return Math.min(110, toyPlus(base,toybase) + (w * 0.2)); }
	  }
    ]
  },
           lich: {
    name: 'lich',
    variables: 5,
    text: `Spooky type plants within DisplayBox1 studs have increased DisplayBox2x variant chance, DisplayBox3x growth speed and DisplayBox4x size bonus!
All active Halloween type pets gain an additional DisplayBox5 XP/s!`,
    formulas: [
         { id: 'DisplayBox1', formula: (w) => {
	  const toybase=32;
	   const base = window.isRainbow ? 38.4 : (window.isGold ? 35.2 : 32);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.25)); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.6;
	   const base = window.isRainbow ? 0.72 : (window.isGold ? 0.66 : 0.6);
       return Math.min(1.5, toyPlus(base,toybase) + (w * 0.05)); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=1.4;
	   const base = window.isRainbow ? 1.68 : (window.isGold ? 1.54 : 1.4);
       return Math.min(3, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=0.42;
	   const base = window.isRainbow ? 0.504 : (window.isGold ?0.462 : 0.42);
       return Math.min(1, toyPlus(base,toybase) + (w * 0.05)); }
	  },
	     { id: 'DisplayBox5', formula: (w) => {
	  const toybase=1.4;
	   const base = window.isRainbow ? 1.68 : (window.isGold ? 1.54 : 1.4);
       return Math.min(4, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
    scarab: {
    name: 'scarab',
    variables: 1,
    text: `Spooky type plants within DisplayBox1 studs have DisplayBox2x increased growth size!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=32;
	   const base = window.isRainbow ? 38.4 : (window.isGold ? 35.2 : 32);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.25)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.32;
	   const base = window.isRainbow ? 0.384 : (window.isGold ? 0.352 : 0.32);
       return Math.min(0.64, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
      ghostlyscarab: {
    name: 'ghostlyscarab',
    variables: 1,
    text: `Spooky type plants within DisplayBox1 studs have DisplayBox2x increased growth size!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=32;
	   const base = window.isRainbow ? 38.4 : (window.isGold ? 35.2 : 32);
       return Math.min(60, toyPlus(base,toybase) + (w * 0.25)); }
	  },
	   { id: 'DisplayBox2', formula: (w) => {
	  const toybase=0.32;
	   const base = window.isRainbow ? 0.384 : (window.isGold ? 0.352 : 0.32);
       return Math.min(0.64, toyPlus(base,toybase) + (w * 0.05)); }
	  }
    ]
  },
    mummy: {
    name: 'mummy',
    variables: 1,
    text: `Pets you get from chests have a bonus 0.1 - DisplayBox1 KG to their base weight! (Max 3.5 KG).`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.28;
	   const base = window.isRainbow ? 0.336 : (window.isGold ? 0.308 : 0.28);
       return Math.min(0.5, toyPlus(base,toybase) + (w * 0.02)); }
	  }
    ]
  },
   ghostlymummy: {
    name: 'ghostlymummy',
    variables: 1,
    text: `Pets you get from chests have a bonus 0.1 - DisplayBox1 KG to their base weight! (Max 3.5 KG).`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=0.38;
	   const base = window.isRainbow ? 0.338 * 1.2 : (window.isGold ? 0.38 * 1.1 : 0.38);
       return Math.min(0.6, toyPlus(base,toybase) + (w * 0.04)); }
	  }
    ]
  },
    tombmarmot: {
    name: 'tombmarmot',
    variables: 1,
    text: `Every DisplayBox1m, digs down and hides in a random Tombstone. Going to the tombstone awards a random Graveyard cosmetic!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=320;
	   const base = window.isRainbow ? 256 : (window.isGold ? 288 : 320);
       return Math.max(110, toyMinus(base,toybase) - (w * 3)); }
	  }
    ]
  },
      ghostlytombmarmot: {
    name: 'ghostlytombmarmot',
    variables: 1,
    text: `Every DisplayBox1m, digs down and hides in a random Tombstone. Going to the tombstone awards a random Graveyard cosmetic!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=160;
	   const base = window.isRainbow ? 128 : (window.isGold ? 144 : 160);
       return Math.max(80, toyMinus(base,toybase) - (w * 2)); }
	  }
    ]
  },
        glasscat: {
    name: 'glasscat',
    variables: 5,
    text: `Every DisplayBox1s, naps for DisplayBox2s. New fruit within DisplayBox2 studs will be DisplayBox3x larger!
Every DisplayBox4s, polishes a nearby fruit and it has a DisplayBox5% chance to become Glossy!`,
    formulas: [
         { id: 'DisplayBox1', formula: (w) => {
	  const toybase=80;
	   const base = window.isRainbow ? 64 : (window.isGold ? 72 : 80);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	  { id: 'DisplayBox2', formula: (w) => {
	  const toybase=10;
	   const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(20, toyPlus(base,toybase) + (w * 0.1)); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=1.255;
	   const base = window.isRainbow ? 1.506 : (window.isGold ? 1.3805 : 1.255);
       return Math.min(2.5, toyPlus(base,toybase) + (w * 0.0025)); }
	  },
	   { id: 'DisplayBox4', formula: (w) => {
	  const toybase=264;
	   const base = window.isRainbow ? 211.2 : (window.isGold ? 237.6 : 264);
       return Math.max(60, toyMinus(base,toybase) - (w * 0.05)); }
	  },
	     { id: 'DisplayBox5', formula: (w) => {
	  const toybase=15;
	   const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(100, toyMinus(base,toybase) - (w * 0.15)); }
	  }
    ]
  },
   glassdog: {
    name: 'glassdog',
    variables: 4,
    text: `Every DisplayBox1s, DisplayBox2% chance to dig up a random seed!
Every DisplayBox3s, polishes a nearby fruit and it has a DisplayBox4% chance to become Glossy!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=60;
	   const base = window.isRainbow ? 48 : (window.isGold ? 54 : 60);
       return Math.max(5, toyMinus(base,toybase) - w); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=5;
	   const base = window.isRainbow ? 6 : (window.isGold ? 5.5 : 5);
       return Math.min(100, toyPlus(base,toybase) + (w * 0.05)); }
	  },
	   { id: 'DisplayBox3', formula: (w) => {
	  const toybase=264;
	   const base = window.isRainbow ? 211.2 : (window.isGold ? 237.6 : 264);
       return Math.max(60, toyMinus(base,toybase) - (w * 0.05)); }
	  },
	     { id: 'DisplayBox4', formula: (w) => {
	  const toybase=15;
	   const base = window.isRainbow ? 18 : (window.isGold ? 16.5 : 15);
       return Math.min(100, toyMinus(base,toybase) - (w * 0.15)); }
	  }
    ]
  },
      woody: {
    name: 'woody',
    variables: 1,
    text: `Every DisplayBox1m, goes to nearby fruit and dances, applying Leeched mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=600;
	   const base = window.isRainbow ? 480 : (window.isGold ? 540 : 600);
       return Math.max(140, toyMinus(base,toybase) - (w * 6.5)); }
	  }
    ]
  },
   packbee: {
    name: 'packbee',
    variables: 2,
    text: `Every DisplayBox1m, flies to a nearby fruit and pollinates it, applying Pollinated mutation!
Increases player backpack size by DisplayBox2`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=1510;
	   const base = window.isRainbow ? 1208 : (window.isGold ? 1359 : 1510);
       return Math.max(60, toyMinus(base,toybase) - (w * 16)); }
	  },
	    { id: 'DisplayBox2', formula: (w) => {
	  const toybase=30;
	   const base = window.isRainbow ? 36 : (window.isGold ? 33 : 30);
       return Math.min(200, toyPlus(base,toybase) + w); }
	  }
    ]
  },
     oxpecker: {
    name: 'oxpecker',
    variables: 1,
    text: `When Safari type pets finish their abilities, they start their cooldown with DisplayBox1 seconds less!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=14;
	   const base = window.isRainbow ? 16.8 : (window.isGold ? 15.4 : 14);
       return Math.min(30, toyPlus(base,toybase) + (w * 0.4)); }
	  }
    ]
  },
    rainbowoxpecker: {
    name: 'rainbowoxpecker',
    variables: 1,
    text: `When Safari type pets finish their abilities, they start their cooldown with DisplayBox1 seconds less!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=24;
	   const base = window.isRainbow ? 28.8 : (window.isGold ? 26.4 : 24);
       return Math.min(50, toyPlus(base,toybase) + (w * 0.5)); }
	  }
    ]
  },
    zebra: {
    name: 'zebra',
    variables: 1,
    text: `Every 30m on the clock, All Zebras stampede back and forth from the Seed Shop to Gear Shop or vice-versa, 
	and grants you a random Safari related reward! Has DisplayBox1% chance to trigger again on each stampede!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=10;
	   const base = window.isRainbow ? 12 : (window.isGold ? 11 : 10);
       return Math.min(20, toyPlus(base,toybase) + w ); }
	  }
    ]
  },
     rainbowzebra: {
    name: 'rainbowzebra',
    variables: 1,
    text: `Every 30m on the clock, All Zebras stampede back and forth from the Seed Shop to Gear Shop or vice-versa, 
	and grants you a random Safari related reward! Has DisplayBox1% chance to trigger again on each stampede!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=20;
	   const base = window.isRainbow ? 24 : (window.isGold ? 22 : 20);
       return Math.min(40, toyPlus(base,toybase) + (w * 2) ); }
	  }
    ]
  },
  giraffe: {
  name: 'giraffe',
  variables: 3,
  text: `Every DisplayBox1m, eats fruit that are atleast 10 studs high for DisplayBox2x sell value. 
  The plant the fruit came from advances growth by DisplayBox3m! Also applies Arid mutation to all other fruits on that plant.`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 887.5;
        const base = window.isRainbow ? 887.5 * 0.8 : (window.isGold ? 887.5 * 0.9 : 887.5);
        return Math.max(333, toyMinus(base, toybase) - (w * 4.25));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 1.5;
        const base = window.isRainbow ? 1.8 : (window.isGold ? 1.65 : 1.5);
        return Math.min(3, toyPlus(base, toybase) + (w * 0.05));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 3990;
        const base = window.isRainbow ? 3990 * 1.2 : (window.isGold ? 3990 * 1.1 : 3990);
        return Math.min(7200, toyPlus(base, toybase) + (w * 30));
      }
    }
  ]
},
  rainbowgiraffe: {
  name: 'rainbowgiraffe',
  variables: 3,
  text: `Every DisplayBox1m, eats fruit that are atleast 10 studs high for DisplayBox2x sell value. 
  The plant the fruit came from advances growth by DisplayBox3m! Also applies Arid mutation to all other fruits on that plant.`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 444;
        const base = window.isRainbow ? 444 * 0.8 : (window.isGold ? 444 * 0.9 : 444);
        return Math.max(222, toyMinus(base, toybase) - (w * 2.25));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 2;
        const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
        return Math.min(4, toyPlus(base, toybase) + (w * 0.1));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 4980;
        const base = window.isRainbow ? 4980 * 1.2 : (window.isGold ? 4980 * 1.1 : 4980);
        return Math.min(9200, toyPlus(base, toybase) + (w * 40));
      }
    }
  ]
},
  rhino: {
    name: 'rhino',
    variables: 1,
    text: `Every DisplayBox1m, charges into a random egg or random fruit in your garden: 
	Rammed eggs have hatch time halved, rammed fruits get Mirage mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=888;
	   const base = window.isRainbow ? 888 * 0.8 : (window.isGold ? 888 * 0.9 : 888);
       return Math.max(444, toyMinus(base,toybase) - (w * 8) ); }
	  }
    ]
  },
    rainbowrhino: {
    name: 'rainbowrhino',
    variables: 1,
    text: `Every DisplayBox1m, charges into a random egg or random fruit in your garden: 
	Rammed eggs have hatch time halved, rammed fruits get Mirage mutation!`,
    formulas: [
      { id: 'DisplayBox1', formula: (w) => {
	  const toybase=666;
	   const base = window.isRainbow ? 666 * 0.8 : (window.isGold ? 666 * 0.9 : 666);
       return Math.max(333, toyMinus(base,toybase) - (w * 6) ); }
	  }
    ]
  },
    elephant: {
  name: 'elephant',
  variables: 3,
  text: `Every DisplayBox1m, blesses an age DisplayBox2 pet, resetting its age back to 1, increasing its base weight by 0.1 KG
  if its base weight is less than DisplayBox3 KG! Cannot bless other Elephants. Cannot be mimicked or refreshed.`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 1388;
        const base = window.isRainbow ? 1388 * 0.8 : (window.isGold ? 1388 * 0.9 : 1388);
        return Math.max(400, toyMinus(base, toybase) - (w * 13));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 50.25;
        const base = window.isRainbow ? 50.25 * 0.8 : (window.isGold ? 50.25 * 0.9: 50.25);
        return Math.max(50, toyMinus(base, toybase) - (w * 0.25));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 2;
        const base = window.isRainbow ? 2.4 : (window.isGold ? 2.2 : 2);
        return Math.min(3.5, toyPlus(base, toybase) + (w * 0.05));
      }
    }
  ]
},
    rainbowelephant: {
  name: 'rainbowelephant',
  variables: 3,
  text: `Every DisplayBox1m, blesses an age DisplayBox2 pet, resetting its age back to 1, increasing its base weight by 0.1 KG
  if its base weight is less than DisplayBox3 KG! Cannot bless other Elephants. Cannot be mimicked or refreshed.`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 900;
        const base = window.isRainbow ? 900 * 0.8 : (window.isGold ? 900 * 0.9 : 900);
        return Math.max(450, toyMinus(base, toybase) - (w * 9));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 40.25;
        const base = window.isRainbow ? 40.25 * 0.8 : (window.isGold ? 40.25 * 0.9: 40.25);
        return Math.max(40, toyMinus(base, toybase) - (w * 0.25));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 3;
        const base = window.isRainbow ? 3.6 : (window.isGold ? 3.3 : 3);
        return Math.min(5.5, toyPlus(base, toybase) + (w * 0.05));
      }
    }
  ]
},
    hydra: {
  name: 'hydra',
  variables: 2,
  text: `Every DisplayBox1m, ages itself up by 1, hatches an egg and applies Terran mutation. Cannot be mimicked or refreshed!
When selling fruits with Terran mutation: There is a DisplayBox2% chance a random mutation from that fruit will be applied to a fruit in your garden!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 2500;
        const base = window.isRainbow ? 2500 * 0.8 : (window.isGold ? 2500 * 0.9 : 2500);
        return Math.max(1390, toyMinus(base, toybase) - (w * 10));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 6;
        const base = window.isRainbow ? 7.2 : (window.isGold ? 6.6: 6);
        return Math.min(12, toyPlus(base, toybase) + (w * 0.1));
      }
    }
  ]
},
    rainbowhydra: {
  name: 'rainbowhydra',
  variables: 2,
  text: `Every DisplayBox1m, ages itself up by 1, hatches an egg and applies Terran mutation. Cannot be mimicked or refreshed!
When selling fruits with Terran mutation: There is a DisplayBox2% chance a random mutation from that fruit will be applied to a fruit in your garden!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 1500;
        const base = window.isRainbow ? 1500 * 0.8 : (window.isGold ? 1500 * 0.9 : 1500);
        return Math.max(800, toyMinus(base, toybase) - (w * 10));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 12;
        const base = window.isRainbow ? 14.4 : (window.isGold ? 13.2: 12);
        return Math.min(24, toyPlus(base, toybase) + (w * 0.2));
      }
    }
  ]
},
    specter: {
  name: 'specter',
  variables: 2,
  text: `Every DisplayBox1m, haunts a random fruit and has DisplayBox2% chance to mutate it with Vamp, 
  or rare chance for Spooky or even rarer chance for Ghostly instead!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 752;
        const base = window.isRainbow ? 752 * 0.8 : (window.isGold ? 752 * 0.9 : 752);
        return Math.max(200, toyMinus(base, toybase) - (w * 10));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 24.75;
        const base = window.isRainbow ? 24.75 * 1.2 : (window.isGold ? 24.75 * 1.1 : 24.75);
        return Math.min(50, toyPlus(base, toybase) + (w * 0.25));
      }
    }
  ]
},
    bearbee: {
  name: 'bearbee',
  variables: 2,
  text: `Every DisplayBox1m, goes to a nearby fruit and tries to pollinate it, but its not a bee so it fails and turns it to Honey Glazed instead :(`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 1510;
        const base = window.isRainbow ? 1510 * 0.8 : (window.isGold ? 1510 * 0.9 : 1510);
        return Math.max(60, toyMinus(base, toybase) - (w * 16));
      }
    }
  ]
},
 mochimouse: {
  name: 'mochimouse',
  variables: 3,
  text: `All active Food type pets gain an additional DisplayBox1 XP/s!
Every DisplayBox2m, gains additional DisplayBox3 bonus experience!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase =  0.75;
        const base = window.isRainbow ?  0.75 * 1.2 : (window.isGold ? 0.75 * 1.1 : 0.75);
        return Math.min(100, toyPlus(base, toybase) + (w * 0.15));
      }
    },
	{ id: 'DisplayBox2', formula: (w) => {
        const toybase = 603;
        const base = window.isRainbow ? 603 * 0.8 : (window.isGold ? 603 * 0.9 : 603);
        return Math.max(15, toyMinus(base, toybase) - (w * 8));
      }
    },
	{ id: 'DisplayBox3', formula: (w) => {
        const toybase = 500;
        const base = window.isRainbow ? 500 * 1.2 : (window.isGold ? 500 * 1.1 : 500);
        return Math.min(5000, toyPlus(base, toybase) + (w * 8));
      }
    }
  ]
},
 stegosaurus: {
  name: 'stegosaurus',
  variables: 3,
  text: `9.5% chance harvested fruit duplicates! Rarer crops have lower chance to duplicate.
6% extra chance for Prehistoric type fruit to duplicate!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase =  8;
        const base = window.isRainbow ?  8 * 1.2 : (window.isGold ? 8 * 1.1 : 8);
        return Math.min(100, toyPlus(base, toybase) + (w * 0.15));
      }
    },
	{ id: 'DisplayBox2', formula: (w) => {
        const toybase = 6;
        const base = window.isRainbow ? 6 * 0.8 : (window.isGold ? 6 * 0.9 : 6);
        return Math.min(100, toyPlus(base, toybase) + (w * 0.1));
      }
    }
  ]
},
    mantisshrimp: {
  name: 'mantisshrimp',
  variables: 2,
  text: `Every DisplayBox1m, punches different things in your garden for different effects!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 888;
        const base = window.isRainbow ? 888 * 0.8 : (window.isGold ? 888 * 0.9 : 888);
        return Math.max(333, toyMinus(base, toybase) - (w * 6));
      }
    }
  ]
},
    giantmantisshrimp: {
  name: 'giantmantisshrimp',
  variables: 2,
  text: `Every DisplayBox1m, punches different things in your garden for different effects!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 444;
        const base = window.isRainbow ? 444 * 0.8 : (window.isGold ? 444 * 0.9 : 444);
        return Math.max(222, toyMinus(base, toybase) - (w * 4));
      }
    }
  ]
},
  stagbeetle: {
  name: 'stagbeetle',
  variables: 2,
  text: `Every DisplayBox1m, initiates a battle with another player's Beetle. 
  If your beetle wins you get a reward! The higher level and heavier the beetle the more likely it is to win!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 360;
        const base = window.isRainbow ? 360 * 0.8 : (window.isGold ? 360 * 0.9 : 360);
        return Math.max(80, toyMinus(base, toybase) - (w * 2));
      }
    }
  ]
},
  axolotl: {
  name: 'axolotl',
  variables: 2,
  text: `DisplayBox1% chance Summer type fruit stays after collecting! Rarer plants haves have rarer chance to replant`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 6;
        const base = window.isRainbow ? 6 * 0.8 : (window.isGold ? 6 * 0.9 : 6);
        return Math.min(13, toyPlus(base, toybase) + (w * 0.2));
      }
    }
  ]
},
  rainbowstagbeetle: {
  name: 'rainbowstagbeetle',
  variables: 2,
  text: `Every DisplayBox1m, initiates a battle with another player's Beetle. 
  If your beetle wins you get a reward! The higher level and heavier the beetle the more likely it is to win!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 260;
        const base = window.isRainbow ? 260 * 0.8 : (window.isGold ? 260 * 0.9 : 260);
        return Math.max(40, toyMinus(base, toybase) - (w * 2));
      }
    }
  ]
},
  armadillo: {
  name: 'armadillo',
  variables: 2,
  text: `Every DisplayBox1m, rolls into a ball and transforms you into a armadillo ball for DisplayBox2s!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 480;
        const base = window.isRainbow ? 480 * 0.8 : (window.isGold ? 480 * 0.9 : 480);
        return Math.max(240, toyMinus(base, toybase) - (w * 4));
      }
    },
	 { id: 'DisplayBox2', formula: (w) => {
        const toybase = 30;
        const base = window.isRainbow ? 30 * 1.2 : (window.isGold ? 30 * 1.1 : 30);
        return Math.min(60, toyPlus(base, toybase) + (w * 0.3));
      }
    }
  ]
},
  giantarmadillo: {
  name: 'giantarmadillo',
  variables: 2,
  text: `Every DisplayBox1m, rolls into a ball and transforms you into a armadillo ball for DisplayBox2s!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 240;
        const base = window.isRainbow ? 240 * 0.8 : (window.isGold ? 240 * 0.9 : 240);
        return Math.max(120, toyMinus(base, toybase) - (w * 4));
      }
    },
	 { id: 'DisplayBox2', formula: (w) => {
        const toybase = 45;
        const base = window.isRainbow ? 45 * 1.2 : (window.isGold ? 45 * 1.1 : 45);
        return Math.min(90, toyPlus(base, toybase) + (w * 0.45));
      }
    }
  ]
},
gecko: {
  name: 'gecko',
  variables: 2,
  text: `Safari type plants within DisplayBox1 studs have DisplayBox2x increased variant chance!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 29;
        const base = window.isRainbow ? 29 * 1.2 : (window.isGold ? 29 * 1.1 : 29);
        return Math.min(60, toyPlus(base, toybase) + (w * 0.25));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 0.6;
        const base = window.isRainbow ? 0.6 * 1.2 : (window.isGold ? 0.6 * 1.1 : 0.6);
        return Math.min(1.4, toyPlus(base, toybase) + (w * 0.05));
      }
    }
  ]
},
hyena: {
  name: 'hyena',
  variables: 1,
  text: `Gains an additional DisplayBox1 XP/s for every Hyena in your garden! 
  Requires another non-Hyena pet equipped to activate this effect.`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 4;
        const base = window.isRainbow ? 4 * 1.2 : (window.isGold ? 4 * 1.1 : 4);
        return Math.min(8, toyPlus(base, toybase) + (w * 0.04));
      }
    }
  ]
},
capebuffalo: {
  name: 'capebuffalo',
  variables: 2,
  text: `DisplayBox1% chance harvested fruit duplicates! Rarer crops have lower chance to duplicate.
DisplayBox2% extra chance for Safari type fruit to duplicate!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 10;
        const base = window.isRainbow ? 10 * 1.2 : (window.isGold ? 10 * 1.1 : 10);
        return Math.min(20, toyPlus(base, toybase) + (w * 0.15));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 5;
        const base = window.isRainbow ? 5 * 1.2 : (window.isGold ? 5 * 1.1 : 5);
        return Math.min(15, toyPlus(base, toybase) + (w * 0.1));
      }
    }
  ]
},
crocodile: {
  name: 'crocodile',
  variables: 4,
  text: `Every DisplayBox1m, bites on to a random Plant or Pet for DisplayBox2s and performs a roll. 
  Plants grow an additional DisplayBox3s/s and Pets get additional DisplayBox4 XP/s`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 1200;
        const base = window.isRainbow ? 1200 * 0.8 : (window.isGold ? 1200 * 0.9 : 1200);
        return Math.max(600, toyMinus(base, toybase) - (w * 6.75));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 30;
        const base = window.isRainbow ? 30 * 1.2 : (window.isGold ? 30 * 1.1 : 30);
        return Math.min(50, toyPlus(base, toybase) + (w * 0.1));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 45;
        const base = window.isRainbow ? 45 * 1.2 : (window.isGold ? 45 * 1.1 : 45);
        return Math.min(90, toyPlus(base, toybase) + (w * 0.1));
      }
    },
    { id: 'DisplayBox4', formula: (w) => {
        const toybase = 35;
        const base = window.isRainbow ? 35 * 1.2 : (window.isGold ? 35 * 1.1 : 35);
        return Math.min(65, toyPlus(base, toybase) + (w * 0.1));
      }
    }
  ]
},
lion: {
  name: 'lion',
  variables: 4,
  text: `Every DisplayBox1m, roars, calls pets in your garden to move toward it. DisplayBox2 total cooldown advancement is shared across each pet (max DisplayBox3s per pet).
Every DisplayBox4m, roars and mutates fruit up to the number of Safari type pets you have in your garden with a random Safari Mutation!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 820;
        const base = window.isRainbow ? toybase * 0.8 : (window.isGold ? toybase * 0.9 : toybase);
        return Math.max(200, toyMinus(base, toybase) - (w * 5));
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 400;
        const base = window.isRainbow ? toybase * 1.2 : (window.isGold ? toybase * 1.1 : toybase);
        return Math.min(800, toyPlus(base, toybase) + (w * 4));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 60;
        const base = window.isRainbow ? toybase * 1.2 : (window.isGold ? toybase * 1.1 : toybase);
        return Math.min(120, toyPlus(base, toybase) + (w * 0.6));
      }
    },
    { id: 'DisplayBox4', formula: (w) => {
        const toybase = 1401;
        const base = window.isRainbow ? toybase * 0.8 : (window.isGold ? toybase * 0.9 : toybase);
        return Math.max(400, toyMinus(base, toybase) - (w * 14));
      }
    }
  ]
},
hippo: {
  name: 'hippo',
  variables: 4,
  text: `Every DisplayBox1m, eats a Watermelon for DisplayBox2x value bonus and has a DisplayBox3% to recover the Watermelon seed!
Every DisplayBox4m, goes to a nearby fruit and applies Monsoon mutation!`,
  formulas: [
    { id: 'DisplayBox1', formula: (w) => {
        const toybase = 200;
        const base = window.isRainbow ? toybase * 0.8 : (window.isGold ? toybase * 0.9 : toybase);
        return Math.max(60, toyMinus(base, toybase) - w);
      }
    },
    { id: 'DisplayBox2', formula: (w) => {
        const toybase = 2;
        const base = window.isRainbow ? toybase * 1.2 : (window.isGold ? toybase * 1.1 : toybase);
        return Math.min(8, toyPlus(base, toybase) + (w * 0.02));
      }
    },
    { id: 'DisplayBox3', formula: (w) => {
        const toybase = 30;
        const base = window.isRainbow ? toybase * 1.2 : (window.isGold ? toybase * 1.1 : toybase);
        return Math.min(60, toyPlus(base, toybase) + (w * 0.3));
      }
    },
    { id: 'DisplayBox4', formula: (w) => {
        const toybase = 1111;
        const base = window.isRainbow ? toybase * 0.8 : (window.isGold ? toybase * 0.9 : toybase);
        return Math.max(222, toyMinus(base, toybase) - (w * 9));
      }
    }
  ]
},

}
	

window.showPetAbility = function (petKey) {
  const pet = window.pets[petKey];
  if (!pet) return;

  const displayArea = document.getElementById('petAbilityOutput');
  if (!displayArea) return;
  displayArea.innerHTML = '';

  // Inputs
const inputContainer = document.createElement('div');
inputContainer.innerHTML = `
  <h3 class="pet-calc-title">Calculations</h3>

  <div class="ability-row ability-basic">
    <label>Age:
      <input id="currentAge" type="number" value="1" min="1" max="125" />
    </label>
    <label>Weight:
      <input id="currentWeight" type="number" value="1.00" step="0.01" min="0" />
    </label>
  </div>

  <div class="ability-row ability-rarity">
    <span class="ability-row-title">Mutation</span>
    <div class="ability-pill-group" style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px;">
      <button class="mutation-btn" data-value="normal" data-name="Normal" style="opacity: 0.5; transition: all 0.2s ease;">Normal</button>
      <button class="mutation-btn" data-value="silver" data-name="Silver (+5%)" style="opacity: 0.5; transition: all 0.2s ease;">Silver (+5%)</button>
      <button class="mutation-btn" data-value="golden" data-name="Golden (+10%)" style="opacity: 0.5; transition: all 0.2s ease;">Golden (+10%)</button>
      <button class="mutation-btn" data-value="rainbow" data-name="Rainbow (+20%)" style="opacity: 0.5; transition: all 0.2s ease;">Rainbow (+20%)</button>
      <button class="mutation-btn" data-value="spectral" data-name="Spectral (+8.5%)" style="opacity: 0.5; transition: all 0.2s ease;">Spectral (+8.5%)</button>
      <button class="mutation-btn" data-value="nightmare" data-name="Nightmare (+22%)" style="opacity: 0.5; transition: all 0.2s ease;">Nightmare (+22%)</button>
    </div>
  </div>

  <div class="ability-row ability-safari">
    <span class="ability-row-title">Safari buffs</span>
    <div class="ability-pill-group" style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px;">
      <button class="mutation-btn safari-btn" data-value="oxpecker" data-name="Oxpecker (+1%)" style="opacity: 0.5; transition: all 0.2s ease;">Oxpecker (+1%)</button>
      <button class="mutation-btn safari-btn" data-value="giraffe" data-name="Giraffe (+3%)" style="opacity: 0.5; transition: all 0.2s ease;">Giraffe (+3%)</button>
      <button class="mutation-btn safari-btn" data-value="rhino" data-name="Rhino (+5%)" style="opacity: 0.5; transition: all 0.2s ease;">Rhino (+5%)</button>
      <button class="mutation-btn safari-btn" data-value="crocodile" data-name="Crocodile (+7.5%)" style="opacity: 0.5; transition: all 0.2s ease;">Crocodile (+7.5%)</button>
      <button class="mutation-btn safari-btn" data-value="lion" data-name="Lion (+10%)" style="opacity: 0.5; transition: all 0.2s ease;">Lion (+10%)</button>
    </div>
  </div>

  <div class="ability-row ability-toys">
    <span class="ability-row-title">Toys & extras</span>
    <div class="ability-pill-group ability-pill-group--wrap" style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px;">
      <button class="mutation-btn toggle-btn" data-toggle="smallToy" data-name="Small Toy (+10%)" style="opacity: 0.5; transition: all 0.2s ease;">Small Toy (+10%)</button>
      <button class="mutation-btn toggle-btn" data-toggle="mediumToy" data-name="Medium Toy (+20%)" style="opacity: 0.5; transition: all 0.2s ease;">Medium Toy (+20%)</button>
      <button class="mutation-btn toggle-btn" data-toggle="grandmasterSprinkler" data-name="Grandmaster Sprinkler (+4kg)" style="opacity: 0.5; transition: all 0.2s ease;">Grandmaster Sprinkler (+4kg)</button>
    </div>
  </div>

  <div class="ability-row ability-actions">
    <button id="calculatePetAbility" class="pet-calc-btn">Calculate</button>
    <span class="pet-calc-hint">Scroll down for results</span>
  </div>
`;

  displayArea.appendChild(inputContainer);

  // Handle mutation button clicks
  const mutationButtons = inputContainer.querySelectorAll('.mutation-btn:not(.safari-btn):not(.toggle-btn)');
  const safariButtons = inputContainer.querySelectorAll('.safari-btn');
  const toggleButtons = inputContainer.querySelectorAll('.toggle-btn');

  // Mutation radio buttons (single select)
  mutationButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      // Remove active from all mutation buttons
      mutationButtons.forEach(b => {
        b.classList.remove('active');
        b.style.opacity = '0.5';
        b.style.background = '#ffffff';
        b.style.color = '#333';
      });
      // Add active to clicked button
      this.classList.add('active');
      this.style.opacity = '1';
      this.style.background = '#4a90e2';
      this.style.color = 'white';
    });
  });

  // Safari buff buttons (single select)
  safariButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      // Remove active from all safari buttons
      safariButtons.forEach(b => {
        b.classList.remove('active');
        b.style.opacity = '0.5';
        b.style.background = '#ffffff';
        b.style.color = '#333';
      });
      // Add active to clicked button
      this.classList.add('active');
      this.style.opacity = '1';
      this.style.background = '#4a90e2';
      this.style.color = 'white';
    });
  });

  // Toggle buttons (can be multiple selected)
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      // Toggle active state
      this.classList.toggle('active');
      if (this.classList.contains('active')) {
        this.style.opacity = '1';
        this.style.background = '#4a90e2';
        this.style.color = 'white';
      } else {
        this.style.opacity = '0.5';
        this.style.background = '#ffffff';
        this.style.color = '#333';
      }
    });
  });

  // Set first mutation button as active by default
  if (mutationButtons.length > 0) {
    mutationButtons[0].classList.add('active');
    mutationButtons[0].style.opacity = '1';
    mutationButtons[0].style.background = '#4a90e2';
    mutationButtons[0].style.color = 'white';
  }

  const resultContainer = document.createElement('div');
  resultContainer.id = 'petAbilityResults';
  displayArea.appendChild(resultContainer);

  document.getElementById('calculatePetAbility').onclick = () => {
const grandmasterSprinklerBonus = inputContainer.querySelector('[data-toggle="grandmasterSprinkler"]')?.classList.contains('active') ? 4 : 0;
const weight = parseFloat(document.getElementById('currentWeight').value) + grandmasterSprinklerBonus;
   const age = parseInt(inputContainer.querySelector('#currentAge').value);

   
    if (isNaN(age) || isNaN(weight) || age < 1 || age > 125 || weight <= 0) {
      resultContainer.innerHTML = `<p>Please enter valid age and weight.</p>`;
      return;
    }
	
const st = inputContainer.querySelector('#smallToy');
const mt = inputContainer.querySelector('#mediumToy');
const s = inputContainer.querySelector('#silver');
const sp = inputContainer.querySelector('#spectral');
const nm =  inputContainer.querySelector('#nightmare');
const ox = inputContainer.querySelector('#oxpecker');
const gi = inputContainer.querySelector('#giraffe');
const rh = inputContainer.querySelector('#rhino');
const cr = inputContainer.querySelector('#crocodile');
const li = inputContainer.querySelector('#lion');
	
// Get selected mutation from button
const activeMutationBtn = inputContainer.querySelector('.mutation-btn:not(.safari-btn).active');
const selectedRarity = activeMutationBtn?.getAttribute('data-value') || 'normal';

// Get selected safari buff from button
const activeSafariBtn = inputContainer.querySelector('.safari-btn.active');
const selectedSafari = activeSafariBtn?.getAttribute('data-value');

window.isGold = selectedRarity === 'golden';
window.isRainbow = selectedRarity === 'rainbow';
window.isSilver = selectedRarity === 'silver';
window.isSpectral = selectedRarity === 'spectral';
window.isNightmare = selectedRarity === 'nightmare';
window.isOxpecker  = selectedSafari === 'oxpecker' || selectedRarity === 'oxpecker';
window.isGiraffe   = selectedSafari === 'giraffe' || selectedRarity === 'giraffe';
window.isRhino     = selectedSafari === 'rhino' || selectedRarity === 'rhino';
window.isCrocodile = selectedSafari === 'crocodile' || selectedRarity === 'crocodile';
window.isLion      = selectedSafari === 'lion' || selectedRarity === 'lion';

// Get toggle button states
const smallToyActive = inputContainer.querySelector('[data-toggle="smallToy"]')?.classList.contains('active');
const mediumToyActive = inputContainer.querySelector('[data-toggle="mediumToy"]')?.classList.contains('active');
const grandmasterActive = inputContainer.querySelector('[data-toggle="grandmasterSprinkler"]')?.classList.contains('active');

const toyPct =
  (smallToyActive ? 0.10 : 0) +
  (mediumToyActive ? 0.20 : 0) +
  (selectedRarity === 'silver' || selectedSafari === 'silver' ? 0.05  : 0) +
  (selectedRarity === 'spectral' || selectedSafari === 'spectral' ? 0.085 : 0) +
  (selectedRarity === 'nightmare' || selectedSafari === 'nightmare' ? 0.22  : 0) +
  (selectedSafari === 'oxpecker' ? 0.01  : 0) +
  (selectedSafari === 'giraffe' ? 0.03  : 0) +
  (selectedSafari === 'rhino' ? 0.05  : 0) +
  (selectedSafari === 'crocodile' ? 0.075 : 0) +
  (selectedSafari === 'lion' ? 0.10  : 0);



window._toyPct  = toyPct;
window.toyMinus = (base, toyBase) => {

  const toyAdjustedBase = base - (toyBase * window._toyPct); 
  return toyAdjustedBase;
}

window.toyPlus = (base, toyBase) => {
  const toyAdjustedBase = base + (toyBase * window._toyPct); 
  return toyAdjustedBase;
}

const multiplier = 0.090909;

// Derive base weight from current age & weight
const baseWeight = (weight - grandmasterSprinklerBonus)  / (1 + multiplier * (age - 1));

// Project weight at age 125
const weightAt100 = (baseWeight * (1 + multiplier * (125 - 1)) + grandmasterSprinklerBonus);

    let description = pet.text;
    let description100 = pet.text;

    const currentStats = [];
    const maxStats = [];
	



pet.formulas.forEach(item => {
 let rawCurrent = item.formula(weight);
let rawMax = item.formula(weightAt100);



// FORMATTING GOES HERE
const shouldFormatAsTime = (
  (petKey === 'lobster' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox3')) ||
  (petKey === 'mimic' && item.id === 'DisplayBox1') ||
  (petKey === 'sloth' && item.id === 'DisplayBox1') ||
  (petKey === 'dilo' && item.id === 'DisplayBox1') ||
  (petKey === 'peacock' && item.id === 'DisplayBox1') ||
  (petKey === 'seaturtle' && item.id === 'DisplayBox1') ||
  (petKey === 'frog' && item.id === 'DisplayBox1') ||
  (petKey === 'echofrog' && item.id === 'DisplayBox1') ||
  (petKey === 'queenbee' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox2')) ||
  (petKey === 'spinosaurus' && item.id === 'DisplayBox1') ||
  (petKey === 'ckitsune' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowckitsune' && item.id === 'DisplayBox1') ||
  (petKey === 'frenchfryferret' && item.id === 'DisplayBox1') ||
  (petKey === 'goldengoose' && item.id === 'DisplayBox1') ||
  (petKey === 'kitsune' && item.id === 'DisplayBox1') ||
  (petKey === 'wasp' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox2')) ||
  (petKey === 'cookedowl' && item.id === 'DisplayBox1') ||
  (petKey === 'butterfly' && item.id === 'DisplayBox1') ||
  (petKey === 'trex' && item.id === 'DisplayBox1') ||
  (petKey === 'golem' && item.id === 'DisplayBox1') ||
  (petKey === 'dragonfly' && item.id === 'DisplayBox1') ||
  (petKey === 'chickenzombie' && item.id === 'DisplayBox1') ||
  (petKey === 'redfox' && item.id === 'DisplayBox1') ||
  (petKey === 'meerkat' && item.id === 'DisplayBox1') ||
  (petKey === 'fennecfox' && item.id === 'DisplayBox1') ||
  (petKey === 'kappa' && item.id === 'DisplayBox1') ||
  (petKey === 'tarantulahawk' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox2')) ||
  (petKey === 'raccoon' && item.id === 'DisplayBox1') ||
  (petKey === 'discobee' && item.id === 'DisplayBox1') ||
  (petKey === 'spriggan' && item.id === 'DisplayBox1') ||
  (petKey === 'hotdog' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowhotdog' && item.id === 'DisplayBox1') ||
  (petKey === 'greenbean' && item.id === 'DisplayBox1') || 
  (petKey === 'lemonlion' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowdilo' && item.id === 'DisplayBox1') ||
  (petKey === 'peachwasp' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox2')) ||
  (petKey === 'tanuki' && item.id === 'DisplayBox1') ||
  (petKey === 'flamingo' && item.id === 'DisplayBox1') ||
  (petKey === 'bee' && item.id === 'DisplayBox1') ||
  (petKey === 'moth' && item.id === 'DisplayBox1') ||
  (petKey === 'crab' && item.id === 'DisplayBox1') ||
  (petKey === 'cockatrice' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox5')) ||
  (petKey === 'pixie' && item.id === 'DisplayBox1') ||
  (petKey === 'pterodactyl' && item.id === 'DisplayBox1') ||
  (petKey === 'hamster' && item.id === 'DisplayBox1') ||
  (petKey === 'griffin' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowgriffin' && item.id === 'DisplayBox1') ||
  (petKey === 'raiju' && item.id === 'DisplayBox1') ||
  (petKey === 'honeybee' && item.id === 'DisplayBox1') ||
  (petKey === 'tanchozuru' && item.id === 'DisplayBox1') ||
  (petKey === 'glimmeringsprite' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowspinosaurus' && item.id === 'DisplayBox1') ||
  (petKey === 'phoenix' && item.id === 'DisplayBox2') ||
  (petKey === 'rainbowphoenix' && item.id === 'DisplayBox2') ||
  (petKey === 'luminoussprite' && item.id === 'DisplayBox1') ||
  (petKey === 'petalbee' && item.id === 'DisplayBox1') ||
  (petKey === 'swan' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox2')) ||
  (petKey === 'giantswan' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox2')) ||
  (petKey === 'greymouse' && item.id === 'DisplayBox1') ||
  (petKey === 'brownmouse' && item.id === 'DisplayBox1') ||
  (petKey === 'marmot' && item.id === 'DisplayBox1') ||
  (petKey === 'sugarglider' && item.id === 'DisplayBox1') ||
  (petKey === 'seedling' && item.id === 'DisplayBox1') || 
  (petKey === 'spacesquirrel' && item.id === 'DisplayBox1') ||
  (petKey === 'grizzlybear' && item.id === 'DisplayBox1') ||
  (petKey === 'scarletmacaw' && item.id === 'DisplayBox1') ||
  (petKey === 'gnome' && item.id === 'DisplayBox1') ||
  (petKey === 'panda' && item.id === 'DisplayBox1') ||
  (petKey === 'badger' && item.id === 'DisplayBox1') ||
  (petKey === 'giantbadger' && item.id === 'DisplayBox1') ||
  (petKey === 'woodpecker' && item.id === 'DisplayBox1') || 
  (petKey === 'redpanda' && item.id === 'DisplayBox1') ||
  (petKey === 'tiger' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox3')) ||
  (petKey === 'chimpanzee' && item.id === 'DisplayBox1') ||
  (petKey === 'treefrog' && item.id === 'DisplayBox1') ||
  (petKey === 'silverdragonfly' && item.id === 'DisplayBox1') ||
  (petKey === 'giantsilverdragonfly' && item.id === 'DisplayBox1') ||
  (petKey === 'mizuchi' && item.id === 'DisplayBox2') ||
  (petKey === 'rainbowmizuchi' && item.id === 'DisplayBox2') ||
  (petKey === 'hyrax' && item.id === 'DisplayBox1') ||
  (petKey === 'chubbychimpunk' && item.id === 'DisplayBox1')  ||
  (petKey === 'fortunesquirrel' && item.id === 'DisplayBox1') ||
  (petKey === 'idolchipmunk' && item.id === 'DisplayBox1')  ||
  (petKey === 'chinchilla' && item.id === 'DisplayBox1')  ||
  (petKey === 'rainbowchinchilla' && item.id === 'DisplayBox1')  ||
  (petKey === 'spider' && item.id === 'DisplayBox1')  ||
  (petKey === 'ghostlyspider' && item.id === 'DisplayBox1')  ||
  (petKey === 'pumpkinrat' && item.id === 'DisplayBox1')  ||
  (petKey === 'ghostbear' && item.id === 'DisplayBox1')  ||
  (petKey === 'wolf' && item.id === 'DisplayBox1')  ||
  (petKey === 'blackcat' && item.id === 'DisplayBox1')  ||
  (petKey === 'ghostlyblackcat' && item.id === 'DisplayBox1')  ||
  (petKey === 'reaper' && item.id === 'DisplayBox1')  ||
  (petKey === 'headlesshorseman' && item.id === 'DisplayBox1')  ||
  (petKey === 'ghostlyheadlesshorseman' && item.id === 'DisplayBox1') ||
  (petKey === 'darkspriggan' && item.id === 'DisplayBox1')  ||
  (petKey === 'ghostlydarkspriggan' && item.id === 'DisplayBox1')  ||
  (petKey === 'goat' && item.id === 'DisplayBox1')  ||
  (petKey === 'hexserpent' && item.id === 'DisplayBox1')  ||
  (petKey === 'goblin' && item.id === 'DisplayBox1') ||
  (petKey === 'tombmarmot' && item.id === 'DisplayBox1') ||
  (petKey === 'packbee' && item.id === 'DisplayBox1')  ||
  (petKey === 'woody' && item.id === 'DisplayBox1') ||
  (petKey === 'giraffe' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox3')) ||
  (petKey === 'rainbowgiraffe' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox3')) ||
  (petKey === 'rhino' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowrhino' && item.id === 'DisplayBox1') ||
  (petKey === 'elephant' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowelephant' && item.id === 'DisplayBox1') ||
  (petKey === 'hydra' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowhydra' && item.id === 'DisplayBox1') ||
  (petKey === 'bearbee' && item.id === 'DisplayBox1') ||
  (petKey === 'specter' && item.id === 'DisplayBox1') ||
  (petKey === 'mochimouse' && item.id === 'DisplayBox2') ||
  (petKey === 'mantisshrimp' && item.id === 'DisplayBox1') ||
  (petKey === 'giantmantisshrimp' && item.id === 'DisplayBox1') ||
  (petKey === 'stagbeetle' && item.id === 'DisplayBox1') ||
  (petKey === 'rainbowstagbeetle' && item.id === 'DisplayBox1') ||
  (petKey === 'armadillo' && item.id === 'DisplayBox1') ||
  (petKey === 'giantarmadillo' && item.id === 'DisplayBox1') ||
  (petKey === 'lion' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox4')) ||
  (petKey === 'hippo' && (item.id === 'DisplayBox1' || item.id === 'DisplayBox4')) ||
  (petKey === 'crocodile' && item.id === 'DisplayBox1') 


);


let currentVal = shouldFormatAsTime ? rawCurrent : rawCurrent;
let maxVal = shouldFormatAsTime ? rawMax : rawMax;

if (shouldFormatAsTime) {
  currentVal = formatSeconds(rawCurrent);
  maxVal = formatSeconds(rawMax);
} else {
  if ((petKey === 'shroomie' || petKey === 'chubbychipmunk') && item.id === 'DisplayBox2') {
    currentVal = rawCurrent.toFixed(3);
    maxVal = rawMax.toFixed(3);
  } else {
    currentVal = rawCurrent.toFixed(2);
    maxVal = rawMax.toFixed(2);
  }
}


          const currentColored = `<span class="displaybox-value">${currentVal}</span>`;
      const maxColored = `<span class="displaybox-value">${maxVal}</span>`;

      // Replace DisplayBox IDs in the description with colored values
      description = description.replaceAll(item.id, currentColored);
      description100 = description100.replaceAll(item.id, maxColored);

      const statIndex = currentStats.length + 1;
      currentStats.push(`<div><strong>Stat${statIndex}:</strong> ${currentColored}</div>`);
      maxStats.push(`<div><strong>Stat${statIndex} (Age 125):</strong> ${maxColored}</div>`);

    });

    resultContainer.innerHTML = `
      <p style="white-space: pre-wrap;">${description}</p>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">${currentStats.join('')}</div>
      <hr>
      <h4>Stats at Age 125 (Weight: ${(weightAt100 - grandmasterSprinklerBonus).toFixed(2)}):</h4>
      <p style="white-space: pre-wrap;">${description100}</p>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">${maxStats.join('')}</div>
    `;
  };

  // Auto-scroll to Calculations section
  setTimeout(() => {
    const calcTitle = inputContainer.querySelector('.pet-calc-title');
    if (calcTitle) {
      calcTitle.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 0);
};
