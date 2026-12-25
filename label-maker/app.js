'use strict';

// ---- fonts, emoji, sizes and styles ----
const FONTS = [
  ['Inter','Clean','Inter:wght@400;700;900'],
  ['Montserrat','Clean','Montserrat:wght@400;700;900'],
  ['Poppins','Clean','Poppins:wght@400;700;900'],
  ['Roboto Condensed','Clean','Roboto+Condensed:wght@400;700'],
  ['Oswald','Clean','Oswald:wght@400;700'],
  ['Archivo Black','Bold','Archivo+Black'],
  ['Bebas Neue','Bold','Bebas+Neue'],
  ['Anton','Bold','Anton'],
  ['Alfa Slab One','Bold','Alfa+Slab+One'],
  ['Titan One','Bold','Titan+One'],
  ['Playfair Display','Serif','Playfair+Display:wght@400;700;900'],
  ['Merriweather','Serif','Merriweather:wght@400;700'],
  ['DM Serif Display','Serif','DM+Serif+Display'],
  ['Abril Fatface','Serif','Abril+Fatface'],
  ['Cinzel','Serif','Cinzel:wght@400;700'],
  ['Cormorant Garamond','Serif','Cormorant+Garamond:wght@400;700'],
  ['Pacifico','Script','Pacifico'],
  ['Lobster','Script','Lobster'],
  ['Dancing Script','Script','Dancing+Script:wght@400;700'],
  ['Great Vibes','Script','Great+Vibes'],
  ['Satisfy','Script','Satisfy'],
  ['Sacramento','Script','Sacramento'],
  ['Yellowtail','Script','Yellowtail'],
  ['Caveat','Handwritten','Caveat:wght@400;700'],
  ['Permanent Marker','Handwritten','Permanent+Marker'],
  ['Indie Flower','Handwritten','Indie+Flower'],
  ['Patrick Hand','Handwritten','Patrick+Hand'],
  ['Shadows Into Light','Handwritten','Shadows+Into+Light'],
  ['Gochi Hand','Handwritten','Gochi+Hand'],
  ['Kalam','Handwritten','Kalam:wght@400;700'],
  ['Fredoka','Fun','Fredoka:wght@400;700'],
  ['Baloo 2','Fun','Baloo+2:wght@400;800'],
  ['Chewy','Fun','Chewy'],
  ['Luckiest Guy','Fun','Luckiest+Guy'],
  ['Bangers','Fun','Bangers'],
  ['Bungee','Fun','Bungee'],
  ['Righteous','Fun','Righteous'],
  ['Sniglet','Fun','Sniglet:wght@400;800'],
  ['Rye','Fun','Rye'],
  ['Monoton','Fun','Monoton'],
  ['Rubik Mono One','Fun','Rubik+Mono+One'],
  ['Press Start 2P','Retro','Press+Start+2P'],
  ['VT323','Retro','VT323'],
  ['Silkscreen','Retro','Silkscreen:wght@400;700'],
  ['Space Mono','Retro','Space+Mono:wght@400;700'],
  ['Courier Prime','Retro','Courier+Prime:wght@400;700'],
  ['Special Elite','Retro','Special+Elite'],
  ['Black Ops One','Stencil','Black+Ops+One'],
  ['Stardos Stencil','Stencil','Stardos+Stencil:wght@400;700'],
  ['Saira Stencil One','Stencil','Saira+Stencil+One'],
  ['Allerta Stencil','Stencil','Allerta+Stencil'],
  ['Passion One','Bold','Passion+One:wght@400;700'],
  ['Paytone One','Bold','Paytone+One'],
  ['Ultra','Bold','Ultra'],
  ['Rammetto One','Bold','Rammetto+One'],
  ['Teko','Bold','Teko:wght@400;700'],
  ['Lilita One','Bold','Lilita+One'],
  ['Sigmar One','Bold','Sigmar+One'],
  ['Racing Sans One','Bold','Racing+Sans+One'],
  ['Allura','Script','Allura'],
  ['Parisienne','Script','Parisienne'],
  ['Pinyon Script','Script','Pinyon+Script'],
  ['Kaushan Script','Script','Kaushan+Script'],
  ['Cookie','Script','Cookie'],
  ['Leckerli One','Script','Leckerli+One'],
  ['Courgette','Script','Courgette'],
  ['Berkshire Swash','Script','Berkshire+Swash'],
  ['Amatic SC','Handwritten','Amatic+SC:wght@400;700'],
  ['Gloria Hallelujah','Handwritten','Gloria+Hallelujah'],
  ['Rock Salt','Handwritten','Rock+Salt'],
  ['Architects Daughter','Handwritten','Architects+Daughter'],
  ['Reenie Beanie','Handwritten','Reenie+Beanie'],
  ['Kranky','Handwritten','Kranky'],
  ['Shrikhand','Fun','Shrikhand'],
  ['Knewave','Fun','Knewave'],
  ['Grandstander','Fun','Grandstander'],
  ['Coiny','Fun','Coiny'],
  ['Modak','Fun','Modak'],
  ['Bungee Shade','Fun','Bungee+Shade'],
  ['Bungee Inline','Fun','Bungee+Inline'],
  ['Fascinate','Fun','Fascinate'],
  ['Rampart One','Fun','Rampart+One'],
  ['Comic Neue','Fun','Comic+Neue:wght@400;700'],
  ['Barrio','Fun','Barrio'],
  ['Frijole','Fun','Frijole'],
  ['Cherry Bomb One','Fun','Cherry+Bomb+One'],
  ['Cinzel Decorative','Fantasy','Cinzel+Decorative:wght@400;700'],
  ['UnifrakturMaguntia','Fantasy','UnifrakturMaguntia'],
  ['MedievalSharp','Fantasy','MedievalSharp'],
  ['Uncial Antiqua','Fantasy','Uncial+Antiqua'],
  ['Pirata One','Fantasy','Pirata+One'],
  ['Almendra Display','Fantasy','Almendra+Display'],
  ['Henny Penny','Fantasy','Henny+Penny'],
  ['Orbitron','Sci-fi','Orbitron:wght@400;700;900'],
  ['Audiowide','Sci-fi','Audiowide'],
  ['Russo One','Sci-fi','Russo+One'],
  ['Michroma','Sci-fi','Michroma'],
  ['Zen Dots','Sci-fi','Zen+Dots'],
  ['Wallpoet','Sci-fi','Wallpoet'],
  ['Share Tech Mono','Sci-fi','Share+Tech+Mono'],
  ['Syncopate','Sci-fi','Syncopate:wght@400;700'],
  ['Faster One','Sci-fi','Faster+One'],
  ['Major Mono Display','Sci-fi','Major+Mono+Display'],
  ['Mountains of Christmas','Holiday','Mountains+of+Christmas:wght@400;700'],
  ['Emilys Candy','Holiday','Emilys+Candy'],
  ['Snowburst One','Holiday','Snowburst+One'],
  ['Fontdiner Swanky','Holiday','Fontdiner+Swanky'],
  ['Lobster Two','Holiday','Lobster+Two:wght@400;700'],
  ['Lily Script One','Holiday','Lily+Script+One'],
  ['Sofia','Holiday','Sofia'],
  ['Spicy Rice','Holiday','Spicy+Rice'],
  ['Chicle','Holiday','Chicle'],
  ['Bubblegum Sans','Holiday','Bubblegum+Sans'],
  ['Love Ya Like A Sister','Holiday','Love+Ya+Like+A+Sister'],
  ['Cherry Cream Soda','Holiday','Cherry+Cream+Soda'],
  ['Ranchers','Holiday','Ranchers'],
  ['Tangerine','Holiday','Tangerine:wght@400;700'],
  ['Italianno','Holiday','Italianno'],
  ['Petit Formal Script','Holiday','Petit+Formal+Script'],
  ['Rouge Script','Holiday','Rouge+Script'],
  ['Monsieur La Doulaise','Holiday','Monsieur+La+Doulaise'],
  ['Creepster','Spooky','Creepster'],
  ['Mystery Quest','Spooky','Mystery+Quest'],
  ['Butcherman','Spooky','Butcherman'],
  ['Griffy','Spooky','Griffy'],
  ['Nosifer','Spooky','Nosifer'],
  ['Eater','Spooky','Eater'],
  ['Metal Mania','Spooky','Metal+Mania'],
];
const FONT_BY_NAME = Object.fromEntries(FONTS.map(f=>[f[0],f]));
const EXTRA_FONT_CSS = ['Noto+Emoji:wght@400;700','Noto+Sans+Symbols+2'];
const ICON_FONT = '"Noto Emoji","Noto Sans Symbols 2",sans-serif';

const EMOJI = {
  "Christmas": '🎄 🎅 🤶 ⛄ ☃ ❄ 🦌 🔔 🎁 🎀 🕯 ⭐ 🌟 ✨ 🍪 🥛 🧦 🧣 🧤 🛷 🍬 🍭 👼 ⛪ 🌲 🎶 🏠 🫖 ☕ 🧸',
  "New Year": '🎆 🎇 🥂 🍾 🎉 🎊 🕛 ⏰ 🗓 ⛸ 🎿 🏂 🌨 🧥 🪩',
  "Festivals": '🕎 ✡ 🪔 🏮 🧧 🐉 🐲 🎎 🎏 🎐 🎑 🎋 🎍 🪅 ☪ 🌙 🪷 🕉 ☸ 🍊 🥮',
  "Valentine's": '💘 💝 💖 💗 💓 💞 💕 💌 ♥ ♡ 💋 🌹 💐 🍫 💍 🥰 😘',
  "Easter & Spring": '🐣 🐥 🐤 🐰 🐇 🥚 🧺 🌷 🌸 🌼 🦋 🐝 ☘ 🍀 🌈 🪺 🌱 ☔',
  "Halloween & Fall": '🎃 👻 💀 ☠ 🦇 🕷 🕸 🧙 🧛 🧟 🍬 🍂 🍁 🦃 🌽 🥧 🍎 🍏 🌰',
  "Birthday": '🎂 🧁 🍰 🎈 🎉 🎊 🎁 🥳 🎀 🕯 🎵 🎶 👑 🏆 🍾',
  "July 4th": '🎆 🎇 🗽 🦅 ⭐ 🌟 🌭 🍔 🍉 🍦 🏖 ☀ 🎉 🧨',
  'Cute': '😀 😊 😍 🥰 😎 🤓 😴 🤔 😂 😇 🥳 😺 👍 👋 🙌 💪 👀 💤',
  'Shapes': '❤ ♥ ♡ ★ ☆ ✦ ✧ ✨ ⭐ 🌟 💫 ✿ ❀ ❁ ✪ ◆ ◇ ● ○ ■ □ ▲ △ ♠ ♣ ♦',
  'Nature': '🌸 🌼 🌻 🌷 🌹 🌱 🌿 🍀 🍁 🌵 🌳 🍄 🌙 ☀ ☁ ☂ 🌈 ❄ ⚡ 🔥 💧 🌊',
  'Food': '🍎 🍋 🍓 🍒 🍑 🍌 🍇 🥑 🥕 🌶 🧄 🧀 🍞 🥐 🥚 🍪 🍩 🍰 🧁 🍫 🍕 🍔 🌮 🍜 🍚 ☕ 🍵 🧃 🍯 🥫 🧂',
  'Animals': '🐱 🐶 🐰 🐻 🐼 🦊 🐸 🐷 🐮 🐧 🐥 🐝 🦋 🐞 🐢 🐟 🐙 🦄 🐾',
  'Home': '🏠 🔑 📦 📁 📎 ✂ ✏ 📌 📚 📝 💡 🔋 🔌 🧰 🔧 🔨 🪛 🧹 🧺 🧴 🧼 🛁 🛏 🧸 👕 👟',
  'Symbols': '✓ ✔ ✗ ✘ ➜ ➤ ← → ↑ ↓ ⚠ ♻ ☎ ✉ ♪ ♫ ⚑ ⌛ ⏰ 🔒 ❗ ❓ 🚫 ✅ ❌ ⭕ ♀ ♂ ☮ ☯ ∞ № ° ©',
  'Fun': '🎉 🎁 🎈 🎂 🎃 👻 💀 👽 👾 🤖 🎮 🎲 🚀 ✈ 🚗 ⚽ 🏀 🎵 🎸 🎨 📷 💎 👑 🏆',
  'Adventure': '🦸 🦹 🛡 ⚔ 🗡 🏹 🏰 🧙 🧚 🐉 🦖 🦕 🪐 🌌 🛸 ☄ 🌋 🗺 🧭 ⛺ 🏔 🏁 ☠ ⚓ 🦾 🧪 🔭 💥',
  'Sea': '🐠 🐟 🐡 🐳 🐬 🦈 🐙 🦀 🐚 🦑 🪸 🧜 🏝 🌊 ⛵ 🚢 ⚓ 🫧',
  'Toys': '🧸 🪀 🪁 🎠 🎡 🎢 🎪 🎭 🎯 🧩 🪄 🎈 🛼 🛹 🚂 🚁 🏎 🤠',
};

const SIZES = [
  {w:40,h:12,label:'12 × 40'},{w:30,h:12,label:'12 × 30'},{w:22,h:12,label:'12 × 22'},{w:50,h:12,label:'12 × 50'},
  {w:30,h:14,label:'14 × 30'},{w:40,h:14,label:'14 × 40'},{w:50,h:14,label:'14 × 50'},
  {w:30,h:15,label:'15 × 30'},{w:50,h:15,label:'15 × 50'},{w:14,h:14,label:'Round 14',round:true},
];

const STYLE_DEFAULTS = {
  font:'Fredoka', bold:true, italic:false, underline:false, upper:false, align:'center', effect:'fill',
  border:'rounded', borderWeight:2, iconL:'', iconR:'', iconScale:0.85, pattern:'none', knockout:true,
  invert:false, autoSize:true, fontSize:40, lineHeight:1.0, letterSpacing:0, dx:0, dy:0,
};
const DEFAULTS = Object.assign({
  text:'Hello!', textTouched:false, iconsTouched:false, keepMine:true, vText:'stack', w:40, h:12, round:false, orient:'h', continuous:false,
  density:6, flip:false, dots:false, copies:1, image:null, imgPos:'left', imgBright:0, imgContrast:20, imgLine:false,
}, STYLE_DEFAULTS);

const PRESETS = [
  {name:'Candy Cane', cat:'Christmas', text:'Merry Christmas', font:'Lobster Two', bold:true, border:'candycane'},
  {name:'Holly Jolly', cat:'Christmas', text:'Holly Jolly', font:'Mountains of Christmas', bold:true, border:'holly'},
  {name:'Twinkle Lights', cat:'Christmas', text:'Merry & Bright', font:'Fontdiner Swanky', bold:false, border:'lights'},
  {name:'Ornaments', cat:'Christmas', text:'Noel', font:'Cinzel Decorative', bold:true, border:'ornaments', letterSpacing:3, upper:true},
  {name:'Gingerbread', cat:'Christmas', text:'Sweet Treats', font:'Emilys Candy', bold:false, border:'gingerbread', iconL:'🍪'},
  {name:'North Pole', cat:'Christmas', text:'North Pole', font:'Ranchers', bold:false, border:'snow', iconL:'🦌', upper:true},
  {name:'Ugly Sweater', cat:'Christmas', text:'Ho Ho Ho', font:'Bungee', bold:false, border:'thick', pattern:'argyle', upper:true},
  {name:'Tree Farm', cat:'Christmas', text:'Tree Farm', font:'Rye', bold:false, border:'trees', upper:true},
  {name:'Season’s Greetings', cat:'Christmas', text:'Season’s Greetings', font:'Petit Formal Script', bold:true, border:'deco'},
  {name:'Santa Mail', cat:'Christmas', text:'Do not open\nuntil Dec 25', font:'Special Elite', bold:false, border:'stamp', iconL:'🎅', lineHeight:1.0},
  {name:'Gift Tag', cat:'Christmas', text:'To:\nFrom:', font:'Sofia', bold:true, border:'tag', iconR:'🎁', align:'left', lineHeight:1.05},
  {name:'Snow Day', cat:'Christmas', text:'Let it Snow', font:'Sniglet', bold:true, border:'rounded', pattern:'snowfall', iconL:'⛄'},
  {name:'Hanukkah', cat:'Holidays', text:'Happy\nHanukkah', lineHeight:1.0, font:'Lily Script One', bold:false, border:'diamonds', borderWeight:1, iconL:'🕎'},
  {name:'Diwali', cat:'Holidays', text:'Happy Diwali', font:'Lobster Two', bold:true, border:'lights', iconL:'🪔'},
  {name:'Lunar New Year', cat:'Holidays', text:'Happy\nNew Year', lineHeight:1.0, font:'Cinzel Decorative', bold:true, border:'lines', iconL:'🏮', iconR:'🧧'},
  {name:'New Year’s Eve', cat:'Holidays', text:'Cheers!', font:'Sigmar One', bold:false, border:'fireworks', iconR:'🥂'},
  {name:'Valentine', cat:'Holidays', text:'Be Mine', font:'Lily Script One', bold:false, border:'hearts', borderWeight:1, iconR:'💘'},
  {name:'Easter', cat:'Holidays', text:'Hoppy Easter', font:'Bubblegum Sans', bold:false, border:'eggs', iconL:'🐣'},
  {name:'St. Patrick’s', cat:'Holidays', text:'Feeling Lucky', font:'Chicle', bold:false, border:'clover', iconL:'🍀'},
  {name:'Fourth of July', cat:'Holidays', text:'Happy 4th', font:'Spicy Rice', bold:false, border:'americana', iconL:'🗽'},
  {name:'Halloween', cat:'Holidays', text:'Trick or Treat', font:'Butcherman', bold:false, border:'bats', iconL:'🎃'},
  {name:'Thanksgiving', cat:'Holidays', text:'Give Thanks', font:'Love Ya Like A Sister', bold:false, border:'pumpkins', iconL:'🦃'},
  {name:'Birthday', cat:'Holidays', text:'Happy\nBirthday', lineHeight:1.0, font:'Cherry Cream Soda', bold:false, border:'sparkles', borderWeight:1, iconL:'🎂'},
  {name:'Harvest Table', cat:'Friendsgiving', text:'Cheesy', font:'Rye', bold:false, border:'vine', upper:true, letterSpacing:1, iconL:'🧀', autoSize:false, fontSize:48},
  {name:'Pizzeria', cat:'Friendsgiving', text:'Cheesy', font:'Lobster', bold:false, border:'checker', iconL:'🧀', autoSize:false, fontSize:67},
  {name:'Gooey & Melty', cat:'Friendsgiving', text:'Cheesy', font:'Cherry Bomb One', bold:false, border:'cloud', iconL:'🧀', autoSize:false, fontSize:65},
  {name:'Cozy Diner', cat:'Friendsgiving', text:'Cheesy', font:'Shrikhand', bold:false, border:'ticket', iconL:'🧀', autoSize:false, fontSize:55},
  {name:'Bold Sticker', cat:'Friendsgiving', text:'Cheesy', font:'Luckiest Guy', bold:false, border:'burst', invert:true, upper:true, letterSpacing:1, iconL:'🧀', autoSize:false, fontSize:62},
  {name:'Autumn Leaves', cat:'Friendsgiving', text:'Cheesy', font:'Amatic SC', bold:true, border:'stitched', upper:true, iconL:'🍁', iconR:'🍂', letterSpacing:2, autoSize:false, fontSize:73},
  {name:'Bake Shop', cat:'Friendsgiving', text:'Brookie', font:'Sniglet', bold:true, border:'scallop', borderWeight:1, iconL:'🍫', iconR:'🍪'},
  {name:'Sweet Treat', cat:'Friendsgiving', text:'Brookie', font:'Cookie', bold:false, border:'hearts', borderWeight:1, iconL:'🍫', iconR:'🍪'},
  {name:'Fresh Baked', cat:'Friendsgiving', text:'Brookie', font:'Titan One', bold:false, border:'stamp', upper:true, letterSpacing:1, iconL:'🍫', iconR:'🍪'},
  {name:'Pantry', cat:'Everyday', text:'Flour', font:'Playfair Display', bold:true, border:'double'},
  {name:'Kawaii', cat:'Cute', text:'snacks', font:'Fredoka', border:'scallop', iconL:'🐱', iconR:'🌸'},
  {name:'Arcade', cat:'Retro', text:'GAME ON', font:'Press Start 2P', bold:false, border:'zigzag', iconL:'👾'},
  {name:'Caution', cat:'Everyday', text:'FRAGILE', font:'Anton', bold:false, border:'thick', pattern:'stripes', iconL:'⚠'},
  {name:'Elegant', cat:'Everyday', text:'Lavender', font:'Great Vibes', bold:false, border:'ornate'},
  {name:'Name tag', cat:'Everyday', text:'HELLO\nmy name is', font:'Bebas Neue', bold:false, border:'pill', lineHeight:0.95},
  {name:'Price', cat:'Everyday', text:'$4.99', font:'Alfa Slab One', bold:false, border:'tag'},
  {name:'Cables', cat:'Everyday', text:'HDMI', font:'Space Mono', border:'brackets', iconL:'🔌'},
  {name:'Typewriter', cat:'Retro', text:'Top secret', font:'Special Elite', bold:false, border:'stitched'},
  {name:'Ticket', cat:'Retro', text:'ADMIT ONE', font:'Rye', bold:false, border:'ticket'},
  {name:'Spooky', cat:'Spooky & magic', text:'Candy', font:'Creepster', bold:false, border:'wavy', iconL:'🎃', iconR:'👻'},
  {name:'Garden', cat:'Cute', text:'Basil', font:'Caveat', border:'dotted', iconL:'🌱'},
  {name:'Neon', cat:'Retro', text:'VIBES', font:'Monoton', bold:false, border:'pill'},
  {name:'Film', cat:'Retro', text:'Summer 26', font:'Courier Prime', border:'film'},
  {name:'Cloud', cat:'Cute', text:'daydream', font:'Patrick Hand', bold:false, border:'cloud', iconL:'☁'},
  {name:'Banner', cat:'Everyday', text:'CLASSIC', font:'Cinzel', border:'ribbon'},
  {name:'Love', cat:'Cute', text:'xoxo', font:'Pacifico', bold:false, border:'hearts'},
  {name:'Starry', cat:'Cute', text:'Dream big', font:'Righteous', bold:false, border:'stars', iconR:'✨'},
  {name:'Comic', cat:'Adventure', text:'POW!', font:'Bangers', bold:false, border:'shadow', iconL:'💥', effect:'shadow'},
  {name:'Office', cat:'Everyday', text:'FILES', font:'Montserrat', border:'none', invert:true, letterSpacing:3},
  {name:'Deco', cat:'Retro', text:'Gatsby', font:'Cinzel', border:'deco'},
  {name:'Sketch', cat:'Cute', text:'doodles', font:'Indie Flower', bold:false, border:'sketchy', iconL:'✏'},
  {name:'Polka', cat:'Cute', text:'Party', font:'Luckiest Guy', bold:false, border:'rounded', pattern:'dots', iconR:'🎉'},
  {name:'Toolbox', cat:'Everyday', text:'TOOLS', font:'Black Ops One', bold:false, border:'corners', iconL:'🔧'},
  {name:'Hero', cat:'Adventure', text:'HERO', font:'Bangers', bold:false, border:'burst', pattern:'sunburst', iconL:'⚡', letterSpacing:1},
  {name:'Space', cat:'Adventure', text:'MISSION', font:'Orbitron', border:'sparkles', iconL:'🚀'},
  {name:'Robot', cat:'Adventure', text:'BOT LAB', font:'Russo One', bold:false, border:'circuit', iconL:'🤖'},
  {name:'Dino', cat:'Adventure', text:'Rawr', font:'Rammetto One', bold:false, border:'zigzag', iconL:'🦖'},
  {name:'Racing', cat:'Adventure', text:'PIT STOP', font:'Racing Sans One', bold:false, border:'checker', iconL:'🏁'},
  {name:'Pirate', cat:'Adventure', text:'Treasure', font:'Pirata One', bold:false, border:'rope', iconL:'☠', iconR:'⚓'},
  {name:'Ocean', cat:'Adventure', text:'Seashells', font:'Grandstander', border:'bubbles', iconL:'🐙', iconR:'🐟'},
  {name:'Jungle', cat:'Adventure', text:'Explore', font:'Kranky', border:'vine', iconL:'🐒'},
  {name:'Pixel quest', cat:'Adventure', text:'LEVEL 1', font:'Silkscreen', border:'pixel', iconL:'🎮'},
  {name:'Lab', cat:'Adventure', text:'Experiments', font:'Share Tech Mono', bold:false, border:'corners', iconL:'🧪'},
  {name:'Fairy tale', cat:'Spooky & magic', text:'Once upon', font:'Cinzel Decorative', border:'castle', iconL:'👑', iconR:'✨'},
  {name:'Spellbook', cat:'Spooky & magic', text:'Potions', font:'UnifrakturMaguntia', bold:false, border:'stars', iconR:'✨'},
  {name:'Monster', cat:'Spooky & magic', text:'BOO!', font:'Nosifer', bold:false, border:'wavy', iconL:'👾'},
  {name:'Dragon', cat:'Spooky & magic', text:'Hoard', font:'MedievalSharp', bold:false, border:'ornate', iconL:'🐉'},
  {name:'Toy box', cat:'Cute', text:'TOYS', font:'Lilita One', bold:false, border:'rounded', pattern:'confetti', iconL:'🧸'},
  {name:'Garden party', cat:'Cute', text:'Tea time', font:'Courgette', bold:false, border:'flowers', iconR:'🌸'},
  {name:'Diner', cat:'Retro', text:'Burgers', font:'Shrikhand', bold:false, border:'chevrons', iconL:'🍔'},
  {name:'Circus', cat:'Retro', text:'BIG TOP', font:'Ultra', bold:false, border:'bunting', iconL:'🎪'},
  {name:'Mail', cat:'Retro', text:'Letters', font:'Special Elite', bold:false, border:'stamp', iconL:'✉'},
  {name:'Winter', cat:'Seasons', text:'Cocoa', font:'Mountains of Christmas', border:'snow', iconL:'❄'},
  {name:'Camp', cat:'Seasons', text:'CAMP', font:'Amatic SC', border:'stitched', iconL:'⛺', letterSpacing:2},
  {name:'Party', cat:'Seasons', text:'Party time', font:'Sigmar One', bold:false, border:'sparkles', iconR:'🎉'},
  {name:'Harvest', cat:'Seasons', text:'Harvest', font:'Kalam', border:'vine', iconL:'🍁'},
  {name:'Summer', cat:'Seasons', text:'Beach day', font:'Knewave', bold:false, border:'wavy', iconL:'☀'},
  {name:'Love notes', cat:'Seasons', text:'Be mine', font:'Leckerli One', bold:false, border:'hearts', iconR:'💌'},
];

// ---- helpers ----
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const PX_PER_MM = 8;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function rng(seed){ return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function rr(c, x, y, w, h, r){ r = Math.max(0, Math.min(r, w/2, h/2)); c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function edgesOf(x,y,w,h){ return [[x,y,x+w,y],[x+w,y,x+w,y+h],[x+w,y+h,x,y+h],[x,y+h,x,y]]; }
function star(c, cx, cy, r){ c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rad=i%2?r*0.45:r; c.lineTo(cx+Math.cos(a)*rad, cy+Math.sin(a)*rad);} c.closePath(); c.fill(); }
function heart(c, x, y, s){ const y0=y-s/2; c.beginPath(); c.moveTo(x,y0+s*0.3); c.bezierCurveTo(x,y0,x-s/2,y0,x-s/2,y0+s*0.3); c.bezierCurveTo(x-s/2,y0+s*0.6,x,y0+s*0.75,x,y0+s); c.bezierCurveTo(x,y0+s*0.75,x+s/2,y0+s*0.6,x+s/2,y0+s*0.3); c.bezierCurveTo(x+s/2,y0,x,y0,x,y0+s*0.3); c.fill(); }
function diamond(c, x, y, s){ c.beginPath(); c.moveTo(x,y-s/2); c.lineTo(x+s/2,y); c.lineTo(x,y+s/2); c.lineTo(x-s/2,y); c.closePath(); c.fill(); }
function along(x,y,w,h,spacing,fn){ for(const [x1,y1,x2,y2] of edgesOf(x,y,w,h)){ const L=Math.hypot(x2-x1,y2-y1), n=Math.max(1,Math.round(L/spacing)); for(let i=0;i<n;i++){ const t=i/n; fn(x1+(x2-x1)*t, y1+(y2-y1)*t); } } }
function wavePath(c, x,y,w,h, amp, period, zig){
  c.beginPath(); let first=true;
  for(const [x1,y1,x2,y2] of edgesOf(x,y,w,h)){
    const L=Math.hypot(x2-x1,y2-y1), dx=(x2-x1)/L, dy=(y2-y1)/L, nx=dy, ny=-dx;
    const n=Math.max(1,Math.round(L/period)), steps=n*(zig?4:24);
    for(let k=0;k<=steps;k++){ const t=k/steps, s=t*n; const off = zig ? amp*(2/Math.PI)*Math.asin(Math.sin(2*Math.PI*s)) : amp*Math.sin(2*Math.PI*s);
      const px=x1+dx*t*L+nx*off, py=y1+dy*t*L+ny*off; if(first){c.moveTo(px,py); first=false;} else c.lineTo(px,py); }
  }
  c.closePath();
}
function bumpPath(c, x,y,w,h, r){
  c.beginPath();
  for(const [x1,y1,x2,y2] of edgesOf(x,y,w,h)){
    const L=Math.hypot(x2-x1,y2-y1), n=Math.max(1,Math.round(L/(2*r))), sx=(x2-x1)/n, sy=(y2-y1)/n;
    for(let i=0;i<n;i++){ const px=x1+sx*i, py=y1+sy*i, mx=px+sx/2, my=py+sy/2;
      c.arc(mx,my,Math.hypot(sx,sy)/2, Math.atan2(py-my,px-mx), Math.atan2(py+sy-my,px+sx-mx), false); }
  }
  c.closePath();
}
function spiral(c, cx, cy, r, a0, turns, dir){
  const steps=40; for(let i=0;i<=steps;i++){ const t=i/steps, rad=r*(1-t*0.75), a=a0+dir*t*turns*2*Math.PI; const px=cx+Math.cos(a)*rad, py=cy+Math.sin(a)*rad; i?c.lineTo(px,py):c.moveTo(px,py); }
}

// ---- borders ----
// pad() is how much room the border takes up, draw() draws it
const P = v => ({l:v,r:v,t:v,b:v});
const BORDERS = [
  {id:'none', name:'None', pad:(u)=>P(4*u), draw(){}},
  {id:'solid', name:'Line', pad:(u,lw)=>P(3*u+lw+4*u), draw(c,W,H,u,lw){ c.lineWidth=lw; c.strokeRect(3*u+lw/2,3*u+lw/2,W-6*u-lw,H-6*u-lw); }},
  {id:'thick', name:'Bold', pad:(u,lw)=>P(3*u+lw*2.4+4*u), draw(c,W,H,u,lw){ const t=lw*2.4; c.lineWidth=t; c.strokeRect(3*u+t/2,3*u+t/2,W-6*u-t,H-6*u-t); }},
  {id:'double', name:'Double', pad:(u,lw)=>P(3*u+lw*3.6+4*u), draw(c,W,H,u,lw){ c.lineWidth=lw; let m=3*u+lw/2; c.strokeRect(m,m,W-2*m,H-2*m); m=3*u+lw*2.8; c.lineWidth=Math.max(1,lw*0.6); c.strokeRect(m,m,W-2*m,H-2*m); }},
  {id:'rounded', name:'Rounded', pad:(u,lw)=>P(3*u+lw+5*u), draw(c,W,H,u,lw){ c.lineWidth=lw; const m=3*u+lw/2; rr(c,m,m,W-2*m,H-2*m,Math.min(W,H)*0.22); c.stroke(); }},
  {id:'pill', name:'Pill', pad:(u,lw,W,H)=>({l:Math.min(W,H)*0.32+lw,r:Math.min(W,H)*0.32+lw,t:3*u+lw+4*u,b:3*u+lw+4*u}), draw(c,W,H,u,lw){ c.lineWidth=lw; const m=3*u+lw/2; rr(c,m,m,W-2*m,H-2*m,Math.min(W,H)); c.stroke(); }},
  {id:'dashed', name:'Dashed', pad:(u,lw)=>P(3*u+lw+4*u), draw(c,W,H,u,lw){ c.lineWidth=lw; c.setLineDash([lw*3+3*u,lw*2+2*u]); const m=3*u+lw/2; rr(c,m,m,W-2*m,H-2*m,4*u); c.stroke(); c.setLineDash([]); }},
  {id:'dotted', name:'Dots', pad:(u,lw)=>P(3*u+lw*2+5*u), draw(c,W,H,u,lw){ const r=lw*0.8+0.6*u, m=3*u+r; along(m,m,W-2*m,H-2*m,r*3.4,(x,y)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill();}); }},
  {id:'stitched', name:'Stitched', pad:(u,lw)=>P(3*u+lw*3.4+4*u), draw(c,W,H,u,lw){ c.lineWidth=lw; let m=3*u+lw/2; rr(c,m,m,W-2*m,H-2*m,4*u); c.stroke(); m=3*u+lw*2.6; c.lineWidth=Math.max(1,lw*0.7); c.setLineDash([4*u,3*u]); rr(c,m,m,W-2*m,H-2*m,2*u); c.stroke(); c.setLineDash([]); }},
  {id:'scallop', name:'Scallop', pad:(u,lw)=>P(3*u+(4+lw)*u*1.2+lw+3*u), draw(c,W,H,u,lw){ const r=(4+lw)*u*0.9, m=3*u+r+lw/2; c.lineWidth=Math.max(1,lw*0.8); bumpPath(c,m,m,W-2*m,H-2*m,r); c.stroke(); }},
  {id:'cloud', name:'Cloud', pad:(u,lw)=>P(3*u+9*u+lw+2*u), draw(c,W,H,u,lw){ const r=8*u, m=3*u+r*0.95+lw/2; c.lineWidth=Math.max(1,lw*0.9); bumpPath(c,m,m,W-2*m,H-2*m,r); c.stroke(); }},
  {id:'wavy', name:'Wavy', pad:(u,lw)=>P(3*u+5*u+lw+3*u), draw(c,W,H,u,lw){ const a=2.2*u, m=3*u+a+lw/2; c.lineWidth=lw; wavePath(c,m,m,W-2*m,H-2*m,a,14*u,false); c.stroke(); }},
  {id:'zigzag', name:'Zigzag', pad:(u,lw)=>P(3*u+5*u+lw+3*u), draw(c,W,H,u,lw){ const a=2.4*u, m=3*u+a+lw/2; c.lineWidth=lw; c.lineJoin='miter'; wavePath(c,m,m,W-2*m,H-2*m,a,9*u,true); c.stroke(); c.lineJoin='round'; }},
  {id:'stars', name:'Stars', pad:(u,lw)=>P(3*u+(6+lw*1.5)*u+3*u), draw(c,W,H,u,lw){ const s=(5.5+lw*1.4)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.45,(x,y)=>star(c,x,y,s/2)); }},
  {id:'hearts', name:'Hearts', pad:(u,lw)=>P(3*u+(6+lw*1.5)*u+3*u), draw(c,W,H,u,lw){ const s=(5.5+lw*1.4)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.45,(x,y)=>heart(c,x,y,s)); }},
  {id:'diamonds', name:'Diamonds', pad:(u,lw)=>P(3*u+(5+lw*1.4)*u+3*u), draw(c,W,H,u,lw){ const s=(5+lw*1.3)*u, m=3*u+s/2; let i=0; along(m,m,W-2*m,H-2*m,s*1.1,(x,y)=>{ if(i++%2) {c.beginPath();c.arc(x,y,s*0.14+0.5,0,7);c.fill();} else diamond(c,x,y,s); }); }},
  {id:'ticket', name:'Ticket', pad:(u,lw,W,H)=>P(3*u+Math.min(W,H)*0.16+lw), draw(c,W,H,u,lw){ const m=3*u+lw/2, x=m,y=m,w=W-2*m,h=H-2*m, r=Math.min(W,H)*0.15; const PI=Math.PI;
    c.lineWidth=lw; c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.arc(x+w,y,r,PI,PI/2,true); c.lineTo(x+w,y+h-r); c.arc(x+w,y+h,r,1.5*PI,PI,true); c.lineTo(x+r,y+h); c.arc(x,y+h,r,0,-PI/2,true); c.lineTo(x,y+r); c.arc(x,y,r,PI/2,0,true); c.closePath(); c.stroke();
    c.lineWidth=Math.max(1,lw*0.6); c.setLineDash([3*u,3*u]); const m2=m+lw*2.2+2*u, r2=r+lw*2.2+2*u; c.beginPath(); c.moveTo(x+r2,m2); c.lineTo(x+w-r2,m2); c.moveTo(x+r2,H-m2); c.lineTo(x+w-r2,H-m2); c.stroke(); c.setLineDash([]); }},
  {id:'corners', name:'Corners', pad:(u,lw)=>P(3*u+lw*1.4+4*u), draw(c,W,H,u,lw){ const t=lw*1.4, m=3*u+t/2, L=Math.min(W,H)*0.32; c.lineWidth=t; c.lineCap='square'; c.beginPath();
    for(const [sx,sy] of [[0,0],[1,0],[1,1],[0,1]]){ const x=sx?W-m:m, y=sy?H-m:m, dx=sx?-1:1, dy=sy?-1:1; c.moveTo(x+dx*L,y); c.lineTo(x,y); c.lineTo(x,y+dy*L); } c.stroke(); c.lineCap='round'; }},
  {id:'ornate', name:'Ornate', pad:(u,lw,W,H)=>{ const S=Math.min(W,H)*0.17; return {l:3*u+S*0.95,r:3*u+S*0.95,t:3*u+S*0.6,b:3*u+S*0.6}; }, draw(c,W,H,u,lw){ const S=Math.min(W,H)*0.17, m=3*u+lw/2; c.lineWidth=Math.max(1,lw*0.75);
    for(const [sx,sy] of [[1,1],[-1,1],[1,-1],[-1,-1]]){ c.save(); c.translate(sx>0?m:W-m, sy>0?m:H-m); c.scale(sx,sy);
      c.beginPath(); c.moveTo(S*2.4,0); c.lineTo(S*0.6,0); c.quadraticCurveTo(0,0,0,S*0.6); c.lineTo(0,S*1.3); c.stroke();
      c.beginPath(); spiral(c,S*2.4,S*0.32,S*0.32,-Math.PI/2,1.1,1); c.stroke();
      c.beginPath(); spiral(c,S*0.32,S*1.3,S*0.32,Math.PI,1.1,-1); c.stroke();
      c.beginPath(); c.arc(S*0.5,S*0.5,S*0.13+0.5,0,7); c.fill(); c.restore(); }
    c.beginPath(); c.moveTo(m+S*3.2,m); c.lineTo(W-m-S*3.2,m); c.moveTo(m+S*3.2,H-m); c.lineTo(W-m-S*3.2,H-m); c.stroke(); }},
  {id:'deco', name:'Deco', pad:(u,lw,W,H)=>P(3*u+lw*2.8+Math.min(W,H)*0.05+3*u), draw(c,W,H,u,lw){ const PI=Math.PI; c.lineWidth=Math.max(1,lw*0.7); let m=3*u; c.strokeRect(m,m,W-2*m,H-2*m);
    m=3*u+lw*2.2; const x=m,y=m,w=W-2*m,h=H-2*m,r=Math.min(W,H)*0.12; c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.arc(x+w,y,r,PI,PI/2,true); c.lineTo(x+w,y+h-r); c.arc(x+w,y+h,r,1.5*PI,PI,true); c.lineTo(x+r,y+h); c.arc(x,y+h,r,0,-PI/2,true); c.lineTo(x,y+r); c.arc(x,y,r,PI/2,0,true); c.closePath(); c.stroke();
    for(const [px,py] of [[x,y],[x+w,y],[x+w,y+h],[x,y+h]]) diamond(c,px,py,r*0.9); }},
  {id:'film', name:'Film', pad:(u,lw,W,H)=>{ const b=Math.min(W,H)*0.17; return {l:4*u,r:4*u,t:b+3*u,b:b+3*u}; }, draw(c,W,H,u,lw){ const b=Math.min(W,H)*0.17; c.fillRect(0,0,W,b); c.fillRect(0,H-b,W,b); c.fillStyle='#fff'; const hw=Math.max(3,b*0.42), hh=b*0.45, sp=hw*2.1;
    for(let x=sp/2-hw/2; x<W; x+=sp){ rr(c,x,(b-hh)/2,hw,hh,1); c.fill(); rr(c,x,H-b+(b-hh)/2,hw,hh,1); c.fill(); } c.fillStyle='#000'; }},
  {id:'tag', name:'Tag', pad:(u,lw,W,H)=>({l:Math.min(W,H)*0.55,r:3*u+lw+4*u,t:3*u+lw+4*u,b:3*u+lw+4*u}), draw(c,W,H,u,lw){ const m=3*u+lw/2, p=Math.min(W,H)*0.42; c.lineWidth=lw; c.beginPath(); c.moveTo(m+p,m); c.lineTo(W-m-3*u,m); c.quadraticCurveTo(W-m,m,W-m,m+3*u); c.lineTo(W-m,H-m-3*u); c.quadraticCurveTo(W-m,H-m,W-m-3*u,H-m); c.lineTo(m+p,H-m); c.lineTo(m,H/2); c.closePath(); c.stroke(); c.beginPath(); c.arc(m+p*0.62,H/2,Math.min(W,H)*0.07,0,7); c.stroke(); }},
  {id:'ribbon', name:'Ribbon', pad:(u,lw,W,H)=>({l:Math.min(W,H)*0.38+lw,r:Math.min(W,H)*0.38+lw,t:3*u+lw+4*u,b:3*u+lw+4*u}), draw(c,W,H,u,lw){ const m=3*u+lw/2, n=Math.min(W,H)*0.26; c.lineWidth=lw; c.lineJoin='miter'; c.beginPath(); c.moveTo(m,m); c.lineTo(W-m,m); c.lineTo(W-m-n,H/2); c.lineTo(W-m,H-m); c.lineTo(m,H-m); c.lineTo(m+n,H/2); c.closePath(); c.stroke(); c.lineJoin='round'; }},
  {id:'brackets', name:'Brackets', pad:(u,lw,W,H)=>({l:3*u+Math.min(W,H)*0.2+lw,r:3*u+Math.min(W,H)*0.2+lw,t:3*u,b:3*u}), draw(c,W,H,u,lw){ const m=3*u+lw/2, bw=Math.min(W,H)*0.16, t=m, b=H-m, mid=H/2; c.lineWidth=lw*1.2; c.beginPath();
    for(const s of [1,-1]){ const x0=s>0?m+bw:W-m-bw, xe=s>0?m:W-m; c.moveTo(x0,t); c.quadraticCurveTo(x0-s*bw*0.55,t,x0-s*bw*0.5,t+(mid-t)*0.4); c.quadraticCurveTo(x0-s*bw*0.45,mid,xe,mid); c.quadraticCurveTo(x0-s*bw*0.45,mid,x0-s*bw*0.5,b-(b-mid)*0.4); c.quadraticCurveTo(x0-s*bw*0.55,b,x0,b); } c.stroke(); }},
  {id:'shadow', name:'Shadow', pad:(u,lw)=>({l:3*u+lw+4*u,t:3*u+lw+4*u,r:3*u+lw+4*u+lw*1.6+2*u,b:3*u+lw+4*u+lw*1.6+2*u}), draw(c,W,H,u,lw){ const sh=lw*1.6+2*u, m=3*u, x=m+lw/2, y=m+lw/2, w=W-2*m-sh-lw, h=H-2*m-sh-lw; c.lineWidth=lw; c.strokeRect(x,y,w,h); c.fillRect(x+sh,y+h,w,sh); c.fillRect(x+w,y+sh,sh,h); }},
  {id:'sketchy', name:'Sketchy', pad:(u,lw)=>P(3*u+lw+6*u), draw(c,W,H,u,lw){ const R=rng(7), m=3*u+2*u; c.lineWidth=Math.max(1,lw*0.75); for(let pass=0;pass<2;pass++){ c.beginPath(); for(const [x1,y1,x2,y2] of edgesOf(m,m,W-2*m,H-2*m)){ const j=()=> (R()-0.5)*3*u; c.moveTo(x1+j()-(x2-x1)*0.02,y1+j()-(y2-y1)*0.02); const mx=(x1+x2)/2+j(), my=(y1+y2)/2+j(); c.quadraticCurveTo(mx,my,x2+j()+(x2-x1)*0.02,y2+j()+(y2-y1)*0.02);} c.stroke(); } }},
  {id:'lines', name:'Top & bottom', pad:(u,lw)=>({l:4*u,r:4*u,t:3*u+lw*3.2+3*u,b:3*u+lw*3.2+3*u}), draw(c,W,H,u,lw){ const m=3*u; c.fillRect(m,m,W-2*m,lw*1.6); c.fillRect(m,m+lw*2.6,W-2*m,Math.max(1,lw*0.6)); c.fillRect(m,H-m-lw*1.6,W-2*m,lw*1.6); c.fillRect(m,H-m-lw*2.6-Math.max(1,lw*0.6),W-2*m,Math.max(1,lw*0.6)); }},
];
function sparkle(c,x,y,r){ c.beginPath(); c.moveTo(x,y-r); c.quadraticCurveTo(x,y,x+r,y); c.quadraticCurveTo(x,y,x,y+r); c.quadraticCurveTo(x,y,x-r,y); c.quadraticCurveTo(x,y,x,y-r); c.fill(); }
function flower(c,x,y,s){ for(let k=0;k<5;k++){ const a=-Math.PI/2+k*2*Math.PI/5; c.beginPath(); c.arc(x+Math.cos(a)*s*0.27,y+Math.sin(a)*s*0.27,s*0.22,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,s*0.12,0,7); c.fill(); c.fillStyle='#000'; }
function snowflake(c,x,y,s){ const r=s/2; c.save(); c.lineWidth=Math.max(1,s*0.12); c.beginPath(); for(let k=0;k<3;k++){ const a=k*Math.PI/3; const dx=Math.cos(a)*r, dy=Math.sin(a)*r; c.moveTo(x-dx,y-dy); c.lineTo(x+dx,y+dy);
  for(const sgn of [1,-1]){ const bx=x+sgn*dx*0.55, by=y+sgn*dy*0.55, ba=a+(sgn>0?0:Math.PI); for(const t of [0.6,-0.6]){ c.moveTo(bx,by); c.lineTo(bx+Math.cos(ba+t)*r*0.35, by+Math.sin(ba+t)*r*0.35); } } } c.stroke(); c.restore(); }
// calls fn at evenly spaced spots around a rectangle, with the angle of that side
function eachStep(x,y,w,h,spacing,fn){ for(const [x1,y1,x2,y2] of edgesOf(x,y,w,h)){ const L=Math.hypot(x2-x1,y2-y1), n=Math.max(1,Math.round(L/spacing)), a=Math.atan2(y2-y1,x2-x1); for(let i=0;i<n;i++){ const t=(i+0.5)/n; fn(x1+(x2-x1)*t, y1+(y2-y1)*t, a, i); } } }
const MORE_BORDERS = [
  {id:'bunting', name:'Bunting', pad:(u)=>({l:4*u,r:4*u,t:14*u,b:14*u}), draw(c,W,H,u,lw){ const m=3*u, fw=10*u, fh=8*u; c.lineWidth=Math.max(1,lw*0.6); c.beginPath(); c.moveTo(m,m); c.lineTo(W-m,m); c.moveTo(m,H-m); c.lineTo(W-m,H-m); c.stroke();
    const n=Math.max(2,Math.round((W-2*m)/(fw*1.15))), sp=(W-2*m)/n; for(let i=0;i<n;i++){ const x=m+sp*i+sp/2; for(const [y0,dir] of [[m,1],[H-m,-1]]){ c.beginPath(); c.moveTo(x-fw/2,y0); c.lineTo(x+fw/2,y0); c.lineTo(x,y0+dir*fh); c.closePath(); if(i%2) c.stroke(); else c.fill(); } } }},
  {id:'castle', name:'Castle', pad:(u,lw)=>({l:3*u+lw+4*u,r:3*u+lw+4*u,t:3*u+5*u+lw+3*u,b:3*u+5*u+lw+3*u}), draw(c,W,H,u,lw){ const m=3*u, th=5*u, tw=6*u, n=Math.max(3,Math.round((W-2*m)/tw)|1), sw=(W-2*m)/n;
    for(let i=0;i<n;i+=2){ c.fillRect(m+i*sw, m, sw, th+lw); c.fillRect(m+i*sw, H-m-th-lw, sw, th+lw); } c.fillRect(m, m+th, W-2*m, lw); c.fillRect(m, H-m-th-lw, W-2*m, lw); c.fillRect(m, m+th, lw, H-2*m-2*th); c.fillRect(W-m-lw, m+th, lw, H-2*m-2*th); }},
  {id:'pixel', name:'Pixel', pad:(u)=>P(3*u+Math.max(2,3*u)*2+3*u), draw(c,W,H,u,lw){ const m=3*u, b=Math.max(2,Math.round(2.5*u+lw*0.4));
    c.fillRect(m+2*b,m,W-2*m-4*b,b); c.fillRect(m+2*b,H-m-b,W-2*m-4*b,b); c.fillRect(m,m+2*b,b,H-2*m-4*b); c.fillRect(W-m-b,m+2*b,b,H-2*m-4*b);
    for(const [x,y] of [[m+b,m+b],[W-m-2*b,m+b],[m+b,H-m-2*b],[W-m-2*b,H-m-2*b]]) c.fillRect(x,y,b,b); }},
  {id:'stamp', name:'Stamp', pad:(u,lw)=>P(3*u+4*u+lw+5*u), draw(c,W,H,u,lw){ const m=3*u, bw=4*u; c.lineWidth=bw; c.strokeRect(m+bw/2,m+bw/2,W-2*m-bw,H-2*m-bw); c.fillStyle='#fff'; const r=1.5*u;
    along(m+bw*0.15,m+bw*0.15,W-2*m-bw*0.3,H-2*m-bw*0.3,5.2*u,(x,y)=>{ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }); c.fillStyle='#000'; c.lineWidth=Math.max(1,lw*0.6); const m2=m+bw+2.5*u; c.strokeRect(m2,m2,W-2*m2,H-2*m2); }},
  {id:'burst', name:'Burst', pad:(u,lw)=>P(3*u+6*u+lw+2*u), draw(c,W,H,u,lw){ const m=3*u+lw/2, d=5.5*u; c.lineWidth=lw; c.lineJoin='miter'; c.beginPath(); let first=true;
    for(const [x1,y1,x2,y2] of edgesOf(m,m,W-2*m,H-2*m)){ const L=Math.hypot(x2-x1,y2-y1), n=Math.max(1,Math.round(L/(7*u))), dx=(x2-x1)/L, dy=(y2-y1)/L, nx=-dy, ny=dx;
      for(let i=0;i<n;i++){ const t0=i/n, th=(i+0.5)/n; const ax=x1+(x2-x1)*t0, ay=y1+(y2-y1)*t0, bx=x1+(x2-x1)*th+nx*d, by=y1+(y2-y1)*th+ny*d; if(first){c.moveTo(ax,ay); first=false;} else c.lineTo(ax,ay); c.lineTo(bx,by); } }
    c.closePath(); c.stroke(); c.lineJoin='round'; }},
  {id:'sparkles', name:'Sparkles', pad:(u,lw)=>P(3*u+(6+lw*1.5)*u+3*u), draw(c,W,H,u,lw){ const s=(6+lw*1.4)*u, m=3*u+s/2; let i=0; along(m,m,W-2*m,H-2*m,s*1.3,(x,y)=>sparkle(c,x,y,(i++%2? s*0.32 : s*0.5))); }},
  {id:'flowers', name:'Flowers', pad:(u,lw)=>P(3*u+(6+lw*1.4)*u+3*u), draw(c,W,H,u,lw){ const s=(6+lw*1.3)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.35,(x,y)=>flower(c,x,y,s)); }},
  {id:'vine', name:'Vine', pad:(u,lw)=>P(3*u+7*u+3*u), draw(c,W,H,u,lw){ const a=1.6*u, m=3*u+3.5*u; c.lineWidth=Math.max(1,lw*0.6); wavePath(c,m,m,W-2*m,H-2*m,a,16*u,false); c.stroke();
    eachStep(m,m,W-2*m,H-2*m,8*u,(x,y,ang,i)=>{ const side=i%2?1:-1; c.beginPath(); c.ellipse(x+Math.cos(ang+side*Math.PI/2)*2.2*u, y+Math.sin(ang+side*Math.PI/2)*2.2*u, 2.8*u, 1.2*u, ang+side*0.6, 0, 7); c.fill(); }); }},
  {id:'chain', name:'Chain', pad:(u,lw)=>P(3*u+5*u+3*u), draw(c,W,H,u,lw){ const m=3*u+2.5*u; c.lineWidth=Math.max(1,lw*0.7);
    eachStep(m,m,W-2*m,H-2*m,5.5*u,(x,y,ang,i)=>{ c.beginPath(); if(i%2) { c.moveTo(x-Math.cos(ang)*3*u,y-Math.sin(ang)*3*u); c.lineTo(x+Math.cos(ang)*3*u,y+Math.sin(ang)*3*u); c.lineWidth=Math.max(1.5,lw*1.1); c.stroke(); c.lineWidth=Math.max(1,lw*0.7); } else { c.ellipse(x,y,3.6*u,1.9*u,ang,0,7); c.stroke(); } }); }},
  {id:'rope', name:'Rope', pad:(u,lw)=>P(3*u+5*u+3*u), draw(c,W,H,u,lw){ const m=3*u, bw=4.5*u; c.lineWidth=Math.max(1,lw*0.5); rr(c,m,m,W-2*m,H-2*m,3*u); c.stroke(); rr(c,m+bw,m+bw,W-2*m-2*bw,H-2*m-2*bw,2*u); c.stroke();
    c.lineWidth=Math.max(1.2,lw*0.9); const mm=m+bw/2; eachStep(mm,mm,W-2*mm,H-2*mm,2.6*u,(x,y,ang)=>{ const a=ang+Math.PI/3, r=bw*0.55; c.beginPath(); c.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); c.stroke(); }); }},
  {id:'bubbles', name:'Bubbles', pad:(u)=>P(3*u+7*u+3*u), draw(c,W,H,u,lw){ const R=rng(11), m=3*u+3.5*u; c.lineWidth=Math.max(1,lw*0.6); along(m,m,W-2*m,H-2*m,5.5*u,(x,y)=>{ const r=(1.4+R()*2)*u; c.beginPath(); c.arc(x+(R()-0.5)*2*u,y+(R()-0.5)*2*u,r,0,7); c.stroke(); }); }},
  {id:'circuit', name:'Circuit', pad:(u,lw)=>P(3*u+lw+8*u), draw(c,W,H,u,lw){ const m=3*u+lw/2; c.lineWidth=lw; rr(c,m,m,W-2*m,H-2*m,2*u); c.stroke(); c.lineWidth=Math.max(1,lw*0.6);
    eachStep(m,m,W-2*m,H-2*m,12*u,(x,y,ang,i)=>{ const nx=-Math.sin(ang), ny=Math.cos(ang), L=(i%2?3:5)*u; c.beginPath(); c.moveTo(x,y); c.lineTo(x-nx*L*-1,y-ny*L*-1); c.stroke(); c.beginPath(); c.arc(x+nx*L,y+ny*L,1.2*u,0,7); c.fill(); });
    for(const [x,y] of [[m,m],[W-m,m],[m,H-m],[W-m,H-m]]) c.fillRect(x-2*u,y-2*u,4*u,4*u); }},
  {id:'checker', name:'Racing', pad:(u)=>({l:4*u,r:4*u,t:3*u+7*u+3*u,b:3*u+7*u+3*u}), draw(c,W,H,u,lw){ const m=3*u, s=3.5*u, n=Math.floor((W-2*m)/s), x0=(W-n*s)/2;
    for(let i=0;i<n;i++) for(let r=0;r<2;r++){ if((i+r)%2===0){ c.fillRect(x0+i*s, m+r*s, s, s); c.fillRect(x0+i*s, H-m-(2-r)*s, s, s); } } }},
  {id:'chevrons', name:'Chevrons', pad:(u)=>({l:4*u,r:4*u,t:3*u+5*u+3*u,b:3*u+5*u+3*u}), draw(c,W,H,u,lw){ const m=3*u, h=4.5*u, sp=5*u; c.lineWidth=Math.max(1.4,lw*0.9); c.lineJoin='miter'; c.lineCap='butt';
    for(const y0 of [m+h/2, H-m-h/2]){ c.beginPath(); for(let x=m+sp/2;x<W-m-h/2;x+=sp){ c.moveTo(x,y0-h/2); c.lineTo(x+h/2,y0); c.lineTo(x,y0+h/2); } c.stroke(); } c.lineJoin='round'; c.lineCap='round'; }},
  {id:'snow', name:'Snowflakes', pad:(u,lw)=>P(3*u+(7+lw)*u+3*u), draw(c,W,H,u,lw){ const s=(7+lw)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.3,(x,y)=>snowflake(c,x,y,s)); }},
];
BORDERS.push(...MORE_BORDERS);
function tree(c,x,y,s){ c.beginPath(); c.moveTo(x,y-s*0.5); c.lineTo(x+s*0.28,y-s*0.1); c.lineTo(x+s*0.17,y-s*0.1); c.lineTo(x+s*0.38,y+s*0.28); c.lineTo(x-s*0.38,y+s*0.28); c.lineTo(x-s*0.17,y-s*0.1); c.lineTo(x-s*0.28,y-s*0.1); c.closePath(); c.fill(); c.fillRect(x-s*0.07,y+s*0.28,s*0.14,s*0.2); }
function pumpkin(c,x,y,s){ const r=s*0.42; c.beginPath(); c.ellipse(x,y+s*0.06,r,r*0.82,0,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=Math.max(1,s*0.07);
  c.beginPath(); c.ellipse(x,y+s*0.06,r*0.38,r*0.8,0,-Math.PI/2,Math.PI/2); c.stroke(); c.beginPath(); c.ellipse(x,y+s*0.06,r*0.38,r*0.8,0,Math.PI/2,Math.PI*1.5); c.stroke(); c.strokeStyle='#000'; c.fillRect(x-s*0.05,y-s*0.42,s*0.1,s*0.16); }
function bat(c,x,y,s){ const P=[[0,-.12],[-.08,-.24],[-.12,-.12],[-.3,-.24],[-.52,-.2],[-.44,-.06],[-.36,.02],[-.26,.0],[-.18,.1],[-.08,.06],[0,.18],[.08,.06],[.18,.1],[.26,.0],[.36,.02],[.44,-.06],[.52,-.2],[.3,-.24],[.12,-.12],[.08,-.24]];
  c.beginPath(); P.forEach(([px,py],i)=> i?c.lineTo(x+px*s,y+py*s):c.moveTo(x+px*s,y+py*s)); c.closePath(); c.fill(); }
function burstStar(c,x,y,r){ c.save(); c.lineWidth=Math.max(1,r*0.16); c.beginPath(); for(let k=0;k<8;k++){ const a=k*Math.PI/4, r0=r*0.35; c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); } c.stroke(); c.beginPath(); c.arc(x,y,r*0.16,0,7); c.fill(); c.restore(); }
function clover(c,x,y,s){ for(let k=0;k<3;k++){ c.save(); c.translate(x,y); c.rotate(k*2*Math.PI/3); heart(c,0,-s*0.32,s*0.55); c.restore(); } c.save(); c.lineWidth=Math.max(1,s*0.09); c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+s*0.1,y+s*0.3,x+s*0.28,y+s*0.45); c.stroke(); c.restore(); }
function holly(c,x,y,s){ c.save(); c.translate(x,y);
  for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*s*0.27,-s*0.02,s*0.3,s*0.13,d*0.35,0,7); c.fill(); c.strokeStyle='#fff'; c.lineWidth=Math.max(1,s*0.05); c.beginPath(); c.moveTo(d*s*0.05,0); c.lineTo(d*s*0.5,-d*d*s*0.17); c.stroke(); c.strokeStyle='#000'; }
  for(const [bx,by] of [[0,s*0.12],[-s*0.12,s*0.24],[s*0.12,s*0.24]]){ c.beginPath(); c.arc(bx,by,s*0.1,0,7); c.fill(); }
  c.restore(); }
const HOLIDAY_BORDERS = [
  {id:'candycane', name:'Candy cane', pad:(u)=>P(3*u+5*u+3*u), draw(c,W,H,u,lw){ const m=3*u, bw=5*u; c.save(); c.beginPath(); c.rect(m,m,W-2*m,H-2*m); c.rect(m+bw,m+bw,W-2*m-2*bw,H-2*m-2*bw); c.clip('evenodd');
    c.lineWidth=2.2*u; c.lineCap='butt'; c.beginPath(); for(let i=-H;i<W+H;i+=5.2*u){ c.moveTo(i,H); c.lineTo(i+H,0); } c.stroke(); c.restore(); c.lineCap='round';
    c.lineWidth=Math.max(1,lw*0.6); c.strokeRect(m,m,W-2*m,H-2*m); c.strokeRect(m+bw,m+bw,W-2*m-2*bw,H-2*m-2*bw); }},
  {id:'holly', name:'Holly', pad:(u)=>P(3*u+9*u+2*u), draw(c,W,H,u,lw){ const s=(9+lw*0.6)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.35,(x,y)=>holly(c,x,y,s)); }},
  {id:'lights', name:'Lights', pad:(u)=>({l:4*u,r:4*u,t:3*u+11*u,b:3*u+11*u}), draw(c,W,H,u,lw){ const m=3*u;
    for(const [y0,dir] of [[m+2*u,1],[H-m-2*u,-1]]){ c.lineWidth=Math.max(1,0.8*u); c.beginPath(); const per=14*u; for(let x=m;x<=W-m;x+=1){ const yy=y0+dir*1.6*u*(1-Math.cos(2*Math.PI*(x-m)/per))/2; x===m?c.moveTo(x,yy):c.lineTo(x,yy); } c.stroke();
      let k=0; for(let x=m+per/2;x<W-m;x+=per,k++){ const yb=y0+dir*1.6*u; c.fillRect(x-0.9*u, dir>0?yb:yb-1.6*u, 1.8*u, 1.6*u); c.beginPath(); c.ellipse(x, yb+dir*(1.6*u+2.4*u), 1.6*u, 2.5*u, 0, 0, 7); if(k%2) { c.lineWidth=Math.max(1,0.8*u); c.stroke(); } else c.fill(); } } }},
  {id:'ornaments', name:'Ornaments', pad:(u,lw)=>({l:4*u,r:4*u,t:3*u+13*u,b:3*u+lw*2+5*u}), draw(c,W,H,u,lw){ const m=3*u; c.lineWidth=Math.max(1,lw*0.8); c.beginPath(); c.moveTo(m,m); c.lineTo(W-m,m); c.moveTo(m,H-m); c.lineTo(W-m,H-m); c.stroke();
    c.lineWidth=Math.max(1,0.6*u); c.beginPath(); c.moveTo(m,H-m-lw*1.4-1.2*u); c.lineTo(W-m,H-m-lw*1.4-1.2*u); c.stroke();
    const n=Math.max(3,Math.round((W-2*m)/(11*u))), sp=(W-2*m)/n, lens=[2,5,3.5,6,2.5,4.5];
    for(let i=0;i<n;i++){ const x=m+sp*(i+0.5), L=lens[i%lens.length]*u, r=2.8*u, cy=m+L+0.9*u+r; c.lineWidth=Math.max(1,0.6*u); c.beginPath(); c.moveTo(x,m); c.lineTo(x,m+L); c.stroke(); c.fillRect(x-1*u,m+L,2*u,1*u);
      c.beginPath(); c.arc(x,cy,r,0,7); if(i%3===1){ c.lineWidth=Math.max(1,0.8*u); c.stroke(); c.beginPath(); c.moveTo(x-r,cy); c.lineTo(x+r,cy); c.stroke(); } else { c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-r*0.35,cy-r*0.35,r*0.22,0,7); c.fill(); c.fillStyle='#000'; } } }},
  {id:'trees', name:'Trees', pad:(u)=>P(3*u+8*u+2*u), draw(c,W,H,u,lw){ const s=(7.5+lw*0.5)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.15,(x,y)=>tree(c,x,y,s)); }},
  {id:'gingerbread', name:'Gingerbread', pad:(u)=>P(3*u+5*u+3*u), draw(c,W,H,u,lw){ const m=3*u, bw=5*u; c.lineWidth=bw; rr(c,m+bw/2,m+bw/2,W-2*m-bw,H-2*m-bw,4*u); c.stroke();
    c.strokeStyle='#fff'; c.lineWidth=Math.max(1,0.9*u); wavePath(c,m+bw/2,m+bw/2,W-2*m-bw,H-2*m-bw,1.1*u,4.5*u,false); c.stroke(); c.strokeStyle='#000'; }},
  {id:'pumpkins', name:'Pumpkins', pad:(u)=>P(3*u+8*u+2*u), draw(c,W,H,u,lw){ const s=(7.5+lw*0.5)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.3,(x,y)=>pumpkin(c,x,y,s)); }},
  {id:'bats', name:'Bats', pad:(u)=>P(3*u+6*u+3*u), draw(c,W,H,u,lw){ const s=(9+lw)*u, m=3*u+s*0.25; let i=0; along(m,m,W-2*m,H-2*m,s*1.05,(x,y)=>bat(c,x,y,(i++%2?0.8:1)*s)); }},
  {id:'eggs', name:'Eggs', pad:(u)=>P(3*u+7*u+2*u), draw(c,W,H,u,lw){ const s=6.5*u, m=3*u+s/2; let i=0; c.lineWidth=Math.max(1,0.8*u);
    along(m,m,W-2*m,H-2*m,s*1.05,(x,y)=>{ c.beginPath(); c.ellipse(x,y,s*0.32,s*0.44,0,0,7); if(i++%2){ c.stroke(); c.save(); c.clip(); c.beginPath(); for(let k=-1;k<=1;k+=2){ c.moveTo(x-s*0.4,y+k*s*0.12); for(let j=0;j<=4;j++) c.lineTo(x-s*0.4+j*s*0.2, y+k*s*0.12+(j%2?-1:1)*s*0.08); } c.stroke(); c.restore(); } else c.fill(); }); }},
  {id:'fireworks', name:'Fireworks', pad:(u)=>P(3*u+7*u+2*u), draw(c,W,H,u,lw){ const r=3.4*u, m=3*u+r; let i=0; along(m,m,W-2*m,H-2*m,r*2.6,(x,y)=>{ if(i++%3===2) sparkle(c,x,y,r*0.7); else burstStar(c,x,y,(i%2?r:r*0.8)); }); }},
  {id:'clover', name:'Clovers', pad:(u)=>P(3*u+8*u+2*u), draw(c,W,H,u,lw){ const s=(7+lw*0.5)*u, m=3*u+s/2; along(m,m,W-2*m,H-2*m,s*1.25,(x,y)=>clover(c,x,y,s)); }},
  {id:'americana', name:'Stars & stripes', pad:(u)=>({l:4*u,r:4*u,t:3*u+7*u+2*u,b:3*u+6*u+2*u}), draw(c,W,H,u,lw){ const m=3*u; c.lineWidth=Math.max(1,0.8*u); c.strokeRect(m,m,W-2*m,7*u); const n=Math.max(4,Math.round((W-2*m)/(6*u)));
    for(let i=0;i<n;i++) star(c, m+(W-2*m)*(i+0.5)/n, m+3.5*u, 2.4*u); for(let k=0;k<3;k++) if(k%2===0) c.fillRect(m, H-m-6*u+k*2*u, W-2*m, 2*u); c.strokeRect(m,H-m-6*u,W-2*m,6*u); }},
];
BORDERS.push(...HOLIDAY_BORDERS);

const BORDER_BY_ID = Object.fromEntries(BORDERS.map(b=>[b.id,b]));
const ROUND_OK = new Set(['none','solid','thick','double','dashed','dotted','stars','hearts','diamonds','scallop','stitched','sparkles','flowers','snow']);

function drawRoundBorder(c, id, D, u, lw){
  const cx=D/2, cy=D/2, R=D/2-2*u;
  const ring=(r,w,dash)=>{ c.lineWidth=w; if(dash) c.setLineDash(dash); c.beginPath(); c.arc(cx,cy,r,0,7); c.stroke(); c.setLineDash([]); };
  const motif=(r,n,fn)=>{ for(let i=0;i<n;i++){ const a=i/n*2*Math.PI; fn(cx+Math.cos(a)*r, cy+Math.sin(a)*r); } };
  switch(id){
    case 'solid': ring(R-lw/2,lw); return R-lw-3*u;
    case 'thick': ring(R-lw*1.2,lw*2.4); return R-lw*2.4-3*u;
    case 'double': ring(R-lw/2,lw); ring(R-lw*2.8,Math.max(1,lw*0.6)); return R-lw*3.6-3*u;
    case 'dashed': ring(R-lw/2,lw,[lw*3+3*u,lw*2+2*u]); return R-lw-3*u;
    case 'stitched': ring(R-lw/2,lw); ring(R-lw*2.6,Math.max(1,lw*0.7),[3*u,3*u]); return R-lw*3.4-3*u;
    case 'dotted': { const r=lw*0.8+0.6*u, rad=R-r; motif(rad, Math.round(2*Math.PI*rad/(r*3.4)), (x,y)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill();}); return rad-r-3*u; }
    case 'stars': case 'hearts': case 'diamonds': case 'sparkles': case 'flowers': case 'snow': { const s=(4.5+lw*1.2)*u, rad=R-s/2; motif(rad, Math.round(2*Math.PI*rad/(s*1.45)), (x,y)=> id==='stars'?star(c,x,y,s/2): id==='hearts'?heart(c,x,y,s): id==='sparkles'?sparkle(c,x,y,s/2): id==='flowers'?flower(c,x,y,s): id==='snow'?snowflake(c,x,y,s):diamond(c,x,y,s)); return rad-s/2-2*u; }
    case 'scallop': { const r=(3+lw)*u, rad=R-r, n=Math.max(8,Math.round(2*Math.PI*rad/(2*r))); c.lineWidth=Math.max(1,lw*0.8); c.beginPath(); for(let i=0;i<n;i++){ const a=i/n*2*Math.PI, a2=(i+1)/n*2*Math.PI, am=(a+a2)/2, br=rad*Math.sin(Math.PI/n); c.arc(cx+Math.cos(am)*rad*Math.cos(Math.PI/n), cy+Math.sin(am)*rad*Math.cos(Math.PI/n), br, am-Math.PI/2, am+Math.PI/2); } c.closePath(); c.stroke(); return rad-r-2*u; }
    default: return R-3*u;
  }
}

// ---- patterns ----
const PATTERNS = [
  {id:'none', name:'None'}, {id:'stripes', name:'Stripes'}, {id:'dots', name:'Polka'}, {id:'checker', name:'Checker'},
  {id:'grid', name:'Grid'}, {id:'hearts', name:'Hearts'}, {id:'stars', name:'Stars'}, {id:'waves', name:'Waves'},
  {id:'confetti', name:'Confetti'}, {id:'fade', name:'Fade'}, {id:'halftone', name:'Halftone'}, {id:'plaid', name:'Plaid'},
  {id:'sunburst', name:'Sunburst'}, {id:'bricks', name:'Bricks'}, {id:'zigzag', name:'Zigzag'}, {id:'scales', name:'Scales'}, {id:'sparkles', name:'Sparkles'}, {id:'bubbles', name:'Bubbles'},
  {id:'snowfall', name:'Snowfall'}, {id:'argyle', name:'Sweater'}, {id:'fireworks', name:'Fireworks'},
];
const BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function drawPattern(c, id, x, y, w, h, u, sc=1){
  if(id==='none') return;
  c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
  const sp=7*u;
  if(id==='stripes'){ c.lineWidth=2.4*u; c.beginPath(); for(let i=-h;i<w+h;i+=sp){ c.moveTo(x+i,y+h); c.lineTo(x+i+h,y);} c.stroke(); }
  else if(id==='dots'){ let r=0; for(let yy=y+sp/2;yy<y+h+sp;yy+=sp*0.8,r++) for(let xx=x+(r%2?sp/2:0);xx<x+w+sp;xx+=sp){ c.beginPath(); c.arc(xx,yy,1.5*u,0,7); c.fill(); } }
  else if(id==='checker'){ const s=5*u; for(let yy=0;yy<h;yy+=s) for(let xx=0;xx<w;xx+=s) if(((xx/s|0)+(yy/s|0))%2===0) c.fillRect(x+xx,y+yy,s,s); }
  else if(id==='grid'){ c.lineWidth=Math.max(1,0.9*u); c.beginPath(); for(let xx=x;xx<x+w;xx+=sp){c.moveTo(xx+0.5,y);c.lineTo(xx+0.5,y+h);} for(let yy=y;yy<y+h;yy+=sp){c.moveTo(x,yy+0.5);c.lineTo(x+w,yy+0.5);} c.stroke(); }
  else if(id==='hearts'||id==='stars'){ const s=10*u; let r=0; for(let yy=y+s/2;yy<y+h+s;yy+=s*0.85,r++) for(let xx=x+(r%2?s/2:0);xx<x+w+s;xx+=s) id==='hearts'?heart(c,xx,yy,s*0.45):star(c,xx,yy,s*0.25); }
  else if(id==='waves'){ c.lineWidth=1.4*u; for(let yy=y+3*u;yy<y+h+6*u;yy+=6*u){ c.beginPath(); for(let xx=x;xx<=x+w;xx+=1){ const py=yy+Math.sin((xx-x)/(5*u))*2*u; xx===x?c.moveTo(xx,py):c.lineTo(xx,py);} c.stroke(); } }
  else if(id==='confetti'){ const R=rng(42), n=Math.round(w*h/(55*u*u)); for(let i=0;i<n;i++){ const px=x+R()*w, py=y+R()*h, t=R(); c.save(); c.translate(px,py); c.rotate(R()*Math.PI); if(t<0.33) c.fillRect(-2*u,-0.7*u,4*u,1.4*u); else if(t<0.66){ c.beginPath(); c.arc(0,0,1.2*u,0,7); c.fill(); } else star(c,0,0,2*u); c.restore(); } }
  else if(id==='sunburst'){ const cx=x+w/2, cy=y+h/2, R=Math.hypot(w,h), n=28; for(let i=0;i<n;i+=2){ const a0=i/n*2*Math.PI, a1=(i+1)/n*2*Math.PI; c.beginPath(); c.moveTo(cx,cy); c.lineTo(cx+Math.cos(a0)*R,cy+Math.sin(a0)*R); c.lineTo(cx+Math.cos(a1)*R,cy+Math.sin(a1)*R); c.closePath(); c.fill(); } }
  else if(id==='bricks'){ const bw=10*u, bh=5*u; c.lineWidth=Math.max(1,0.9*u); c.beginPath(); let r=0; for(let yy=y;yy<y+h;yy+=bh,r++){ c.moveTo(x,yy); c.lineTo(x+w,yy); for(let xx=x+(r%2?bw/2:0);xx<x+w;xx+=bw){ c.moveTo(xx,yy); c.lineTo(xx,yy+bh); } } c.stroke(); }
  else if(id==='zigzag'){ c.lineWidth=1.6*u; c.lineJoin='miter'; for(let yy=y;yy<y+h+6*u;yy+=6*u){ c.beginPath(); let k=0; for(let xx=x;xx<=x+w+4*u;xx+=3*u,k++) c.lineTo(xx, yy+(k%2?2.5*u:0)); c.stroke(); } c.lineJoin='round'; }
  else if(id==='scales'){ const r=4*u; c.lineWidth=Math.max(1,0.9*u); let row=0; for(let yy=y;yy<y+h+r;yy+=r,row++) for(let xx=x+(row%2?r:0);xx<x+w+2*r;xx+=2*r){ c.beginPath(); c.arc(xx,yy,r,0,Math.PI); c.stroke(); } }
  else if(id==='sparkles'){ const R=rng(5), n=Math.round(w*h/(70*u*u)); for(let i=0;i<n;i++) sparkle(c, x+R()*w, y+R()*h, (1.5+R()*2.5)*u); }
  else if(id==='bubbles'){ const R=rng(9), n=Math.round(w*h/(60*u*u)); c.lineWidth=Math.max(1,0.9*u); for(let i=0;i<n;i++){ c.beginPath(); c.arc(x+R()*w, y+R()*h, (1+R()*3)*u, 0, 7); c.stroke(); } }
  else if(id==='snowfall'){ const R=rng(21), n=Math.round(w*h/(55*u*u)); for(let i=0;i<n;i++){ const px=x+R()*w, py=y+R()*h, t=R(); if(t<0.18) snowflake(c,px,py,(4+R()*2.5)*u); else { c.beginPath(); c.arc(px,py,(0.7+R()*0.9)*u,0,7); c.fill(); } } }
  else if(id==='argyle'){ const dw=10*u, dh=10*u; let row=0; for(let yy=y-dh;yy<y+h+dh;yy+=dh/2,row++) for(let xx=x-dw+(row%2?dw/2:0);xx<x+w+dw;xx+=dw){ if(row%4<2){ c.beginPath(); c.moveTo(xx,yy-dh/2); c.lineTo(xx+dw/2,yy); c.lineTo(xx,yy+dh/2); c.lineTo(xx-dw/2,yy); c.closePath(); c.fill(); } }
    c.lineWidth=Math.max(1,0.7*u); c.setLineDash([1.5*u,1.5*u]); c.beginPath(); for(let i=-h;i<w+h;i+=dw){ c.moveTo(x+i,y); c.lineTo(x+i+h,y+h); c.moveTo(x+i+h,y); c.lineTo(x+i,y+h); } c.stroke(); c.setLineDash([]); }
  else if(id==='fireworks'){ const R=rng(31), n=Math.max(3,Math.round(w*h/(140*u*u))); for(let i=0;i<n;i++) burstStar(c, x+R()*w, y+R()*h, (2.5+R()*3)*u); }
  else if(id==='plaid'){ c.globalAlpha=1; c.lineWidth=2*u; c.beginPath(); for(let xx=x;xx<x+w;xx+=12*u){c.moveTo(xx,y);c.lineTo(xx,y+h);} for(let yy=y;yy<y+h;yy+=12*u){c.moveTo(x,yy);c.lineTo(x+w,yy);} c.stroke(); c.lineWidth=Math.max(1,0.8*u); c.beginPath(); for(let xx=x+6*u;xx<x+w;xx+=12*u){c.moveTo(xx,y);c.lineTo(xx,y+h);} for(let yy=y+6*u;yy<y+h;yy+=12*u){c.moveTo(x,yy);c.lineTo(x+w,yy);} c.stroke(); }
  else if(id==='fade'||id==='halftone'){
    const iw=Math.max(1,Math.round(w/sc)), ih=Math.max(1,Math.round(h/sc)), pu=u/sc;
    const t=document.createElement('canvas'); t.width=iw; t.height=ih; const tc=t.getContext('2d'); const img=tc.createImageData(iw,ih);
    for(let yy=0;yy<ih;yy++) for(let xx=0;xx<iw;xx++){ let v;
      if(id==='fade') v=xx/iw; else { const cs=6*pu, gx=(xx%cs)-cs/2, gy=(yy%cs)-cs/2, rad=cs*0.5*(0.25+0.75*(1-xx/iw)); v= Math.hypot(gx,gy)<rad?1:0; }
      const on = id==='fade' ? v*16 > BAYER[(yy%4)*4+(xx%4)]+0.5 : v>0.5;
      const k=(yy*iw+xx)*4; const col=on?0:255; img.data[k]=img.data[k+1]=img.data[k+2]=col; img.data[k+3]=on?255:0; }
    tc.putImageData(img,0,0); c.imageSmoothingEnabled=false; c.drawImage(t,x,y,iw*sc,ih*sc); c.imageSmoothingEnabled=true;
  }
  c.restore();
}

// ---- pictures ----
let loadedImage = null;
function ditherInto(c, img, dx, dy, dw, dh, fit, st, sc=1){
  const ox=dx, oy=dy; dw=Math.max(1,Math.round(dw/sc)); dh=Math.max(1,Math.round(dh/sc));
  const t=document.createElement('canvas'); t.width=dw; t.height=dh; const tc=t.getContext('2d');
  tc.fillStyle='#fff'; tc.fillRect(0,0,dw,dh);
  const ir=img.width/img.height, br=dw/dh; let w,h;
  if((fit==='cover')===(ir>br)){ h=dh; w=h*ir; } else { w=dw; h=w/ir; }
  tc.drawImage(img,(dw-w)/2,(dh-h)/2,w,h);
  const d=tc.getImageData(0,0,dw,dh), p=d.data, g=new Float32Array(dw*dh);
  const cf=(259*(st.imgContrast+255))/(255*(259-st.imgContrast));
  for(let i=0;i<dw*dh;i++){ let v=0.299*p[i*4]+0.587*p[i*4+1]+0.114*p[i*4+2]; v=cf*(v-128)+128+st.imgBright; g[i]=Math.max(0,Math.min(255,v)); }
  if(!st.imgLine){
    for(let y=0;y<dh;y++) for(let x=0;x<dw;x++){ const i=y*dw+x, o=g[i], n=o<128?0:255, e=(o-n)/8; g[i]=n;
      const add=(xx,yy)=>{ if(xx>=0&&xx<dw&&yy<dh) g[yy*dw+xx]+=e; };
      add(x+1,y); add(x+2,y); add(x-1,y+1); add(x,y+1); add(x+1,y+1); add(x,y+2); }
  }
  for(let i=0;i<dw*dh;i++){ const on=g[i]<128; p[i*4]=p[i*4+1]=p[i*4+2]=on?0:255; p[i*4+3]=255; }
  tc.putImageData(d,0,0); c.imageSmoothingEnabled=false; c.drawImage(t,ox,oy,dw*sc,dh*sc); c.imageSmoothingEnabled=true;
}

// ---- drawing the label ----
function fontStr(st, size){ return `${st.italic?'italic ':''}${st.bold?'bold ':''}${size}px "${st.font}", ${ICON_FONT}`; }
function setSpacing(c, v){ if('letterSpacing' in c) c.letterSpacing = v+'px'; }
function measure(c, st, lines, size){
  c.font=fontStr(st,size); setSpacing(c, st.letterSpacing*size/40);
  const ms=lines.map(l=>c.measureText(l||' ')); const ref=c.measureText('H');
  const widths=ms.map((m,i)=> lines[i] ? m.width : 0);
  const asc=ms.map((m,i)=> lines[i] ? m.actualBoundingBoxAscent : ref.actualBoundingBoxAscent);
  const desc=ms.map((m,i)=> lines[i] ? m.actualBoundingBoxDescent : 0);
  const lh=size*st.lineHeight, n=lines.length;
  return {widths, asc, desc, lh, maxW:Math.max(...widths,0), blockH:(n-1)*lh+asc[0]+desc[n-1]};
}
function drawIcon(c, ch, cx, cy, s){
  c.font=`700 ${s}px ${ICON_FONT}`; setSpacing(c,0); c.textAlign='left'; c.textBaseline='alphabetic';
  let m=c.measureText(ch); const bw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight, bh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
  const k=Math.max(bw,bh)>0 ? s/Math.max(bw,bh) : 1, s2=s*k;
  c.font=`700 ${s2}px ${ICON_FONT}`; m=c.measureText(ch);
  c.fillText(ch, cx-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2, cy+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
}

// renderLabel(st) gives the actual printer dots (black and white, 8 per mm)
// renderLabel(st, {mono:false, scale:n}) gives a smooth copy n times bigger for the preview
// the dots version is drawn at 4x and averaged down so edges come out cleaner
const SUPERSAMPLE=4, INK_LEVEL=140;
function labelDims(st){
  const longPx=Math.round(st.w*PX_PER_MM), shortPx=Math.round(st.h*PX_PER_MM);
  const vert = st.orient==='v' && !st.round;
  return {W: vert?shortPx:longPx, H: vert?longPx:shortPx};
}
function renderLabel(st, opt={}){
  if(opt.mono===false){
    const sc=Math.max(1,opt.scale||1), cv=drawLabel(st, sc), c=cv.getContext('2d');
    c.save(); c.globalCompositeOperation='saturation'; c.fillStyle='#808080'; c.fillRect(0,0,cv.width,cv.height); c.restore();
    if(st.invert){ c.save(); if(st.round){ c.beginPath(); c.arc(cv.width/2,cv.height/2,cv.width/2,0,7); c.clip(); } c.globalCompositeOperation='difference'; c.fillStyle='#fff'; c.fillRect(0,0,cv.width,cv.height); c.restore(); }
    return cv;
  }
  const ss=SUPERSAMPLE, big=drawLabel(st, ss), {W,H}=labelDims(st);
  const bp=big.getContext('2d').getImageData(0,0,W*ss,H*ss).data, BW=W*ss;
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const c=cv.getContext('2d');
  const d=c.createImageData(W,H), p=d.data, n=ss*ss;
  for(let y=0;y<H;y++) for(let x=0;x<W;x++){
    let sum=0;
    for(let j=0;j<ss;j++){ let k=((y*ss+j)*BW+x*ss)*4; for(let i=0;i<ss;i++,k+=4) sum+=0.299*bp[k]+0.587*bp[k+1]+0.114*bp[k+2]; }
    let on = sum/n < INK_LEVEL;
    if(st.invert){ if(st.round){ if(Math.hypot(x+0.5-W/2,y+0.5-H/2)<=W/2) on=!on; } else on=!on; }
    const k=(y*W+x)*4; p[k]=p[k+1]=p[k+2]=on?0:255; p[k+3]=255;
  }
  c.putImageData(d,0,0);
  return cv;
}
function drawLabel(st, sc){
  const dims=labelDims(st), W=dims.W*sc, H=dims.H*sc, vert = st.orient==='v' && !st.round;
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H;
  const c=cv.getContext('2d');
  c.fillStyle='#fff'; c.fillRect(0,0,W,H); c.fillStyle='#000'; c.strokeStyle='#000'; c.lineCap='round'; c.lineJoin='round';
  const u=Math.min(W,H)/96, lw=[0,1.6,2.6,3.8,5.2][st.borderWeight]*u;

  let box, round=st.round;
  if(round){ c.save(); c.beginPath(); c.arc(W/2,H/2,W/2,0,7); c.clip(); }
  const border = BORDER_BY_ID[st.border] || BORDERS[0];
  if(round){
    const D=W, tmp=document.createElement('canvas').getContext('2d');
    const inner = drawRoundBorder(tmp, ROUND_OK.has(st.border)?st.border:'solid', D, u, lw);
    const side=inner*2*0.74; box={x:(D-side)/2,y:(D-side)/2,w:side,h:side};
  } else {
    const p=border.pad(u,lw,W,H); box={x:p.l,y:p.t,w:W-p.l-p.r,h:H-p.t-p.b};
  }

  // pattern and full size picture go first
  const full = round ? {x:0,y:0,w:W,h:H} : {x:box.x-2*u,y:box.y-2*u,w:box.w+4*u,h:box.h+4*u};
  if(st.border==='none' && !round){ full.x=0; full.y=0; full.w=W; full.h=H; }
  drawPattern(c, st.pattern, full.x, full.y, full.w, full.h, u, sc);
  if(loadedImage && st.image && st.imgPos==='fill') ditherInto(c, loadedImage, full.x, full.y, full.w, full.h, 'cover', st, sc);

  // emoji and side pictures take space from the text box
  const gap=3*u, side=[];
  const iconS=Math.min(box.h,box.w*0.4)*st.iconScale;
  if(loadedImage && st.image && st.imgPos!=='fill'){ const ar=loadedImage.width/loadedImage.height; const ih=box.h, iw=Math.min(ih*ar, box.w*0.45); side.push({kind:'img', pos:st.imgPos, w:iw, h:ih}); }
  if(st.iconL) side.push({kind:'icon', pos:'left', ch:st.iconL, w:iconS, h:iconS});
  if(st.iconR) side.push({kind:'icon', pos:'right', ch:st.iconR, w:iconS, h:iconS});
  let text = st.upper ? st.text.toUpperCase() : st.text;
  let lines = text.replace(/\r/g,'').split('\n');
  if(vert && st.vText==='stack') lines = lines.flatMap((ln,i)=> (i?['']:[]).concat(Array.from(ln.replace(/\uFE0F/g,'')).map(ch=>ch===' '?'':ch)));
  else if(vert && st.vText==='words') lines = lines.flatMap(ln=>ln.trim().split(/\s+/));
  const hasText = text.trim().length>0;
  let tb={...box};
  const placed=[];
  if(hasText){
    for(const it of side.filter(s=>s.pos==='left')){ placed.push({...it, x:tb.x, y:box.y+(box.h-it.h)/2}); tb.x+=it.w+gap; tb.w-=it.w+gap; }
    for(const it of side.filter(s=>s.pos==='right').reverse()){ placed.push({...it, x:tb.x+tb.w-it.w, y:box.y+(box.h-it.h)/2}); tb.w-=it.w+gap; }
  } else if(side.length){
    const order=[...side.filter(s=>s.pos==='left'),...side.filter(s=>s.pos==='right')];
    const total=order.reduce((a,s)=>a+s.w,0)+gap*2*(order.length-1); let x=box.x+(box.w-total)/2;
    for(const it of order){ placed.push({...it, x, y:box.y+(box.h-it.h)/2}); x+=it.w+gap*2; }
  }

  let T=null;
  if(hasText && tb.w>4){
    // find the biggest size that fits, a fixed size still shrinks if it would run off the label
    let lo=3, hi=Math.max(6,tb.h*2); for(let i=0;i<18;i++){ const mid=(lo+hi)/2, m=measure(c,st,lines,mid); (m.maxW<=tb.w*0.94 && m.blockH<=tb.h) ? lo=mid : hi=mid; }
    let size = st.autoSize ? lo : Math.min(st.fontSize*u, lo);
    const m=measure(c,st,lines,size);
    const dx=st.dx*u, dy=st.dy*u;
    const y0=tb.y+(tb.h-m.blockH)/2+m.asc[0]+dy;
    const ax = st.align==='left'? tb.x : st.align==='right'? tb.x+tb.w : tb.x+tb.w/2;
    const xs = m.widths.map(wd => st.align==='left'? ax : st.align==='right'? ax-wd : ax-wd/2);
    const bx0=Math.min(...xs.map((x,i)=>m.widths[i]?x:Infinity))+dx, bx1=Math.max(...xs.map((x,i)=>x+m.widths[i]))+dx;
    T={size,m,y0,ax:ax+dx,xs:xs.map(x=>x+dx),bounds:{x:bx0,y:y0-m.asc[0],w:bx1-bx0,h:m.blockH}};
  }

  // white box behind the text so it stays readable on patterns
  const busy = st.pattern!=='none' || (loadedImage && st.image && st.imgPos==='fill');
  if(busy && st.knockout){
    c.fillStyle='#fff';
    if(T){ const b=T.bounds, p=3*u; rr(c,b.x-p,b.y-p,b.w+2*p,b.h+2*p,4*u); c.fill(); }
    for(const it of placed){ const p=2*u; rr(c,it.x-p,it.y-p,it.w+2*p,it.h+2*p,4*u); c.fill(); }
    c.fillStyle='#000';
  }

  for(const it of placed){
    if(it.kind==='icon') drawIcon(c, it.ch, it.x+it.w/2, it.y+it.h/2, it.w);
    else ditherInto(c, loadedImage, it.x, it.y, it.w, it.h, 'contain', st, sc);
  }

  if(T){
    const {size,m,y0}=T;
    c.font=fontStr(st,size); setSpacing(c, st.letterSpacing*size/40); c.textAlign='left'; c.textBaseline='alphabetic';
    if(st.effect==='reverse'){ const b=T.bounds, p=Math.max(2*u,size*0.12); rr(c,b.x-p,b.y-p,b.w+2*p,b.h+2*p,p); c.fill(); }
    lines.forEach((ln,i)=>{
      if(!ln) return; const x=T.xs[i], y=y0+i*m.lh;
      if(st.effect==='outline'){ c.lineWidth=Math.max(1.2,size/14); c.strokeText(ln,x,y); }
      else if(st.effect==='shadow'){ const o=Math.max(1.5,size/14); c.fillText(ln,x+o,y+o); c.fillStyle='#fff'; c.lineWidth=Math.max(1.2,size/18); c.strokeText(ln,x,y); c.fillText(ln,x,y); c.fillStyle='#000'; c.strokeText(ln,x,y); c.fillStyle='#fff'; c.fillText(ln,x,y); c.fillStyle='#000'; }
      else if(st.effect==='reverse'){ c.fillStyle='#fff'; c.fillText(ln,x,y); c.fillStyle='#000'; }
      else c.fillText(ln,x,y);
      if(st.underline){ const th=Math.max(1,size/14); c.fillStyle = st.effect==='reverse'?'#fff':'#000'; c.fillRect(x, y+Math.max(th,size*0.1), m.widths[i], th); c.fillStyle='#000'; }
    });
  }

  if(round){ drawRoundBorder(c, ROUND_OK.has(st.border)?st.border:'solid', W, u, lw); c.restore(); }
  else { c.setLineDash([]); border.draw(c,W,H,u,lw); }

  return cv;
}

// ---- state ----
let state = Object.assign({}, DEFAULTS);
try{ const s=JSON.parse(localStorage.getItem('ls-current')||'null'); if(s) state=Object.assign({},DEFAULTS,s); }catch(e){}
if(state.image){ const im=new Image(); im.onload=()=>{loadedImage=im; render();}; im.src=state.image; }
let emojiTarget='iconL', fontCat='All', emojiCat='Christmas', presetCat='All';

let saveT=null;
function persist(){ clearTimeout(saveT); saveT=setTimeout(()=>{ try{ localStorage.setItem('ls-current', JSON.stringify(state)); }catch(e){ try{ localStorage.setItem('ls-current', JSON.stringify({...state,image:null})); }catch(_){} } },300); }

function set(patch, opts={}){
  Object.assign(state, patch);
  persist(); render();
  if(opts.thumbs!==false && ('w' in patch||'h' in patch||'orient' in patch||'round' in patch||'font' in patch||'borderWeight' in patch)) scheduleThumbs();
  syncControls();
}

// ---- preview ----
const preview=$('#preview');
let rq=0;
function render(){
  cancelAnimationFrame(rq);
  rq=requestAnimationFrame(()=>{
    const {W,H}=labelDims(state), css=fitPreview(W,H);
    let cv;
    if(state.dots){ cv=renderLabel(state); preview.style.imageRendering='pixelated'; }
    else { const sc=Math.min(10,Math.max(1,Math.ceil(css.w*(window.devicePixelRatio||1)/W))); cv=renderLabel(state,{mono:false,scale:sc}); preview.style.imageRendering='auto'; }
    preview.width=cv.width; preview.height=cv.height;
    preview.getContext('2d').drawImage(cv,0,0);
    const wmm=state.round?14:state.w, hmm=state.round?14:state.h;
    $('#sizeText').textContent = state.round ? `14 mm round` : `${hmm} × ${wmm} mm`;
    $('#paper').classList.toggle('round', !!state.round);
  });
}
function fitPreview(W,H){
  const liner=$('.liner'), tall=H>W, desk=matchMedia('(min-width:960px)').matches, padX=desk?48:36;
  const maxW=liner.clientWidth-padX, maxH=desk ? (tall?Math.min(window.innerHeight*0.52,520)-48:Math.min(window.innerHeight*0.5,520)) : (tall?Math.min(window.innerHeight*0.36,300):Math.min(window.innerHeight*0.46,420))-36;
  const k=Math.min(maxW/W, maxH/H), w=Math.floor(W*k), h=Math.floor(H*k);
  preview.style.width=w+'px'; preview.style.height=h+'px';
  return {w,h};
}
addEventListener('resize', ()=>render());

// fonts only load when needed, redraw once one shows up
const linked=new Set();
function linkCss(spec){ if(linked.has(spec)) return; linked.add(spec); const l=document.createElement('link'); l.rel='stylesheet'; l.href=`https://fonts.googleapis.com/css2?family=${spec}&display=swap`; l.onload=()=>{ensureFonts();}; document.head.appendChild(l); }
function useFont(name){ const f=FONT_BY_NAME[name]; if(f) linkCss(f[2]); }
function injectFonts(){
  EXTRA_FONT_CSS.forEach(linkCss); useFont(state.font); useFont('Fredoka');
  PRESETS.forEach(p=>useFont(p.font)); getStyles().forEach(x=>useFont(x.style.font));
}
const fontObserver = 'IntersectionObserver' in window ? new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ useFont(e.target.dataset.font); fontObserver.unobserve(e.target); } }),{rootMargin:'200px'}) : null;
function ensureFonts(){
  if(!document.fonts) return;
  useFont(state.font);
  const sample=(state.text||'Abc')+state.iconL+state.iconR;
  Promise.all([
    document.fonts.load(fontStr(state,40), sample),
    document.fonts.load(`700 40px "Noto Emoji"`, (state.iconL+state.iconR+state.text)||'★'),
    document.fonts.load(`40px "Noto Sans Symbols 2"`, '★♥'),
  ]).then(()=>{ render(); }).catch(()=>{});
}
if(document.fonts){ document.fonts.addEventListener('loadingdone', ()=>{ render(); scheduleThumbs(); }); }

// ---- thumbnails ----
let thumbT=null;
function scheduleThumbs(){ clearTimeout(thumbT); thumbT=setTimeout(buildThumbs,120); }
function thumbInto(btn, st){
  const cv=renderLabel(st,{mono:false,scale:2}); const old=btn.querySelector('canvas'); if(old) old.replaceWith(cv); else btn.prepend(cv);
  btn.classList.toggle('vert', st.orient==='v' && !st.round);
}
function buildThumbs(){
  const base={...state, image:null, pattern:'none', orient:'h'};
  $$('#presetGrid .tile').forEach(b=>{ const p=PRESETS[b.dataset.i]; thumbInto(b, {...base, ...STYLE_DEFAULTS, ...p, text:p.text}); });
  const mine=getStyles(), sample=(state.text.trim()? state.text : 'Abc');
  $$('#myStyleGrid .tile').forEach(b=>{ const x=mine[b.dataset.mys]; if(x) thumbInto(b, {...base, ...STYLE_DEFAULTS, ...x.style, text:sample}); });
  $$('#borderGrid .tile').forEach(b=>{ thumbInto(b, {...base, border:b.dataset.id, text:'Abc', iconL:'', iconR:'', effect:'fill', invert:false}); });
  $$('#patternGrid .tile').forEach(b=>{ thumbInto(b, {...base, w:24, h:12, round:false, orient:'h', pattern:b.dataset.id, border:'none', text:'', iconL:'', iconR:'', invert:false}); });
}

// ---- building the tabs ----
function applyStyle(style, name, presetText){
  const patch={...STYLE_DEFAULTS, ...style}; delete patch.name; delete patch.cat; delete patch.text;
  const keep = state.keepMine!==false;
  if(keep && state.iconsTouched){ patch.iconL=state.iconL; patch.iconR=state.iconR; }
  const untouched = !state.textTouched || !state.text.trim();
  if(presetText && (!state.text.trim() || (untouched && (!keep || state.text===DEFAULTS.text)))) patch.text=presetText;
  set(patch); ensureFonts(); toast(`Style: ${name}`);
}
function buildPresets(){
  const cats=['All',...new Set(PRESETS.map(p=>p.cat))];
  $('#presetCats').innerHTML=cats.map(c=>`<button class="chip${c===presetCat?' sel':''}" data-pcat="${c}">${c}</button>`).join('');
  const g=$('#presetGrid'); g.innerHTML='';
  PRESETS.forEach((p,i)=>{ if(presetCat!=='All' && p.cat!==presetCat) return; const b=document.createElement('button'); b.className='tile'; b.dataset.i=i; b.innerHTML=`<span>${p.name}</span>`;
    b.onclick=()=>applyStyle(p, p.name, p.text); g.appendChild(b); });
  scheduleThumbs();
}
// ---- my styles ----
const STYLE_KEYS=Object.keys(STYLE_DEFAULTS);
function getStyles(){ try{ return JSON.parse(localStorage.getItem('ls-styles')||'[]'); }catch(e){ return []; } }
function putStyles(list){ try{ localStorage.setItem('ls-styles', JSON.stringify(list)); return true; }catch(e){ return false; } }
function saveStyle(){
  const name=($('#styleName').value||'').trim().slice(0,30) || `Style ${getStyles().length+1}`;
  const style={}; STYLE_KEYS.forEach(k=>style[k]=state[k]);
  const list=getStyles(); list.unshift({name, style});
  if(!putStyles(list)){ toast('Could not save, browser storage is full'); return; }
  $('#styleName').value=''; buildMyStyles(); toast(`Saved style “${name}”`);
}
function buildMyStyles(){
  const list=getStyles(), g=$('#myStyleGrid');
  if(!list.length){ g.innerHTML='<p class="hint" style="grid-column:1/-1">Make a look you like, give it a name and tap Save style. It shows up here.</p>'; return; }
  g.innerHTML=list.map((x,i)=>`<div class="tile" role="button" tabindex="0" data-mys="${i}"><span>${esc(x.name)}</span><button class="del" data-mydel="${i}" aria-label="Delete style">×</button></div>`).join('');
  scheduleThumbs();
}
function buildBorders(){
  const g=$('#borderGrid'); g.innerHTML='';
  BORDERS.forEach(bd=>{ const b=document.createElement('button'); b.className='tile'; b.dataset.id=bd.id; b.innerHTML=`<span>${bd.name}</span>`; b.onclick=()=>set({border:bd.id}); g.appendChild(b); });
}
function buildPatterns(){
  const g=$('#patternGrid'); g.innerHTML='';
  PATTERNS.forEach(pt=>{ const b=document.createElement('button'); b.className='tile'; b.dataset.id=pt.id; b.innerHTML=`<span>${pt.name}</span>`; b.onclick=()=>set({pattern:pt.id}); g.appendChild(b); });
}
function buildFonts(){
  const cats=['All',...new Set(FONTS.map(f=>f[1]))];
  $('#fontCats').innerHTML=cats.map(c=>`<button class="chip${c===fontCat?' sel':''}" data-cat="${c}">${c}</button>`).join('');
  const q=($('#fontSearch').value||'').toLowerCase();
  const list=FONTS.filter(f=>(fontCat==='All'||f[1]===fontCat) && f[0].toLowerCase().includes(q));
  const sample=(state.text.split('\n')[0]||'Label').slice(0,18);
  $('#fontGrid').innerHTML=list.map(f=>`<button class="font${f[0]===state.font?' sel':''}" data-font="${f[0]}"><b style="font-family:'${f[0]}'">${esc(sample)}</b><small>${f[0]}</small></button>`).join('');
  $$('#fontGrid .font').forEach(b=> fontObserver ? fontObserver.observe(b) : useFont(b.dataset.font));
}
function esc(s){ return s.replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch])); }
function buildEmoji(){
  $('#emojiCats').innerHTML=Object.keys(EMOJI).map(c=>`<button class="chip${c===emojiCat?' sel':''}" data-ecat="${c}">${c}</button>`).join('');
  $('#emojiGrid').innerHTML=EMOJI[emojiCat].split(' ').map(e=>`<button class="emo" data-emo="${e}">${e}</button>`).join('');
}
function buildSizes(){
  $('#sizeChips').innerHTML=SIZES.map((s,i)=>`<button class="chip" data-size="${i}">${s.label}</button>`).join('');
}
function buildDates(){
  const d=new Date(), mo=d.toLocaleString('en-US',{month:'short'});
  const opts=[`${mo} ${d.getDate()}, ${d.getFullYear()}`, `${d.getMonth()+1}/${d.getDate()}/${String(d.getFullYear()).slice(2)}`, d.toISOString().slice(0,10)];
  $('#dateBtns').innerHTML='<span style="font-size:13px;color:var(--muted)">Add date:</span>'+opts.map(o=>`<button class="btn small" data-date="${o}">${o}</button>`).join('');
}

// ---- controls ----
function syncControls(){
  if(document.activeElement!==$('#text')) $('#text').value=state.text;
  $$('[data-bind]').forEach(el=>{ const k=el.dataset.bind; if(el.type==='checkbox') el.checked=!!state[k]; else if(document.activeElement!==el) el.value=state[k]; });
  $$('[data-out]').forEach(o=>{ const k=o.dataset.out, v=state[k]; o.textContent = k==='iconScale'||k==='lineHeight' ? Number(v).toFixed(2) : v; });
  $$('[data-toggle]').forEach(b=>b.setAttribute('aria-pressed', !!state[b.dataset.toggle]));
  $$('[data-set]').forEach(g=>{ const k=g.dataset.set; g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.v===state[k])); });
  $$('[data-orient]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.orient===state.orient));
  $('[data-bind="fontSize"]').disabled=state.autoSize;
  $$('#borderGrid .tile').forEach(b=>b.classList.toggle('sel', b.dataset.id===state.border));
  $$('#patternGrid .tile').forEach(b=>b.classList.toggle('sel', b.dataset.id===state.pattern));
  $$('#fontGrid .font').forEach(b=>b.classList.toggle('sel', b.dataset.font===state.font));
  $$('#sizeChips .chip').forEach(b=>{ const s=SIZES[b.dataset.size]; b.classList.toggle('sel', !!s.round===!!state.round && (s.round || (s.w===state.w && s.h===state.h))); });
  $('#customW').value=state.w; $('#customH').value=state.h;
  $('#slotL').textContent=state.iconL; $('#slotR').textContent=state.iconR;
  $$('.slot').forEach(s=>s.classList.toggle('sel', s.dataset.slot===emojiTarget));
  $('#imgOpts').hidden=!state.image; $('#imgRemove').hidden=!state.image;
  $('#copies').textContent=state.copies+'×';
  $$('[data-orient]').forEach(b=>b.disabled=!!state.round);
  $('#dotsBtn').setAttribute('aria-pressed', !!state.dots);
  $('#vTextRow').hidden = state.orient!=='v' || state.round;
}

function wire(){
  $$('[data-tab]').forEach(b=>b.onclick=()=>{ $$('[data-tab]').forEach(x=>x.setAttribute('aria-selected', x===b)); $$('.panel').forEach(p=>p.classList.toggle('show', p.id==='p-'+b.dataset.tab)); if(b.dataset.tab==='fonts') buildFonts(); });
  $('#text').addEventListener('input', e=>{ set({text:e.target.value, textTouched:true}, {thumbs:false}); ensureFonts(); });
  $$('[data-bind]').forEach(el=>el.addEventListener(el.type==='checkbox'?'change':'input', ()=>{ const k=el.dataset.bind; set({[k]: el.type==='checkbox'?el.checked:Number(el.value)}); }));
  $$('[data-toggle]').forEach(b=>b.onclick=()=>{ set({[b.dataset.toggle]:!state[b.dataset.toggle]}); ensureFonts(); });
  $$('[data-set]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>set({[g.dataset.set]:b.dataset.v})));
  $$('[data-orient]').forEach(b=>b.onclick=()=>set({orient:b.dataset.orient}));
  $('#resetPos').onclick=()=>set({dx:0,dy:0});
  $('#dotsBtn').onclick=()=>{ set({dots:!state.dots},{thumbs:false}); toast(state.dots?'Showing the printer’s real dots (8 per mm). At actual size they look sharp.':'Smooth view'); };
  $('#fontCats').onclick=e=>{ const c=e.target.closest('[data-cat]'); if(c){ fontCat=c.dataset.cat; buildFonts(); } };
  $('#fontSearch').oninput=buildFonts;
  $('#fontGrid').onclick=e=>{ const f=e.target.closest('[data-font]'); if(f){ set({font:f.dataset.font}); ensureFonts(); } };
  $('#emojiCats').onclick=e=>{ const c=e.target.closest('[data-ecat]'); if(c){ emojiCat=c.dataset.ecat; buildEmoji(); } };
  $$('.slot').forEach(s=>s.onclick=e=>{ if(e.target.closest('.x')) return; emojiTarget=s.dataset.slot; syncControls(); });
  $$('[data-clear]').forEach(x=>x.onclick=()=>set({[x.dataset.clear]:'', iconsTouched:true}));
  $('#emojiGrid').onclick=e=>{ const b=e.target.closest('[data-emo]'); if(!b) return; const ch=b.dataset.emo;
    if(emojiTarget==='text'){ const ta=$('#text'), s=ta.selectionStart??state.text.length, en=ta.selectionEnd??s; const t=state.text.slice(0,s)+ch+state.text.slice(en); set({text:t, textTouched:true}); }
    else set({[emojiTarget]:ch, iconsTouched:true});
    ensureFonts(); };
  $('#sizeChips').onclick=e=>{ const c=e.target.closest('[data-size]'); if(!c) return; const s=SIZES[c.dataset.size]; set(s.round?{round:true,w:14,h:14}:{round:false,w:s.w,h:s.h}); };
  $('#customW').onchange=e=>{ const v=Math.max(10,Math.min(120,Math.round(+e.target.value||40))); set({w:v, round:false}); };
  $('#customH').onchange=e=>{ const v=Math.max(6,Math.min(15,Math.round(+e.target.value||12))); set({h:v, round:false}); };
  $('#dateBtns').onclick=e=>{ const b=e.target.closest('[data-date]'); if(!b) return; const t=state.text.trim()? state.text+'\n'+b.dataset.date : b.dataset.date; set({text:t, textTouched:true}); };
  $('#imgInput').onchange=e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader(); rd.onload=()=>{ shrinkImage(rd.result, url=>{ const im=new Image(); im.onload=()=>{ loadedImage=im; set({image:url}); }; im.src=url; }); }; rd.readAsDataURL(f); e.target.value=''; };
  $('#imgRemove').onclick=()=>{ loadedImage=null; set({image:null}); };
  $('#cMinus').onclick=()=>set({copies:Math.max(1,state.copies-1)},{thumbs:false});
  $('#cPlus').onclick=()=>set({copies:Math.min(20,state.copies+1)},{thumbs:false});
  $('#connBtn').onclick=()=> bt.char ? disconnect() : (bt.manual=false, ensureConnected());
  $('#connBtn2').onclick=()=> bt.char ? disconnect() : (bt.manual=false, ensureConnected());
  $('#connAll').onclick=()=>connect(true);
  $('#printBtn').onclick=printNow;
  $('#saveBtn').onclick=saveDesign;
  $('#saveStyleBtn').onclick=saveStyle;
  $('#presetCats').onclick=e=>{ const c=e.target.closest('[data-pcat]'); if(c){ presetCat=c.dataset.pcat; buildPresets(); } };
  $('#myStyleGrid').onclick=e=>{ const d=e.target.closest('[data-mydel]'); if(d){ const L=getStyles(); L.splice(+d.dataset.mydel,1); putStyles(L); buildMyStyles(); return; }
    const t=e.target.closest('[data-mys]'); if(t){ const x=getStyles()[+t.dataset.mys]; if(x){ useFont(x.style.font); applyStyle(x.style, x.name); } } };
  $('#backupCopy').onclick=async()=>{ const code=btoa(unescape(encodeURIComponent(JSON.stringify({v:1, styles:getStyles(), labels:getSaved()}))));
    try{ await navigator.clipboard.writeText(code); toast('Backup code copied. Paste it into Restore on the other browser.', 3500); }
    catch(e){ $('#backupBox').hidden=false; $('#backupText').value=code; $('#backupText').select(); toast('Copy the code from the box', 3000); } };
  $('#backupShow').onclick=()=>{ const b=$('#backupBox'); b.hidden=!b.hidden; if(!b.hidden){ $('#backupText').value=''; $('#backupText').focus(); } };
  $('#backupRestore').onclick=()=>{ try{ const d=JSON.parse(decodeURIComponent(escape(atob($('#backupText').value.trim()))));
      const st=[...(d.styles||[]), ...getStyles()], lb=[...(d.labels||[]), ...getSaved()];
      putStyles(st); if(!putSaved(lb)) putSaved(lb.map(x=>({...x, state:{...x.state, image:null}})));
      buildMyStyles(); buildSaved(); $('#backupBox').hidden=true; toast(`Restored ${(d.styles||[]).length} styles and ${(d.labels||[]).length} labels`); }
    catch(e){ toast('That code didn’t work. Copy it again and paste the whole thing.', 3500); } };
}

function shrinkImage(url, cb){
  const im=new Image(); im.onload=()=>{ const max=600, k=Math.min(1,max/Math.max(im.width,im.height)); const c=document.createElement('canvas'); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); cb(c.toDataURL('image/jpeg',0.85)); }; im.src=url;
}

// ---- saved labels ----
function getSaved(){ try{ return JSON.parse(localStorage.getItem('ls-saved')||'[]'); }catch(e){ return []; } }
function putSaved(list){ try{ localStorage.setItem('ls-saved', JSON.stringify(list)); return true; }catch(e){ return false; } }
function saveDesign(){
  const name=($('#saveName').value||state.text.split('\n')[0]||'Label').trim().slice(0,40);
  const thumb=renderLabel(state).toDataURL();
  const list=getSaved(); list.unshift({name, thumb, state:{...state}});
  if(!putSaved(list)){ list[0].state.image=null; if(!putSaved(list)){ toast('Could not save, browser storage is full'); return; } toast('Saved (without the picture, storage is tight)'); }
  else toast('Saved');
  $('#saveName').value=''; buildSaved();
}
function buildSaved(){
  const list=getSaved(), el=$('#savedList');
  if(!list.length){ el.innerHTML='<p class="hint">Saved labels show up here.</p>'; return; }
  el.innerHTML=list.map((d,i)=>`<div class="it"><img src="${d.thumb}" alt=""><div>${esc(d.name)}</div><button class="btn small" data-load="${i}">Open</button><button class="btn small danger" data-del="${i}">✕</button></div>`).join('');
  el.onclick=e=>{ const l=e.target.closest('[data-load]'), d=e.target.closest('[data-del]');
    if(l){ const s=getSaved()[+l.dataset.load].state; loadedImage=null; state=Object.assign({},DEFAULTS,s); if(state.image){ const im=new Image(); im.onload=()=>{loadedImage=im; render();}; im.src=state.image; } persist(); render(); syncControls(); scheduleThumbs(); ensureFonts(); toast('Opened'); }
    if(d){ const L=getSaved(); L.splice(+d.dataset.del,1); putSaved(L); buildSaved(); } };
}

// ---- toast ----
let toastT=null;
function toast(msg, ms=2200){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); t.style.pointerEvents='none'; clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'), ms); }
function toastAction(msg, label, fn, ms=9000){ const t=$('#toast'); t.innerHTML=''; const sp=document.createElement('div'); sp.textContent=msg; const b=document.createElement('button'); b.className='btn small'; b.textContent=label; b.style.marginTop='8px';
  b.onclick=()=>{ t.classList.remove('show'); fn(); }; t.append(sp,b); t.style.pointerEvents='auto'; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'), ms); }

// ---- connection log ----
// saved in localStorage so it survives a reload, handy for figuring out disconnects
const APP_VERSION='2026-12-05f';
function logGet(){ try{ return JSON.parse(localStorage.getItem('ls-btlog')||'[]'); }catch(e){ return []; } }
function logBt(msg){
  const now=new Date(), t=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
  const L=logGet(); L.push(`${t}  ${msg}`); while(L.length>80) L.shift();
  try{ localStorage.setItem('ls-btlog', JSON.stringify(L)); }catch(e){}
  const el=document.getElementById('btLog'); if(el){ el.textContent=L.join('\n'); el.scrollTop=el.scrollHeight; }
}
function browserName(){ const u=navigator.userAgent; return /Bluefy/i.test(u)?'Bluefy': /Edg\//.test(u)?'Edge': /Chrome\//.test(u)?'Chrome': /Safari\//.test(u)?'Safari':'browser'; }

// ---- bluetooth printing (D30) ----
const bt={device:null, char:null, server:null, manual:false, busy:null};
const SERVICES=[0xff00, 0xffe0, 0xae30];
function setConn(on, name, sleeping){
  $('#connBtn').classList.toggle('on', on);
  $('#connText').innerHTML = on ? esc(name||'Connected') : sleeping ? 'Reconnect' : 'Connect<span class="long"> printer</span>';
  $('#connBtn2').textContent = on ? 'Disconnect' : sleeping ? 'Reconnect printer' : 'Connect printer';
}
function btProblem(){
  if(window.self!==window.top) return 'Printing is off in this preview. Open the page from its own web address (like your GitHub Pages link) to print.';
  if(!window.isSecureContext) return 'Bluetooth needs a secure https:// address.';
  if(!navigator.bluetooth) return /iPhone|iPad/.test(navigator.userAgent) ? 'Safari and Chrome on iPhone can’t use Bluetooth. Open this page in the free Bluefy browser.' : 'This browser can’t use Bluetooth. Try Chrome or Edge.';
  return null;
}
function withTimeout(p, ms){ return Promise.race([p, new Promise((_,rej)=>setTimeout(()=>rej(new Error('Printer took too long to answer')), ms))]); }
// the D30 drops the connection when it sits idle, so ask for battery every 45s to keep it awake
const KEEPALIVE_MS=45000;
async function keepAlive(){
  if(!bt.char || printing || !bt.device || !bt.device.gatt.connected) return;
  try{ await write([0x1f,0x11,0x08]); }catch(e){ logBt('Keep-alive failed, reconnecting'); bt.char=null; openGatt(bt.device, true).catch(()=>{}); }
}
setInterval(keepAlive, KEEPALIVE_MS);
function onDrop(){
  bt.char=null; bt.server=null;
  logBt(bt.manual ? 'Disconnected (you tapped Disconnect)' : 'Printer link dropped');
  setConn(false, null, !!bt.device && !bt.manual);
  if(bt.device && !bt.manual && !printing){ setTimeout(()=>{ if(!bt.char && !bt.manual) openGatt(bt.device, true).catch(()=>{}); }, 1500); }
}
// reconnects to a printer that was already picked, so the picker doesn't pop up again
async function openGatt(dev, quiet){
  if(bt.busy) return bt.busy;
  bt.busy=(async()=>{
    let lastErr;
    const waits=[0,500,1000,1500,2500,4000];
    for(let attempt=0; attempt<waits.length; attempt++){
      await sleep(waits[attempt]);
      try{
        if(attempt>0 && dev.gatt.connected){ try{ dev.gatt.disconnect(); }catch(e){} await sleep(300); }
        const server = dev.gatt.connected ? dev.gatt : await withTimeout(dev.gatt.connect(), 8000);
        let svc=null;
        for(const s of SERVICES){ try{ svc=await server.getPrimaryService(s); break; }catch(e){} }
        if(!svc) throw new Error('That device doesn’t look like a Phomemo printer.');
        const ch=await svc.getCharacteristic(0xff02);
        try{ const nc=await svc.getCharacteristic(0xff03); await nc.startNotifications(); }catch(e){}
        if(bt.device!==dev){ dev.addEventListener('gattserverdisconnected', onDrop); }
        bt.device=dev; bt.server=server; bt.char=ch; bt.manual=false;
        try{ localStorage.setItem('ls-printer', dev.id); }catch(e){}
        setConn(true, dev.name);
        logBt(attempt ? `Reconnected to ${dev.name||'printer'} (try ${attempt+1})` : `Connected to ${dev.name||'printer'}`);
        if(!quiet) toast(`Connected to ${dev.name||'printer'}`);
        return true;
      }catch(e){ lastErr=e; logBt(`Reconnect try ${attempt+1} failed: ${e && e.message || e}`); }
    }
    throw lastErr;
  })();
  try{ return await bt.busy; } finally{ bt.busy=null; }
}
// newer chrome remembers printers you've picked before, even after a reload
async function knownPrinter(){
  if(!navigator.bluetooth || !navigator.bluetooth.getDevices) return null;
  try{
    const list=await navigator.bluetooth.getDevices(); let id=null; try{ id=localStorage.getItem('ls-printer'); }catch(e){}
    return list.find(d=>d.id===id) || list.find(d=>/^(D\d|Q\d|Phomemo)/i.test(d.name||'')) || null;
  }catch(e){ return null; }
}
async function ensureConnected(){
  if(bt.char && bt.device && bt.device.gatt.connected) return true;
  const problem=btProblem(); if(problem){ toast(problem, 5000); return false; }
  const dev = bt.device || await knownPrinter();
  if(!bt.device && dev) logBt(`Found remembered printer ${dev.name||''} after page load`);
  if(dev){
    $('#printText').textContent='Reconnecting…';
    try{ await openGatt(dev, true); return true; }
    catch(e){
      toastAction('Can’t reach the printer right now. Press its power button once to wake it, then tap Print again.', 'Choose printer', ()=>connect(false));
      return false;
    }
    finally{ $('#printText').textContent='Print'; }
  }
  return connect(false);
}
async function connect(showAll){
  const problem=btProblem(); if(problem){ toast(problem, 5000); return false; }
  logBt(bt.device ? 'Opened printer picker' : 'Opened printer picker (page had no remembered printer)');
  try{
    const opts = showAll ? {acceptAllDevices:true, optionalServices:SERVICES}
      : {filters:[{namePrefix:'D'},{namePrefix:'Q'},{namePrefix:'Phomemo'}], optionalServices:SERVICES};
    const dev=await navigator.bluetooth.requestDevice(opts);
    toast('Connecting…');
    await openGatt(dev, false);
    return true;
  }catch(e){
    if(e && e.name==='NotFoundError') return false;
    toast(e && e.name==='SecurityError' ? btProblem()||'Bluetooth was blocked here.' : (e.message||'Could not connect'), 5000);
    return false;
  }
}
function disconnect(){ bt.manual=true; try{ bt.device&&bt.device.gatt.disconnect(); }catch(e){} bt.char=null; setConn(false); }
async function write(bytes){
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if(bt.char.properties.writeWithoutResponse) await bt.char.writeValueWithoutResponse(b);
  else await bt.char.writeValue(b);
}

// the D30 prints with the short side across the head, so horizontal labels get rotated first
function toRaster(st){
  const art=renderLabel(st);
  const needsTurn = art.width > art.height || st.round;
  const W = needsTurn ? art.height : art.width, H = needsTurn ? art.width : art.height;
  const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  x.imageSmoothingEnabled=false; x.fillStyle='#fff'; x.fillRect(0,0,W,H);
  x.save();
  if(needsTurn){ x.translate(W,0); x.rotate(Math.PI/2); }
  if(st.flip){ x.translate(art.width,art.height); x.rotate(Math.PI); }
  x.drawImage(art,0,0); x.restore();
  const px=x.getImageData(0,0,W,H).data, wb=Math.ceil(W/8), out=new Uint8Array(wb*H);
  for(let y=0;y<H;y++) for(let xx=0;xx<W;xx++){ if(px[(y*W+xx)*4]<128) out[y*wb+(xx>>3)] |= 0x80>>(xx&7); }
  return {data:out, widthBytes:wb, rows:H};
}
async function sendJob(r, st, onProgress){
  let data=r.data, rows=r.rows;
  if(st.continuous){ const pad=56+32; const d=new Uint8Array(data.length+pad*r.widthBytes); d.set(data); data=d; rows+=pad; }
  const heat=[40,60,80,100,120,140,160,200][Math.max(0,Math.min(7,st.density-1))];
  await write([0x1b,0x37,7,heat,2]); await sleep(30);
  await write([0x1f,0x11, st.continuous?0x0b:0x0a]); await sleep(30);
  await write([0x1b,0x40,0x1d,0x76,0x30,0x00, r.widthBytes&255, r.widthBytes>>8, rows&255, rows>>8]);
  for(let i=0;i<data.length;i+=128){ await write(data.slice(i,i+128)); await sleep(20); onProgress&&onProgress((i+128)/data.length); }
  await sleep(100);
  await write([0x1b,0x64,0x00]);
}
let printing=false;
async function printNow(){
  if(printing) return;
  if(!(await ensureConnected())) return;
  printing=true; const btn=$('#printBtn'), txt=$('#printText'); btn.disabled=true;
  try{
    const r=toRaster(state);
    for(let n=1;n<=state.copies;n++){
      const progress=p=>{ txt.textContent = state.copies>1 ? `Printing ${n}/${state.copies}…` : `Printing ${Math.min(100,Math.round(p*100))}%`; };
      try{ await sendJob(r, state, progress); }
      catch(e){
        logBt('Link dropped mid-print, resending');
        // dropped mid print, reconnect and send it again
        txt.textContent='Reconnecting…'; bt.char=null;
        await openGatt(bt.device, true); await sleep(300);
        await sendJob(r, state, progress);
      }
      if(n<state.copies) await sleep(1200);
    }
    toast(state.copies>1?`Printed ${state.copies} labels`:'Printed!');
    logBt(`Printed ${state.copies} label${state.copies>1?'s':''}`);
  }catch(e){ toast('Print failed: '+(e.message||e), 5000); logBt('Print failed: '+(e.message||e)); }
  finally{ printing=false; btn.disabled=false; txt.textContent='Print'; }
}

// ---- themes ----
const THEMES=[
  {id:'contrast', name:'High contrast', bg:'#000000', ac:'#7dffb6'},
  {id:'mint', name:'Midnight Mint', bg:'#0d1311', ac:'#46d3a0'},
  {id:'charcoal', name:'Charcoal', bg:'#111113', ac:'#5ab0ff'},
  {id:'navy', name:'Navy', bg:'#0a1120', ac:'#7cb4ff'},
  {id:'plum', name:'Plum', bg:'#120e19', ac:'#c09cff'},
  {id:'light', name:'Light', bg:'#f4f8f6', ac:'#1f8a6a'},
];
const PALETTE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7.2" r="1.2" fill="currentColor"/><circle cx="15" cy="7.2" r="1.2" fill="currentColor"/></svg>';
function currentTheme(){ return document.documentElement.dataset.theme || 'mint'; }
function setTheme(id){ const root=document.documentElement; if(id==='mint') delete root.dataset.theme; else root.dataset.theme=id; try{ localStorage.setItem('ls-theme', id); }catch(e){} paintTheme(); }
function paintTheme(){
  const cur=currentTheme(), t=THEMES.find(x=>x.id===cur)||THEMES[0];
  $('#themeBtn').innerHTML=PALETTE; $('meta[name=theme-color]').content=t.bg;
  $('#themeMenu').innerHTML=THEMES.map(x=>`<button role="menuitemradio" aria-checked="${x.id===cur}" data-theme-id="${x.id}"><span class="sw" style="background:linear-gradient(135deg,${x.bg} 55%,${x.ac} 55%)"></span>${x.name}<span class="ck">✓</span></button>`).join('');
}
$('#themeBtn').onclick=e=>{ e.stopPropagation(); const m=$('#themeMenu'); m.hidden=!m.hidden; };
$('#themeMenu').onclick=e=>{ const b=e.target.closest('[data-theme-id]'); if(b){ setTheme(b.dataset.themeId); } };
document.addEventListener('click', e=>{ if(!e.target.closest('#themeMenu') && !e.target.closest('#themeBtn')) $('#themeMenu').hidden=true; });
paintTheme();

// ---- start ----
$('#appVer').textContent='· version '+APP_VERSION;
logBt(`Page loaded (${browserName()}, version ${APP_VERSION}${navigator.bluetooth&&navigator.bluetooth.getDevices?'':', no remembered-device support'})`);
document.addEventListener('visibilitychange', ()=>{ if(bt.device) logBt(document.hidden?'Page went to background':'Page came back'); });
$('#btLogCopy').onclick=async()=>{ try{ await navigator.clipboard.writeText(logGet().join('\n')); toast('Log copied'); }catch(e){ toast('Select the log text and copy it'); } };
$('#btLogClear').onclick=()=>{ try{ localStorage.removeItem('ls-btlog'); }catch(e){} $('#btLog').textContent=''; };
const note=btProblem(); if(note) $('#btNote').textContent = note + ' You can still design and save labels here.';
buildPresets(); buildMyStyles(); buildBorders(); buildPatterns(); buildEmoji(); buildSizes(); buildDates(); buildSaved();
wire(); syncControls(); render(); scheduleThumbs(); injectFonts(); ensureFonts();
window.LabelStudio={renderLabel, toRaster, keepAlive, get state(){return state;}, set};
