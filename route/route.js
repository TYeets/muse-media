// The road to 5,000 points: one list, used by the posters (poster.html) and the web page (web/index.html).
// ROUTES.fast = Regular, ROUTES.mid = Veteran and Group, ROUTES.slow = Seasonal and Extreme. Each is a list of parts, and a part is a list of stops.
// A stop is [title, rows, tip, [fixed seconds, seconds of XP grinding at 1x, the same but with an XP tome running]].
// The times are for planning only (check.ps1 prints them). Players never see them.
// A step is [[league task ids], "text"]; a plain string is a "go here" line. {xp/each word} becomes "about N word" at the
// player's XP rate on the web page, and is dropped on the posters. check.ps1 checks ids, tiers and totals.
const M=[1200,479,935,1112,740,741,742,1046,1047,526,527,528,1199,588,587,206,201,477,478,734,834,544,1372,542,543,820,821,818,934,410,261,1308,1286,1288,1023,1021,396,1002,958,1195,1234,1240,1052,853,1144,1146,64,178,63,885,886,925,605,714,725,692,825,815,765,766,761,80,81,82,83,84,767,397,413,416,418,420,47,48,100,101,102,103,21,19,205,602,603,601,604,207,208,209,216,210,203,204,72,870,299,163,1193,1093,763,1128,764,1113,760,398,772,1022,267,1376,270,1253,855,1044,1009,65,66,1396,1172,265,278,6,586,776,777,778,266,722,1181,782,5,466,7,476,467,452,451,89,90,91,202,263,271,272,279,762,854,884,920,921,1003,1050,1145,1349];
const H=[592,224,769,85,768,1173,86,1159,770,771,221,223,225,612,779,780,833];
const X=[87,88,1386,1443,133];
const pts=a=>a.reduce((s,i)=>s+(X.includes(i)?200:H.includes(i)?80:M.includes(i)?30:10),0);
const HOME=["Free points at home",[
 "Do these before you go anywhere",
 [[444],"Open League Tasks (the orb by your minimap)"],
 [[1420],"Take your first Oath. It's free"],
 [[1421],"Turn your sapling orb into a weapon and wield it"],
 [[1423],"Open the Battle Pass (same orb). Claim the free level 1 reward"],
 [[1424],"Look up any monster in the Drop Viewer"],
 [[1444],"Open your profile and wear a title"],
 [[732],"Turn your run off, then back on"],
 [[1],"Type ::vote, then claim your day 1 reward. It's a free XP tome"],
 [[692],"Swap your noted tuna at the bank and eat one"],
 [[824],"Go in the house portal. You already own a house"],
 [[825],"In your house, turn on building mode and build a parlour (1,000 coins)"],
 "Type ::guide and claim your guide book rewards: 100 sharks and some tomes of experience"],
 "Don't read your tomes yet. Each one gives 50% more XP for 15 minutes, so save them for the big training stops.",[330,0]];
const TOUR=["The teleport tour",[
 "Points just for showing up. Open your Teleports menu",
 [[1422,605],"Cities: Kourend"],
 [[727],"Cities: Neitiznot. Open the bank"],
 [[729],"Cities: Nardah. Open the bank"],
 [[730],"Cities: Lletya. Open the bank"],
 [[1189],"Cities: Land's End. Open the bank"],
 [[717],"Cities: Mos Le'Harmless"],
 [[1170],"Cities: Piscatoris. Find Arnold, just north. Pick \"Nothing, I just came to chat\""],
 [[728],"Misc: Lunar Isle. Open the bank"],
 [[847],"Misc: Waterbirth Island. Pick up the snape grass to the north"],
 [[716],"Skilling: Farming: Harmony Island"],
 [[715,448],"Skilling: Agility: Gnome Course. Run one lap"],
 [[1171],"Use the spirit tree next to the course. Travel to the Tree Gnome Village"],
 [[1190],"Bosses: Chambers of Xeric. Open the bank"],
 [[949],"Minigames: Party Room. Put any item in the chest"],
 [[714],"Dungeons: Brimhaven Dungeon"],
 [[713],"Dungeons: Taverley Dungeon"],
 [[1322],"Wilderness: Ferox Enclave. It's safe inside"],
 [[852],"Go in The Old Nite, the pub there. Order the 2-coin beer"],
 [[731],"Wilderness: Mage Bank. Open the bank. It's safe inside too"],
 "Bank your stuff, then pop in and out of these two",
 [[1008],"Dungeons: Kalphite Hive"],
 [[725],"Skilling: Runecrafting: Abyss"],
 [[600],"Cast Home Teleport from your spellbook"],
 [[1426],"Click Tasks completed in League Tasks. Claim your free rewards"]],
 "Monsters attack you in the Kalphite Hive and the Abyss. Teleport out right away. Hardcore Ironmen: skip them.",[540,0]];
// The start of "Learn the basics" is the same for everyone. Slow modes get the 28 pouches for free on the way to level 10.
const basics=(pouches,anchovies,time)=>["Learn the basics",[
 "From your bank: shears, knife, tinderbox. Then Cities: Lumbridge. Buy a pot at the general store (1 coin)",
 [[758,77],"Pickpocket a man or woman"],
 ...pouches,
 [[78,79],"Keep going until level 10 Thieving{1154/8 pickpockets}"],
 [[57],"Kill a rat"],
 [[56],"Kill a frog, in the swamp to the south-west"],
 "Training: Chickens",
 [[54],"Kill a chicken"],
 [[18],"Bury 6 bones. Keep 1 more for later"],
 [[3],"Drop your axe and try to chop a tree. Pick it back up"],
 [[2],"Chop some logs. Get about 5"],
 [[464],"Burn one of them"],
 [[474],"Use your knife on one to make arrow shafts"],
 "Shear a sheep in the field to the west. Then go north-west to the windmill",
 [[821],"Pick wheat, put it in the hopper at the top of the windmill, then fill your pot at the bottom"],
 "Go home",
 [[822],"Spin the wool at the spinning wheel"],
 [[823],"Have the sawmill operator make a plank"],
 anchovies?[[539,541],"Net shrimps, then anchovies at level 15 Fishing{2411/10 shrimps}"]:[[539],"Net about 10 shrimps"],
 [[554,815],"Cook shrimps on the range. Get 5 in a row without burning"],
 [[813],"Burn some food. It will happen on its own!"]],"Check ::guide now and then. It gives you more tomes and sharks as you go.",time];
const POUCHES=[[772],"Let 28 coin pouches pile up, then open them all at once"];
const fortis=later=>["A walk around Fortis",[
 "Buy a ring of dueling at the Melee Store (770 coins)",
 [[886],"Rub it and pick Fortis Colosseum"],
 [[923],"Go inside and talk to a gladiator"],
 "Bring your bones, shears, a bucket and coins. Cities: Civitas illa Fortis",
 [[885],"You get this one for teleporting in"],
 [[691],"Buy an onion from Cobado in the market and eat it"],
 [[200],"Buy an iron dagger at the blacksmith (35) and wield it"],
 ...later,
 [[406],"Buy a moon-lite and a stew at The Flaming Arrow. Drink the moon-lite"],
 [[386],"Pet Xolo the dog, near the temple"],
 [[841],"Give the dog your bones"],
 [[20],"Turn on a prayer next to the temple altar"],
 [[393],"Drink from a bird bath in the park"],
 [[391],"Use the Cry emote next to a child"],
 [[387],"Give the stew to Oli, west of the market"],
 "Go to Renu, the big bird north of the market",
 [[874,876],"Pet Renu, then do the Bow emote"],
 [[875],"Fly to the Hunter Guild"],
 [[925],"Go in the dark cave, just west of the guild"],
 "Run north to Ortus Farm",
 [[388],"Milk a dairy buffalo with your bucket"],
 [[389],"Shear an alpaca"],
 [[399],"Kill a buffalo"]],"",[later.length>1?580:540,0]];
const LATER=["Blacksmith, for later: steel platebody (2,000), adamant platebody and platelegs (23,040)",
 "Floria's Fashion, for later: white apron and red cape (2 each). It's south-west of the teleport"];
const meet=helm=>[
 [[242],"Cities: Port Sarim. A seagull at the docks"],
 [[243],"A thief, just west of there"],
 [[248],"Cities: Al Kharid. A warrior in the palace"],
 "Cities: Edgeville",
 [[1317],"Buy a team cape from Richard, north of the bank (50). Hop over the Wilderness ditch, put it on, then hop straight back. Players can attack you there"],
 [[256],"A barbarian, in the village to the south"],
 ...(helm?["Helmet Shop in that village, for later: bronze full helm (44) and adamant full helm (3,520)"]:[]),
 [[253],"Training: Rock Crabs. A rock crab"],
 [[250],"Training: Yaks. A yak"],
 [[1193],"Training: Sand Crabs. Kill 5"]];
const MEET=["Meet the monsters",["Easy kills, one of each. Teleport, kill, leave",...meet(1)],"",[330,0]];
const FORTISSTEAL=[
 [[420],"Pickpocket a citizen 10 times in a row"],
 [[413],"Pickpocket wealthy citizens until you get a house key"],
 [[418],"Right-click Oli and pick Check. Your first tip is free, and tells you which house to rob"],
 [[416],"Use a key on that house. Take 25 valuables, then leave by the window before the owner is back"]];
const SPICE=[[767,397],"Steal from the spice stall. One steal, two tasks!"];
const KNIGHTS20=[[398],"Pickpocket 20 knights of Varlamore"];
const STEALS6=[
 "Cities: Rellekka",
 [[763],"Steal from the fish stall, right by the teleport"],
 [[1128],"Steal the bell off the dairy cow, east of town"]];
const STEALS7=[
 "Cities: Keldagrim. The stalls are on the east side of the city",
 [[1113],"Steal from the crafting stall until you get a chisel"],
 [[764],"Steal from the crossbow stall next to it"],
 "Cities: Draynor Village",
 [[760],"Pickpocket a master farmer"]];
const EASYSTEALS=["Easy steals",[
 "Your Thieving is high enough for all of these now. One steal each, 30 points a time",
 "Cities: Ardougne. The stalls are in the market",
 [[765],"Fur stall"],
 [[766],"Silver stall"],
 ...STEALS6,
 [[249],"Kill a rooster, near the cow"],
 ...STEALS7],"",[300,0]];
const GOAT=[[247],"Kill a billy goat, to the south-west"];
const NARDAH=["Cities: Nardah",
 [[1022],"Turn a prayer on for a few seconds, then pray at the statuette in town. It fills your run energy too"]];
const DRAGONS=["Here be dragons",[
 "Buy an anti-dragon shield at the Melee Store (2,588) and wear it. Then Dungeons: Corsair Cove Dungeon",
 [[1172],"Climb the ladder next to you. That's the Myths' Guild. Then climb back down"],
 [[265],"Kill a blue dragon, to the south"],
 [[19],"Bury its bones"],
 [[278],"Kill a black dragon, further south"]],"Dragon fire kills fast without the shield. Hardcore Ironmen: skip the black dragon.",[270,0]];
const wild=(way,time)=>["Dragons and the Wilderness",[
 "Buy an anti-dragon shield at the Melee Store (2,588) and wear it. Bring sharks. Dungeons: Corsair Cove Dungeon",
 [[1172],"Climb the ladder next to you. That's the Myths' Guild. Then climb back down"],
 [[265],"Kill a blue dragon, to the south"],
 [[19],"Bury its bones"],
 "Kill another blue dragon and keep its bones. Go home, fill your run energy and bank your coins",
 "!Warning: the Wilderness is risky! Other players can attack you, and you can lose your gear if you die. Only bring your bow, sharks, the dragon bones and things you can afford to lose. You can't teleport out until you're far enough south",
 ...way,
 [[832,833],"Run west through the gate, then south to the Chaos Temple. Use the dragon bones on its altar. Two tasks!"],
 [[279],"Keep running south to the green dragons. Kill one, then teleport home"]],
 "Dragon fire kills fast without the shield. Hardcore Ironmen: skip the Wilderness.",time];
const DUNGEON=[
 "Now one loop on foot. Skilling: Agility: Wilderness Agility Course",
 [[1349],"Run east and take the stairs down to the Deep Wilderness Dungeon"],
 [[75],"Kill a chaos dwarf"],
 [[255],"Kill a fire giant, further in"],
 "Go back up the stairs"];
const QUICK=[
 [[270],"Training: Suqahs. Kill a suqah"],
 [[1093],"Training: Ice Trolls. Kill a runt"],
 [[1376],"Cities: TzHaar City. Kill any TzHaar"],
 [[272],"Bosses: Dagannoth Kings. Kill a dagannoth, right where you land"],
 [[271],"Kill a wallasalki, a few steps west"],
 [[244],"Bosses: God Wars Dungeon. Shoot an icefiend, right by the teleport"],
 "Bosses: Yama. You land at the bottom of the Chasm of Fire, not in the fight",
 [[1219],"Talk to the Voice of Yama"],
 [[263],"Kill a black demon. They're all around you"],
 [[1220],"Ride the hanging cage lift up, then back down"]];
const QUICKTIP="Monsters attack you at the Dagannoth Kings, God Wars and Yama teleports. Kill, then leave. Hardcore Ironmen: skip those three.";
const SHILO=["Cities: Shilo Village",
 [[1396],"Run north to the Paramaya Inn. Pay Kaleb upstairs for a bed (35 coins)"]];
const CHICKEN=["Skilling: Mining: Varrock Mine. Mine 1 clay and keep it",
 [[1003],"Kill the Evil Chicken, in the chicken coop just south-east of the mine"]];
const BRIM=["Cities: Brimhaven",
 [[245,1370],"Kill a snake, to the west. Two tasks!"],
 [[845],"Pick a pineapple, to the south"]];
const ORYX=["Minigames: Hunter Guild",[[410],"Walk west, past the dark cave. Shoot an oryx, but finish it off with a melee weapon"]];
const GUARDIAN=["Dungeons: Kalphite Cave",[[267],"Run west and kill a kalphite guardian"]];
const PIRATE=["Skilling: Farming: Harmony Island",[[260],"Kill a zombie pirate"]];
const ELF=["Elf land",[
 "Bring sharks, a tinderbox, a log, your white apron and your red cape. Misc: Isafdar",
 [[1284],"Talk to Ilfeen, right by the teleport"],
 [[1307],"Jump over the pile of leaves on the path south-west. It's a trap, so it can hurt"],
 [[63],"Kill the 5 rabbits just past it"],
 [[1247,690,814],"Wear the apron, cook a rabbit on a fire, then eat it. Three tasks!"],
 "Cities: Lletya",
 [[839],"Buy purple dye from the seamstress (6) and use it on your red cape"],
 [[261],"Go out through the trees, to the north-west. Kill a dire wolf"],
 [[1253],"Training: Elf Camp. Kill an elf"],
 [[258,1248],"Dungeons: Iorwerth Dungeon. Kill a moss giant, to the north-east. Two tasks!"],
 [[1286],"Cities: Prifddinas. Go upstairs in the Tower of Voices, in the middle of the city. Ring all 8 bells"]],"",[430,0]];
const DESERT=[
 "Use your clay on water to make soft clay. Buy a monk's robe at the Melee Store (18), but don't wear it yet. Training: Bandit Camp",
 [[762],"Pickpocket a bandit (53 Thieving). Do this before you put the robe on"],
 [[1023],"Now wear the monk's robe. The bandits hate it! Let one attack you"],
 ...NARDAH,GOAT,
 "Cities: Pollnivneach",
 [[1034],"Take the magic carpet at the south end of town to Sophanem. Bring coins"],
 [[1021],"Shape a pot with your soft clay on the potter's wheel in Sophanem. Keep it"]];
const PYRAMID=[
 "Minigames: Pyramid Plunder. Bring a lockpick and sharks",
 [[1009],"Kill a crocodile. They're right outside"],
 "Read a tome. Then try the pyramid's 4 doors until you find the Guardian mummy. He starts it",
 [[773],"At 21 Thieving, open the big golden chest in room 1"],
 [[774],"At 31, the golden chest in room 2"],
 [[775],"At 41, the golden chest in room 3"],
 [[776],"At 51, the golden chest in room 4"]];
const PYRTIP="Loot the urns in the two highest rooms you can open. That's the fastest Thieving XP around. Out of time? Just go in again.";
const SMITHLATER="Blacksmith: sell your adamant platebody and platelegs back (13,824). For later, buy an adamant scimitar (2,560), mithril spear (845), bronze platebody (160) and platelegs (80)";
const COBADO="Cobado, for later: raw herring, raw chicken and raw swordfish (91 in total)";
const SLIME="Trader at the east dock, for later: bucket of slime (2), glassblowing pipe (5), and 13 each of buckets of sand and soda ash (5 each)";
const POT=[[396],"Bake your pot in the pottery oven"];
const jobs=feathers=>["Odd jobs",[
 "Cities: Darkmeyer",
 [[1052],"Buy the 130-coin vyre noble top, legs and shoes from the seamstress, north of the teleport. Wear all three"],
 [[855],"Pet Frank, the friendly bloodveld just south of the shop"],
 "Bring your 3 raw foods from Cobado, feathers (3 each, "+feathers+"), your bow, and red spiders' eggs from the Herblore Shop (5,000). Cities: Port Sarim",
 [[946,246,948],"Shoot the black knight through the bars of the jail, to the south. Three tasks!"],
 "Buy an eye of newt from Betty (3) and a raw sardine from Gerrant (10)",
 [[951],"Run west to Malignius Mortifer. Ask about his clothes, then ask what happens if you kill him and take them"],
 "Skilling: Agility: Gnome Course",
 [[853],"Use the herring on the Grand Tree's door, to the north"],
 "Cities: Ardougne. Walk south to the Tower of Life and go down to the basement",
 [[1146],"South-west symbol: raw chicken and raw swordfish. Kill the swordchick"],
 [[1144],"North-east symbol: feather and eye of newt. Kill the newtroost"],
 [[1145],"South-east symbol: raw sardine and red spiders' eggs. Kill the spidine"],
 "Skilling: Farming: Ardougne Herb Patch. The Ranging Guild is just north",
 [[722],"Go in the Ranging Guild (40 Ranged)"],
 [[1181],"Pay the competition judge 200 coins and score 250 on the targets"],
 [[477],"Buy arrow shafts (1) and 150 iron arrowtips (2) from Dargaud there. Add feathers to shafts until level 15 Fletching{2411/1 arrows}, then make 150 iron arrows"]],
 "The guards in Darkmeyer hit hard. Buy, pet, leave. Hardcore Ironmen: skip Darkmeyer. Ironmen can't buy the eggs, so skip the spidine.",[655,0,193]];
const ALDARIN=["A trip to Aldarin",[
 "Bring your adamant scimitar. Minigames: Mastering Mixology",
 [[884],"Go up to the roof of the building. Ask Meztlan \"What do you do around here?\""],
 [[920],"Ask the vineyard foreman for work, just west of there. Pick 4 ripe vines, then hand him the full barrel"],
 [[921],"Climb the windmill to the south. Put your adamant scimitar in the nest at the top. Log out and in, then search it. It's a cake!"]],"",[300,0]];
const TOWN=["Around town",[
 "Cities: Falador",
 [[838],"Buy an iron mace from Flynn (63). Then get a haircut a few doors west (1,000)"],
 "Buy 20 iron darts at the Ranged Store. Training: Chickens",
 [[64],"Set your darts to Rapid. Kill 3 chickens within 6 seconds"],
 [[66],"Kill 5 chickens with the mace"],
 "Skilling: Mining: Al Kharid. Bring your mithril spear",
 [[58,65],"Shoot a scorpion until it's nearly dead. Finish it off with the spear. Two tasks!"],
 "Mine 1 copper and 1 tin. Then Cities: Al Kharid",
 [[524],"Smelt a bronze bar at the furnace, just west of the teleport"],
 [[206],"Buy black platelegs from Louie, to the east (1,920). Wear them"],
 [[201],"Wear your bronze platebody, platelegs and full helm"]],"",[270,0]];
const STAR=[[592],"Open the Events tab and teleport to the shooting star. It shows the Mining level you need. Mine it once. Too low? Come back when it's smaller"];
const ore=keep=>["Ore and a star",[
 "Buy a steel pickaxe at the Tools Store (212). Read a tome. Skilling: Mining: Al Kharid",
 [[585],"Mine copper. At level 6, use your steel pickaxe"],
 [[588],"At 15 Mining, mine 50 iron ore"+keep],
 [[587],"At 20 Mining, mine 10 silver ore"],
 STAR],"",[450,0,482]];
const SMELT=["Smelt and smith",[
 "Use the same tome. Bring your iron ore. Mine some copper and tin too, for your first 15 levels",
 [[525],"At 15 Smithing, smelt iron at the Al Kharid furnace. Keep 1 iron ore for later"],
 [[528],"At 20 Smithing, turn 10 iron bars into 150 iron arrowtips at an anvil"],
 "Buy more iron ore (25 each) and 2 coal at Skilling: Smithing: Blast Furnace. Smith until level 33{13803/37.5 bars}"],"",[130,0,4930]];
const bits=steel=>["Swamps and ghosts",[
 "Buy a chisel at the Tools Store (25). Cities: Al Kharid. Melt your sand and soda ash at the furnace, then blow beer glasses until 15 Crafting{2411/37.5 glasses}",
 "Cities: Mort'ton. Myre, ochre and bark snails are to the south-west",
 [[1039],"Kill a snail. Kill one of each colour and take the shells"],
 [[1042],"Use your chisel on a shell"],
 [[1050],"Make all 3 snelms. Wear each one"],
"Bring bones, your bucket of slime"+(steel?", a pot, 1 iron ore and 2 coal":" and a pot")+". Skilling: Farming: Port Phasmatys Herb Patch. Walk east",
 [[834],"Go in the Ectofuntus temple. Grind your bones upstairs, then worship with the bonemeal and slime"],
 [[1040],"Walk through the barrier south of the temple, into Port Phasmatys. It's free"],
 ...(steel?[[[526,1047],"At 30 Smithing, smelt a steel bar at the furnace in town. Two tasks! Keep the bar"]]:[])],"",[380,0,525]];
const kourend=steel=>["A day in Kourend",[
 "Dungeons: Giants' Den",
 [[1195,254,55],"Kill a hill giant, a moss giant and a fire giant. Three tasks!"],
 ...(steel?["Cities: Kourend. The anvil is in the south-west corner of the castle",
 [[527,1199],"At 33 Smithing, smith your steel bar into steel bolts. Two tasks!"]]:[]),
 "Cities: Hosidius",
 [[1200],"Steal from the fruit stall next to you until you get a golovanova fruit top (about 50 steals)"],
 "Bring a spade and 40 coins. Cities: Arceeus. The minecart is to the north-east",
 [[1237],"Ride the minecart to Kourend Woodland"],
 [[1192],"Kill a barbarian, just south of the stop"],
 [[1240],"Ride on to Hosidius West. Dig up 25 saltpetre, to the south-east"],
 "Skilling: Farming: Guild",
 [[854],"Run south-west to Ket'sal K'uk. Do the Headbang emote there"]],
 "Two long runs here. Drink from the pool at home first.",[steel?595:560,0]];
const FLAX=["Cities: Camelot",
 [[842],"Pick 6 flax in the field to the south"],
 [[850],"Click a beehive, just east of the flax. The bees sting you"],
 [[844],"Pick some wheat in the field near Catherby, to the east"]];
const RAT=["Bosses: Scurrius",[[870,1425],"Click Invocations on the broken bars and switch on Plump Rats. Go in and win. Two tasks!"]];
const MOLE=[[299],"Bosses: Giant Mole. Bring a spade, dig on a mole hill, and beat it"];
const CROSSBOW=[[225],"61 Ranged: rune crossbow (38,643)"];
const ALCH=["Buy 1 nature, 1 law and 4 fire runes",
 [[602,603],"Cast Low Level Alchemy on your steel platebody"],
 [[604],"Cast Varrock Teleport"]];
const gear=red=>["The shopping trip",[
 "Buy it, put it on, get points. Shops are at home. Prices are in coins",
 [[199],"Staff of air (2,560)"],
 [[207],"Mithril scimitar (1,040)"],
 [[208],"Adamant dart, just one (360)"],
 [[209],"Rune dart, just one (720)"],
 [[216],"Yew shortbow (1,200)"],
 [[45,224],"Magic shortbow (2,600). Wear it and use its special attack"],
 [[203],"Blue d'hide body, chaps and vambraces (10,008)"],
 ...red,
 [[205],"Wear your steel platebody"],
 [[202],"Wear your adamant full helm, platebody and platelegs"],
 ...ALCH],"Use the magic shortbow from now on. Everything dies about twice as fast.",[150,0]];
const RED=[[[204],"Red d'hide body, chaps and vambraces (13,980)"]];
const crab=(goals,also,time)=>["Your big level up",[
 "Cities: Ardougne",
 [[759],"Steal bread from the baker's stall"],
 [[80],"Keep stealing until level 20 Thieving{3316/16 steals}"],
 "Buy 6 iron arrows, better arrows, and air and mind runes. Then Training: Gemstone Crab",
 "Read a tome of experience now. Read another when it runs out",
 [[408],"Chop any tree near the crab"],
 [[53],"Shoot your 6 iron arrows"],
 [[46,100],"Fight the crab until combat level 25"],
 [[869],"Be there when the crab digs away (every 10 minutes)"],
 ...goals,also],
 "This is the biggest training stop. After it, you can fly through the rest.",time];

const TRAPSHOP=["Buy a butterfly net, 2 butterfly jars and 5 bird snares from Imia at the guild, for later (about 50 coins)"];
const STRONG=["You're strong now",["Bring your best bow and sharks",...GUARDIAN,
 "Dungeons: Corsair Cove Dungeon. Wear your anti-dragon shield",
 [[278],"Kill a black dragon, at the south end"],
 ...PIRATE,...RAT,MOLE],"Hardcore Ironmen: skip the black dragon.",[770,0]];
const TRAPS=["Set some traps",[
 "Bring the net, jars and snares you bought. Skilling: Hunter: Feldip Hills",
 [[733,736,1141],"Snare 5 crimson swifts, to the east. Three tasks!"],
 "Cities: Rellekka. Walk north-east to the snow",
 [[737,734],"Snare 15 cerulean twitches, the blue birds. Two tasks!"],
 [[1112],"At 25 Hunter, catch sapphire glacialis, the blue butterflies. Keep going until level 35{14564/34 butterflies}"],
 [[741,740],"Catch a snowy knight, the white butterfly. Two tasks!"],
 "Bring a rope and a small fishing net. Cities: Canifis",
 [[742,1046],"Walk south-east. Catch a swamp lizard with a net trap on a young tree. Two tasks!"],
 [[257],"Kill the werewolf near there"]],"Read a tome for this one. Drink from the pool at home first.",[1100,0,3855]];
const CHOP=["Chop and fletch",[
 "Buy a steel axe at the Tools Store (112). Bring a knife, and parts for more iron arrows (Dargaud at the Ranging Guild sells them). Skilling: Woodcutting: Seers Village",
 [[4],"Chop oaks with your steel axe until level 30{13363/37.5 logs}. Keep 30 oak logs"],
 [[475],"At 20 Fletching, cut 4 oak shortbows. Need levels? Make more iron arrows"],
 [[478],"At 24 Fletching, cut 25 oak stocks. Keep 1 oak log"],
 "Chop 5 willow logs, a short walk north",
 [[479],"At 35 Fletching, cut 4 willow shortbows. Keep 1 willow log"]],"",[240,0,4450]];
const AUBURN=["Auburn Valley",[
 "Bring a knife, 1 oak log, 1 willow log, all 8 bows, and a cup of tea from The Flaming Arrow (1). Cities: Civitas illa Fortis. Fly to Auburnvale with Renu",
 [[935],"Find a totem site. Build a willow totem, carve the 3 animals you see there, then add your 4 willow bows"],
 [[934],"Do the same at another site with the oak log and oak bows"],
 [[924],"Drink your tea in the valley, outside the town"],
 [[932],"Find a beautiful rock, log or stump and pick Admire"],
 [[931],"Step on the trail an ent leaves behind it"],
 [[930],"When an ent has visited your totem, claim your offerings"]],"",[510,0]];
const CATHERBY=["The finish line",[...FLAX,
 "Bring a big fishing net (75). Skilling: Fishing: Catherby",
 [[542,543],"At 23 Fishing, catch 20 mackerel and 10 cod. Same net, two tasks!"],
 "Last one! Go home to the Ranged Store",
 CROSSBOW],"Short on coins? Sell loot and old gear at the general store at home.",[310,0,2628]];
const PART1=(pouch,anch,time,goals,also,ctime,red)=>[HOME,TOUR,basics(pouch,anch,time),fortis(LATER),MEET,crab(goals,also,ctime),gear(red)];
const around=traps=>["Around the map",[...SHILO,...BRIM,...ORYX,...traps,...CHICKEN],"",[255+20*traps.length,0]];
const ROUTES={
fast:[[HOME,TOUR,basics([],1,[530,2240]),fortis(["Buy a steel platebody there too (2,000), for later"])],
[["Steal everything",[
 "Cities: Ardougne",
 [[759],"Steal bread from the baker's stall"],
 [[80],"Keep stealing until level 20 Thieving{3316/16 steals}"],
 [[81],"Silk stall until level 35{17936/24 steals}"],
 [[765,82,83],"Fur stall until level 50{78927/36 steals}"],
 [[766],"Silver stall, once"],
 [[84],"Fur stall until level 55{65303/36 steals}. Then rob knights of Ardougne until level 60"],
 [[761],"Rob 50 knights in total. Go to level 65{282792/84.3 knights from level 55}"],
 "Cities: Civitas illa Fortis",SPICE,...FORTISSTEAL],"",[570,36572]],
["Get strong",[
 "Buy 6 iron arrows at the Ranged Store. Then Training: Gemstone Crab",
 "Read a tome of experience now. Read another when it runs out",
 [[408],"Chop any tree near the crab"],
 [[53],"Shoot your 6 iron arrows"],
 [[46,47],"Fight the crab until combat level 50"],
 [[100,101],"Total level 250 comes along the way"],
 [[869],"Be there when the crab digs away (every 10 minutes)"],
 "Dungeons: Edgeville Dungeon, then run south-west",
 [[55],"Kill a hill giant"],
 [[21],"Bury big bones to 43 Prayer{50339/15 big bones}. Turn on Protect from Melee"]],
 "Before you leave the crab, get 60 Ranged, 40 Magic, 40 Defence and 20 Attack. You need them for the next stop.",[150,0,64500]],
["The shopping trip",[
 "Buy it, put it on, get points. Shops are at home. Prices are in coins",
 [[199],"Staff of air (2,560)"],
 [[207],"Mithril scimitar (1,040)"],
 [[208],"Adamant dart, just one (360)"],
 [[209],"Rune dart, just one (720)"],
 [[216],"Yew shortbow (1,200)"],
 [[45,224],"Magic shortbow (2,600). Wear it and use its special attack"],
 [[210],"Mystic gloves (6,000)"],
 [[203],"Blue d'hide body, chaps and vambraces (10,008)"],
 ...RED,
 [[205],"Wear your steel platebody"],
 ...ALCH],"",[150,0]],
["Easy kills, first bosses",["Teleport, kill one, leave",...meet(0),"Then two easy bosses. Bring sharks",...RAT,MOLE],"",[700,0]],
["Quick steals",[
 "Six easy ones, 30 points each",...STEALS6,...STEALS7,
 "Cities: Civitas illa Fortis",KNIGHTS20],"",[300,0]],
["Rob bigger targets",[
 "Bring sharks. Cities: Pollnivneach",
 [[772],"Pickpocket Menaphite thugs. Let 28 coin pouches pile up, then open them all"],
 [[769,85],"Rob 50 thugs in total, and get level 70 Thieving{288199/137.5 thugs for the level}"],
 "Rob thugs until level 75{472794/137.5 thugs}",
 ...NARDAH,GOAT,
 "Cities: Ardougne",
 [[768],"At level 75, steal from the gem stall"],
 "Skilling: Agility: Gnome Course",
 [[1173],"Pickpocket gnomes until you get a king worm"],
 [[86],"Keep robbing gnomes until level 80{775647/198.5 gnomes}. They only hit 1s"]],"",[430,51930]],
["Quick points",["Teleport, do one thing, leave. Bring your bow and sharks",...QUICK,...SHILO],QUICKTIP,[385,0]]],
[DRAGONS,
["Master thief",[
 "Cities: Ardougne",
 [[1159],"Rob the hero until level 82{435019/275 times}"],
 "Cities: Darkmeyer",
 [[770],"Rob 50 vyres. Any of the townspeople count"],
 "Rob vyres or heroes until level 85{837507/306.9 vyres}. Then Cities: Prifddinas",
 [[771],"Rob 50 elves"],
 [[87],"Keep robbing elves until level 90{2087738/353 elves}. Open your pouches, they're worth about 300 coins each"],
 "Cities: TzHaar City",
 [[1386],"Rob TzHaar-Hur until you get an uncut diamond"]],
 "The guards in Darkmeyer (vyrewatch sentinels) hit hard. Rob people away from them, and use Protect from Melee if you have it. Hardcore Ironmen: skip the vyres.",[260,56330]],
["Pyramid Plunder",[
 "Rob elves until level 91{556499/353 elves}. Then Minigames: Pyramid Plunder",
 [[1009],"Kill a crocodile. They're right outside"],
 "Try the pyramid's 4 doors until you find the Guardian mummy. He starts it",
 [[773,774,775],"Open the big golden chest in rooms 1, 2 and 3"],
 [[776,777,778],"Do the same in rooms 4, 5 and 6"],
 [[779],"Room 7 chest"],
 [[780],"Room 8 chest"]],
 "You get 5 minutes, so skip the urns and go chest to chest. Bring a lockpick and sharks. Ran out of time? Just go again.",[750,8695]],
["The big 99",[
 "This is the most points in the whole guide. Read your tomes one after another. Cities: Prifddinas",
 [[88],"Rob elves until level 95{2868727/353 elves from level 91}"],
 [[1443,133],"Rob elves until level 99 Thieving{4262873/353 elves}. Two tasks at once"]],
 "It's a lot of elves. Take breaks, or do the next stop in between.",[30,0,111431]],
["Spend your coins",[
 "Magic Store: 4 earth, 1 fire, 1 death and 1 blood rune. Wear your staff of air",
 [[601],"53 Magic: cast Earth Blast on any monster"],
 [[612],"62 Magic: cast Wind Wave on any monster"],
 "Now the gear. Buy it as you can afford it",
 CROSSBOW,
 [[223],"70 Ranged: black d'hide body, chaps and vambraces (14,412)"],
 [[221],"60 Attack: dragon dagger (35,225)"],
 [[6],"41 Woodcutting: rune axe (25,630). Chop any tree with it"],
 [[586],"41 Mining: rune pickaxe (21,345). Mine any rock with it"]],
 "Want more? A full rune set (179,500) is +80. Killing 50 elves at the Elf Camp is +80. An easy clue or a Slayer task is +30.",[240,0,95420]]]],
mid:[PART1([],1,[530,2240],[[[81,82,83,84],"Get 60 Ranged"],[[47,101],"Combat level 50 and total level 250 come along the way"]],"Also get 40 Defence, 25 Magic and 20 Attack",[130,518,25365],RED),
[["Quick kills",["Bring your bow and sharks. Teleport, kill one, leave",...QUICK,...GUARDIAN],QUICKTIP,[445,0]],
around([]),
wild(DUNGEON,[580,0]),
ELF,
["Raid the pyramid",[...PYRAMID,
 [[777],"At 61, the golden chest in room 5"],
 [[85],"Get level 70 Thieving"],
 [[778],"At 71, the golden chest in room 6"]],PYRTIP,[165,0,26850]],
["Into the desert",DESERT,"",[320,0]],
EASYSTEALS],
[["Back to Fortis",["Bring your pot, adamant platebody and platelegs. Cities: Civitas illa Fortis",SPICE,KNIGHTS20,...FORTISSTEAL,POT,SMITHLATER,COBADO,SLIME],"",[740,0]],
["Rob bigger targets",[
 "Bring sharks. Cities: Pollnivneach",
 [[769,772],"Pickpocket 50 Menaphite thugs. Let 28 coin pouches pile up once, then open them all. Two tasks!"],
 "Read a tome. Loot the top two rooms of the pyramid until level 75. Then Cities: Ardougne",
 [[768],"Steal from the gem stall"],
 "Skilling: Agility: Gnome Course",
 [[1173],"Pickpocket gnomes until you get a king worm"],
 [[86],"Back to the pyramid. Get level 80 Thieving"],
 [[779],"At 81, the golden chest in room 7"],
 "Cities: Ardougne",
 [[1159],"Pickpocket the hero"]],PYRTIP,[485,0,26900]],
jobs("get 300"),ALDARIN,TOWN,ore(""),bits(0),kourend(0),
["Last bits",[...FLAX,"Bring sharks for this one",...RAT,CROSSBOW],
 "Short on coins? Rob the hero in Ardougne. Want more? 90 Thieving is +200, and 50 elves robbed is +80. A dragon dagger (60 Attack) is +80. A full rune set (179,500) is +80.",[530,0]]]],
slow:[PART1([POUCHES],0,[515,793],[[[81,82,83],"Get 50 Ranged"]],"Also get 40 Defence, 25 Magic and 20 Attack",[130,518,13190],[]),
[["Quick kills",["Bring your bow and sharks. Teleport, kill one, leave",...QUICK],QUICKTIP,[431,0]],
around(TRAPSHOP),
wild(DUNGEON,[655,0]),
ELF,
["Raid the pyramid",[...PYRAMID,"Keep looting until level 53, for the next stop"],PYRTIP,[105,0,7357]],
["Into the desert",DESERT,"",[320,0]],
EASYSTEALS],
[["Back to Fortis",["Bring your pot, adamant platebody and platelegs. Cities: Civitas illa Fortis",...FORTISSTEAL,POT,SMITHLATER,COBADO,SLIME],"",[590,0]],
jobs("get 700 on Extreme, or 350 on Seasonal"),ALDARIN,TOWN,ore(". Keep it"),SMELT,bits(1),kourend(1)],
[["Power up",[
 "Back to the Gemstone Crab. Read your tomes",
 [[47,101],"Combat level 50 and total level 250 come along the way"],
 [[84],"Get 61 Ranged"]],"Level 61 is for a rune crossbow, at the end of this part.",[45,0,9000]],
STRONG,TRAPS,CHOP,AUBURN,CATHERBY]]};
// XP rate by mode; Seasonal goes up with tasks done.
const RATE={regular:()=>100,veteran:()=>20,extreme:()=>5,seasonal:n=>n<50?4:n<100?8:n<300?12:n<500?16:25};
const idsOf=s=>s[1].filter(r=>typeof r!="string").flatMap(r=>r[0]);
// Planning only: minutes for a stop, with `done` tasks finished before it. Built from the server's action speeds.
const mins=(s,mode,done)=>(s[3][0]+(s[3][1]+(s[3][2]||0)/1.5)/RATE[mode](done))/60;
// One line per part, shown on the web page and the posters.
const PARTS={fast:["Learn the game and grab the free points.","Start stealing, get strong, get gear, then go for quick points.","The big Thieving points."],
mid:["Learn the game and get your first gear.","Quick trips first. Then the pyramid, for fast Thieving levels.","Use those Thieving levels, then finish with short trips."],
slow:["Learn the game and get your first gear.","Quick trips, for fast points and perks.","Small jobs that sit close together.","Train a few skills and get your first big gear."]};
// Ironman notes, shared by the page and the part 1 posters. Checked against the home shops' ironmanRestricted items.
const IRON=[["Jewellery Shop","It only sells you the amulet of accuracy. Buy these somewhere else instead."],
["Melee Store has","ring of dueling, ring of recoil, amulet of strength, phoenix necklace and amulet of glory."],
["Magic Store has","amulet of magic. Amulets of power and defence you'll have to make yourself."],
["Food","You can't buy tuna, swordfish or shark, but your guide book gives you lots of free sharks. Lobster, monkfish, karambwan and pizza are fine to buy."],
["Loot","Do at least half the damage to a monster, or you won't get its drop. Group Ironmen don't need to."],
["Seasonal groups","Use the Seasonal route."],
["Ultimate Ironmen","You can't open banks, so skip the 7 \"Open the bank\" steps. The Tools Store sells most tools, but not shears."]];
// Which XP modes read which route.
const WHO={fast:["regular"],mid:["veteran"],slow:["seasonal","extreme"]};
