// Cultures productives : distances, variétés, production attendue, travaux de l'année, conseils et pas à pas.
// ec = entre rangs (m), pl = sur le rang (m), prod = [première récolte (an), pleine production (an), mini, maxi, unité] par plant et par an.
// Chiffres : ordres de grandeur de jardinage pour un climat océanique doux et humide ; à ajuster au porte-greffe et à la parcelle.
const T=s=>Object.fromEntries(s.trim().split('\n').map(l=>{const i=l.indexOf(':');return[+l.slice(0,i),l.slice(i+1).trim().split(' ; ')]}));
const L=s=>s.trim().split('\n').map(l=>l.trim());
// variétés : nom | caractère | mois de récolte | couleur du fruit
const V=s=>s.trim().split('\n').map(l=>{const[n,c,m,k]=l.split('|').map(x=>x.trim());return{n,c,m,k}});
export const CULTURES={
'theier':{nom:'Thé',ico:'the',ec:1.5,pl:.6,h:.95,haie:1,mode:'niveau',sol:'Acide (pH 4,5 à 5,5), drainant, riche en humus ; jamais de calcaire ni d’eau stagnante.',prod:[4,8,.03,.1,'kg de thé sec'],
 varietes:V(`Semis de Camellia sinensis var. sinensis|Le plus rustique, chaque plant est différent|4-9
 Yabukita|Japon, thé vert, pousse régulière|4-9
 Okumidori|Japon, départ tardif, évite mieux les gelées de printemps|5-9
 Longjing 43|Chine, thé vert, départ précoce|4-9
 Jin Xuan|Taïwan, oolong, notes lactées ; à abriter|5-9
 Géorgie (sélection Kolkhida)|Vigoureux, supporte le froid|5-9
 Var. assamica|Grandes feuilles, thé noir ; frileux, plutôt sous serre ou tunnel|5-9`),
 taches:T(`1:Ne rien tailler, ne rien cueillir ; Voile d’hivernage sur les jeunes plants si gel durable
 2:Vérifier l’écoulement de l’eau entre les rangs ; Commander les plants
 3:Taille de formation légère ou nivellement de la table ; Planter hors gel ; Pailler
 4:Première cueillette si les pousses sont là (bourgeon et deux feuilles) ; Surveiller les gelées tardives
 5:Cueillir toutes les une à deux semaines ; Premier apport d’engrais organique pour plantes acidophiles ; Désherber au pied
 6:Cueillir ; Arroser les jeunes plants s’il ne pleut pas ; Pincer les jeunes plants
 7:Cueillir ; Dernier apport d’engrais ; Arroser à l’eau de pluie
 8:Cueillir ; Pailler de nouveau ; Contrôler cochenilles et acariens
 9:Dernières cueillettes ; Dernière taille légère avant octobre
 10:Laisser les plants se reposer ; Planter ; Ôter les fleurs sur les jeunes plants
 11:Finir les plantations ; Récolter les graines mûres pour semer
 12:Ne rien tailler ; Épandre feuilles mortes et broyat de résineux`),
 conseils:L(`Le climat breton convient : humide, doux, peu de gels forts. Le thé se cultive déjà en Bretagne sur sol granitique acide.
 Choisissez une pente douce à moyenne, à mi-ombre ou en lumière tamisée, abritée des vents secs d’est. Le fond de vallon garde le froid : évitez-le.
 Des rangs qui suivent les courbes de niveau retiennent l’eau et la terre. Au-delà d’environ 40 % de pente, prévoyez des banquettes ou des murets.
 Mesurez le pH avant de planter : entre 4,5 et 5,5. Sous un ancien bois il est souvent déjà acide.
 Jamais plus d’un tiers de la hauteur en une taille, et aucune taille d’octobre à mars : le gel brûle les repousses.
 Les plants sont fragiles les deux premiers hivers. Prévoyez un voile si le gel dure plusieurs jours.
 La vraie cueillette commence quand le plant a 4 à 5 ans.`),
 tuto:L(`Mesurer le pH et creuser un trou témoin : l’eau versée doit disparaître en quelques heures.
 Tracer les rangs avec l’outil « Culture en lignes », en suivant les courbes de niveau, tous les 1,50 m environ.
 Désherber et décompacter chaque rang sur 60 cm de large, sans retourner toute la pente.
 Apporter compost mûr et terreau de feuilles ou aiguilles de pin. Ni cendre, ni chaux.
 Planter en octobre-novembre ou en mars, un plant tous les 50 à 70 cm, sans enterrer le collet.
 Arroser à l’eau de pluie, puis pailler sur 8 à 10 cm.
 Deuxième été : raccourcir la tige principale pour faire ramifier, sans dépasser un tiers.
 Années 2 à 4 : niveler peu à peu vers une table de 80 cm à 1 m de haut.
 Cueillir à la main le bourgeon et les deux premières feuilles, de préférence le matin par temps sec.
 Thé vert : flétrir 1 à 2 h, chauffer 3 à 5 min à la poêle ou à la vapeur, rouler, puis sécher vers 90-100 °C.
 Thé noir : flétrir 12 à 18 h, rouler fort, laisser oxyder 2 à 4 h sous un linge humide, puis sécher.`)},
'pommier-a-cidre':{nom:'Pommier à cidre',ec:7,pl:5,quinconce:1,mode:'grille',sol:'Profond, frais mais drainé ; supporte bien les sols légèrement acides.',prod:[4,10,40,120,'kg'],
 varietes:V(`Kermerrien|Amère, bretonne, très tannique|10-11|c04a2a
 Marie Ménard|Amère, bretonne|10-11|c9a23c
 Douce Moën|Douce-amère, bretonne, réputée|10-11|c96a34
 Douce Coëtligné|Douce, bretonne|10-11|c8b04a
 Guillevic|Acidulée, bretonne, cidre à elle seule|10-11|cfc85a
 Petit Jaune|Acidulée, très productive|11-11|d8c84a
 Judor|Acidulée, bonne productrice|10-11|d4b84c
 Avrolles|Aigre, donne du nerf au cidre|11-11|b83a30
 Bedan|Douce-amère, tardive|11-12|d6c45a
 Dabinett|Douce-amère, régulière|10-11|a83428`),
 taches:T(`1:Tailler hors gel ; Brosser les troncs moussus
 2:Finir la taille ; Planter les scions à racines nues ; Greffer en fente dès la fin du mois
 3:Apporter du compost au pied ; Dernières plantations à racines nues
 4:Ne traiter aucun arbre en fleur ; Protéger les abeilles
 5:Faucher l’herbe et la laisser au pied ; Surveiller les pucerons
 6:Éclaircir les jeunes arbres trop chargés
 7:Arroser les arbres de moins de 3 ans
 8:Étayer les branches chargées ; Préparer les bâches de ramassage
 9:Ramasser les premières tombées ; Commander les scions
 10:Récolter au sol par variété ; Laisser mûrir en tas quelques semaines
 11:Brasser ; Planter à racines nues : la meilleure période
 12:Planter hors gel ; Vérifier tuteurs et protections contre les chevreuils`),
 conseils:L(`Pour un cidre équilibré, plantez environ 40 % de pommes amères ou douces-amères, 40 % de douces et 20 % d’acidulées.
 Associez au moins trois variétés qui fleurissent en même temps : la pollinisation en dépend.
 Haute-tige en verger pâturé : 8 à 10 m entre arbres. Basse-tige : 5 à 6 m entre rangs, 2 à 3 m sur le rang.
 Évitez les creux où l’air froid stagne au moment de la floraison.
 Protégez chaque tronc des chevreuils et des moutons.`),
 tuto:L(`Creuser un trou de 80 cm de côté et 50 cm de profondeur, en séparant la terre de surface.
 Planter le tuteur côté vent dominant, avant l’arbre.
 Praliner les racines, poser l’arbre avec le point de greffe 10 cm au-dessus du sol.
 Reboucher, tasser au pied, arroser 20 litres même s’il pleut, pailler.
 Premier hiver : garder 3 à 5 branches bien réparties et les raccourcir d’un tiers.
 Ensuite, aérer le centre chaque hiver, sans tailler sévèrement.`)},
'pommier-de-table-reinette-d-armorique':{nom:'Pommier de table',ec:5,pl:3.5,mode:'grille',quinconce:1,sol:'Frais, profond, drainé.',prod:[3,8,15,50,'kg'],
 varietes:V(`Reinette d’Armorique|Bretonne, se garde jusqu’au printemps|10-11|b98a44
 Teint Frais|Bretonne, à cuire et à croquer|9-10|d06a4a
 Reine des Reinettes|Parfumée, bon pollinisateur|9-9|d8902f
 Belle de Boskoop|À cuire, vigoureuse|10-10|b0563a
 Cox’s Orange|Fine, sensible à la tavelure|9-9|cf7a34
 Transparente de Croncels|Précoce, rustique|8-9|dfd27a
 Patte de Loup|Ancienne, longue garde|10-10|a87848
 Melrose|Productive, bonne garde|10-10|a82a2a
 Topaz|Résiste à la tavelure|9-10|d0522e
 Reinette grise du Canada|À cuire, triploïde : mauvais pollinisateur|10-10|a89058`),
 taches:T(`1:Tailler hors gel
 2:Finir la taille ; Planter à racines nues
 3:Compost au pied ; Poser les bandes de glu contre les fourmis
 4:Rien pendant la floraison
 5:Éclaircir après la chute naturelle ; Poser les pièges à carpocapse
 6:Garder 1 à 2 fruits par bouquet
 7:Arroser les jeunes arbres ; Taille en vert légère
 8:Récolter les variétés précoces
 9:Récolter dès que le pédoncule cède à un quart de tour
 10:Récolter les pommes de garde ; Ramasser les fruits tavelés
 11:Planter à racines nues ; Ramasser les feuilles malades
 12:Contrôler la réserve de pommes`),
 conseils:L(`Le climat humide favorise la tavelure et le chancre : préférez des variétés résistantes et un houppier aéré.
 Porte-greffe M9 ou M26 : petit arbre vite productif, à tuteurer. MM106 : arbre moyen, autonome. Franc : grand arbre de plein vent.
 Deux variétés différentes au moins à moins de 50 m.`),
 tuto:L(`Planter de novembre à mars, hors gel, greffe au-dessus du sol.
 Rabattre le scion à 80 cm pour un gobelet, ou garder l’axe pour une forme libre.
 Garder un disque de 1 m sans herbe pendant 4 ans, avec du paillis.
 Chaque hiver : ôter le bois mort, les branches qui se croisent et les gourmands.
 Cueillir par temps sec et ranger sans que les fruits se touchent, à 4-8 °C.`)},
'poirier':{nom:'Poirier',ec:5,pl:3,mode:'grille',quinconce:1,sol:'Profond et frais ; craint le calcaire sur cognassier.',prod:[4,9,15,45,'kg'],varietes:V(`Williams|Juteuse, précoce|8-9|cfc048
 Conférence|Régulière, bon pollinisateur|9-9|a8a04a
 Doyenné du Comice|Très fine|10-10|c0b058
 Beurré Hardy|Rustique, fondante|9-9|a88a4a
 Louise-Bonne d’Avranches|De l’Ouest, sucrée|9-9|b8a84c
 Passe-Crassane|D’hiver, à cuire|10-11|a8a050`),taches:T(`1:Tailler
 2:Finir la taille
 3:Compost
 4:Protéger les fleurs du gel tardif
 6:Éclaircir : un fruit par bouquet
 8:Récolter Williams un peu avant maturité
 9:Récolter et laisser mûrir au frais
 10:Récolter les poires d’hiver
 11:Planter à racines nues`),conseils:L(`Au pied d’un mur de granit plein sud ou ouest, le poirier palissé donne très bien.
 La poire se cueille avant maturité et finit de mûrir à l’intérieur.`),tuto:L(`Planter à 25 cm au moins du mur si palissé.
 Tendre trois fils à 40, 80 et 120 cm.
 Conduire deux branches par étage à l’horizontale, un étage par an.
 Tailler les rameaux à trois yeux en hiver.`)},
'prunier-reine-claude':{nom:'Prunier',ec:5.5,pl:4,mode:'grille',quinconce:1,sol:'Tous sols, même un peu humides.',prod:[4,8,15,50,'kg'],varietes:V(`Reine-Claude dorée|Sucrée, demande un pollinisateur|8-8|b8b84a
 Reine-Claude d’Oullins|Autofertile, précoce|7-8|c4b850
 Mirabelle de Nancy|Autofertile, petite et parfumée|8-8|e2b238
 Quetsche|Tardive, tartes et pruneaux|9-9|4a3a6a
 Monsieur Hâtif|Bien adaptée à l’Ouest|7-8|6a3a6e`),taches:T(`3:Tailler le moins possible, hors gel
 4:Surveiller les pucerons
 6:Éclaircir si l’arbre plie
 7:Étayer
 8:Récolter ; Tailler juste après la récolte
 9:Récolter les quetsches
 11:Planter`),conseils:L(`Taillez en vert après la récolte plutôt qu’en hiver : moins de gomme et de maladie du plomb.`),tuto:L(`Planter de novembre à mars.
 Former quatre charpentières.
 Secouer sur une bâche pour récolter les fruits à confiture.`)},
'cerisier-burlat':{nom:'Cerisier',ec:7,pl:6,mode:'grille',quinconce:1,sol:'Drainé ; craint l’eau stagnante.',prod:[4,10,15,50,'kg'],varietes:V(`Burlat|Précoce|5-6|7a1424
 Summit|Gros fruit, mi-saison|6-6|a01a28
 Sweetheart|Autofertile, tardif|7-7|b02430
 Montmorency|Acide, autofertile, clafoutis|6-7|d0302a
 Napoléon|Blanc rosé, ferme|6-7|e8b888`),taches:T(`5:Poser les filets contre les oiseaux
 6:Récolter
 7:Récolter ; Tailler après la récolte
 11:Planter`),conseils:L(`La pluie fait éclater les fruits : une variété acide ou tardive déçoit moins en climat humide.
 Presque pas de taille, et jamais en hiver.`),tuto:L(`Planter sur une légère butte si le sol garde l’eau.
 Laisser l’arbre se former seul, ôter le bois mort en été.`)},
'figuier':{nom:'Figuier',ec:5,pl:4,mode:'grille',sol:'Drainé, au chaud contre un mur.',prod:[3,7,5,20,'kg'],varietes:V(`Brown Turkey|Réussit dans l’Ouest|8-9|6a3a52
 Madeleine des Deux Saisons|Figues-fleurs précoces|7-8|b8b060
 Ronde de Bordeaux|Précoce, rustique|8-9|3f2a48
 Goutte d’Or|Dorée|7-9|c8a040`),taches:T(`3:Tailler légèrement
 7:Récolter les figues-fleurs
 9:Récolter
 11:Pailler le pied`),conseils:L(`Choisissez une variété à figues-fleurs ou précoce : les figues d’automne mûrissent rarement.
 Un mur de granit au sud restitue la chaleur la nuit.`),tuto:L(`Planter en mars-avril.
 Ajouter pierres et gravier au fond si le sol est lourd.
 Pincer les rameaux après cinq feuilles en juin.`)},
'chataignier':{nom:'Châtaignier',ec:10,pl:9,mode:'grille',quinconce:1,sol:'Acide et drainé ; refuse le calcaire et l’eau stagnante.',prod:[6,15,15,50,'kg'],varietes:V(`Marigoule|Hybride résistant à l’encre|10-10
 Bouche de Bétizac|Précoce, résistant au cynips|9-10
 Marron de Redon|Ancien, de l’Ouest|10-10
 Maraval|Bon pollinisateur|10-10`),taches:T(`3:Tailler les jeunes sujets
 6:Floraison
 9:Débroussailler avant la chute
 10:Ramasser chaque jour
 11:Planter`),conseils:L(`Très à l’aise sur sol acide breton. Associez deux variétés.
 Prenez un plant résistant à l’encre, maladie du sol fréquente.`),tuto:L(`Planter jeune, avec une protection contre les chevreuils.
 Tremper les châtaignes 24 h dans l’eau froide après récolte, puis sécher à l’ombre.`)},
'noyer-commun':{nom:'Noyer',ec:12,pl:10,mode:'grille',sol:'Profond et drainé.',prod:[7,15,15,45,'kg de noix'],varietes:V(`Franquette|Débourre tard, évite les gelées|10-10
 Fernor|Productif sur rameaux latéraux|10-10
 Lara|Précoce à produire|9-10
 Meylannaise|Pollinisateur|10-10`),taches:T(`8:Tailler si besoin, jamais au printemps
 10:Ramasser et sécher
 11:Planter`),conseils:L(`Il prend beaucoup de place et peu de plantes poussent dessous.
 Prenez une variété à débourrement tardif.`),tuto:L(`Planter à 10 m de tout bâtiment.
 Sécher les noix en une couche, brassées chaque jour, pendant trois semaines.`)},
'noisetier':{nom:'Noisetier',ec:5,pl:3,mode:'grille',sol:'Frais, tous sols.',prod:[4,8,2,6,'kg'],varietes:V(`Merveille de Bollwiller|Gros fruit, rustique|9-9
 Longue d’Espagne|Précoce|8-9
 Segorbe|Bon pollinisateur|9-9
 Corabel|Gros fruit rond|9-9`),taches:T(`2:Éclaircir les vieilles tiges
 9:Ramasser au sol
 11:Planter`),conseils:L(`Deux variétés au moins. Très bon brise-vent productif.`),tuto:L(`Garder huit à dix tiges et renouveler les plus vieilles chaque hiver.`)},
'actinidia-kiwi':{nom:'Kiwi',ec:4.5,pl:4,mode:'grille',palisse:1.9,sol:'Riche, frais, légèrement acide.',prod:[4,8,10,35,'kg'],varietes:V(`Hayward (femelle)|Le classique|11-11
 Atlas ou Tomuri (mâle)|Un pied mâle pour 5 à 8 femelles|-
 Solissimo|Autofertile|11-11
 Kiwaï Issai|Petit fruit lisse, autofertile, très rustique|9-10`),taches:T(`1:Tailler avant la montée de sève
 5:Protéger les jeunes pousses du vent
 7:Arroser ; Raccourcir les rameaux
 11:Récolter avant les fortes gelées`),conseils:L(`Il aime le climat breton mais pas le vent. Un tunnel ouvert ou une haie haute l’aide beaucoup.`),tuto:L(`Monter une pergola solide avant de planter.
 Former un tronc et deux bras.
 Tailler chaque hiver, sans attendre mars : la vigne pleure.`)},
'vigne':{nom:'Vigne',ec:1.8,pl:1.1,mode:'niveau',palisse:1.7,sol:'Pauvre, drainé, pente au sud.',prod:[3,6,1,3,'kg de raisin'],varietes:V(`Solaris|Blanc résistant, très précoce|9-9
 Sauvignac|Blanc résistant|9-10
 Floréal|Blanc résistant français|9-9
 Artaban|Rouge résistant français|9-10
 Pinot noir|Rouge, exigeant|9-10
 Chasselas|Table, contre un mur au sud|9-9`),taches:T(`2:Tailler
 3:Attacher les baguettes
 5:Épamprer
 6:Palisser
 7:Rogner ; Surveiller mildiou et oïdium
 8:Effeuiller côté levant
 9:Vendanger
 11:Butter les jeunes pieds`),conseils:L(`En Bretagne, préférez des cépages précoces et résistants au mildiou, sur une pente bien exposée au sud.
 La plantation de vigne destinée au vin est encadrée : renseignez-vous auprès de FranceAgriMer avant une plantation importante.`),tuto:L(`Planter en mars-avril des plants greffés-soudés.
 Première année : une seule pousse, attachée au tuteur.
 Taille Guyot simple : une baguette de 6 à 8 yeux et un courson de 2 yeux.`)},
'framboisier':{nom:'Framboisier',ec:1.8,pl:.45,mode:'niveau',palisse:1.4,sol:'Acide à neutre, humifère, frais.',prod:[2,3,1,2,'kg'],varietes:V(`Héritage|Remontante, fiable|8-10
 Tulameen|Non remontante, gros fruit|6-7
 Meeker|Non remontante, confiture|6-7
 Fallgold|Jaune, remontante|8-10`),taches:T(`2:Rabattre les cannes des remontants
 3:Pailler
 6:Récolter
 7:Récolter ; Couper les cannes qui ont porté
 9:Récolter les remontants
 11:Planter`),conseils:L(`Très à l’aise en Bretagne. Renouvelez les plants vers 8 à 10 ans, ailleurs.`),tuto:L(`Tendre deux fils à 70 et 140 cm.
 Garder 8 à 10 cannes par mètre.`)},
'cassissier':{nom:'Cassissier',ec:2.2,pl:1.2,mode:'grille',sol:'Frais, riche.',prod:[2,4,2,4,'kg'],varietes:V(`Noir de Bourgogne|Le plus parfumé|7-7
 Andega|Productif, port dressé|7-7
 Blackdown|Bon pollinisateur|7-7`),taches:T(`2:Couper à ras les vieilles branches
 7:Récolter
 11:Planter`),conseils:L(`Deux variétés donnent beaucoup plus de fruits.`),tuto:L(`Enterrer le collet de 5 cm à la plantation.
 Supprimer chaque hiver les branches de plus de trois ans.`)},
'groseillier-a-grappes':{nom:'Groseillier',ec:2,pl:1.2,mode:'grille',sol:'Frais.',prod:[2,4,2,4,'kg'],varietes:V(`Jonkheer van Tets|Rouge, précoce|6-7
 Versaillaise blanche|Blanche, douce|7-7
 Rovada|Rouge, tardive|7-8`),taches:T(`2:Tailler
 7:Récolter
 11:Planter`),conseils:L(`Supporte bien la mi-ombre.`),tuto:L(`Conduire en buisson de 8 branches, renouvelées par tiers.`)},
'myrtillier-arbustif':{nom:'Myrtillier',ec:2.5,pl:1.3,mode:'niveau',sol:'Acide (pH 4 à 5), humifère, frais.',prod:[3,6,2,5,'kg'],varietes:V(`Bluecrop|Valeur sûre|7-8
 Duke|Précoce|7-7
 Patriot|Supporte un sol plus lourd|7-7
 Brigitta|Tardive, bonne garde|8-9`),taches:T(`2:Ôter les plus vieilles branches
 3:Pailler d’écorces de pin
 6:Poser les filets
 7:Récolter
 8:Récolter
 11:Planter`),conseils:L(`Même terre que le thé : un secteur acide peut réunir les deux.
 Arrosez à l’eau de pluie. Deux variétés au moins.`),tuto:L(`Planter sur une bande enrichie en aiguilles de pin et terre de bruyère.
 Pailler sur 10 cm d’écorces.
 Ne pas tailler les trois premières années.`)},
'fraisier':{nom:'Fraisier',ec:.7,pl:.33,mode:'grille',billon:1,sol:'Légèrement acide, drainé, riche.',prod:[1,2,.3,.7,'kg'],varietes:V(`Gariguette|Précoce|5-6
 Mara des Bois|Remontante, goût de fraise des bois|6-9
 Cirafine|Remontante|6-9
 Fraise de Plougastel (type Gariguette)|Tradition finistérienne|4-6`),taches:T(`3:Nettoyer les vieilles feuilles
 4:Pailler ; Ouvrir le tunnel le jour
 5:Récolter
 6:Récolter
 8:Planter les stolons
 9:Planter`),conseils:L(`Sous petit tunnel, gagnez deux à trois semaines. Renouvelez tous les trois à quatre ans et changez de place.`),tuto:L(`Former une butte de 20 cm.
 Planter collet au ras du sol en août-septembre.
 Couper les stolons sauf ceux qu’on garde.`)},
'artichaut':{nom:'Artichaut',ec:1.2,pl:1,mode:'grille',sol:'Profond, riche, drainé.',prod:[1,2,5,10,'têtes'],varietes:V(`Camus de Bretagne|La grosse tête ronde du Léon|5-9
 Castel|Breton, productif|5-10
 Petit violet|À poivrade|5-9`),taches:T(`3:Débutter ; Œilletonner et planter
 5:Récolter
 6:Récolter
 11:Butter et pailler contre le gel`),conseils:L(`Le doux climat littoral lui convient ; dans les terres, buttez avant l’hiver.`),tuto:L(`Prélever des œilletons enracinés en mars.
 Planter deux œilletons par poquet.
 Couper la tige au ras après la récolte.`)},
'oignon-rose':{nom:'Oignon rosé',ec:.3,pl:.12,mode:'grille',sol:'Léger, drainé, sans fumure fraîche.',prod:[0,0,.08,.15,'kg'],varietes:V(`Rosé de Roscoff|Doux, longue garde, tressé|8-8
 Rouge de Florence|À manger frais|7-8`),taches:T(`2:Semer sous abri
 4:Repiquer
 6:Biner
 8:Arracher et sécher`),conseils:L(`Ne pas arroser le dernier mois.`),tuto:L(`Repiquer quand le plant a la taille d’un crayon.
 Coucher et sécher sur place une semaine.
 Tresser et suspendre.`)},
'ail':{nom:'Ail',ec:.3,pl:.12,mode:'grille',sol:'Drainé.',prod:[0,0,.05,.09,'kg'],varietes:V(`Violet de Cadours|Automne|6-7
 Rose de Lautrec|Printemps|7-7`),taches:T(`11:Planter les violets
 2:Planter les roses
 7:Arracher et sécher`),conseils:L(`Plantez sur billon en terre humide.`),tuto:L(`Planter pointe en haut à 3 cm.
 Arracher quand un tiers des feuilles jaunit.`)},
'pomme-de-terre':{nom:'Pomme de terre',ec:.7,pl:.35,mode:'grille',billon:1,sol:'Légèrement acide, meuble.',prod:[0,0,.6,1.5,'kg'],varietes:V(`Charlotte|Ferme|7-8
 Amandine|Ferme, précoce|6-7
 BF 15|Ferme, ancienne|8-8
 Bintje|Frites, sensible au mildiou|8-9
 Sarpo Mira|Très résistante au mildiou|9-9`),taches:T(`2:Faire germer
 4:Planter
 5:Butter
 6:Récolter les primeurs ; Surveiller le mildiou
 8:Récolter et sécher`),conseils:L(`Le mildiou est le vrai risque en climat humide : variétés résistantes, rangs aérés, récolte tôt.`),tuto:L(`Planter à 10 cm, germes vers le haut.
 Butter à 20 cm, puis une seconde fois.
 Arracher par temps sec.`)},
'tomate':{nom:'Tomate',ec:.9,pl:.5,mode:'grille',sol:'Riche, au chaud ; sous serre ou tunnel en Bretagne.',prod:[0,0,2,5,'kg'],varietes:V(`Cœur de bœuf|Charnue|8-9
 Noire de Crimée|Sucrée|7-9
 Marmande|Côtelée, précoce|7-9
 Sungold|Cerise dorée|7-10
 Rose de Berne|Fine|8-9
 Maestria|Tolère le mildiou|7-9`),taches:T(`3:Semer au chaud
 5:Planter sous abri
 6:Tuteurer ; Ôter les gourmands
 7:Récolter ; Aérer chaque jour
 8:Récolter
 9:Récolter ; Couper la tête`),conseils:L(`Dehors, le mildiou emporte souvent la récolte. Le tunnel change tout, à condition d’aérer.
 N’arrosez jamais les feuilles.`),tuto:L(`Enterrer la tige jusqu’aux premières feuilles.
 Pailler, arroser au pied deux fois par semaine.
 Garder une ou deux tiges.`)},
'poireau':{nom:'Poireau',ec:.35,pl:.12,mode:'grille',sol:'Riche, profond.',prod:[0,0,.15,.3,'kg'],varietes:V(`Bleu de Solaise|Hiver|11-3
 Monstrueux de Carentan|Automne|10-2`),taches:T(`4:Semer
 7:Repiquer
 9:Butter
 11:Récolter`),conseils:L(`Un filet anti-insectes évite la mineuse du poireau.`),tuto:L(`Raccourcir racines et feuilles, puis repiquer dans un trou de 15 cm sans reboucher.`)},
'carotte':{nom:'Carotte',ec:.25,pl:.05,mode:'grille',sol:'Sableux, sans cailloux.',prod:[0,0,.05,.12,'kg'],varietes:V(`Nantaise|Été, automne|7-10
 De Colmar|Garde|10-12`),taches:T(`4:Semer sous filet
 5:Éclaircir
 8:Récolter
 10:Récolter pour la garde`),conseils:L(`Le filet contre la mouche est presque indispensable.`),tuto:L(`Semer clair à 1 cm.
 Garder le sol humide jusqu’à la levée.
 Éclaircir à 5 cm.`)},
'haricot-a-rames':{nom:'Haricot',ec:.8,pl:.3,mode:'grille',palisse:1.8,sol:'Réchauffé, léger.',prod:[0,0,.3,.6,'kg'],varietes:V(`Coco de Paimpol|À écosser, semence de tradition bretonne|8-10
 Neckarkönigin|Filet sans fil|7-9`),taches:T(`5:Semer après les gelées
 7:Récolter
 9:Récolter les grains`),conseils:L(`Rien avant que le sol atteigne 12 °C.`),tuto:L(`Poser les rames avant de semer.
 Semer 4 à 5 grains par rame.`)},
'petit-pois':{nom:'Petit pois',ec:.5,pl:.06,mode:'grille',palisse:.9,sol:'Frais.',prod:[0,0,.02,.05,'kg'],varietes:V(`Douce Provence|Grain lisse, nain|5-6
 Merveille de Kelvedon|Grain ridé, doux|6-6`),taches:T(`3:Semer
 5:Ramer
 6:Récolter`),conseils:L(`Protégez les semis des pigeons.`),tuto:L(`Semer en ligne à 4 cm.
 Butter légèrement à 15 cm.`)},
'courge':{nom:'Courge',ec:2,pl:1.5,mode:'grille',sol:'Très riche.',prod:[0,0,4,10,'kg'],varietes:V(`Potimarron|Goût de châtaigne|9-10
 Butternut|Longue garde, a besoin de chaleur|10-10
 Bleue de Hongrie|Bonne garde|10-10`),taches:T(`4:Semer en godet
 5:Planter
 9:Récolter
 10:Rentrer avant le gel`),conseils:L(`Le tas de compost est la meilleure place.`),tuto:L(`Planter après les gelées dans deux pelletées de compost.
 Laisser sécher les fruits au soleil dix jours.`)},
'ble-noir-sarrasin':{nom:'Blé noir',ec:.25,pl:.07,mode:'grille',sol:'Pauvre et acide : il s’en contente.',prod:[0,0,.002,.004,'kg de grain'],varietes:V(`La Harpe|Variété classique en Bretagne|9-10`),taches:T(`5:Semer après les gelées
 9:Récolter quand trois quarts des grains sont bruns`),conseils:L(`Bonne première culture sur une terre défrichée : il étouffe les herbes et nourrit les abeilles.`),tuto:L(`Semer 40 à 50 g pour 10 m².
 Couper, laisser sécher en gerbes, battre.
 Étaler et remuer jusqu’au séchage complet.`)},
'houblon':{nom:'Houblon',ec:2.5,pl:1.2,mode:'grille',palisse:4.5,sol:'Profond, frais, riche.',prod:[2,3,.3,1,'kg de cônes secs'],varietes:V(`Cascade|Agrumes|9-9
 Strisselspalt|Fin, alsacien|9-9
 Nugget|Amer|9-9`),taches:T(`3:Tailler la souche
 4:Garder quatre lianes et les guider
 9:Récolter et sécher`),conseils:L(`Il lui faut de la hauteur : poteaux de 5 m.`),tuto:L(`Planter les rhizomes en mars.
 Enrouler les lianes dans le sens des aiguilles d’une montre.
 Sécher à moins de 50 °C.`)},
'lavande-vraie':{nom:'Lavande',ec:1.4,pl:.45,mode:'niveau',sol:'Sec, drainant ; ajoutez du gravier en Bretagne.',prod:[2,4,.05,.15,'kg de fleurs sèches'],varietes:V(`Hidcote|Compacte|7-7
 Grosso (lavandin)|Productive|7-8
 Maillette|Huile fine|7-7`),taches:T(`3:Tailler court sans entamer le vieux bois
 7:Récolter
 8:Tailler`),conseils:L(`L’humidité d’hiver la tue plus que le froid : pente et gravier obligatoires.`),tuto:L(`Planter sur butte mélangée à un tiers de gravier.
 Pailler de graviers, jamais d’écorces.`)},
'rhubarbe':{nom:'Rhubarbe',ec:1.3,pl:1.1,mode:'grille',sol:'Riche, frais.',prod:[2,3,2,5,'kg'],varietes:V(`Victoria|Rouge et verte|4-7
 Framboise|Rouge|4-6`),taches:T(`2:Compost
 4:Récolter
 6:Dernière récolte
 11:Diviser et planter`),conseils:L(`Ne récoltez pas la première année. Les feuilles sont toxiques.`),tuto:L(`Planter le bourgeon au ras du sol.
 Tirer les tiges en tournant, garder la moitié des feuilles.`)},
'asperge':{nom:'Asperge',ec:1.3,pl:.4,mode:'grille',billon:1,sol:'Sableux, drainé.',prod:[3,4,.3,.6,'kg'],varietes:V(`Argenteuil|Classique|4-6
 Vittorio|Productive|4-6`),taches:T(`3:Planter les griffes ; Butter
 4:Récolter
 6:Arrêter la récolte
 11:Couper les tiges jaunes`),conseils:L(`Trois ans de patience, puis dix ans de récolte.`),tuto:L(`Creuser une tranchée de 25 cm.
 Étaler les griffes et couvrir de 5 cm.
 Combler petit à petit la première année.`)}
};
// état de production d'une culture à l'année a après plantation
export function recolte(c,a,n){const[d,p,lo,hi,u]=c.prod;if(a<d)return{k:0,des:d,u};const k=p>d?Math.min(1,.2+.8*(a-d)/(p-d)):1;return{k,lo:lo*k*n,hi:hi*k*n,u}}
export const varianteDe=(e,n)=>CULTURES[e]?.varietes.find(v=>v.n===n);
