// Flügel und Titel (Werte: metabot.gg und aion2data.com, Januar 2027). Reihenfolge nur am Ende erweitern, Build-Links speichern die Position.
const fxOf = t => t ? t.split(',').map(x=>{ const [k,v]=x.split(':'); return [k,parseInt(v),v.endsWith('*')]; }) : [];
// Spielnummern | Güte | Englisch | Deutsch | Bild | angelegt | im Besitz (* wächst von +1 bis +10)
const WINGS = `30202100,40202100|u|Abyssal Waves Wings|Abgrundwellenflügel|B_021|FixingDamage:60,PvEAmplifyDamage:350,PvEDecreaseDamage:350,CoolTimeDecrease:400|FixingDamage:10,Defense:100,Accuracy:20
30500200,40500200|u|Ancient Aullaeu Wings|Flügel des uralten Aulaus|E_002|FixingDamage:60,Defense:400,MPMax:250,MPRegen:90|Accuracy:20,DefensePierce:100,Critical:25
30101200,40101200|u|Black Fragment Wings|Schwarzsplitterflügel|A_012|Critical:35,CriticalAddDamage:95,HPMax:500,HPRegen:250|Evasion:20,Block:20,FixingDamage:10
30600300,40600300|u|Blue Butterfly Wings|Flügel des Blauschmetterlings|F_003|Defense:400,HPMax:500,HpPotionRegen:300,HpPotionRate:500|Accuracy:20,DefensePierce:100,Critical:25
30400400,40400400|u|Blue Wave Wings|Blauwellenflügel|D_004|Evasion:35,CriticalResist:35,MPMax:250,MPRegen:90|CriticalResist:20,BackAttackCriticalResist:40,PvEAddDamage:20
30100300,40100300|u|Brawler Wings|Flügel des Streiters|A_003|AbnormalResistance:300,AbnormalAccuracy:300,HPMax:500,Defense:400|AbnormalAccuracy:250,PvPAmplifyDamage:100,PvPDamageDefense:100
30201900,40201900|u|Dark Veil Wings|Dunkelschleierflügel|B_019|AmplifyAllDamage:250,FixingDamage:60,BossNpcDefense:500,BossNpcDecreaseDamage:350|AmplifyAllDamage:100,BossNpcDefense:300,PvEAddDamage:20
30202000,40202000|u|Dead Ego Wings|Flügel des erloschenen Egos|B_020|DefensePierce:500,HardHit:300,Restoration:300,IronWall:300|Defense:100,Accuracy:20,PvEDecreaseDamage:100
30200701,30200702,40200701,40200702|u|Dramata Nest Wings|Dramatha-Nest-Flügel|B_007a|PvEAddDamage:95,PvEDamageDefense:500,PvEAccuracy:45,PvEAmplifyDamage:350|FixingDamage:10,Block:20,PvEAmplifyDamage:100
30101000,40101000|u|Forest Spirit Wings|Waldgeistflügel|A_010|DecreaseDamage:250,Defense:400,BossNpcAddDamage:95,BossNpcAmplifyDamage:350|DecreaseDamage:100,BossNpcAddDamage:30,Accuracy:20
30201400,40201400|u|Kromede Wings|Kromedes Flügel|B_014|FixingDamage:60,Critical:35,HPMax:500,HPRegen:250|HPMax:50,HPRegen:50,FixingDamage:10
30100500,40100500|u|Nightmare Wings|Albtraumflügel|A_005|BossNpcAmplifyDamage:350,FixingDamage:60,Critical:35,Accuracy:35|BossNpcAddDamage:20,BossNpcDefense:300,PvEAmplifyDamage:100
30401600,40401600|u|Ornate Golden Motif Wings|Flügel mit kunstvollem goldenen Motiv|D_016|Accuracy:35,Critical:35,BlockPierce:60,HardHit:300|FixingDamage:10,Defense:100,Accuracy:20
30400300,40400300|u|Radiant Love Wings|Strahlende Liebesflügel|D_003|Defense:400,Evasion:35,HpPotionRate:550,MPRegen:90|BackAttackDamage:10,Critical:25,Accuracy:20
30400500,40400500|u|Springflower Butterfly Wings|Flügel des Frühlingsblumenfalters|D_005|DefensePierce:500,BlockPierce:60,FixingDamage:60,Accuracy:35|Evasion:20,Block:20,FrontAttackDamage:20
30101100,40101100|u|Talisra Wings|Flügel der Talisra der Leere|A_011|FixingDamage:60,Accuracy:35,CoolTimeDecrease:400,Defense:400|Defense:100,FixingDamage:10,Accuracy:20
30200100,30200101,40200100,40200101|u|Ultimate Daeva Wings|Meisterhafte Daeva-Flügel|B_001a|HPMax:500,MPMax:250,DefensePierce:500,Critical:35|DefensePierce:100,Accuracy:20,FixingDamage:10
30300300,40300300|l|Conqueror Wings|Flügel des Eroberers|C_003|Defense:300,BossNpcAddDamage:80,BossNpcDefense:400|BossNpcAddDamage:20,PvEDecreaseDamage:100,Evasion:100*
30500101,40500101|l|Glorious Wings|Glorreiche Flügel|E_001a|MPUseDecrease:300,MPMax:200,MPRegen:80|Defense:100,Critical:25,AmplifyHpHealGet:300*
30600200,40600200|l|Odyle Wings|Odflügel|F_002|HPMax:400,MPMax:200,MPRegen:80|FixingDamage:10,MPMax:50,Restoration:300*
30500100,40500100|l|Sealing Wings|Siegelflügel|E_001|HPMax:400,HPRegen:200,AmplifyHpHealGet:500|FixingDamage:10,Accuracy:20,Block:100*
30400200,40400200|l|Spirit Wings|Naturgeistflügel|D_002|HPMax:400,Defense:300,Block:50|Defense:100,MPMax:50,PvEDamageDefense:300*
30200700,30200703,40200700,40200703|l|Superior Daeva Wings|Hochwertige Daeva-Flügel|B_007c|HPMax:400,MPMax:200,Accuracy:25|Defense:100,FrontAttackCriticalResist:40,CriticalResist:100*
30100301,40100301|l|Warrior Wings|Flügel des Kriegers|A_003a|AbnormalAccuracy:300,Defense:300,MPMax:200|AbnormalResistance:250,PvPDecreaseDamage:100
30200400,40200400|r|Aullaeu Wings|Flügel des Aulaus|B_004|MPMax:200,MPRegen:50|HPMax:50,HPRegen:50*
30600100,40600100|r|Fairy's Dream Wings|Feentraumflügel|F_001|HpPotionRegen:300,HpPotionRate:500|HPMax:50
30200500,30200503,40200500,40200503|r|Intermediate Daeva Wings|Fortgeschrittene Daeva-Flügel|B_005|HPMax:300,Defense:200|FixingDamage:10,HPMax:500*
30400900,40400900|r|Violet Butterfly Wings|Flügel des Veilchenschmetterlings|D_009|FixingDamage:40,Defense:200|HPMax:50,HPRegen:50*
30200600,30200601,40200600,40200601|c|Lesser Daeva Wings|Geringe Daeva-Flügel|B_006|HPMax:200|HPMax:50`.split('\n').map(l=>{ const a=l.split('|'); return {ids:a[0].split(','),g:a[1],en:a[2],de:a[3],ic:'Icon_Wing'+a[4],eq:fxOf(a[5]),ow:fxOf(a[6])}; });
// Fraktion als erste Ziffer der Spielnummer (1 Elyos, 2 Asmodier, 3 beide) | Rest der Nummer | Englisch | Deutsch | Kategorie | Werte im Besitz
const TITLES = `1|1010001|Draped in Sky|Himmelsbekleidet|q|Accuracy:5
2|1010001|Wind-Adorned|Vom Wind umhüllt|q|Accuracy:5
1|1010002|Discerner of Illusions|Illusionserkenner|q|Critical:5
2|1010002|Keeper of Faith|Beschützer des Glaubens|q|Critical:5
1|1010003|Illusion Illuminator|Enthüller der Illusion|q|Defense:20
2|1010003|Severer of Cursed Bonds|Fluchbrecher|q|Defense:20
12|1010004|Grasper of the Core|Der die Urquelle berührt|q|FixingDamage:2
12|1010005|Overcame the Abyss||q|Critical:10
12|1020001|Everything Has Its Use|Alles dient einem Zweck|q|HpPotionRate:100
1|1020002|Nausea! Heartburn! Indigestion!|Übelkeit! Sodbrennen! Magenschmerzen!|q|BattleHPRegen:5
2|1020002|Safe and Sound|Sicher und wohlauf|q|BattleHPRegen:5
1|1020003|Light Fades but the Glass Remains|Verflossenes Licht, zurückgelassener Kelch|q|HpPotionRegen:2
2|1020003|Even If I Must Give My All|Selbstaufopfernd|q|HpPotionRegen:2
1|1020004|The Truth Left Unspoken|Die unausgesprochene Aufrichtigkeit|q|MPRegen:5
2|1020004|I Tried So Hard...|Ich habe mich so bemüht …|q|MPRegen:5
1|1020005|Lingering Warmth|Anhaltende Wärme|q|RestHPRegen:10
2|1020005|Training Instructor|Ausbilder|q|RestHPRegen:10
1|1020006|Infinite Labor|Unermüdliche Arbeitskraft|q|Critical:5
2|1020006|IDIOT|Schon wieder reingelegt|q|Critical:5
1|1020007|Moving Forward, Even Without Paradise|Auch ohne das Paradies weiterzuleben|q|SealStoneAddDamage:1
2|1020007|All Warfare Is Based on Deception|Alle Kriegsführung basiert auf Täuschung|q|SealStoneAddDamage:1
1|1020008|Dawn Shines Through the Mirage|Morgendämmerung scheint durch die Fata Morgana|q|BattleMPRegen:5
2|1020008|Gullible|Leichtgläubig|q|BattleMPRegen:5
1|1020009|New Perspective|Neue Perspektive|q|Stamina:100
2|1020009|Lie Detector|Lügendetektor|q|Stamina:100
1|1020010|Witness of the Hidden Truth|Zeuge der verborgenen Wahrheit|q|Accuracy:5
2|1020010|Lingering Warmth|Anhaltende Wärme|q|Accuracy:5
1|1020011|Give and Take|Geben und Nehmen|q|RestSPRegen:5
2|1020011|New Perspective|Neue Perspektive|q|RestSPRegen:5
1|1020012|Why Isn't This Working?|Warum funktioniert das nicht?|q|BattleHPRegen:5
2|1020012|Verteron Traveler|Reisender Verterons|q|BattleHPRegen:5
1|1020013|Violence Solves Everything|Gewalt ist manchmal die Lösung|q|RestSPRegen:5
2|1020013|Early Adopter|Frühanwender|q|RestSPRegen:5
1|1020014|No Fighting During Cutscenes|Keine Kämpfe während der Verwandlung|q|SealStoneAddDamage:1
2|1020014|Burdened with Responsibility|Von Verantwortung belastet|q|SealStoneAddDamage:1
1|1020015|Altgard Traveler|Reisender Altgards|q|Defense:10
2|1020015|Sapling Planter|Setzlingspflanzer|q|Defense:10
1|1020016|Early Adopter|Frühanwender|q|RestHPRegen:10
2|1020016|Answer in Mind|Die Antwort steht schon fest|q|RestHPRegen:10
1|1020017|Immovable Mask|Unabnehmbare Maske|q|RestHPRegen:10
2|1020017|Give and Take|Geben und Nehmen|q|RestHPRegen:10
1|1020018|Humane|Menschlich|q|RestSPRegen:5
2|1020018|Watch My Back|Gib mir Rückendeckung!|q|RestSPRegen:5
1|1020019|Stay Clear|Halte bloß Abstand|q|RestHPRegen:10
2|1020019|Guerilla Fighter|Guerillakämpfer|q|RestHPRegen:10
1|1020020|Get to Work!|Den willst du benutzen?|q|FixingDamage:1
2|1020020|Last Hurrah|Ein würdiger Abschluss|q|FixingDamage:1
1|1020021|I'll Put You to Rest|Ich werde dich erlösen|q|FrontAttackDamage:2
2|1020021|Little Brat|Frechdachs|q|FrontAttackDamage:2
1|1020022|Misaligned Fengshui|Gestörte Harmonie|q|MPRegen:5
2|1020022|Always It|Immer der Fänger, nie der Gejagte|q|MPRegen:5
1|1020023|Deja Vu|Déjà-vu|q|Accuracy:5
2|1020023|Fight Poison with Poison|Mit Gift gegen Gift|q|Accuracy:5
1|1020024|Air Filter|Luftreiniger|q|Evasion:5
2|1020024|Heartbreaker|Herzensbrecher|q|Evasion:5
1|1020025|The Road Goes Ever On|Im Alltag entdeckt|q|HpPotionRate:150
2|1020025|Stay Clear|Halte bloß Abstand|q|HpPotionRate:150
1|1020026|The Greater Threat Lies Within|Die größere Gefahr liegt im Inneren|q|CriticalAddDamage:2
2|1020026|I Leave the Rest to You|Den Rest überlasse ich dir|q|CriticalAddDamage:2
1|1020027|Decay Is a Kind of Growth|Zerfall ist auch Wachstum|q|BattleHPRegen:5
2|1020027|Stuntman||q|BattleHPRegen:5
1|1020028|See Ya Later|Lass uns mal was essen gehen|q|MPRegen:5
2|1020028|Surprise Cameo|Überraschungsauftritt|q|MPRegen:5
1|1020029|Pandora's Box|Büchse der Pandora|q|BattleHPRegen:5
2|1020029|Driving the Highway to Hell|Auf dem Highway zur Hölle|q|BattleHPRegen:5
1|1020030|Secret Stash|Versteckter Honigtopf|q|Evasion:5
2|1020030|Let's Live Together!|Lasst uns zusammen leben!|q|Evasion:5
1|1020031|Calm After the Storm|Ruhe nach dem Sturm|q|HPRegen:5
2|1020031|Heir of Sparks|Erbe der Glut|q|HPRegen:5
1|1020032|Patient Like Stone|Geduldig wie ein Fels|q|HpPotionRate:150
2|1020032|Sculptor|Bildhauer|q|HpPotionRate:150
1|1020033|A Greater Calling|Eine höhere Berufung|q|Defense:10
2|1020033|Volunteer|Freiwilliger|q|Defense:10
1|1020034|Failed Entrepreneur|Gescheitertes Investitionskonzept|q|Accuracy:10
2|1020034|Lifeguard|Lebensretter|q|Accuracy:10
1|1020035|Mushroom Hunter|Pilzjäger|q|BattleMPRegen:5
2|1020035|Stomach Filling|Essenslieferant|q|BattleMPRegen:5
1|1020036|Soulmate|Seelenverwandter|q|RestHPRegen:10
2|1020036|Good Chemistry|Gute Teamchemie|q|RestHPRegen:10
1|1020037|Weekend Farmer|Wochenendlandwirt|q|HPMax:90
2|1020037|The Road Goes Ever On|Im Alltag entdeckt|q|HPMax:90
1|1020038|Mad Scientist|Verrückter Wissenschaftler|q|DefensePierce:20
2|1020038|Celebrity|Berühmtheit|q|DefensePierce:20
1|1020039|Dutiful|Zur Mission berufen|q|MPRegen:5
2|1020039|Worst of the Worst|Von Übel zu Übel|q|MPRegen:5
1|1020040|Balance Restored|Die Gerechtigkeit wird siegen|q|FrontAttackDefense:30
2|1020040|I Believe What I See|Das glaube ich erst, wenn ich es sehe|q|FrontAttackDefense:30
1|1020041|Angel Investor|Frühinvestor|q|RestSPRegen:5
2|1020041|Action over Words|Probieren geht über Studieren|q|RestSPRegen:5
1|1020042|Names Lost in the Wind|Im Wind verbliebener Name|q|HPRegen:10
2|1020042|Beasts Leave Behind a Stench|Bestien hinterlassen Gestank|q|HPRegen:10
1|1020043|Human Vitamin|Stimmungsaufheller|q|HpPotionRate:200
2|1020043|People Leave Memories|Menschen hinterlassen Erinnerungen|q|HpPotionRate:200
1|1020044|Endless Hunt|Endlose Jagd|q|HPRegen:10
2|1020044|Didn't Read the Fine Print|Lies das Kleingedruckte|q|HPRegen:10
1|1020045|Scorching Wind|Wind in der Glut|q|RestMPRegen:5
2|1020045|Food, Please|Füttere mich!|q|RestMPRegen:5
1|1020046|Volunteer|Freiwilliger|q|HpPotionRate:200
2|1020046|Even Better|Umso besser|q|HpPotionRate:200
1|1020047|Headswap|Kopftausch|q|Accuracy:10
2|1020047|Team Player|Teamplayer|q|Accuracy:10
1|1020048|Full of Soul|Voller Seele|q|FixingDamage:2
2|1020048|Needs Intensive Care|Notfallpatient|q|FixingDamage:2
1|1020049|Transcender of Time|Transzendenter der Zeit|q|HPRegen:10
2|1020049|Solo Player|Soloplayer|q|HPRegen:10
1|1020050|Leaves a Sour Taste|Wo Feuer war, bleibt Asche|q|HPRegen:10
2|1020050|Daditude|Mit Vaterherz|q|HPRegen:10
1|1020051|At Wandering's End|Am Ende des Treibens|q|Defense:20
2|1020051|Going Beyond Time|Jenseits der Zeit|q|Defense:20
1|1020052|Drifting Swan|Treibender Schwan|q|BattleHPRegen:10
2|1020052|My Instructor|Mein Ausbilder|q|BattleHPRegen:10
1|1020053|Godforsaken|Keine Antwort|q|BackAttackDefense:30
2|1020053|Everybody Has to Start Somewhere|Jeder fängt mal klein an|q|BackAttackDefense:30
1|1020054|Living Fossil|Lebendes Fossil|q|HPMax:90
2|1020054|How Have You Been?|Geht es dir gut?|q|HPMax:90
1|1020055|Take Care of Yourself|Pass auf dich auf|q|CriticalResist:10
2|1020055|Living Fossil|Lebendes Fossil|q|CriticalResist:10
1|1020056|Sculptor|Bildhauer|q|MPRegen:5
2|1020056|Full of Soul|Voller Seele|q|MPRegen:5
1|1020057|Not to Be Missed|Nicht zu verpassen|q|Critical:10
2|1020057|Forever in Our Hearts|In Erinnerungen lebend|q|Critical:10
1|1020058|Courage to Face Flaws|Mut, sich Schwächen zu stellen|q|HpPotionRegen:4
2|1020058|Ritualist|Erzpriester|q|HpPotionRegen:4
1|1020059|The Market is Unforgiving||q|FrontAttackDamage:2
2|1020059|Rumor Has It||q|FrontAttackDamage:2
1|1020060|Reduce, Reuse, Recycle||q|HPMax:10
2|1020060|Not All That Glitters is Gold||q|HPMax:10
1|1020061|Defending Market Shares||q|MPRegen:5
2|1020061|Return of the Ring||q|MPRegen:5
1|1020062|At the Edge of a Cliff||q|FrontAttackCritical:5
2|1020062|Vortex of Fate||q|FrontAttackCritical:5
1|1020063|Tongue Tied||q|HPRegen:5
2|1020063|Field Manager||q|HPRegen:5
1|1020064|Top Secret||q|Defense:10
2|1020064|A Change of Perspective||q|Defense:10
1|1020065|Has Impeccable Taste||q|HPMax:10
2|1020065|Daeva Live To Eat||q|HPMax:10
1|1020066|Lose to Win||q|CriticalAddDamage:2
2|1020066|Winter Is Coming||q|CriticalAddDamage:2
1|1020067|Help Has Arrived||q|MPMax:10
2|1020067|Master of Press Resistance||q|MPMax:10
1|1020068|Survival of the Fittest||q|DefensePierce:10
2|1020068|Everything Will Be Okay||q|DefensePierce:10
1|1020069|See the Moon, Not the Finger||q|RestMPRegen:5
2|1020069|Stolen Willpower||q|RestMPRegen:5
1|1020070|It's Too Early for This||q|HPMax:10
2|1020070|Late Goodbye||q|HPMax:10
1|1020071|Grant Me Wisdom and Courage||q|Critical:5
2|1020071|Strong Hands, Soft Heart||q|Critical:5
1|1020072|On Edge||q|MPMax:10
2|1020072|Reliable in a Pinch||q|MPMax:10
1|1020073|Everything is Expendable||q|MPRegen:5
2|1020073|Fight Against Eachother, Lose Together||q|MPRegen:5
1|1020074|Always a Good Neighbor||q|HpPotionRegen:3
2|1020074|Records Expunged||q|HpPotionRegen:3
1|1020075|The Mystery Deepens||q|MPMax:10
2|1020075|Leaving No Witnesses||q|MPMax:10
1|1020076|Ugh! *retch*||q|AmplifyFrontAttack:30
2|1020076|Analyzing Patterns...||q|AmplifyFrontAttack:30
1|1020077|Secret Handshake||q|HPMax:20
2|1020077|Borrowing From Peter To Pay Paul||q|HPMax:20
1|1020078|Doing My Part||q|HpPotionRate:150
2|1020078|Echoes of Tragedy||q|HpPotionRate:150
1|1020079|Too Little, Too Late||q|Defense:10
2|1020079|They're Red Flags for a Reason||q|Defense:10
1|1020080|Biomimetic Technology||q|CriticalResist:5
2|1020080|No Restraint||q|CriticalResist:5
1|1020081|Spreading Propaganda||q|MPMax:10
2|1020081|Pet Rock||q|MPMax:10
1|1020082|Overreacting||q|FrontAttackDamage:2
2|1020082|Love On A Knife's Edge||q|FrontAttackDamage:2
1|1020083|Put the Nail in the Coffin||q|HPMax:20
2|1020083|Free to Stay||q|HPMax:20
1|1020084|Lyin' Eyes||q|BossNpcDecreaseDamage:50
2|1020084|But First, Damage Control||q|BossNpcDecreaseDamage:50
1|1020085|Awkward, But Well-Meaning||q|AmplifyAllDamage:30
2|1020085|Empty Chairs at Empty Tables||q|AmplifyAllDamage:30
1|1020086|Blueprint of Ruin||q|Evasion:5
2|1020086|Repeating History||q|Evasion:5
1|2010001|Tackle!|Bodycheck!|e|HPMax:30
2|2010001|Rules on the Ledger|Regeln für das Handelsbuch|e|HPMax:30
1|2010002|Uncrushable|Nicht totzukriegen|e|HPRegen:5
2|2010002|The Forsaken|Der Verlassene|e|HPRegen:5
1|2010003|War Diary|Kriegstagebuch|e|DefensePierce:10
2|2010003|Hatching Eggs|Eier ausbrüten|e|DefensePierce:10
1|2010004|Silver Tongue|Hervorragendes Kommunikationsmittel|e|MPRegen:5
2|2010004|A Floor Beneath the Floor|Der Boden unter dem Boden|e|MPRegen:5
1|2010005|Illegal Herbalist|Illegaler Kräutersammler|e|FrontAttackDamage:2
2|2010005|Uprooted|Entwurzelt|e|FrontAttackDamage:2
1|2010006|I'll Take You All On|Alle auf einmal!|e|Evasion:5
2|2010006|Outlier|Ausreißer|e|Evasion:5
1|2010007|Fallen into the Abyss|In den Abgrund gefallen|e|FixingDamage:1
2|2010007|Second From Last|Das Zweitletzte|e|FixingDamage:1
1|2010008|Recluse|Zurückgezogener Einsiedler|e|Block:5
2|2010008|Only One Sacrifice Was Required|Ein Opfer reicht aus|e|Block:5
1|2010009|Serpent's Head|Schlangenkopf|e|SealStoneAddDamage:1
2|2010009|Can I Go to the Bathroom?|Darf ich mal aufs Klo?|e|SealStoneAddDamage:1
1|2010010|Unauthorized Business Shutdown|Schließung eines illegalen Unternehmens|e|Critical:5
2|2010010|Sharing is Caring|Lass uns teilen|e|Critical:5
1|2010011|The Keep, the Cave, and the Wardrobe|Festung, Höhle und Garderobe|e|MPMax:10
2|2010011|A House Divided|Eine geteilte Familie|e|MPMax:10
1|2010012|Soaked in Tears|In Tränen getränkt|e|BackAttackDamage:2
2|2010012|I'll Teach You a Lesson Kru|Dem zeig ich's, kru!|e|BackAttackDamage:2
1|2010013|Mirror Reflecting the Past|Spiegelbild der Vergangenheit|e|Defense:10
2|2010013|Sit!|Sitz!|e|Defense:10
1|2010014|Queen's Gambit|Damengambit|e|FixingDamage:1
2|2010014|A Coward's Repentance|Reue eines Feiglings|e|FixingDamage:1
1|2010015|Escape Artist|Fluchtkünstler|e|Accuracy:5
2|2010015|Rose from a Coffin|Aus dem Sarg erhoben|e|Accuracy:5
1|2010016|I'll Finish This|Ich bringe es zu Ende|e|Evasion:5
2|2010016|Shutting Down|Ausrüstung wird heruntergefahren.|e|Evasion:5
1|2010017|Time Walker|Zeitwanderer|e|HPMax:60
2|2010017|Rule of Three|Dreierregel|e|HPMax:60
1|2010018|Waterfall Training|Wasserfalltraining|e|HPRegen:5
2|2010018|Let Them Fight|Kämpft nun gegeneinander!|e|HPRegen:5
1|2010019|Jackpot!|Goldgrube|e|DefensePierce:10
2|2010019|Prison Break|Im Gefangenenlager der Balaur|e|DefensePierce:10
1|2010020|Pilgrim to the Holy Land|Pilger ins Heilige Land|e|MPRegen:5
2|2010020|You Have the Wrong Person|Ihr habt den Falschen erwischt!|e|MPRegen:5
1|2010021|Archivist|Hüter der historischen Aufzeichnungen|e|Critical:5
2|2010021|Don't Be Blinded by Greed|Geld allein macht nicht glücklich|e|Critical:5
1|2010022|Living Bomb|Lebende Bombe|e|HPRegen:5
2|2010022|My Dog Bites|Mein Hund beißt|e|HPRegen:5
1|2010023|Deer Hunter|Hirschjäger|e|BackAttackDamage:2
2|2010023|I'll Take You All On|Alle auf einmal!|e|BackAttackDamage:2
1|2010024|Ring Around the Rosie|Ringelreihen|e|FixingDamage:1
2|2010024|I Finally Have Your Attention|Endlich habe ich deine Aufmerksamkeit|e|FixingDamage:1
1|2010025|Hibernating|Im Winterschlaf|e|PvEAccuracy:10
2|2010025|Dragonslayer|Drachenjäger|e|PvEAccuracy:10
1|2010026|Just Small Fry|Nur ein kleines Würmchen|e|MPRegen:5
2|2010026|Keeper of Promises|Derjenige, der Versprechen hält|e|MPRegen:5
1|2010027|Can I Go to the Bathroom?|Darf ich mal aufs Klo?|e|SealStoneAddDamage:1
2|2010027|This Is Really Starting to Dragon|Der Drache ist erledigt|e|SealStoneAddDamage:1
1|2010028|I Take Care of My Own|Ich sorge für meine Leute|e|HPMax:60
2|2010028|Weight of Trust|Last des Vertrauens|e|HPMax:60
1|2010029|Pruning Expert|Baumschnitt-Experte|e|FixingDamage:1
2|2010029|Sit Still|Halt mal still|e|FixingDamage:1
1|2010030|Yoink|Das ist jetzt meins!|e|DefensePierce:10
2|2010030|Whack-a-Mole|Maulwurfjagd|e|DefensePierce:10
1|2010031|Do Not Disturb|Nicht stören|e|HPRegen:5
2|2010031|Social Distancing|Soziale Distanzierung|e|HPRegen:5
1|2010032|I'm Watching You|Ich beobachte dich|e|HpPotionRate:150
2|2010032|Panacea|Allheilmittel|e|HpPotionRate:150
1|2010033|Eternal Fortress Wall|Burgmauer der Ewigkeit|e|BackAttackDamage:2
2|2010033|This Is Not a Drill|Das ist keine Übung|e|BackAttackDamage:2
1|2010034|Removing Stubborn Stains|Entfernung hartnäckiger Flecken|e|HPMax:60
2|2010034|Dead Man's Chest|Schatz des Verstorbenen|e|HPMax:60
1|2010035|Uncomfortable Gaze|Belastender Blick|e|CriticalResist:5
2|2010035|Eternal Fortress Wall|Burgmauer der Ewigkeit|e|CriticalResist:5
1|2010036|Quiet, Please|Seid ruhig|e|FixingDamage:1
2|2010036|Uncrushable|Nicht totzukriegen|e|FixingDamage:1
1|2010037|Proliferative|Wuchernd|e|BackAttackDamage:2
2|2010037|Can't Hear You|Wie bitte?|e|BackAttackDamage:2
1|2010038|Irretrievable|Unwiederbringlich|e|Defense:10
2|2010038|Get Out!|Verlasse diesen Ort... Sofort!|e|Defense:10
1|2010039|Neatly Gathered|Hübsch versammelt|e|Critical:5
2|2010039|Philosopher's Stone|Stein der Weisen|e|Critical:5
1|2010040|Dragon's Tail|Drachenschwanz|e|BackAttackDamage:2
2|2010040|My Enemy's Enemy Is Still My Enemy|Der Feind meines Feindes ist trotzdem ein Feind|e|BackAttackDamage:2
1|2010041|Unsealed|Entsiegelt|e|SealStoneAddDamage:1
2|2010041|Archaeologist|Archäologe|e|SealStoneAddDamage:1
1|2010042|Be Brave!|Nur Mut!|e|HPRegen:5
2|2010042|Irretrievable|Unwiederbringlich|e|HPRegen:5
1|2010043|Run for It!|Rennt um euer Leben!|e|MPRegen:5
2|2010043|Anti-Doping Task Force|Dopingkontrolle!|e|MPRegen:5
1|2010044|In the Heart of Enemy Territory|Im Herzen des Feindesgebiets|e|HPMax:60
2|2010044|Heir of Eternity|Erbe der Ewigkeit|e|HPMax:60
12|2010045|Get in Line!|Einer nach dem anderen|e|MPMax:10
1|2010046|My Dog Bites|Mein Hund beißt|e|Accuracy:5
2|2010046|Jackpot!|Goldgrube|e|Accuracy:5
1|2010047|I Am Treely Sorry|Entschuldige, Bäumchen|e|FixingDamage:2
2|2010047|Self-Flagellating|Selbstdiszipliniert|e|FixingDamage:2
1|2010048|Krarak|Krak|e|BackAttackDefense:30
2|2010048|No-Fly Zone||e|BackAttackDefense:30
1|2010049|Friendly Fire!|Stopp! Eigenbeschuss!|e|Evasion:10
2|2010049|Safety First|Sicherheitsfanatiker|e|Evasion:10
1|2010050|Activated the Trap Card|Fallen aktiviert|e|Accuracy:10
2|2010050|Here I Am|Hier bin ich|e|Accuracy:10
1|2010051|Bigger Than It Looks|Geräumiger, als es aussieht|e|Critical:5
2|2010051|Engraved in Stone|In Stein gemeißelt|e|Critical:5
1|2010052|The High Walls of Elysium|Elysiums hohe Mauern|e|Block:5
2|2010052|Mission Impossible||e|Block:5
1|2010053|Breathtaking Knowledge|Atemberaubendes Wissen|e|Accuracy:5
2|2010053|The High Walls of Pandemonium|Pandämoniums hohe Mauern|e|Accuracy:5
1|2010054|Hazy Depth|Dunstige Tiefen|e|Defense:10
2|2010054|Holding My Breath Now|Luft anhalten...!|e|Defense:10
1|2010055|Heir of Eternity|Erbe der Ewigkeit|e|Critical:5
2|2010055|Round and Round|Rundherum|e|Critical:5
1|2010056|Untangling the Thread|Die Fäden entwirren|e|Evasion:5
2|2010056|Photographic Memory|Perfektes Gedächtnis|e|Evasion:5
1|2010057|Mission Impossible||e|CriticalResist:5
2|2010057|Breathtaking Knowledge|Atemberaubendes Wissen|e|CriticalResist:5
1|2010058|Professional Actor|Profi-Schauspieler|e|DefensePierce:10
2|2010058|Hazy Apparition|Flüchtige Erscheinung|e|DefensePierce:10
1|2010059|Photographic Memory|Perfektes Gedächtnis|e|Evasion:5
2|2010059|Of a Convoluted Interior|Verworrenes Interieur|e|Evasion:5
1|2010060|A Whale in a Shrimp Fight|Ein Wal mitten im Garnelenkampf|e|FixingDamage:2
2|2010060|Open Up|Mach auf!|e|FixingDamage:2
12|2010061|Through Hell and Back|Durch die Hölle und zurück|e|Block:10
1|2010062|Red Light, Blue Light||e|PvEEvasion:5
2|2010062|Would Still Plant My Apple Tree||e|PvEEvasion:5
1|2010063|Dripped Out||e|FrontAttackDefense:20
2|2010063|Apex Predator||e|FrontAttackDefense:20
1|2010064|Diving Expert||e|FrontAttackCriticalResist:5
2|2010064|Marauder Crackdown Team||e|FrontAttackCriticalResist:5
1|2010065|Asking For Trouble||e|FrontAttackDamage:2
2|2010065|Blooming Scarlet Desire||e|FrontAttackDamage:2
1|2010066|Got The Wrong Person||e|MPMax:10
2|2010066|Problem Solved, Anyways||e|MPMax:10
1|2010067|Was Cute as a Kid||e|FrontAttackCritical:5
2|2010067|Guardian of a False Fate||e|FrontAttackCritical:5
1|2010068|Speedrunner||e|BattleMPRegen:5
2|2010068|Silent Stage||e|BattleMPRegen:5
1|2010069|The Doors Are Closed||e|BlockPierce:5
2|2010069|Gently Down The Stream||e|BlockPierce:5
1|2010070|There's An Item For That||e|BackAttackCriticalResist:5
2|2010070|Neck's Too Long||e|BackAttackCriticalResist:5
1|2010071|Fallen||e|FrontAttackDamage:2
2|2010071|Master of Space||e|FrontAttackDamage:2
1|2010072|Drawing Straws||e|FrontAttackDefense:20
2|2010072|Krak! How Dare You!||e|FrontAttackDefense:20
1|2010073|Rampaging Heart||e|BattleHPRegen:5
2|2010073|Golden Temple||e|BattleHPRegen:5
1|2010074|Not-So-Secret||e|FrontAttackCritical:5
2|2010074|Severing Shadows||e|FrontAttackCritical:5
1|2010075|How Deep Does This Go?||e|MPMax:10
2|2010075|Immature||e|MPMax:10
1|2010076|Mouthwatering||e|FrontAttackCriticalResist:5
2|2010076|On Sabbatical||e|FrontAttackCriticalResist:5
1|2010077|Evading the Ball||e|FrontAttackDamage:2
2|2010077|X Marks The Spot||e|FrontAttackDamage:2
1|2010078|Diamond in the Rough||e|BlockPierce:5
2|2010078|Shoulders of Giants||e|BlockPierce:5
1|2010079|War Zone||e|FrontAttackCritical:5
2|2010079|Sauna||e|FrontAttackCritical:5
1|2010080|Guards! Guards!||e|HpPotionRate:150
2|2010080|Red String||e|HpPotionRate:150
1|2010081|Living Weapon||e|BossNpcAmplifyDamage:50
2|2010081|I'm Still Awake||e|BossNpcAmplifyDamage:50
1|2020001|No Witness, No Murder|Ohne Zeugen kein Mord|e|FixingDamage:1
2|2020001|Digging My Own Grave|Sein eigenes Grab schaufeln|e|FixingDamage:1
1|2020002|Final Harvest|Letzte Ernte|e|HPMax:30
2|2020002|House on the Cliff|Haus auf der Klippe|e|HPMax:30
1|2020003|Deadly Flower|Tödliche Blume|e|Defense:10
2|2020003|To Hide a Tree, Go To the Forest|Einen Baum versteckt man am besten im Wald|e|Defense:10
1|2020004|Smashing!|Erster Geburtstag|e|MPRegen:5
2|2020004|Everyone Has a Plan|Jeder hat einen Plan|e|MPRegen:5
1|2020005|The Beacons Are Lit!|Entzündet das Signalfeuer|e|Evasion:5
2|2020005|Wasting Hard Work|Verschwendung harter Arbeit|e|Evasion:5
1|2020006|Where We Going?|Wohin gehen wir hin?|e|BackAttackDefense:30
2|2020006|Banality of Evil|Banalität des Bösen|e|BackAttackDefense:30
1|2020007|First, We Feast|Erstmal schlemmen wir!|e|CriticalAddDamage:2
2|2020007|Bewitched|Benommen|e|CriticalAddDamage:2
1|2020008|Seductive Gaze|Verführerischer Blick|e|FixingDamage:2
2|2020008|Run! Now!|Jetzt! Lauf weg!|e|FixingDamage:2
1|2020009|Drana Destroyer|Drana-Zerstörer|e|HpPotionRegen:4
2|2020009|Over Here!|Hier entlang!|e|HpPotionRegen:4
1|2020010|Throwing Eggs at a Rock|Mit Felsen gegen Eier|e|FrontAttackDefense:30
2|2020010|Where Dusk Settles|Ruhestätte der Dämmerung|e|FrontAttackDefense:30
1|2020011|Playing Dead|Totstellen|e|Accuracy:5
2|2020011|Robbed in Broad Daylight|Am helllichten Tag ausgeraubt|e|Accuracy:5
1|2020012|Obedient Revenge|Gehorsame Rache|e|CriticalResist:10
2|2020012|Fierce But Cool|Feurig, aber besonnen|e|CriticalResist:10
1|2020013|Please Stop Resurrecting Me|Hör auf, mich wiederzubeleben!|e|FixingDamage:1
2|2020013|The Only Way Out Is Through|Der einzige Weg führt hindurch|e|FixingDamage:1
1|2020014|Either-or|Entweder-oder|e|CriticalResist:10
2|2020014|Hot Potato|Heiße Kartoffel|e|CriticalResist:10
1|2020015|Broken Window|Zerbrochenes Fenster|e|PvEAccuracy:15
2|2020015|Swift or Sure|Schnell oder sicher?|e|PvEAccuracy:15
1|2020016|Punch Up, Not Down||e|Block:5
2|2020016|Together Forever||e|Block:5
1|2020017|Mad Scientist|Verrückter Wissenschaftler|e|Defense:10
2|2020017|I Did This to Myself||e|Defense:10
1|2020018|Well, Then...||e|CriticalDamageDefense:20
2|2020018|Walked Right Into It||e|CriticalDamageDefense:20
1|2020019|Turn The Lights Off||e|MPRegen:5
2|2020019|Special Operations Forces||e|MPRegen:5
1|2020020|Caged Bird||e|Evasion:10
2|2020020|I Got Connections||e|Evasion:10
1|2020021|No-Fly Zone||e|IronWall:20
2|2020021|Ritual Abolitionist||e|IronWall:20
1|2030001|Verteron Inquirer|Erforscher Verterons|e|Accuracy:5
2|2030001|Altgard Inquirer|Erforscher Altgards|e|Accuracy:5
1|2030002|Guardian of Verteron|Hüter Verterons|e|PvEAddDamage:4
2|2030002|Guardian of Altgard|Hüter Altgards|e|PvEAddDamage:4
1|2030003|Saint of Verteron|Heiliger Verterons|e|MPMax:20
2|2030003|Saint of Altgard|Heiliger Altgards|e|MPMax:20
12|2030004|Guardian of Ereshkigal|Hüter Ereshkigals|e|PvPAddDamage:4
12|2030005|Saint of Ereshkigal|Heiliger Ereshkigals|e|PvPAccuracy:20
1|2030006|Guardian of Eltnen||e|Defense:20
2|2030006|Guardian of Morheim||e|Defense:20
1|2030007|Saint of Eltnen||e|PvEDecreaseDamage:100
2|2030007|Saint of Morheim||e|PvEDecreaseDamage:100
1|3010001|Verteron Expert|Kenner Verterons|p|FixingDamage:1
2|3010001|Altgard Expert|Kenner Altgards|p|FixingDamage:1
1|3010002|Verteron Troubleshooter|Problemlöser Verterons|p|CriticalResist:5
2|3010002|Altgard Troubleshooter|Problemlöser Altgards|p|CriticalResist:5
12|3010003|Protector of Atreia|Beschützer Atreias|p|Accuracy:5
12|3010004|Messenger of Atreia|Gesandter von Atreia|p|Evasion:5
1|3010005|Island of Death, Poeta|Poeta, Insel des Todes|p|CriticalResist:5
2|3010005|Betrayer and Survivor|Verräter und Überlebender|p|CriticalResist:5
1|3010006|Dreaming of Paradise|Der Traum vom Paradies|p|FixingDamage:1
2|3010006|Stranger in a Strange Land|Fremder in einem fremden Land|p|FixingDamage:1
1|3010007|Searching for High Priestess Reda|Suche nach Hohepriesterin Reda|p|Critical:5
2|3010007|You're in the Palm of Our Hands|Du bist in unserer Hand|p|Critical:5
1|3010008|The Past Behind the Sealed Barrier|Die Geschichte hinter der verschlossenen Barriere|p|Accuracy:5
2|3010008|Ill-Fated Encounter|Unheilvolle Begegnung|p|Accuracy:5
1|3010009|Two-Faced|Zwei Gesichter|p|FrontAttackDefense:30
2|3010009|I Only Wanted You|Ich wollte nur dich|p|FrontAttackDefense:30
1|3010010|Encountering Kaisinel's Core|Kaisinels Urquelle begegnen|p|HPMax:120
2|3010010|Encountering Zikel's Core|Zikels Urquelle begegnen|p|HPMax:120
12|3010012|One Step at a Time|Jede Reise beginnt mit dem ersten Schritt|p|DefensePierce:10
12|3010013|Designer Drip|In Luxus gehüllt|p|HPMax:60
12|3010014|There's No "I" in Team|Einer für alle|p|PvEAddDamage:2
12|3010015|Co-op Society|Lebensgenossenschaft|p|PvEAddDamage:2
12|3010016|Cogni to the Bone|Cognia bis ins Mark|p|FrontAttackDamage:3
12|3010017|Fera to the Bone|Fera bis ins Mark|p|BackAttackDamage:3
12|3010018|Natura to the Bone|Natura bis ins Mark|p|FrontAttackCritical:10
12|3010019|Varian to the Bone|Varianten bis ins Mark|p|BackAttackCritical:10
12|3010020|Special to the Bone|Spezial bis ins Mark|p|PvEAddDamage:4
12|3010021|Unbound by Genus|Von der Spezies gelöst|p|PvEAmplifyDamage:100
12|3010022|Tamed|Gezähmt|p|MoveSpeed:30
12|3010023|Ride All Creation|Alles bezwingen|p|MoveSpeed:50
12|3010024|Bond with All Creation|Im Einklang mit allem|p|MoveSpeed:70
12|3010025|Rule All Creation|Über alles herrschen|p|MoveSpeed:100
12|3010026|The Unbreakable||p|FlySpeed:50
12|3010027|Follow Me!||p|FlySpeed:100
12|3010028|Walking a Fine Line||p|FlySpeed:100
12|3010029|Playing God||p|FlySpeed:100
1|3010030|Light Never Stands Alone||p|MPMax:15
2|3010030|Shadows Cast Everywhere||p|MPMax:15
1|3010031|In Pursuit of Light||p|CriticalDamageDefense:30
2|3010031|Master of the Fragments||p|CriticalDamageDefense:30
1|3010032|Eltnen Expert||p|BlockPierce:5
2|3010032|Morheim Expert||p|BlockPierce:5
1|3010033|Eltnen Troubleshooter||p|BattleMPRegen:5
2|3010033|Morheim Troubleshooter||p|BattleMPRegen:5
12|3020001|Holding on by a Thread|Am Seidenfaden hängen|c|FixingDamage:1
12|3020002|Ecosystem Eradicator|Ökosystemvernichter|c|FrontAttackDamage:2
12|3020003|Cogni Executioner|Cognia-Schlächter|c|Defense:10
12|3020004|Fera Executioner|Fera-Schlächter|c|Evasion:5
12|3020005|Natura Executioner|Natura-Schlächter|c|FixingDamage:1
12|3020006|Varian Executioner|Varianten-Schlächter|c|HPMax:30
12|3020007|Special Executioner|Spezial-Schlächter|c|MPMax:10
1|3020008|Executioner of Kernon of the West|Vollstrecker von „Kernon des Westens“|c|CriticalAddDamage:2
2|3020008|Executioner of Melted Danar|Vollstrecker von „Geschmolzener Danar“|c|CriticalAddDamage:2
1|3020009|Executioner of Neikel of the East|Vollstrecker von „Neikel des Ostens“|c|Accuracy:5
2|3020009|Executioner of Black Warrior Aed|Vollstrecker von „Dunkelkrieger Aed“|c|Accuracy:5
1|3020010|Executioner of Rotten Kutar|Vollstrecker von „Verfaulter Kutar“|c|Evasion:5
2|3020010|Executioner of Faithful Rajit|Vollstrecker von „Treuer Rajit“|c|Evasion:5
1|3020011|Executioner of Blooming Korin|Vollstrecker von „Blühender Korin“|c|Accuracy:5
2|3020011|Executioner of Berserker Vargor|Vollstrecker von „Berserker Vargor“|c|Accuracy:5
1|3020012|Executioner of Kusan the Mad Gladiator|Vollstrecker von „Wahnstreiter Kusan“|c|FrontAttackDamage:2
2|3020012|Executioner of Predator Garsan|Vollstrecker von „Verschlinger Garsan“|c|FrontAttackDamage:2
1|3020013|Executioner of Ritualist Garshim|Vollstrecker von „Erzpriester Garshim“|c|FrontAttackCritical:5
2|3020013|Executioner of Deceiver Trid|Vollstrecker von „Täuscherin Trid“|c|FrontAttackCritical:5
1|3020014|Executioner of Bodyguard Teegant|Vollstrecker von „Leibgardist Teegant“|c|MPMax:10
2|3020014|Executioner of Blood Warrior Lannar|Vollstrecker von „Blutkrieger Lannar“|c|MPMax:10
1|3020015|Executioner of Furious Saursus|Vollstrecker von „Wütende Saursus“|c|HPMax:60
2|3020015|Executioner of Advisor Resana|Vollstrecker von „Berater Resana“|c|HPMax:60
1|3020016|Executioner of Bloodfang Pnyn|Vollstrecker von „Blutzahn Pnyn“|c|FlySpeed:50
2|3020016|Executioner of Blue Wave Kelpina|Vollstrecker von „Blauwelle Kelpina“|c|FlySpeed:50
1|3020017|Executioner of Forest Warrior Aullamu|Vollstrecker von „Waldkrieger Aullamu“|c|PvEAccuracy:10
2|3020017|Executioner of Desecrator Newbold|Vollstrecker von „Schänder Newbold“|c|PvEAccuracy:10
1|3020018|Executioner of Scholar Aulla|Vollstrecker von „Gelehrter Aulla“|c|CriticalResist:5
2|3020018|Executioner of High Overseer Nutah|Vollstrecker von „Hauptaufseher Nutah“|c|CriticalResist:5
1|3020019|Executioner of Chaser Taulo|Vollstrecker von „Verfolger Taulo“|c|PvEDamageDefense:10
2|3020019|Executioner of Special Operations Leader Linx|Vollstrecker von „Sondereinsatzhauptmann Linx“|c|PvEDamageDefense:10
1|3020020|Executioner of Heretic Layla|Vollstrecker von „Apostatin Layla“|c|PvEAccuracy:10
2|3020020|Executioner of Specter Archon Axios|Vollstrecker von „Schattenarchon Axios“|c|PvEAccuracy:10
1|3020021|Executioner of Centurion Demiros|Vollstrecker von „Zenturio Demiros“|c|SealStoneAddDamage:1
2|3020021|Executioner of Executioner Barthien|Vollstrecker von „Henker Barthien“|c|SealStoneAddDamage:1
1|3020022|Executioner of Divine Ansas|Vollstrecker von „Heiliger Ansas“|c|PvEAddDamage:2
2|3020022|Executioner of Drakan Battalion Weapon Guruta|Vollstrecker von „Bataillonswaffe Guruta (Drakan)“|c|PvEAddDamage:2
1|3020023|Executioner of Black Tentacle Lawa|Vollstrecker von „Schwarztentakel Lawa“|c|PvEAccuracy:10
2|3020023|Executioner of Addicted Hardirun|Vollstrecker von „Vergifteter Hadirun“|c|PvEAccuracy:10
1|3020024|Executioner of Harvest Manager Moshav|Vollstrecker von „Ernteaufseher Moshav“|c|MPMax:10
2|3020024|Executioner of Veteran Shujakan|Vollstrecker von „Veteran Shujakan“|c|MPMax:10
1|3020025|Executioner of Sentinel K'nash|Vollstrecker von „Überwachungswaffe K'nash“|c|PvEAccuracy:10
2|3020025|Executioner of Visionary Karuka|Vollstrecker von „Visionärer Karuka“|c|PvEAccuracy:10
1|3020026|Executioner of Researcher Setram|Vollstrecker von „Forscher Setram“|c|PvEAddDamage:2
2|3020026|Executioner of Dark Shadow Vishwada|Vollstrecker von „Dunkelschatten Vishwada“|c|PvEAddDamage:2
1|3020027|Executioner of Phantasm Kasia|Vollstrecker von „Traumtrug Kasia“|c|PvEDamageDefense:10
2|3020027|Executioner of Sharp Shylak|Vollstrecker von „Scharfer Shylak“|c|PvEDamageDefense:10
12|3020028|Executioner of Silent Dartan|Vollstrecker von „Schweigender Dartan“|c|BlockPierce:5
12|3020029|Executioner of Soul Ruler Kashapa|Vollstrecker von „Seelenherrscher Kashapa“|c|CriticalAddDamage:3
12|3020030|Executioner of High Commander Lagta|Vollstrecker von „Legat Lagta“|c|Critical:10
12|3020034|Reckless Challenge|Tollkühne Herausforderung|c|HPRegen:5
12|3020036|Just Getting Started|Gerade erst angefangen|c|PvPEvasion:5
12|3020037|Evading the Grim Reaper|Auch im Tod unsterblich|c|PvPDamageDefense:10
1|3020038|Novice Asmodian Hunter|Anfänger-Asmodierjäger|c|PvPEvasion:5
2|3020038|Novice Elyos Hunter|Anfänger-Elyosjäger|c|PvPEvasion:5
1|3020039|Intermediate Asmodian Hunter|Fortgeschrittener Asmodierjäger|c|PvPAccuracy:5
2|3020039|Intermediate Elyos Hunter|Fortgeschrittener Elyosjäger|c|PvPAccuracy:5
1|3020040|Veteran Asmodian Hunter|Erfahrener Asmodierjäger|c|PvPCriticalResist:5
2|3020040|Veteran Elyos Hunter|Erfahrener Elyosjäger|c|PvPCriticalResist:5
12|3020041|Deathbringer|Todesbringer|c|PvPEvasion:10
1|3020042|Overtaking Black Wings|Auf schwarzen Flügeln|c|PvPAccuracy:15
2|3020042|Overtaking White Wings|Auf weißen Flügeln|c|PvPAccuracy:15
1|3020043|Treading on Black Wings|Schwarzflügeltreter|c|PvPCritical:10
2|3020043|Treading on White Wings|Weißflügeltreter|c|PvPCritical:10
1|3020044|Eternal Isle Wanderer|Wanderer der Insel der Ewigkeit|c|BlockPierce:5
2|3020044|Immortal Isle Wanderer|Wanderer der Insel der Unsterblichkeit|c|BlockPierce:5
1|3020045|Executioner of Eternal Gartua|Vollstrecker von „Ewiger Gartua“|c|FixingDamage:2
2|3020045|Executioner of Immortal Gartua|Vollstrecker von „Unsterblicher Gartua“|c|FixingDamage:2
1|3020046|Executioner of Agglomerated Verenom||c|Block:5
2|3020046|Executioner of Edgewalker Pargon||c|Block:5
1|3020047|Executioner of Old Boss Vigor||c|CriticalDamageDefense:20
2|3020047|Executioner of Predator Colossus Balakh||c|CriticalDamageDefense:20
1|3020048|Executioner of Severed Wings Zvein||c|FixingDamage:1
2|3020048|Executioner of Crimson Blizzard Renulf||c|FixingDamage:1
1|3020049|Executioner of Three-Horned Mino||c|CriticalResist:5
2|3020049|Executioner of Frostarmor Harkhan||c|CriticalResist:5
1|3020050|Executioner of Lamphus of Agony||c|RestMPRegen:5
2|3020050|Executioner of Azure Tear Glacia||c|RestMPRegen:5
1|3020051|Executioner of Gluttonous Egetis.||c|AmplifyWeaponDamage:30
2|3020051|Executioner of Wings of Hellfire Fios||c|AmplifyWeaponDamage:30
1|3020052|Executioner of Superbia, Sacred Beast of Life.||c|BossNpcDecreaseDamage:50
2|3020052|Executioner of Lava Heart Batu||c|BossNpcDecreaseDamage:50
1|3020053|Executioner of Rotten Root Meltlim||c|MPRegen:5
2|3020053|Executioner of Elite Inquisitor Verant||c|MPRegen:5
1|3020054|Executioner of Rabid Nihogg||c|WeaponMax:2
2|3020054|Executioner of Mad Watcher Bulagan||c|WeaponMax:2
1|3020055|Executioner of First Test Subject K'tima||c|MPMax:10
2|3020055|Executioner of Vulcanarch Grymnir||c|MPMax:10
1|3020056|Executioner of Third Unit Captain Karkoti||c|Restoration:20
2|3020056|Executioner of Third Unit Captain Minasara||c|Restoration:20
1|3020057|Executioner of Deputy Commander Vivajra||c|IronWall:20
2|3020057|Executioner of Deputy Commander Sarvakha||c|IronWall:20
1|3030001|Verteron Cartographer|Kartograph Verterons|e|Defense:10
2|3030001|Altgard Cartographer|Kartograph Altgards|e|Defense:10
1|3030002|Altgard Cartographer|Kartograph Altgards|e|FixingDamage:1
2|3030002|Verteron Cartographer|Kartograph Verterons|e|FixingDamage:1
12|3030003|Reshanta Cartographer||e|Critical:5
12|3030004|It's Okay to Be Imperfect|Niemand ist perfekt|e|PvEAmplifyDamage:100
12|3030005|BLEEP BLOOP BLEEP BLOOP|BIEP BIEP, Aktivierung!|e|PvEDamageDefense:10
12|3030006|Gone with the Wind|Vom Winde verweht|e|PvEDamageDefense:10
12|3030007|Shattered into Teeny, Tiny Pieces|Völlig zerschmettert|e|Critical:5
12|3030008|Hello There|Hallo!|e|CriticalResist:5
12|3030009|Nice to Meet You|Freut mich sehr!|e|PvEDamageDefense:10
12|3030010|Teleportation Specialist|Spezialist der Teleportation|e|Critical:10
12|3030011|Odyle Drops Keep Fallin' on My Head|Weicht dem Regen aus|e|PvEAddDamage:2
12|3030012|Lady of the Lake|Die Herrin vom See|e|CriticalResist:5
12|3030013|Up, Up, and Up Again!|Immer höher und höher!|e|PvEAddDamage:2
12|3030014|Mysterious Racer|Mystischer Traktor|e|PvEAddDamage:2
12|3030015|Standing on My Own Two Feet|Auf eigenen Beinen stehen|e|PvEAccuracy:10
12|3030016|Ruuuuun!!|Renn!|e|PvEDamageDefense:10
12|3030017|Catch Me If You Can|Fang mich, wenn du kannst|e|MPMax:10
12|3030018|Tile Discerner|Ganz sicher diese Kachel!|e|PvEAccuracy:10
12|3030019|Arr! Where's Me Treasure?|Aagh! Wo ist mein Schatz?|e|PvEAccuracy:10
12|3030020|Shugo Festival Rookie|Shugofesta-Anfänger|e|MPMax:10
12|3030021|Shugo Festival Expert|Shugofesta-Experte|e|CriticalResist:10
1|3030022|Verteron Seal Breaker|Siegelbrecher Verterons|e|PvEAccuracy:10
2|3030022|Altgard Seal Breaker|Siegelbrecher Altgards|e|PvEAccuracy:10
1|3030023|Altgard Seal Breaker|Siegelbrecher Altgards|e|SealStoneAddDamage:1
2|3030023|Verteron Seal Breaker|Siegelbrecher Verterons|e|SealStoneAddDamage:1
12|3030024|Knock Knock Who's There|Was führt dich her?|e|PvEAddDamage:2
12|3030025|Housekeeping Open Up|Von Garnison zu Garnison|e|PvEAccuracy:10
12|3030028|Welcome|Herzlich willkommen!|e|PvEDamageDefense:10
12|3030029|Alien|Außerirdischer|e|PvEAddDamage:4
12|3030030|Headless Chicken||e|PvEAddDamage:2
12|3030031|Tragedy of the Commons||e|PvEAddDamage:2
1|3030032|Eltnen Seal Breaker||e|PvEAccuracy:10
2|3030032|Morheim Seal Breaker||e|PvEAccuracy:10
1|3030033|Morheim Seal Breaker||e|PvEAddDamage:2
2|3030033|Eltnen Seal Breaker||e|PvEAddDamage:2
12|3030034|One Does Not Simply Walk||e|PvEEvasion:10
12|3030035|Into A Warzone||e|PvEAccuracy:10
12|3030036|We'll Meet Again||e|DecreaseDamage:30
12|3040001|Krao Cave Sightseer|Reisender der Kraohöhle|d|SealStoneAddDamage:1
12|3040002|Krao Cave Tour Guide|Reiseführer der Kraohöhle|d|FixingDamage:1
12|3040003|One Step Ahead|Immer einen Schritt voraus|d|Evasion:5
12|3040006|Fire Temple Sightseer|Reisender des Feuertempels|d|FixingDamage:1
12|3040007|Fire Temple Tour Guide|Reiseführer des Feuertempels|d|Defense:10
12|3040008|Kromede Will Remember That|Kromede wird sich daran erinnern|d|PvEAddDamage:2
12|3040011|Draupnir Sightseer|Reisender Draupnirs|d|CriticalAddDamage:2
12|3040012|Draupnir Tour Guide|Reiseführer Draupnirs|d|PvEDamageDefense:10
12|3040013|Pathfinder|Wegbereiter|d|Defense:10
12|3040016|Urugugu Canyon Sightseer|Reisender der Uruguguschlucht|d|BackAttackCritical:5
12|3040017|Urugugu Canyon Tour Guide|Reiseführer der Uruguguschlucht|d|PvEDamageDefense:10
12|3040018|Totem Destroyer|Totemzerstörer|d|PvEAddDamage:2
12|3040021|Vakron Sky Island Sightseer|Reisender von Vakrons Luftinsel|d|HPMax:60
12|3040022|Vakron Sky Island Tour Guide|Reiseführer von Vakrons Luftinsel|d|DefensePierce:10
12|3040023|Good-for-Nothing|Nichtsnutz|d|Accuracy:5
12|3040026|Ferocious Horn Den Sightseer|Reisender der Grimmhornhöhle|d|HPMax:60
12|3040027|Ferocious Horn Den Tour Guide|Reiseführer der Grimmhornhöhle|d|HPRegen:5
12|3040028|Hey! I'm Walkin' Here!|Aus dem Weg!|d|PvEAccuracy:5
12|3040031|Krao Cave Dweller|Bewohner der Kraohöhle|d|PvEAddDamage:2
12|3040032|Draupnir Dweller|Bewohner von Draupnir|d|PvEAccuracy:10
12|3040033|Urugugu Canyon Dweller|Bewohner der Uruguguschlucht|d|PvEDamageDefense:20
12|3040034|Vakron Sky Island Dweller|Bewohner von Vakrons Luftinsel|d|PvEAccuracy:10
12|3040035|Fire Temple Dweller|Bewohner des Feuertempels|d|PvEEvasion:10
12|3040036|Ferocious Horn Den Dweller|Bewohner der Grimmhornhöhle|d|PvEAccuracy:10
12|3040037|Dying Dramata's Nest Sightseer||d|HPMax:20
12|3040038|Dying Dramata's Nest Tour Guide||d|MPMax:10
12|3040039|Dying Dramata's Nest Dweller||d|Defense:10
12|3040040|Subduer of Dying Dramata's Nest||d|Block:10
12|3040041|Conqueror of Dying Dramata's Nest||d|Accuracy:10
12|3040042|Cradle of Nihility Sightseer|Besucher der Wiege des Nichts|d|HPMax:20
12|3040043|Cradle of Nihility Tour Guide|Kenner der Wiege des Nichts|d|MPMax:10
12|3040044|Cradle of Nihility Dweller|Bewohner der Wiege des Nichts|d|Evasion:5
12|3040045|Subduer of Cradle of Nihility||d|Defense:20
12|3040046|Conqueror of Cradle of Nihility||d|Accuracy:10
12|3040047|Corroded Decontamination Facility Sightseer||d|Block:5
12|3040048|Dominator of Corroded Decontamination Facility||d|Accuracy:10
12|3040049|Hall of Illusion Sightseer||d|HPMax:20
12|3040050|Hall of Illusion Tour Guide||d|MPMax:10
12|3040051|Hall of Illusion Dweller||d|Block:5
12|3040052|Subduer of Hall of Illusion||d|Defense:20
12|3040053|Conqueror of Hall of Illusion||d|WeaponMax:3
12|3040054|Azure Breath Island Sightseer||d|HPMax:20
12|3040055|Azure Breath Island Tour Guide||d|MPMax:10
12|3040056|Azure Breath Island Dweller||d|Block:5
12|3040057|Subduer of Azure Breath Island||d|Defense:20
12|3040058|Conqueror of Azure Breath Island||d|WeaponMax:3
12|3040059|Chalice of Muspel Dweller||d|PvEAddDamage:2
12|3040060|Dominator of Chalice of Muspel||d|Accuracy:10
12|3040061|Chalice of Muspel Sightseer||d|PvEDecreaseDamage:50
12|3040062|Citadel of the Fallen Daeva Sightseer||d|HPMax:20
12|3040063|Citadel of the Fallen Daeva Tour Guide||d|Block:5
12|3040064|Citadel of the Fallen Daeva Dweller||d|WeaponMax:2
12|3040065|Subduer of Citadel of the Fallen Daeva||d|MPMax:15
12|3040066|Conqueror of Citadel of the Fallen Daeva||d|Accuracy:10
12|3050007|Fashionista||r|Critical:5
12|3050008|Fashion Forward|Die Vollendung der Mode ist...?|r|HPRegen:10
12|3050009|Empty Closet|Ach, ich habe nichts zum Anziehen!|r|HPMax:120
12|3050010|Shaking Off the World's Shackles|Die Ketten der Welt sprengen|r|DefensePierce:20
12|3050011|Dominator of Dimensions|Beherrscher der Dimensionen|r|PvEDecreaseDamage:100
12|3050012|Going Around in Circles|Im Kreis drehen|r|Critical:5
12|3050013|Transformation Whizz|Verwandlungsgenie|r|Defense:20
12|3050014|Splendent Glow|Strahlender Glanz|r|CriticalResist:5
12|3050015|Green Glow|Grüner Glanz|r|CriticalAddDamage:2
12|3050016|Azure Glow|Blauer Glanz|r|HPMax:90
12|3050017|Golden Glow|Goldener Glanz|r|CriticalAddDamage:3
12|3050018|Extractor|Ex-Traktor|r|PvEAccuracy:5
12|3050019|Pouring Water into a Sieve|Fass ohne Boden|r|FixingDamage:1
12|3050020|Perfectionist|Perfektionist|r|PvEAmplifyDamage:50
12|3050023|No Heavy Lifting!|Keine schweren Lasten!|r|Accuracy:5
12|3050024|High Roller|Einmal alles, bitte!|r|Defense:10
12|3050027|Big Spender|Großzügiger Käufer|r|HpPotionRate:100
12|3050028|Artisan Blacksmith|Meister der Schmiede|r|HPRegen:5
12|3050029|Iron Arm|Eisenarm|r|Defense:10
12|3050030|Blacksmithing Is Life|Dem Schmieden verschrieben|r|PvEDecreaseDamage:100
12|3050031|Artisan Handicrafter|Meister des Kunsthandwerks|r|HPMax:30
12|3050032|Extreme Detailing|Extreme Detailarbeit|r|Block:5
12|3050033|You're My Gem|Du bist mein Edelstein|r|MPRegen:5
12|3050034|Artisan Armorsmith|Meister der Rüstungsschmiede|r|FixingDamage:1
12|3050035|Reliable Ally|Zuverlässiger Gefährte|r|PvEDecreaseDamage:50
12|3050036|Warriors' Idol|Idol der Krieger|r|HpPotionRate:200
12|3050037|Artisan Alchemist|Meister der Alchemie|r|CriticalAddDamage:2
12|3050038|Seeker of Truths|Wahrheitssuchender|r|PvEDecreaseDamage:50
12|3050039|Something from Nothing|Etwas aus dem Nichts erschaffen|r|FrontAttackDamage:3
12|3050040|Artisan Chef|Meister der Küche|r|CriticalAddDamage:2
12|3050041|Flavors and Flair|Stilvoller Genießer|r|HpPotionRate:150
12|3050042|★★★ Chef|★★★-Koch|r|HPMax:90
12|3050043|Artisan Crafter|Meister des Handwerks|r|FixingDamage:1
12|3050044|Swift and Stealthy||r|BackAttackDamage:2
12|3050045|Professional Extractor|Professioneller Extraktor|r|Critical:5
12|3050046|The World Is My Resource|Die ganze Welt ist Material|r|CriticalAddDamage:3
12|3050047|Extracting in My Sleep|Extrahiert auch im Schlaf|r|HPMax:60
1|3050051|Heir of the Celestial Dragon||r|Accuracy:10
2|3050051|Heir of the Demonic Dragon||r|Accuracy:10
12|3051001|Scenery Collector|Landschaftensammler|r|Critical:10
12|3051002|Click|Klick!|r|PvEDecreaseDamage:100
12|3051003|Step by Step|Wohin die Schritte führen|r|CriticalResist:10
12|3051004|Journey's Path|Spuren der Reise|r|Accuracy:10
12|3051005|Ferocious Statue|Grimmige Statue|r|Evasion:5
12|3051006|Eyes Wide Open|Augen auf!|r|FixingDamage:2
12|3051007|Eagle Eye|Scharfsinn|r|Block:10
12|3051008|Genuine Masterpiece|Echte Meisterstücke|r|PvEAmplifyDamage:100
12|3051009|Hero's Footsteps|Schritte eines Helden|r|PvEDecreaseDamage:100
12|3051010|Dweller of the Abyssal Forge|Bewohner der Abgrundsveredelung|r|HPMax:90
12|3051011|Ruler of the Abyssal Forge|Herrscher der Abgrundsveredelung|r|DefensePierce:10
12|3051012|Abyssal Forge Tour Guide|Kenner der Abgrundsveredelung|r|Defense:10`.split('\n').map(l=>{ const a=l.split('|'); return {f:a[0],id:a[1],en:a[2],de:a[3]||a[2],c:a[4],fx:fxOf(a[5])}; });
// Spielnummern der Pets, gleiche Reihenfolge wie PETS
const PET_ID = "1002,1005,1010,1017,1018,1026,1029,1030,1033,1040,1054,1065,1074,1075,1115,1078,1080,1093,1104,1105,1108,1109,1215,1200,1147,1184,1195,1162,1170,1137,1156,1201,1193,1171,1202,1044,1103,1191,1138,1196,1185,1004,1006,1007,1008,1011,1014,1015,1016,1114,1025,1022,1116,1034,1035,1036,1037,1038,1039,1041,1042,1045,1046,1047,1053,1059,1060,1066,1067,1071,1072,1083,1117,1089,1097,1098,1106,1124,1199,1188,1163,1118,1119,1120,1121,1123,1125,1126,1130,1134,1143,1181,1203,1189,1009,1021,1032,1043,1055,1057,1099,1122,1132,1145,1158,1198,1003,1012,1027,1031,1048,1049,1050,1051,1052,1058,1069,1073,1082,1086,1090,1091,1092,1094,1095,1096,1100,1101,1209,1214,1219,1168,1169,1155,1164,1165,1166,1213,1187,1178,1127,1131,1135,1136,1144,1207,1208,1210,1079,1081,1102,1133,1177,1190,1013,1028,1056,1061,1062,1063,1064,1068,1077,1084,1087,1088,1107,1110,1159,1140,1153,1192,1167,1172,1173,1194,1216,1128,1129,1141,1142,1148,1186,1217,1157,1174,1175,1180,1154,1161,1179,1206,1197,1218,1176,1183,1146,1182,1139,1160,1111,1112,1204,,,,1240,,1243,1244,1245,1250,,1278,1325,1363,1343,,,1001".split(',');
