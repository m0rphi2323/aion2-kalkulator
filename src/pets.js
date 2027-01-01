// Pets (Namen und Seelen-Gebiete: wikily.gg, Dezember 2026). Art (c Cogni, f Fera, n Natura, v Varian, s Spezial) | Gebiet (V Verteron, A Altgard, B beide, X Abgrund, - keins) | Englisch | Deutsch | Bild
// Reihenfolge nur am Ende erweitern, Build-Links speichern die Position.
const PETS = `c|V|Krall Laborer|Fronarbeiter (Krall)|KrallReg_01
c|VX|Klaw|Klaw|Neuth_01
c|B|Manduri Fighter|Kämpfer (Manduri)|ManduriWar_01
c|V|Krall Warshaman|Schamane (Krall)|KrallPrst_01
c|A|Varg Berserker|Berserker (Varg)|Varg_03
c|V|Krall Warrior|Krieger (Krall)|KrallWar_01
c|AX|Klaw Scout|Aufklärer (Klaw)|Neuth_02
c|X|Nagarant Guardian Warrior|Hüterkrieger (Nagarant)|NagaElite_04
c|B|Elite Manduri Fighter|Mandurikämpfer (Elite)|ManduriWar_01_V01
c|V|Aullaeu Shaman|Schamane (Aulau)|OwlMag_01
c|A|Mumu Warrior|Krieger (Momo)|SkurvWar_01
c|B|Biruta|Biruta|VirotaWar_01
c|B|Kuru Worker|Arbeiter (Kuru)|Kuru_01
c|B|Kuru Tinkerer|Knecht (Kuru)|Kuru_02
c|B|Kuru Overseer|Aufseher (Kuru)|Kuru_03
c|-|Urugugu Brawler|Streiter (Urugugu)|OwlSoldier_09
c|-|Sentinel K'nash|Überwachungswaffe K'nash|BeritraD_04
c|-|Phantasmal Lakshmi|Phantom-Lakshmi|NagaElite_01
c|B|Manduri Trebuchet Worker|Schleuderer (Manduri)|ManduriRng_01
c|A|Biruta Herbalist|Kräutersammler (Biruta)|VirotaRag_01
c|V|Enhanced Krall Combatant|Verstärkter Kampfsoldat (Krall)|KrallWar_01_V01
c|V|Enhanced Krall Sentry|Verstärkter Wachsoldat (Krall)|KrallWar_01_V02
c|-|Predator Saraswati|Verschlinger Saraswati|NagaElite_02
c|X|Naga Elite Priest|Elitepriester (Naga)|NagaElite_03
c|B|Dratona|Dratona|Dratona_01
c|B|Drakan Watcher|Wächter (Drakan)|Drakan_02
c|B|Dracuni Herbalist|Kräutersammler (Dracuni)|Dracuni_01
c|B|Kerubar|Kerubar|Cherubim_01
c|B|Kerubian|Kerubian|Cherubim_02
c|A|Mumu Worker|Arbeiter (Momo)|SkurvWar_02
c|V|Elite Klaw|Klaw (Elite)|Neuth_03
c|B|Modified Lupyllini|Modifizierte Lupyllini|Lufilini_01
c|A|Addicted Shulak Cart Worker|Vergifteter Kärrner (Shulak)|AddShulack_03
c|B|Kerubiel|Kerubiel|Cherubim_03
c|B|Decomposed Lupyllini|Korrumpierte Lupyllini|Lufilini_01_V01
c|-|Aultross's Doppelganger|Aultross' Trugbild|Owltros_02
c|-|Pretor Veil Administrator|Pretor-Schleierverwalter|PretorBoss_01
c|-|Furious Feruk|Rasender Feruk|Ferk_01
c|-|Mumu Overseer|Aufseher (Momo)|SkurvWar_04
c|-|Elite Dratona|Dratona (Elite)|Dratona_03
c|-|Dratona Tinkerer|Knecht (Dratona)|Dratona_01_V01
f|B|Fossa|Fossa|Fossa_01
f|V|Sparkie|Sparkie|SparkyOd_01
f|B|Potcrab|Topfkrabbe|Crab_01
f|V|Baby Odyle Spider|Odspinnling|OdSpider_01
f|B|Skyray|Mantaris|Skyray_01
f|BX|Drakan Guard Dog|Wachhund (Drakan)|BeritraC_03
f|B|Kailin|Kailin|Kailin_01
f|BX|Slink|Slink|Lepisma_01
f|B|Ashen Spider|Aschgraue Spinne|OdSpider_03
f|B|Mutated Aberrant Odyle Spider|Mutierte Odspinnen-Abart|OdSpider_04_V01
f|B|Crasaur|Crasaur|Phaini_01
f|A|Withered Branch Spider|Dürrastspinne|OdSpider_03_V01
f|B|Giant Sparkie|Riesensparkie|SparkyOd_02
f|V|Skama|Skama|Fish_01
f|V|Lupyllini|Lupyllini|Lufilini_02
f|V|Male Crestlich|Crestlichhahn|Crestlich_02
f|B|Airon|Airon|Airon_01
f|V|Crestlich|Crestlich|Crestlich_01
f|V|Cave Bat|Fledermaus (Höhle)|CaveBat_01
f|B|Ursus|Ursus|Ursuss_01
f|B|Sylphen|Sylphen|Muta_01
f|A|Armadon|Armadon|Mole_01
f|V|Aberrant Armadon|Armadon-Abart|Mole_01_V01
f|V|Aberrant Potcrab|Topfkrabben-Abart|Crab_01_V01
f|V|Giant Bee|Königsbiene|Bee_01
f|B|Starturtle|Sternenschildkröte|Starturtle_01
f|B|Papis|Papis|Papis_01
f|B|Scorpion|Skorpion|Scorpion_01
f|A|Cadaver Insectoid|Leicheninsektoid|AltBug_01
f|A|Tog|Tog|Tog_01
f|X|Spider|Spinne|Spider_01
f|BX|Unstable Spider|Instabile Spinne|Spider_01_V01
f|VX|Aberrant Skama|Skama-Abart|Fish_01_V01
f|V|Karnif|Karnif|Kalnif_01
f|VX|Modified Karnif|Modifizierter Karnif|Kalnif_02
f|A|Tayga|Tayga|Tayga_01
f|V|Zaif|Zaif|Zaif_01
f|-|Flame Barghest|Flammenbalgest|Balgest_01
f|B|Vivel|Vivel|GraveBat_01
f|A|Basilisk|Basilisk|Basilisk_01
f|B|Aberrant Bee|Bienen-Abart|Bee_01_V01
f|B|Aberrant Coradon|Coradon-Abart|Coradon_01_V01
f|B|Young Kailin|Kailinjunges|Kailin_01_V01
f|BX|Young Slink|Slinkjunges|Lepisma_01_V01
f|B|Young Ursus|Ursusjunges|Ursuss_01_V01
f|B|Aberrant Zaif|Zaif-Abart|Zaif_01_CV02
f|B|Aberrant Tog|Tog-Abart|Tog_01_CV01
f|V|Mutated Cadaver Insectoid|Mutiertes Leicheninsektoid|AltBug_01_CV02
f|AX|Eternal Coradon|Ewiger Coradon|Coradon_01_V04
f|A|Mutated Ursus|Mutierter Ursus|Ursuss_01_CV01
f|B|Brax|Brax|Brax_01
f|A|Tamed Karnif|Gezähmter Karnif|Kalnif_01_V01
f|V|Tamed Zaif|Gezähmter Zaif|Zaif_01_V01
f|-|Kernon|Kernon|Keneir_01
f|-|Aberrant Odyle Spider|Odspinnen-Abart|OdSpider_04
f|-|Elite Keneire|Keneire (Elite)|Keneir_01_V01
f|-|Elite Ursus|Ursus (Elite)|UrsussElite_01
f|-|Grave Rat|Ratte (Grab)|GraveRat_01
f|-|Coradon|Coradon|Coradon_01
f|-|Elite Karnif|Karnif (Elite)|KalnifElite_01
f|-|Young Tog|Togjunges|Tog_01_V01
f|-|Ashen Lupyllini|Aschgraue Lupyllini|Lufilini_02_CV01
f|-|Mutated Insectoid Valka|Valka-Insektoidmutant|Bug_01
f|-|Venomous Insect Sram|Todesgiftinsektoid Sram|Bug_02
f|-|Ashen Basilisk|Aschgrauer Basilisk|Basilisk_01_CV01
n|V|Forest Specter|Waldgeistwesen|ForestWisp_01
n|V|Fungie|Fungie|Fungy_01
n|VX|Withered Agrint|Dürrer Agrint|Agrint_02
n|V|Konutin Worker|Arbeiter (Konutin)|Conuti_02
n|B|Forest Spirit|Waldgeist|ForestEle_01
n|B|Mutated Forest Spirit|Mutierter Waldgeist|ForestEle_01_V01
n|B|Gravi|Gravi|Gravi_01
n|B|Magic Gravi|Magiegravi|Gravi_02
n|B|Large Leaf Gravi|Großblattgravi|Gravi_03
n|-|Black Smoke Murute|Schwarzrauch Murute|AshGuard_01
n|BX|Stone Spirit|Steingeist|EarthEleOd_01
n|VX|Nepenthes|Nepenthes|Rafflesia_01
n|-|Ultimate Fire Spirit|Ultimativer Feuergeist|FireEle_04
n|V|Fungen|Fungen|Fungus_01
n|-|Ultimate Water Spirit|Ultimativer Wassergeist|WaterEle_04
n|-|Red Spark Ignus|Rotflamme Ignus|FireGuard_01
n|B|Lesser Wind Spirit|Geringer Windgeist|WindEle_01
n|B|Intermediate Wind Spirit|Mittlerer Windgeist|WindEle_02
n|B|Superior Wind Spirit|Großer Windgeist|WindEle_03
n|B|Superior Fire Spirit|Großer Feuergeist|FireEle_03
n|-|Ultimate Earth Spirit|Ultimativer Erdgeist|EarthEle_04
n|V|Forest Guardian|Waldhüter|ForestArc_01
n|BX|Thin Agrint|Kahler Agrint|Agrint_01_V01
n|BX|Black Spirit|Dunkler Naturgeist|DarkEle_01
n|BX|Zelophi|Zelophi|Jellofi_01
n|V|Lesser Water Spirit|Geringer Wassergeist|WaterEle_01
n|B|Intermediate Water Spirit|Mittlerer Wassergeist|WaterEle_02
n|B|Superior Water Spirit|Großer Wassergeist|WaterEle_03
n|V|Lesser Earth Spirit|Geringer Erdgeist|EarthEle_01
n|B|Intermediate Earth Spirit|Mittlerer Erdgeist|EarthEle_02
n|B|Superior Earth Spirit|Großer Erdgeist|EarthEle_03
n|B|Lesser Fire Spirit|Geringer Feuergeist|FireEle_01
n|B|Intermediate Fire Spirit|Mittlerer Feuergeist|FireEle_02
n|X|Spirit King's Bodyguard Warrior|Wachkrieger des Geisterfürsten|EleGuard_01
n|A|Odyle Stone Spirit|Odfelsgeist|EarthEleOd_01_CV01
n|V|Drana Spore|Dranaspore|ForestEle_01_CV01
n|A|Ashen Dionae|Aschgrauer Dionae|Dionaea_01_V01
n|B|Rafflesia|Rafflesia|Rafflesia_01_CV01
n|A|Mutated Forest Guardian|Waldhüter (Mutierter Wald)|ForestArc_01_CV01
n|BX|Agrint|Agrint|Agrint_01
n|A|Ashen Agrint|Aschgrauer Agrint|Agrint_01_CV01
n|V|Dry Leaf Agrint|Trockenblattagrint|Agrint_01_V02
n|-|Ultimate Wind Spirit|Ultimativer Windgeist|WindEle_04
n|-|Dionae|Dionae|Dionaea_01
n|-|Dried Up Forest Guardian|Waldhüter (Verdorrter Wald)|ForestArc_01_V01
n|-|Forest Dionae|Dionae (Wald)|Dionaea_01_CV01
n|-|Ancient Spirit|Uralter Naturgeist|Gartua_01_V01
n|-|Elite Poisonous Spore Fungen|Giftsporenfungen (Elite)|ToxFungus_01
v|AX|Swarm|Schwarm|AbyssSwarm_01
v|-|Krao Mutant|Kraomutant|KraoElite_01
v|B|Drakan Probe|Sonde (Drakan)|BeritraC_06
v|A|Slime|Schleim|Slime_01
v|VX|Contaminated Slime|Verseuchter Schleim|Slime_02
v|A|Vigilant Oculazen|Wachsamer Oculazen|Oculazen_01
v|B|Oculazen|Oculazen|Oculazen_02
v|-|Krao Test Subject|Kraoversuchsobjekt|KraoWar_01
v|-|Harcon|Harcon|KraoElite_03
v|BX|Kalgolem|Kalgolem|Kalgolem_01
v|V|Pino|Pino|Pino_01
v|V|Pino Worker|Arbeiter (Pino)|Pino_02
v|-|Krao Seal Guardian|Krao-Siegelhüter|KraoElite_02
v|BX|Blue Kalgolem|Blauer Kalgolem|Kalgolem_02
v|A|Parasite Swarm|Parasitenschwarm|AbyssSwarm_02
v|B|Forest Monster|Waldmonster|BigMan_01_V01
v|B|Drana Mutant Brute|Drana-Mutantenbrecher|DranaVar_02
v|X|Silver Blade Rotan|Silberklinge Rotan|Rotan_01
v|-|Flame Stone Guardian Statue|Wächterstatue (Flammenstein)|Gargoyle_01
v|A|Duduka Worker|Arbeiter (Duduka)|Duduka_01
v|A|Duduka Trebuchet Worker|Schleuderer (Duduka)|Duduka_02
v|V|Guardite|Gardith|Guardit_01
v|V|Dark Spirit|Schattengeist|Specter_01
v|A|Drana Slime|Dranaschleim|Slime_02_CV01
v|V|Drana Swarm|Dranaschwarm|AbyssSwarm_01_CV01
v|VX|Marsh Targon|Targon (Sümpfe)|BigMan_01_V02
v|A|Distorted Mutant|Deformierter Mutant|BigMan_01_CV01
v|A|Drakana Kalgolem|Drakana-Kalgolem|Kalgolem_01_V02
v|A|Poison Blood|Giftblut|FafBlood_02
v|A|Congealed Drana|Geronnenes Drana|DranaVar_06
v|A|Cadaver Cleaner|Leichenfresser|Imp_01
v|B|Drana Predator|Dranaverschlinger|DranaVar_03
v|A|Faded Predator|Verblasster Verschlinger|DranaVar_03_CV01
v|AX|Faded Mutant|Ermatteter Mutant|DranaVar_01_CV01
v|AX|Faded Mutant Brute|Verblasster Mutantenbrecher|DranaVar_02_CV01
v|A|Faded Floater|Verblasster Schweber|DranaVar_04_CV01
v|A|Drana Mutant|Dranamutant|DranaVar_01
v|V|Elite Guardite|Gardith (Elite)|Guardit_03
v|V|Watcher Guardite|Wächter-Gardith|Guardit_02
v|A|Faded Drana|Verblasstes Drana|DranaVar_06_CV01
v|A|Mudthorn|Mudthorn|FafBlood_02_CV01
v|A|Soulless Corpse Gnat|Seelenlose Leichenschnake|CorpeSpider_01_V01
v|-|Gatekeeper Pinopi|Torwächter Pinopi|PinoBoss_01
v|-|Elite Soulless Corpse Gnat|Seelenlose Leichenschnake (Elite)|CorpeSpider_01
v|-|Swamp Monster|Sumpfmonster|BigMan_01
v|-|Drana Contaminant|Dranakontaminant|DranaVar_04
s|-|Swift Lugi|Flinker Lugi|ShugoBeast_01
s|-|Wandering Merchant Lugi|Wanderhändler-Lugi|ShugoBeast_02
s|-|Pagati|Pagati|Pagati_01
s|-|Sky Whale|Himmelswal|!Icon_BMShop_Vehicle_A_SkyWhale_01
s|-|Frosty Snowman|Schneeflocken-Schneemann|!Icon_BMShop_Vehicle_A_Snowman_01
s|-|Pom-Pom Hat Snowman|Schneemann mit Bommelkapuze|!Icon_BMShop_Vehicle_A_Snowman_02
s|-|White Bunny|Weißes Häschen|Rabbit_01
s|-|Moon|Mond|Pajama_01
s|-|Babymeow|Kleines Kätzchen|Cat_01
s|-|Prissypaws|Hochnäsiges Kätzchen|Cat_02
s|-|Azure Flame Kumiho|Azurflammen-Kumiho|Gumiho_01
s|-|Glossy Pink Puppy|Rosaglanz-Welpe|Balloon_01
s|-|Umbral Shadow Unicorn|Schatteneinhorn des Abgrunds|Horse_01_CV01
s|-|Chonky Hamster|Stämmiger Hamster|Hamster_01
s|-|Goodnight Teddy Bear|Gute-Nacht-Teddybär|BabyBear_01
s|-|Pumpkin Carriage|Kürbiskutsche|Pumpkin_01
s|-|Little Ghost|Kleiner Geist|Ghost_01
s|-|Wool Felt Reindeer|Wollfilz-Rentier|Xmas_01
s|-|Reindeer Sleigh|Rentierschlitten|Xmas_02
s|-|Black Dragon|Schwarzer Drache|BlackDragon_01`.split('\n').map(l=>{ const [g,r,en,de,ic]=l.split('|'); return {g,r,en,de,ic}; });
