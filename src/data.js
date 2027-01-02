// Spieldaten AION 2 Global (Client 2.0.16, Stand 16.12.2026, über aion2hub.com). Prozentwerte sind x100 gespeichert (1125 = 11,25 %).
// Stat: [Deutsch, Englisch, 'p' = Prozent / 'n' = Punkte, Gruppe]
const STAT = {
  STR:['Macht','Might','n','main'], AGI:['Präzision (Hauptwert)','Precision','n','main'], DEX:['Agilität','Dexterity','n','main'],
  WIS:['Wille','Willpower','n','main'], INT:['Intelligenz','Intelligence','n','main'], CON:['Vitalität','Constitution','n','main'],
  Destruction:['Zerstörung [Zikel]','Destruction [Zikel]','n','deity'], Death:['Tod [Triniel]','Death [Triniel]','n','deity'],
  Wisdom:['Weisheit [Lumiel]','Wisdom [Lumiel]','n','deity'], Time:['Zeit [Siel]','Time [Siel]','n','deity'],
  Justice:['Gerechtigkeit [Nezekan]','Justice [Nezekan]','n','deity'], Freedom:['Freiheit [Vaizel]','Freedom [Vaizel]','n','deity'],
  Illusion:['Illusion [Kaisinel]','Illusion [Kaisinel]','n','deity'], Life:['Leben [Yustiel]','Life [Yustiel]','n','deity'],
  Destiny:['Schicksal [Marchutan]','Destiny [Marchutan]','n','deity'], Space:['Raum [Israphel]','Space [Israphel]','n','deity'],
  WeaponFixingDamage:['Angriffskraft','Attack','n','off'], FixingDamage:['Zusatzangriff','Attack Bonus','n','off'],
  DamageRatio:['Angriffskraft +','Attack increase','p','off'], AmplifyWeaponDamage:['Verstärkung (Waffenschaden)','Weapon Damage Boost','p','off'],
  AmplifyAllDamage:['Schadensverstärkung','Damage Boost','p','off'], AmplifyCriticalDamage:['Krit.-Schadensverstärkung','Critical Damage Boost','p','off'],
  AmplifyBackAttack:['Schadensverstärkung (Rückseitig)','Back Attack Damage Boost','p','off'], AmplifyFrontAttack:['Schadensverstärkung (Frontal)','Front Attack Damage Boost','p','off'],
  CombatSpeed:['Kampftempo','Combat Speed','p','off'], HardHit:['Wucht','Double Chance','p','off'], Perfect:['Perfektion','Perfect Chance','p','off'],
  AdditionalHitRate:['Mehrfachtreffer','Multi-Hit Chance','p','off'], Critical:['Kritischer Treffer','Critical Hit','n','off'], CriticalRatio:['Krit.-Treffer +','Critical Hit increase','p','off'],
  WeaponAccuracy:['Präzision','Accuracy','n','off'], Accuracy:['Zusatzpräzision','Accuracy Bonus','n','off'], AccuracyRatio:['Präzision +','Accuracy increase','p','off'],
  CriticalAddDamage:['Krit.-Angriffskraft','Critical Attack','n','off'], BackAttackDamage:['Angriffskraft (Rückseitig)','Back Attack','n','off'], FrontAttackDamage:['Angriffskraft (Frontal)','Front Attack','n','off'],
  DefensePierce:['Penetration','Penetration','n','off'], SealStoneAddDamage:['Zusatzschaden (Siegelstein)','Power Shard Damage Bonus','n','off'], AmplifySealStone:['Schadensverstärkung (Siegelstein)','Power Shard Damage Boost','p','off'],
  CoolTimeDecrease:['Abklingzeit-Verringerung','Cooldown Reduction','p','off'], IgnoreIronWall:['Eisenwall-Penetration','Endurance Penetration','p','off'], IgnoreRestoration:['Regenerations-Penetration','Restoration Penetration','p','off'],
  AbnormalAccuracy:['Statuseffekt-Trefferchance','Status Effect Chance','p','off'],
  ArmorDefense:['Verteidigung','Defense','n','def'], Defense:['Zusatzverteidigung','Defense Bonus','n','def'], DefenseRatio:['Verteidigung +','Defense increase','p','def'],
  HPMax:['LP','HP','n','def'], MaxHPRatio:['LP +','HP increase','p','def'], MPMax:['MP','MP','n','def'], MaxMPRatio:['MP +','MP increase','p','def'],
  DecreaseDamage:['Schadensresistenz','Damage Tolerance','p','def'], DecreaseWeaponDamage:['Schadensresistenz (Waffenschaden)','Weapon Damage Tolerance','p','def'], DecreaseCriticalDamage:['Krit.-Schadensresistenz','Critical Damage Tolerance','p','def'],
  CriticalResist:['Krit.-Widerstand','Critical Hit Resist','n','def'], CriticalResistRatio:['Krit.-Widerstand +','Critical Hit Resist increase','p','def'],
  ArmorEvasion:['Ausweichen','Evasion','n','def'], Evasion:['Zusatzausweichen','Evasion Bonus','n','def'], EvasionRatio:['Ausweichen +','Evasion increase','p','def'],
  Block:['Block','Block','n','def'], BlockRatio:['Block +','Block increase','p','def'],
  CriticalDamageDefense:['Krit.-Verteidigung','Critical Damage Defense','n','def'], BackAttackDefense:['Verteidigung (Rückseitig)','Back Defense','n','def'], FrontAttackDefense:['Verteidigung (Frontal)','Front Defense','n','def'],
  IronWall:['Eisenwall','Endurance','p','def'], Restoration:['Regeneration','Restoration','p','def'], HardHitResist:['Wucht-Widerstand','Double Resist','p','def'], PerfectResist:['Perfekter Widerstand','Perfect Resist','p','def'],
  AdditionalHitResistRate:['Widerstand (Mehrfachtreffer)','Multi-Hit Resist','p','def'], AbnormalResistance:['Widerstand (Statuseffekte)','Status Effect Resist','p','def'],
  AmplifyHpHealGet:['Heilung (Erhalten)','Incoming Heal','p','def'], HPRegen:['Natürliche LP-Regeneration','Natural HP Regen','n','def'], MPRegen:['Natürliche MP-Regeneration','Natural MP Regen','n','def'],
  PvEAddDamage:['Angriffskraft (PvE)','PvE Attack','n','pve'], PvEAmplifyDamage:['Schadensverstärkung (PvE)','PvE Damage Boost','p','pve'], PvEAccuracy:['Präzision (PvE)','PvE Accuracy','n','pve'],
  BossNpcAddDamage:['Angriffskraft (Boss)','Boss Attack','n','pve'], BossNpcAmplifyDamage:['Schadensverstärkung (Boss)','Boss Damage Boost','p','pve'],
  PvEDamageDefense:['Verteidigung (PvE)','PvE Defense','n','pve'], PvEDecreaseDamage:['Schadensresistenz (PvE)','PvE Damage Tolerance','p','pve'], PvEEvasion:['Ausweichen (PvE)','PvE Evasion','n','pve'],
  BossNpcDefense:['Verteidigung (Boss)','Boss Defense','n','pve'], BossNpcDecreaseDamage:['Schadensresistenz (Boss)','Boss Damage Tolerance','p','pve'],
  PvPAddDamage:['Angriffskraft (PvP)','PvP Attack','n','pvp'], PvPAmplifyDamage:['Schadensverstärkung (PvP)','PvP Damage Boost','p','pvp'], PvPAccuracy:['Präzision (PvP)','PvP Accuracy','n','pvp'], PvPCritical:['Krit.-Treffer (PvP)','PvP Critical Hit','n','pvp'],
  PvPDamageDefense:['Verteidigung (PvP)','PvP Defense','n','pvp'], PvPDecreaseDamage:['Schadensresistenz (PvP)','PvP Damage Tolerance','p','pvp'], PvPEvasion:['Ausweichen (PvP)','PvP Evasion','n','pvp'], PvPCriticalResist:['Krit.-Widerstand (PvP)','PvP Critical Hit Resist','n','pvp'], PvPBlock:['Block (PvP)','PvP Block','n','pvp'],
  MoveSpeed:['Bewegungstempo','Move Speed','p','misc'], MPUseDecrease:['MP-Kosten-Verringerung','MP Cost Reduction','p','misc'], HpPotionRate:['LP-Trank-Regeneration +','HP Potion Recovery increase','p','misc'], FPMax:['FP (Flugkraft)','Flight Power','n','misc'],
  SKILL:['Fertigkeit Lv. +1','Skill Lv. +1','n','misc'],
  DecreaseBackAttack:['Schadensresistenz (Rückseitig)','Back Attack Damage Tolerance','p','def'], DecreaseFrontAttack:['Schadensresistenz (Frontal)','Front Attack Damage Tolerance','p','def'], Stamina:['Ausdauer','Stamina','n','misc'],
  BackAttackCritical:['Krit.-Treffer (Rückseitig)','Back Attack Critical Hit','n','off'], FrontAttackCritical:['Krit.-Treffer (Frontal)','Front Attack Critical Hit','n','off'], BackAttackCriticalResist:['Krit.-Widerstand (Rückseitig)','Back Attack Critical Hit Resist','n','def'], FrontAttackCriticalResist:['Krit.-Widerstand (Frontal)','Front Attack Critical Hit Resist','n','def'],
  BlockPierce:['Block-Penetration','Block Penetration','n','off'], HpHealRate:['Heilungsverstärkung','Heal Boost','p','misc'], HpPotionRegen:['LP-Trank-Regeneration','HP Potion Recovery','n','misc'], FlySpeed:['Fluggeschwindigkeit','Flight Speed','p','misc'],
  BattleHPRegen:['LP-Regeneration im Kampf','Combat Natural HP Regen','n','def'], RestHPRegen:['LP-Regeneration außerhalb des Kampfes','Out-of-Combat Natural HP Regen','n','def'], BattleMPRegen:['MP-Regeneration im Kampf','Combat Natural MP Regen','n','def'], RestMPRegen:['MP-Regeneration außerhalb des Kampfes','Out-of-Combat Natural MP Regen','n','def'], RestSPRegen:['Ausdauer-Regeneration außerhalb des Kampfes','Out-of-Combat Natural Stamina Regen','n','misc']
};
const MAIN = ['STR','AGI','DEX','WIS','INT','CON'];
const DEITY = ['Destruction','Death','Wisdom','Time','Justice','Freedom','Illusion','Life','Destiny','Space'];
// 1 Punkt = +0,1 % (10 in Hundertstel-Prozent)
const CONV = { STR:['DamageRatio'], AGI:['AccuracyRatio','CriticalRatio'], DEX:['EvasionRatio','BlockRatio','CriticalResistRatio'], WIS:['AbnormalResistance'], INT:['AbnormalAccuracy'], CON:['MaxHPRatio'],
  Destruction:['DamageRatio','PerfectResist'], Death:['CriticalRatio','IgnoreRestoration'], Wisdom:['HardHit','MPUseDecrease'], Time:['CombatSpeed','HardHitResist'], Justice:['DefenseRatio','Perfect'],
  Freedom:['AccuracyRatio','EvasionRatio'], Illusion:['CoolTimeDecrease','IgnoreIronWall'], Life:['MaxHPRatio','Restoration'], Destiny:['MaxMPRatio','IronWall'], Space:['MoveSpeed','BlockRatio'] };
const CAPS = { CoolTimeDecrease:6000, MPUseDecrease:6000, MoveSpeed:15000, CombatSpeed:20000 };
const DEITY_CAP = 200;

const CLS = [ // id, Deutsch, Englisch, Waffentyp, Basis-LP auf Level 45
  ['Templar','Templer','Templar','Sword',6202], ['Gladiator','Gladiator','Gladiator','Greatsword',6202], ['Assassin','Assassine','Assassin','Dagger',5702],
  ['Ranger','Waldläufer','Ranger','Bow',5702], ['Sorcerer','Magier','Sorcerer','Magicbook',5702], ['Elementalist','Beschwörer','Spiritmaster','Orb',5702],
  ['Cleric','Kleriker','Cleric','Mace',5702], ['Chanter','Kantor','Chanter','Staff',5702], ['Fighter','Faustkämpfer','Brawler','Gauntlet',5702] ];

const IL = [62,70,78,86,94,98,102,110,118,126];
const WEAPON = { // Angriff min/max je Itemlevel, Präzision, Krit, Name, Namen der Dungeon-Waffen
  Bow:[[246,278,310,343,375,391,407,439,471,504],[309,350,390,431,472,491,512,553,593,634],100,100,'Bow',["Ludra's Fatal Bow",'Afflicted Bakarma Longbow','Abyssal Bow','Enraged Kromede Longbow','Soaring Daeva Bow','Aulamus Bow','Leaping Daeva Bow']],
  Dagger:[[222,251,280,309,339,353,368,397,426,455],[285,323,360,398,436,454,473,510,547,585],50,200,'Dagger',["Ludra's Claw",'Afflicted Bakarma Kukri','Abyssal Dagger','Enraged Kromede Silver Dagger','Soaring Daeva Dagger','Aulamus Dagger','Leaping Daeva Dagger'],50],
  Gauntlet:[[301,341,380,420,460,479,499,539,578,618],[333,377,420,464,508,529,551,595,638,683],100,100,'Fist',["Ludra's Fist of Extinction",'Afflicted Bakarma Gauntlet','Abyssal Gauntlet','Enraged Kromede Gauntlet','Soaring Daeva Gauntlet','Aulamus Fist','Leaping Daeva Gauntlet'],100],
  Greatsword:[[269,305,340,376,411,428,446,482,517,553],[365,413,460,508,557,580,604,652,699,748],100,150,'Greatsword',["Ludra's Blade of Extinction",'Afflicted Bakarma Claymore','Abyssal Claymore','Enraged Kromede Claymore','Soaring Daeva Claymore','Aulamus Greatsword','Leaping Daeva Claymore'],150],
  Mace:[[222,251,280,309,339,353,368,397,426,455],[285,323,360,398,436,454,473,510,547,585],100,50,'Mace',["Ludra's Fatal Mace",'Afflicted Bakarma Mace','Abyssal Mace','Enraged Kromede Warhammer','Soaring Daeva Mace','Aulamus Mace','Leaping Daeva Mace'],50],
  Magicbook:[[285,323,360,398,436,454,473,510,547,585],[317,359,400,442,484,504,525,567,608,650],100,100,'Spellbook',["Ludra's Grimoire",'Afflicted Bakarma Dogma','Abyssal Spellbook','Enraged Kromede Spellbook','Soaring Daeva Spellbook','Aulamus Spellbook','Leaping Daeva Spellbook']],
  Orb:[[190,215,240,265,290,302,315,340,365,390],[380,431,480,530,581,605,630,680,730,780],50,150,'Orb',["Ludra's Abyssal Jade",'Afflicted Bakarma Jewel','Abyssal Orb','Enraged Kromede Jewel','Soaring Daeva Jewel','Aulamus Orb','Leaping Daeva Jewel']],
  Staff:[[254,287,320,354,387,403,420,454,486,520],[349,395,440,486,532,554,578,624,669,715],75,100,'Staff',["Ludra's Heavenbound Staff",'Afflicted Bakarma Staff','Abyssal Staff','Enraged Kromede Rod','Soaring Daeva Staff','Aulamus Staff','Leaping Daeva Staff'],125],
  Sword:[[254,287,320,354,387,403,420,454,486,520],[317,359,400,442,484,504,525,567,608,650],150,50,'Longsword',["Ludra's Scale Sword",'Afflicted Bakarma Sword','Abyssal Longsword','Enraged Kromede Sword','Soaring Daeva Sword','Aulamus Longsword','Leaping Daeva Sword'],200] };
const GUARD_ATK = [127,144,160,177,194,202,210,227,243,260];
const ARMOR = { // Verteidigung, LP je Itemlevel
  Helmet:[[342,388,432,477,523,545,567,612,657,702],[155,175,195,215,235,245,255,275,295,315],'Helm'],
  Shoulder:[[342,388,432,477,523,545,567,612,657,702],[155,175,195,215,235,245,255,275,295,315],'Pauldrons'],
  Torso:[[457,517,576,637,697,726,756,817,875,936],[248,280,312,344,376,392,408,440,472,504],'Breastplate'],
  Pants:[[381,431,480,531,581,605,630,681,730,780],[186,210,234,258,282,294,306,330,354,378],'Greaves'],
  Gloves:[[304,345,384,424,465,484,504,544,584,624],[124,140,156,172,188,196,204,220,236,252],'Gloves'],
  Cape:[[304,345,384,424,465,484,504,544,584,624],[124,140,156,172,188,196,204,220,236,252],'Cloak'],
  Boots:[[304,345,384,424,465,484,504,544,584,624],[124,140,156,172,188,196,204,220,236,252],'Boots'] };
const ACC = { // Angriff, Verteidigung je Itemlevel
  Earring:[[79,90,100,111,121,126,131,142,152,163],[190,216,240,265,291,303,315,340,365,390],'Earrings'],
  Necklace:[[95,108,120,133,145,151,158,170,182,195],[228,259,288,318,349,363,378,408,438,468],'Necklace'],
  Ring:[[63,72,80,88,97,101,105,113,122,130],[152,172,192,212,232,242,252,272,292,312],'Ring'] };
// Summe auf höchster Verstärkung (+15 / +20) und höchster Amplifikation (+3 / +5)
const ENH = { wAtk:[105,119,132,146,160,167,174,266,285,304], aDef:[269,304,339,375,410,427,445,640,686,734], aHp:[219,247,275,304,332,346,360,517,555,593],
  cAtk:[52,59,65,72,79,82,86,131,140,150], cDef:[132,149,166,184,201,209,218,314,336,359] };
const AMP = { wAtk:[29,30,57,61,67,70,73,78,84,90], a:[56,61,114,125,137,143,149,160,172,184], cAtk:[15,15,29,30,33,35,36,39,42,44], cDef:[27,30,58,62,67,70,73,79,84,90] };

// Seelenbindung: Minimum = floor(Faktor x Stufe), Maximum = floor(1,15 x Minimum + 7,5). Gegen alle Client-Werte geprüft, Abweichungen in POOLX.
// Format: Stat:Faktor:Min Itemlevel 110/118:Min Itemlevel 126
const TIER = [29,31,32,34,35,37];
const POOL = {
MainHand:'CombatSpeed:30.376:1255:1255 AmplifyAllDamage:17.01:717:754 AdditionalHitRate:22.51:951:1000 AmplifyWeaponDamage:22.51:951:1000 AbnormalAccuracy:60.01:2340:2460 STR:0.61:29:30 AGI:0.61:29:30 WeaponFixingDamage:1.04:44:47 Critical:1.61:68:71 CriticalAddDamage:2.251:95:100 BackAttackDamage:2.251:95:100 FrontAttackDamage:2.251:95:100 WeaponAccuracy:2.15:89:94 Block:1.3:54:57 MPMax:4.801:202:213 HPMax:9.65:407:428',
SubHand:'CombatSpeed:23.626:1000:1000 AmplifyAllDamage:13.61:574:603 AdditionalHitRate:18.01:761:800 AmplifyWeaponDamage:18.01:761:800 AbnormalAccuracy:48.01:1872:1968 STR:0.48:23:24 AGI:0.48:23:24 WeaponFixingDamage:0.84:35:37 Critical:1.28:54:57 CriticalAddDamage:1.801:76:80 BackAttackDamage:1.801:76:80 FrontAttackDamage:1.801:76:80 WeaponAccuracy:1.72:71:75 Block:1.04:43:45 MPMax:3.84:162:170 HPMax:7.72:326:342',
Helmet:'AmplifyHpHealGet:45.01:1901:1998 HardHit:5.01:227:238 IronWall:7.51:341:358 DamageRatio:5.01:227:238 PerfectResist:9.376:427:448 AbnormalResistance:16.07:659:659 DecreaseWeaponDamage:18.01:819:861 DEX:0.3:14:15 CON:0.48:23:24 WIS:0.3:14:15 WeaponFixingDamage:0.52:22:23 Critical:0.801:34:35 WeaponAccuracy:1.07:44:47 ArmorDefense:6.251:264:277 ArmorEvasion:0.626:26:27 CriticalDamageDefense:6.42:272:285 BackAttackDefense:6.42:272:285 FrontAttackDefense:6.42:272:285 CriticalResist:1.126:47:50 Block:0.65:27:28 MPMax:2.401:101:106 HPMax:4.824:203:214 MPRegen:0.58:23:24 HPRegen:1.126:47:50',
Shoulder:'AmplifyCriticalDamage:30.01:1267:1332 Restoration:4.51:205:215 HardHit:4.01:181:191 DefenseRatio:6.01:273:287 IgnoreIronWall:4.51:205:215 AbnormalResistance:12.86:527:527 PerfectResist:7.51:341:359 DEX:0.42:20:21 CON:0.27:13:13 WIS:0.54:26:27 WeaponFixingDamage:0.42:17:18 Critical:0.63:27:28 WeaponAccuracy:0.86:35:37 ArmorDefense:5.01:211:222 ArmorEvasion:0.51:21:22 CriticalDamageDefense:5.14:217:228 BackAttackDefense:5.14:217:228 FrontAttackDefense:5.14:217:228 CriticalResist:0.9:38:40 Block:0.52:21:22 MPMax:1.92:81:85 HPMax:3.86:163:171 MPRegen:0.46:18:19 HPRegen:0.9:38:40',
Torso:'AmplifyAllDamage:15.3:645:678 Restoration:6.751:307:323 Perfect:13.51:614:645 DefenseRatio:9.01:409:430 HardHitResist:9.01:409:430 AbnormalResistance:19.29:790:790 DecreaseWeaponDamage:22.51:1023:1076 DEX:0.33:16:16 CON:0.54:26:27 WIS:0.27:13:13 WeaponFixingDamage:0.63:26:28 Critical:0.95:40:43 WeaponAccuracy:1.29:53:56 ArmorDefense:7.51:317:333 ArmorEvasion:0.751:31:33 CriticalDamageDefense:7.71:326:343 BackAttackDefense:7.71:326:343 FrontAttackDefense:7.71:326:343 CriticalResist:1.35:57:60 Block:0.78:32:34 MPMax:2.88:121:127 HPMax:5.79:244:257 MPRegen:0.7:28:29 HPRegen:1.35:57:60',
Pants:'DecreaseDamage:27.01:1140:1199 Perfect:12.376:563:591 IronWall:8.251:375:394 DamageRatio:5.51:249:262 HardHitResist:8.251:375:394 AbnormalResistance:17.68:724:724 AdditionalHitResistRate:12.376:523:550 DEX:0.27:13:13 CON:0.42:20:21 WIS:0.33:16:16 WeaponFixingDamage:0.58:24:25 Critical:0.88:37:39 WeaponAccuracy:1.18:49:51 ArmorDefense:6.88:290:305 ArmorEvasion:0.688:28:30 CriticalDamageDefense:7.065:299:314 BackAttackDefense:7.065:299:314 FrontAttackDefense:7.065:299:314 CriticalResist:1.24:52:55 Block:0.715:30:31 MPMax:2.63:111:117 HPMax:5.3:224:235 MPRegen:0.63:25:27 HPRegen:1.24:52:55',
Gloves:'CombatSpeed:16.88:712:712 Perfect:7.88:358:376 Restoration:3.94:179:188 DefenseRatio:5.251:238:251 IgnoreIronWall:3.94:179:188 AbnormalResistance:11.251:461:461 AdditionalHitResistRate:7.88:333:350 DEX:0.36:17:18 CON:0.36:17:18 WIS:0.36:17:18 WeaponFixingDamage:0.36:15:16 Critical:0.56:23:25 WeaponAccuracy:0.751:31:33 ArmorDefense:4.376:184:194 ArmorEvasion:0.44:18:19 CriticalDamageDefense:4.49:190:200 BackAttackDefense:4.49:190:200 FrontAttackDefense:4.49:190:200 CriticalResist:0.79:33:35 Block:0.452:19:20 MPMax:1.68:70:74 HPMax:3.376:142:149 MPRegen:0.401:16:17 HPRegen:0.79:33:35',
Cape:'DecreaseCriticalDamage:30.01:1267:1332 HardHit:4.01:181:191 IronWall:6.01:273:287 DamageRatio:4.01:181:191 DecreaseWeaponDamage:22.51:1023:1076 AbnormalResistance:12.86:527:527 IgnoreIronWall:4.51:205:215 DEX:0.48:23:24 CON:0.3:14:15 WIS:0.48:23:24 WeaponFixingDamage:0.42:17:18 Critical:0.63:27:28 WeaponAccuracy:0.86:35:37 ArmorDefense:5.01:211:222 ArmorEvasion:0.51:21:22 CriticalDamageDefense:5.14:217:228 BackAttackDefense:5.14:217:228 FrontAttackDefense:5.14:217:228 CriticalResist:0.9:38:40 Block:0.52:21:22 MPMax:1.92:81:85 HPMax:3.86:163:171 MPRegen:0.46:18:19 HPRegen:0.9:38:40',
Boots:'MoveSpeed:24.01:1014:1014 Perfect:10.126:460:484 Restoration:5.063:230:242 DefenseRatio:6.751:307:322 PerfectResist:8.44:384:404 AbnormalResistance:14.46:593:593 IgnoreIronWall:5.063:230:242 DEX:0.54:26:27 CON:0.33:16:16 WIS:0.42:20:21 WeaponFixingDamage:0.48:20:21 Critical:0.72:30:32 WeaponAccuracy:0.966:40:42 ArmorDefense:5.626:237:249 ArmorEvasion:0.563:23:24 CriticalDamageDefense:5.782:244:257 BackAttackDefense:5.782:244:257 FrontAttackDefense:5.782:244:257 CriticalResist:1.01:42:45 Block:0.581:24:25 MPMax:2.16:91:95 HPMax:4.33:183:192 MPRegen:0.52:21:22 HPRegen:1.01:42:45',
Earring:'MoveSpeed:15.01:633:633 STR:0.24:11:12 AGI:0.24:11:12 INT:0.36:17:18 FPMax:720.01:30420:31980 WeaponFixingDamage:0.63:26:28 Critical:0.95:40:43 WeaponAccuracy:1.29:53:56 ArmorDefense:7.51:317:333 ArmorEvasion:0.751:31:33 CriticalResist:1.35:57:60 Block:0.78:32:34 MPMax:2.88:121:127 HPMax:5.79:244:257 MPRegen:0.7:28:29 HPRegen:1.35:57:60',
Necklace:'CombatSpeed:10.126:430:430 STR:0.3:14:15 AGI:0.3:14:15 INT:0.42:20:21 FPMax:840.01:35490:37310 WeaponFixingDamage:0.73:31:33 Critical:1.12:47:50 WeaponAccuracy:1.51:62:66 ArmorDefense:8.751:369:388 ArmorEvasion:0.88:36:38 CriticalResist:1.58:66:70 Block:0.91:38:40 MPMax:3.36:141:149 HPMax:6.751:285:299 MPRegen:0.801:32:34 HPRegen:1.58:66:70',
Ring:'STR:0.18:8:9 AGI:0.18:8:9 INT:0.3:14:15 FPMax:600.01:25350:26650 WeaponFixingDamage:0.52:22:23 Critical:0.801:34:35 WeaponAccuracy:1.07:44:47 ArmorDefense:6.251:264:277 ArmorEvasion:0.626:26:27 CriticalResist:1.126:47:50 Block:0.65:27:28 MPMax:2.401:101:106 HPMax:4.824:203:214 MPRegen:0.58:23:24 HPRegen:1.126:47:50' };
const POOLX = Object.fromEntries(`MainHand.AbnormalAccuracy=7:2700
SubHand.CombatSpeed=6:1200,7:1200
SubHand.AbnormalAccuracy=6:2100,7:2100
SubHand.MPMax=7:203
Helmet.AmplifyHpHealGet=3:1767
Helmet.HardHit=3:203
Helmet.DamageRatio=3:203
Helmet.AbnormalResistance=6:750,7:750
Shoulder.AmplifyCriticalDamage=0:1008
Shoulder.ArmorDefense=3:203
Shoulder.DefenseRatio=4:249
Shoulder.CriticalDamageDefense=5:226
Shoulder.BackAttackDefense=5:226
Shoulder.FrontAttackDefense=5:226
Shoulder.AbnormalResistance=6:600,7:600
Torso.AbnormalResistance=6:900,7:900
Torso.DefenseRatio=7:502
Torso.HardHitResist=7:502
Pants.DamageRatio=1:203
Pants.AbnormalResistance=6:800,7:800
Gloves.CombatSpeed=6:850,7:850
Gloves.AbnormalResistance=6:500,7:500
Gloves.CriticalDamageDefense=6:226
Gloves.BackAttackDefense=6:226
Gloves.FrontAttackDefense=6:226
Gloves.AdditionalHitResistRate=7:410
Cape.DecreaseCriticalDamage=0:1008
Cape.ArmorDefense=3:203
Cape.IronWall=4:249
Cape.CriticalDamageDefense=5:226
Cape.BackAttackDefense=5:226
Cape.FrontAttackDefense=5:226
Cape.AbnormalResistance=6:600,7:600
Boots.MoveSpeed=6:1100,7:1100
Boots.AbnormalResistance=6:650,7:650
Earring.MoveSpeed=6:700,7:700
Necklace.CombatSpeed=6:500,7:500
Ring.FPMax=6:29160,7:30655`.split('\n').flatMap(l=>{const [k,v]=l.split('=');return v.split(',').map(x=>[k+'.'+x.split(':')[0],+x.split(':')[1]])}));

// Manasteine / Seelensteine: [Stufe, [Basic, Superior, Ultimate]]
let LANG = 'de'; // 'de' | 'en'
const TR = (de,en) => LANG==='en' ? en : de;
const MSG = [['Geringer','Lesser'],['Fortgeschrittener','Intermediate'],['Hochwertiger','Superior']], MSQ = [['niedriger Wert','low value'],['mittlerer Wert','mid value'],['Höchstwert','top value']];
const MS = { WeaponFixingDamage:[[1,3,5],[2,4,8],[3,5,10]], ArmorDefense:[[10,30,50],[20,40,75],[30,50,100]], Accuracy:[[5,7,10],[6,9,13],[7,10,15]], Critical:[[5,7,10],[6,9,13],[7,10,15]], Evasion:[[5,7,10],[6,9,13],[7,10,15]], CriticalResist:[[5,7,10],[6,9,13],[7,10,15]],
  Block:[[7,10,15],[9,13,18],[10,15,20]], HPMax:[[30,60,100],[45,80,130],[50,100,160]], MPMax:[[15,30,50],[23,40,65],[30,50,80]],
  AmplifyAllDamage:[,,[10,30,100]], AmplifyWeaponDamage:[,,[10,30,100]], AmplifyCriticalDamage:[,,[10,30,100]], AmplifyBackAttack:[,,[10,30,100]], AmplifyFrontAttack:[,,[10,30,100]],
  PvPAmplifyDamage:[,,[20,60,200]], PvPAddDamage:[[2,6,10],[4,8,16],[6,10,20]], PvPDamageDefense:[[20,60,100],[40,80,150],[60,100,200]], PvPAccuracy:[[10,14,20],[12,18,26],[14,20,30]], PvPCritical:[[10,14,20],[12,18,26],[14,20,30]], PvPEvasion:[[10,14,20],[12,18,26],[14,20,30]], PvPCriticalResist:[[10,14,20],[12,18,26],[14,20,30]], PvPBlock:[[10,14,20],[12,18,26],[20,30,40]] };

// Arkana
const ARC_TYPES = [['Bell','Glocke'],['Chalice','Kelch'],['Compass','Kompass'],['Mirror','Spiegel'],['Parchment','Pergament'],['Scales','Waage']];
const ARC_SETS = { // Englisch kurz, Englisch Set, Deutsch kurz, Deutsch Set, Punkte je Verstärkung
  1:['Vigor','Primal Vigor','Lebenskraft','Lebenskraft des Urlichts',1], 2:['Magic','Magic Armor','Magie','Magierüstung',1], 5:['Punishment','Punishing Overture','Bestrafung','Bestrafende Ouvertüre',2], 6:['Protection','Protected Soul','Schutz','Geschützte Seele',2], 7:['Indomitability','Indomitable Dedication','Unbeugsamkeit','Unbeugsame Hingabe',2] };
const ARC_DEITY = [ {1:'Justice',2:'Destruction',5:'Destruction',6:'Justice',7:'Justice'}, {1:'Time',2:'Space',5:'Space',6:'Time',7:'Time'}, {1:'Freedom',2:'Death',5:'Death',6:'Freedom',7:'Freedom'},
  {1:'Illusion',2:'Wisdom',5:'Wisdom',6:'Illusion',7:'Wisdom'}, {1:'Life',2:'Destiny',5:'Destiny',6:'Life',7:'Destiny'}, {5:'Destruction,Destiny',6:'Justice,Life',7:'Life,Destruction'} ];
const ARC_GRADE = { 4:['Unique',20,5,'Einzigartig'], 3:['Epic',16,4,'Episch'], 2:['Rare',12,3,'Selten'], 1:['Common',8,2,'Gewöhnlich'] };
const ARC_BONUS = { // Stücke, Text deutsch, Text englisch, Werte, nur unter Bedingung. Global-Client über metabot.gg
  1:[[2,'Angriffskraft (PvE) +60 bei LP ab 70 %','PvE Attack +60 when HP is 70% or more',{PvEAddDamage:60},1],[4,'Angriffskraft (PvE) +150 bei LP ab 70 %','PvE Attack +150 when HP is 70% or more',{PvEAddDamage:150},1]],
  2:[[2,'Stellt 1.500 MP wieder her bei MP bis 20 % (Abklingzeit 30 s)','Restores 1,500 MP when MP is 20% or less (30s cooldown)',{},1],[4,'Verteidigung (PvE) +1.000 bei MP ab 50 %','PvE Defense +1,000 when MP is 50% or more',{PvEDamageDefense:1000},1]],
  5:[[2,'Schadensresistenz (PvE) +5 %','PvE Damage Tolerance +5%',{PvEDecreaseDamage:500},0],[4,'Angriffskraft (PvE) +100','PvE Attack +100',{PvEAddDamage:100},0],[4,'Schadensverstärkung (Boss) +5 % bei LP ab 70 %','Boss Damage Boost +5% when HP is 70% or more',{BossNpcAmplifyDamage:500},1]],
  6:[[2,'Regeneration +5 %','Restoration +5%',{Restoration:500},0],[4,'Widerstand (Statuseffekte) +10 %, dazu ein Schild über 10.000 Schaden bei LP bis 30 %','Status Effect Resist +10%, plus a 10,000 damage shield when HP is 30% or less',{AbnormalResistance:1000},0]],
  7:[[2,'Schadensresistenz (PvP) +5 %','PvP Damage Tolerance +5%',{PvPDecreaseDamage:500},0],[4,'5 s lang Schadensresistenz (PvP) +50 % und Krit.-Widerstand +1.000 nach Kontrolleffekten (nicht mitgerechnet)','PvP Damage Tolerance +50% and Critical Hit Resist +1,000 for 5s after crowd control (not counted)',{},0]] };

// Daevanion: Summe aller Knoten je Brett
const DAE = { std:{ Nezekan:{CombatSpeed:300,CoolTimeDecrease:300,FixingDamage:30,Critical:50,CriticalResist:50,Defense:300,HPMax:1100,MPMax:550}, Zikel:{AmplifyAllDamage:300,DecreaseDamage:300,FixingDamage:33,Critical:50,CriticalResist:50,Defense:330,HPMax:900,MPMax:550},
    Vaizel:{AmplifyCriticalDamage:300,DecreaseCriticalDamage:300,FixingDamage:30,Critical:55,CriticalResist:55,Defense:300,HPMax:1000,MPMax:500}, Triniel:{AdditionalHitRate:450,AdditionalHitResistRate:450,FixingDamage:42,Critical:75,CriticalResist:75,Defense:420,HPMax:1500,MPMax:750},
    Ariel:{PvEAmplifyDamage:600,PvEDecreaseDamage:600,BossNpcAmplifyDamage:400,BossNpcDecreaseDamage:400,PvEAddDamage:72,BossNpcAddDamage:72,PvEAccuracy:120,PvEEvasion:120,PvEDamageDefense:720,BossNpcDefense:720,Critical:40,CriticalResist:40,HPMax:400,MPMax:200},
    Azphel:{PvPAmplifyDamage:600,PvPDecreaseDamage:600,AbnormalAccuracy:800,AbnormalResistance:800,PvPAddDamage:72,PvPAccuracy:120,PvPCritical:120,PvPCriticalResist:120,PvPEvasion:72,PvPDamageDefense:720,HPMax:400,MPMax:200} },
  Fighter:{
    Azphel:{PvPAmplifyDamage:1000,PvPDecreaseDamage:1000,AbnormalAccuracy:800,AbnormalResistance:800,PvPAddDamage:120,PvPAccuracy:240,PvPCritical:120,PvPCriticalResist:120,PvPEvasion:240,PvPDamageDefense:1200,HPMax:400,MPMax:200} } };
DAE.std.Marchutan = {AmplifyWeaponDamage:600,DecreaseWeaponDamage:600,IgnoreIronWall:400,IgnoreRestoration:400,IronWall:400,Restoration:400,MaxHPRatio:400,FixingDamage:66,Accuracy:105,Critical:105,CriticalResist:105,Block:105,Defense:660,HPMax:1600};
DAE.Fighter = {...DAE.std, ...DAE.Fighter};
const DAE_BOARDS = ['Nezekan','Zikel','Vaizel','Triniel','Ariel','Azphel','Marchutan'];

// Pantheon: Typ (L Koloss, S Statue, F Kunstwerk) | Grad | Name | Fraktion (A beide, L Elyos, D Asmodier) | Gottheitswerte
const DKEY = {De:'Destruction',Ju:'Justice',Ti:'Time',Dt:'Death',Fr:'Freedom',Sp:'Space',Li:'Life',Wi:'Wisdom',Ds:'Destiny',Il:'Illusion'};
const PAN = `L|H|Guardian Lord Nahma|A|De55Ju55Ti55
L|U|Zikel's Apparition|A|De45Ju45Ti45
L|R|Warden Santras|D|Ju35Ti35
L|R|Incarnated Warding Feather|L|Ju35Ti35
S|U|Transcendent Bakarma|A|Dt12Fr12Sp12
S|E|Kibelisk|A|Fr10Sp10
S|E|Artifact of Eternity|A|Dt10Fr10
S|E|Asahr's Mirror|A|Dt10Sp10
S|E|Fortress Guardian Notun|A|Dt10Sp10
S|E|Gerod|A|Fr10Sp10
S|R|Sealing Wings|L|Fr8Sp8
S|R|Teina|L|Dt8Sp8
S|R|Glorious Wings|D|Fr8Sp8
S|R|Dream Fragment|A|Dt8Fr8
S|R|Mirror of Desire|A|Fr8Sp8
S|R|Fafnir's Poison Blood|A|Dt8Fr8
S|R|Gatekeeper Pinopi|A|Dt8Sp8
S|R|Grisilla|D|Dt8Sp8
S|R|Furious Feruk|A|Dt8Sp8
S|R|Wraith Giselle|A|Fr8Sp8
S|C|Torn Forbidden Pages|L|Dt6
S|C|Urd|D|Dt6
S|C|Selvis|A|Fr6
F|H|Immortal Gartua|A|Il5Li5Wi5Ds5
F|H|Eternal Gartua|A|Ds5Li5Wi5Il5
F|H|Abyssal Ludra|A|Ds5Il5Wi5
F|H|Guardian Lord Nahma|A|Ds5Il5Li5
F|H|Wrathful Krao|A|Ds5Il5Wi5
F|H|Wrathful Draupnir|A|Il5Li5Wi5
F|H|Wrathful Urugugu|A|Ds5Li5Wi5
F|H|Wrathful Vakron Sky Island|A|Il5Li5Wi5
F|H|Wrathful Ferocious Horn Den|A|Ds5Il5Wi5
F|H|Wrathful Fire Temple|A|Ds5Li5Wi5
F|U|Fire Temple|A|Ds4Li4Wi4
F|U|Urugugu|A|Ds4Li4Wi4
F|U|Draupnir|A|Il4Li4Wi4
F|U|Specter Archon Axios|A|Ds4Il4Li4
F|U|Executioner Barthien|A|Ds4Il4Li4
F|U|Drakan Battalion Weapon Guruta|A|Ds4Il4Wi4
F|U|Sentinel K'nash|A|Ds4Il4Wi4
F|U|Visionary Karuka|A|Ds4Il4Li4
F|U|Dark Shadow Vishwada|A|Ds4Il4Li4
F|U|Researcher Setram|A|Ds4Il4Li4
F|U|Sharp Shylak|A|Ds4Il4Wi4
F|U|Black Tentacle Lawa|A|Ds4Il4Wi4
F|U|Centurion Demiros|A|Ds4Il4Wi4
F|U|Divine Ansas|A|Il4Li4Wi4
F|U|Phantasm Kasia|A|Il4Li4Wi4
F|U|Desecrator Newbold|A|Ds4Il4Wi4
F|U|Forest Warrior Aullamu|A|Ds4Il4Wi4
F|U|Argo, the Spirit King|A|Ds4Il4Li4
F|U|Soul Ruler Kashapa|A|Ds4Li4Wi4
F|U|High Commander Lagta|A|Ds4Li4Wi4
F|U|Silent Dartan|A|Ds4Li4Wi4
F|U|Watcher Kaira|A|Ds4Il4Wi4
F|U|Vakron Sky Island|A|Il4Li4Wi4
F|U|Ferocious Horn Den|A|Ds4Il4Wi4
F|U|Krao|A|Ds4Il4Wi4
F|U|Executor Tamasa|A|Li4Ds4Wi4
F|U|Ardus Shrine|L|Ds4Il4Li4
F|U|Impetusium|D|Ds4Il4Li4
F|E|Shulak|A|Ds3Il3
F|E|Teina's Portrait|L|Ds3Li3
F|E|Destruction Archons High Priest Hystan|D|Ds3Li3
F|E|Addicted Hardirun|A|Ds3Li3
F|E|Veteran Shujakan|A|Il3Wi3
F|E|Heretic Layla|A|Ds3Li3
F|E|Harvest Manager Moshav|A|Il3Wi3
F|E|Advisor Resana|A|Il3Li3
F|E|Predator Garsan|A|Il3Li3
F|E|Deceiver Trid|A|Ds3Wi3
F|E|Blue Wave Kelpina|A|Ds3Wi3
F|E|High Overseer Nutah|A|Li3Wi3
F|E|Special Operations Leader Linx|A|Li3Wi3
F|E|Kusan the Mad Gladiator|A|Ds3Il3
F|E|Ritualist Garshim|A|Ds3Il3
F|E|Bloodfang Pnyn|A|Ds3Li3
F|E|Furious Saursus|A|Ds3Li3
F|E|Scholar Aulla|A|Il3Wi3
F|E|Chaser Taulo|A|Il3Wi3
F|E|Shugo Alchemist|A|Ds3Il3
F|E|Cantas Valley|L|Il3Wi3
F|E|Ellun River Marsh|L|Il3Li3
F|E|Verteron Fortress Ruins|L|Ds3Wi3
F|E|Tolbas Forest|L|Ds3Il3
F|E|Ellun River Midstream|L|Il3Wi3
F|E|Pilgrim's Ridge|L|Ds3Il3
F|E|Zumion Stone Gate|L|Ds3Li3
F|E|Dawn Legion Base|L|Il3Li3
F|E|Dredgion Crash Site|D|Il3Wi3
F|E|Nameless Cemetery|D|Il3Li3
F|E|Sanctum Outpost|D|Ds3Wi3
F|E|Moslan Forest|D|Ds3Il3
F|E|Quai Campsite|D|Il3Wi3
F|E|Calderon Canyon|D|Ds3Il3
F|E|Archon Underground Fortress Door|D|Ds3Li3
F|E|Safe Haven|D|Il3Li3
F|R|Wind Breeze Merchants|L|Il2Li2
F|R|Quai Merchants|D|Il2Li2
F|R|Artisan Handicrafter|A|Ds2Li2
F|R|Artisan Alchemist|A|Il2Wi2
F|R|Artisan Chef|A|Il2Li2
F|R|Artisan Armorsmith|A|Ds2Wi2
F|R|Artisan Blacksmith|A|Ds2Il2
F|R|Artisan Essence Extractor|A|Ds2Wi2
F|R|Melted Danar|A|Ds2Li2
F|R|Black Warrior Aed|A|Il2Wi2
F|R|Faithful Rajit|A|Ds2Li2
F|R|Berserker Vargor|A|Il2Wi2
F|R|Blood Warrior Lannar|A|Il2Li2
F|R|Kernon of the West|A|Ds2Wi2
F|R|Neikel of the East|A|Ds2Il2
F|R|Rotten Kutar|A|Ds2Il2
F|R|Blooming Korin|A|Li2Wi2
F|R|Bodyguard Teegant|A|Li2Wi2
L|U|Kaisinel's Illusion|A|De45Wi45Ti45
L|U|Kromede's Desire|A|De45Ju45Ti45
S|E|Enraged Reda|A|Fr10Sp10
S|E|Warden Santras|A|Dt10Sp10
S|R|Soulreaper Rathman|A|Dt8Fr8
S|R|Sealed Sura|A|Dt8Sp8
S|R|Sharp Aulak|A|Fr8Sp8
S|R|Mutated Ulgorn|A|Dt8Sp8
F|H|Wrathful Cradle of Nihility|A|Li5Wi5Ds5
F|H|Wrathful Dying Dramata's Nest|A|Li5Wi5Il5
F|U|Cradle of Nihility|A|Li4Wi4Ds4
F|U|Dying Dramata's Nest|A|Li4Wi4Il4
F|U|Executioner Dramos|A|Li4Ds4Il4
F|U|Turncoat Ducal|A|Li4Wi4Il4
F|U|Ravager Marakha|A|Wi4Ds4Il4
F|E|Nornir Assembly|D|Wi3Ds3
F|E|Duduka Worker|A|Li3Wi3
F|E|Zumion Village|L|Wi3Ds3`.split('\n').map(l=>{const [t,g,n,r,d]=l.split('|');const v={};d.replace(/([A-Z][a-z])(\d+)/g,(_,k,x)=>{v[DKEY[k]]=+x});return {t,g,n,r,v,id:t+g+n}});
// Gibt es in Global Saison 2 (noch) nicht: fehlen in den Spieldateien vom 16. Dezember und in den Patchnotes bis 30. Dezember 2026. Nur anzeigen, wenn jemand das Stück wirklich stehen hat
const PAN_NO = new Set(["LUKromede's Desire","FENornir Assembly","FEDuduka Worker","FEZumion Village"]);
// Woher, laut Spieldateien Global (raidrelay.com, 16.12.2026): Art -> Namen
const PAN_WO = (()=>{ const o={}, set=(t,de,en,n)=>n.split(';').forEach(x=>o[t+x]=[de,en]), al=(c,n)=>set(n[0],`Albtraum-Shop, ${c} Token`,`Nightmare shop, ${c.replace('.',',')} fragments`,n.slice(2));
  al('14.000',"L|Zikel's Apparition"); al('19.000',"L|Kaisinel's Illusion"); al('8.000','S|Fortress Guardian Notun;Gerod'); al('5.000',"S|Fafnir's Poison Blood;Furious Feruk;Gatekeeper Pinopi;Wraith Giselle"); al('10.000','S|Sharp Aulak;Soulreaper Rathman;Sealed Sura;Mutated Ulgorn'); al('13.000','S|Enraged Reda;Warden Santras');
  set('S','Erfolg: Draupnir (Eroberung, Normal) 10× schaffen','Achievement: clear Draupnir Conquest on Normal 10 times','Transcendent Bakarma'); set('S','Erfolg: alle Kibelisken in Verteron oder Altgard binden','Achievement: bind every Kibelisk in Verteron or Altgard','Kibelisk'); set('S','Erfolg: Feuertempel (Eroberung, Normal) 10× schaffen','Achievement: clear Fire Temple Conquest on Normal 10 times','Mirror of Desire');
  set('S','Aufstiegs-Quest, Stufe 22','Ascension quest, level 22','Dream Fragment'); set('S','Aufstiegs-Quest „Träumer“, Stufe 32','Ascension quest The One Who Dreams, level 32','Artifact of Eternity'); set('S','Aufstiegs-Quest „Zeuge des Albtraums“, Stufe 45','Ascension quest The One Who Witnesses the Nightmare, level 45',"Asahr's Mirror"); set('S','Hauptquest','Main story quest','Teina;Grisilla'); set('L','Hauptquest','Main story quest','Warden Santras;Incarnated Warding Feather'); set('S','Nebenquest im Gebiet','Regional quest','Selvis;Torn Forbidden Pages;Urd'); set('S','Herstellen aus Statuenstücken, Versiegelte Dungeons','Substance Morph, statue scraps from Sealed Dungeons','Sealing Wings;Glorious Wings');
  set('F','Dungeon, Eroberung','Its dungeon in Conquest',"Draupnir;Ferocious Horn Den;Fire Temple;Krao;Urugugu;Vakron Sky Island;Cradle of Nihility;Dying Dramata's Nest"); set('F','Dungeon, Eroberung auf Schwer, sehr selten','Its dungeon in Conquest on Hard, very rare',"Wrathful Draupnir;Wrathful Ferocious Horn Den;Wrathful Fire Temple;Wrathful Krao;Wrathful Urugugu;Wrathful Vakron Sky Island;Wrathful Cradle of Nihility;Wrathful Dying Dramata's Nest"); set('F','Feldboss in Verteron und Altgard oder 5.000 Gemäldestücke','Field boss in Verteron and Altgard, or 5,000 scraps','High Commander Lagta;Silent Dartan;Soul Ruler Kashapa');
  set('F','Feldboss in Verteron oder Gemäldestücke (Elyos)','Field boss in Verteron, or scraps (Elyos)',"Eternal Gartua;Black Tentacle Lawa;Centurion Demiros;Divine Ansas;Forest Warrior Aullamu;Phantasm Kasia;Researcher Setram;Sentinel K'nash;Bloodfang Pnyn;Chaser Taulo;Furious Saursus;Harvest Manager Moshav;Heretic Layla;Kusan the Mad Gladiator;Ritualist Garshim;Scholar Aulla;Blooming Korin;Bodyguard Teegant;Kernon of the West;Neikel of the East;Rotten Kutar");
  set('F','Feldboss in Altgard oder Gemäldestücke (Asmodier)','Field boss in Altgard, or scraps (Asmodians)','Immortal Gartua;Dark Shadow Vishwada;Desecrator Newbold;Drakan Battalion Weapon Guruta;Executioner Barthien;Sharp Shylak;Specter Archon Axios;Visionary Karuka;Addicted Hardirun;Advisor Resana;Blue Wave Kelpina;Deceiver Trid;High Overseer Nutah;Predator Garsan;Special Operations Leader Linx;Veteran Shujakan;Berserker Vargor;Black Warrior Aed;Blood Warrior Lannar;Faithful Rajit;Melted Danar');
  set('F','Feldboss im Abgrund','Abyss field boss','Guardian Lord Nahma;Argo, the Spirit King;Watcher Kaira;Executor Tamasa'); set('F','Feldboss im Mittleren Abgrund, seit 30. Dezember','Middle Abyss field boss, since December 30','Executioner Dramos;Turncoat Ducal;Ravager Marakha'); set('L','Feldboss im Abgrund, selten','Abyss field boss, rare','Guardian Lord Nahma'); set('F','Shugo-Händler (Fest), 10.000 Token','Shugo Festival shop, 10,000 tokens','Ardus Shrine;Impetusium'); set('F','Shugo-Händler (Fest), 2.000 Token','Shugo Festival shop, 2,000 tokens',"Archon Underground Fortress Door;Calderon Canyon;Cantas Valley;Dawn Legion Base;Dredgion Crash Site;Ellun River Marsh;Ellun River Midstream;Moslan Forest;Nameless Cemetery;Pilgrim's Ridge;Quai Campsite;Safe Haven;Sanctum Outpost;Shugo Alchemist;Tolbas Forest;Verteron Fortress Ruins;Zumion Stone Gate");
  set('F','Nebenquest im Gebiet','Regional quest',"Teina's Portrait;Destruction Archons High Priest Hystan;Wind Breeze Merchants;Quai Merchants"); set('F','Aufstiegs-Quest des Handwerks','Craft upgrade quest','Artisan Alchemist;Artisan Armorsmith;Artisan Blacksmith;Artisan Chef;Artisan Essence Extractor;Artisan Handicrafter'); set('F','Daeva-Pass','Daeva Pass','Shulak'); set('F','Boss Ludra','Ludra boss','Abyssal Ludra'); const of=w=>Object.keys(o).filter(k=>o[k][1].includes(w)).map(k=>k.slice(1)); o.F_L=of('scraps (Elyos)'); o.F_D=of('scraps (Asmodians)'); return o; })();

// CP je Seelenbindungs-Linie aus eurem Google Sheet: [86, 86 verstärkt, 98, 110, 126, Chance %]
const SHEET = {"MainHand":{"CombatSpeed":[3600,5400,6700,9000,10000,3.2],"AmplifyWeaponDamage":[1700,2500,3100,4200,5000,3.2],"STR":[1300,2100,2600,4000,4800,4.8],"AmplifyAllDamage":[1300,2000,2500,3400,4000,1.6],"AdditionalHitRate":[727,1100,1300,1800,2200,4.8],"WeaponFixingDamage":[1400,1500,1700,2000,2100,5.6],"WeaponAccuracy":[594,594,630,702,780,6.4],"Critical":[532,532,567,644,700,5.6],"CriticalAddDamage":[524,524,551,626,659,6.4],"AGI":[273,273,264,424,475,5.6],"SKILL":[200,200,200,200,200,1.7]},"SubHand":{"CombatSpeed":[2800,4200,5300,7500,8300,3.2],"AmplifyWeaponDamage":[1300,2000,2500,3400,4000,3.2],"STR":[1100,1700,2200,3300,4000,4.8],"AmplifyAllDamage":[1100,1600,2000,2700,3200,1.6],"WeaponFixingDamage":[1100,1200,1400,1600,1700,5.6],"AdditionalHitRate":[584,862,1100,1500,1700,4.8],"WeaponAccuracy":[486,486,510,576,630,6.4],"Critical":[434,434,462,518,574,5.6],"CriticalAddDamage":[427,427,448,508,535,6.4],"AGI":[222,222,220,348,399,5.6],"SKILL":[200,200,200,200,200,1.7]},"Helmet":{"DamageRatio":[894,1400,1800,2700,3200,1.0],"DecreaseWeaponDamage":[791,1100,1400,2200,2700,1.0],"HardHit":[625,923,1200,1700,2000,1.0],"WeaponFixingDamage":[791,854,970,1100,1100,3.2],"AmplifyHpHealGet":[571,571,604,689,724,2.4],"WeaponAccuracy":[318,318,336,378,414,4.0],"ArmorDefense":[211,265,316,360,377,4.0],"Critical":[294,294,301,350,371,4.0],"SKILL":[100,100,100,100,100,2.0]},"Shoulder":{"AmplifyCriticalDamage":[1100,1600,2000,2700,3200,2.4],"HardHit":[505,746,934,1400,1600,1.0],"WeaponFixingDamage":[650,702,803,914,962,3.2],"DefenseRatio":[165,327,464,701,874,1.0],"WeaponAccuracy":[270,270,276,306,342,4.0],"Critical":[238,238,245,287,308,4.0],"ArmorDefense":[170,214,255,290,303,4.0],"SKILL":[100,100,100,100,100,2.0]},"Torso":{"AmplifyAllDamage":[1200,1800,2200,3100,3600,2.4],"DecreaseWeaponDamage":[983,1400,1800,2700,3400,1.0],"WeaponFixingDamage":[904,976,1100,1300,1300,3.2],"DefenseRatio":[246,487,690,1000,1300,1.0],"Perfect":[325,480,603,887,1000,1.0],"WeaponAccuracy":[378,378,396,438,480,4.0],"ArmorDefense":[252,317,377,431,452,4.0],"HardHitResist":[328,328,347,425,447,1.0],"Critical":[336,336,350,399,441,4.0],"SKILL":[100,100,100,100,100,2.0]},"Pants":{"DecreaseDamage":[1100,1700,2100,3000,3700,2.4],"DamageRatio":[980,1600,2000,2900,3500,1.0],"WeaponFixingDamage":[848,915,1000,1200,1200,3.2],"Perfect":[299,441,553,813,950,1.0],"WeaponAccuracy":[342,342,360,408,450,4.0],"ArmorDefense":[232,292,345,395,450,4.0],"Critical":[315,315,329,378,413,4.0],"HardHitResist":[301,301,319,390,409,1.0],"SKILL":[100,100,100,100,100,2.0]},"Gloves":{"CombatSpeed":[2000,3000,3800,5300,5900,2.4],"WeaponFixingDamage":[593,641,736,812,859,3.2],"DefenseRatio":[144,286,408,613,767,1.0],"Perfect":[191,282,355,521,607,1.0],"WeaponAccuracy":[234,234,246,276,306,4.0],"Critical":[217,217,224,252,287,4.0],"ArmorDefense":[151,189,222,254,267,4.0],"SKILL":[100,100,100,100,100,2.0]},"Cape":{"DecreaseWeaponDamage":[893,1400,1800,2700,3400,1.0],"DamageRatio":[722,1200,1500,2200,2600,1.0],"DecreaseCriticalDamage":[548,868,1100,1500,1900,2.4],"HardHit":[505,746,934,1400,1600,1.0],"WeaponFixingDamage":[650,702,803,914,962,3.2],"WeaponAccuracy":[270,270,276,306,342,4.0],"Critical":[238,238,245,287,308,4.0],"ArmorDefense":[170,214,255,290,303,4.0],"SKILL":[100,100,100,100,100,2.0]},"Boots":{"MoveSpeed":[2900,2900,3100,3300,3300,2.4],"WeaponFixingDamage":[706,763,903,1000,1100,3.2],"DefenseRatio":[185,367,519,785,977,1.0],"Perfect":[245,362,453,667,780,1.0],"WeaponAccuracy":[288,288,306,342,372,4.0],"Critical":[266,266,280,315,350,4.0],"ArmorDefense":[191,240,284,325,339,4.0],"SKILL":[100,100,100,100,100,2.0]},"Earring":{"STR":[688,1100,1300,2000,2400,1.6],"MoveSpeed":[1800,1800,1900,2100,2100,1.6],"WeaponFixingDamage":[904,976,1100,1300,1300,4.8],"WeaponAccuracy":[378,378,396,438,480,4.8],"ArmorDefense":[252,317,377,431,452,4.8],"Critical":[336,336,350,399,441,4.8],"AGI":[133,133,132,215,241,1.6],"SKILL":[100,100,100,100,100,2.0]},"Necklace":{"CombatSpeed":[1200,1800,2300,3100,3500,1.6],"STR":[817,1300,1700,2300,2700,1.6],"WeaponFixingDamage":[1000,1100,1300,1500,1500,4.8],"WeaponAccuracy":[426,426,450,504,564,4.8],"ArmorDefense":[293,369,437,500,525,4.8],"Critical":[392,392,406,462,511,4.8],"AGI":[165,165,170,240,279,1.6],"SKILL":[100,100,100,100,100,2.0]},"Ring":{"STR":[602,960,1200,1600,1900,1.6],"WeaponFixingDamage":[791,854,970,1100,1100,4.8],"WeaponAccuracy":[318,318,336,378,414,4.8],"ArmorDefense":[211,265,316,360,377,4.8],"Critical":[294,294,301,350,371,4.8],"AGI":[120,120,113,171,190,1.6],"SKILL":[200,200,200,200,200,1.7]}};
