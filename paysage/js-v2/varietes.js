// Variétés proposées dans les fiches, en plus de celles des cultures. Hauteurs adultes et couleurs : ordres de grandeur horticoles.
// une ligne par espèce : identifiant: nom,hauteur m,fleur,feuillage ; … (couleurs facultatives, sans le #)
import{THREE}from'./base.js';
import{PLANTES}from'./catalogue.js';
import{CULTURES}from'./cultures.js';
const TXT=`
chene-pedoncule: Fastigiata,18; Concordia,10,,d2c63c
chene-rouge-d-amerique: Aurea,12,,c9cf50
hetre-commun: Dawyck,18; Asplenifolia,18; Pendula,15; Zlatia,15,,b9c24a
hetre-pourpre: Riversii,20,,4a1f2a; Dawyck Purple,18,,4d2430; Purpurea Pendula,4,,4a2230
tilleul-a-petites-feuilles: Greenspire,15; Rancho,12; Winter Orange,15
erable-sycomore: Leopoldii,12,,a8b070; Brilliantissimum,5,,d9a070; Atropurpureum,18
erable-champetre: Elsrijk,9; Carnival,3.5,,c4ceae; Nanum,2.5
bouleau-blanc: Youngii,5; Fastigiata,12; Purpurea,8,,5a2f3a; Laciniata,14
bouleau-de-l-himalaya: Doorenbos,12; Grayswood Ghost,12
charme-commun: Pendula,8; Frans Fontaine,9
aulne-glutineux: Laciniata,14; Imperialis,8; Aurea,8,,c4cc4a
saule-marsault: Kilmarnock,2
aubepine-monogyne: Stricta,6; Compacta,2.5
merisier: Plena,12
liquidambar: Worplesdon,15; Slender Silhouette,12; Gumball,3; Lane Roberts,15
tulipier-de-virginie: Fastigiatum,15; Aureomarginatum,15,,a9bf4a
ginkgo: Fastigiata,14; Autumn Gold,12; Mariken,1.5
copalme-pleureur-parrotie-de-perse: Vanessa,8; Persian Spire,6
katsura-arbre-au-caramel: Pendulum,6; Rotfuchs,8,,7a3a42; Heronswood Globe,4
arbre-aux-mouchoirs: Sonoma,7
arbre-de-judee: Alba,6,ffffff; Bodnant,7,b83a8a
magnolia-de-soulange: Alexandrina,6; Lennei,6,a8456f; Alba Superba,5,fdf6f2; Rustica Rubra,6,b04a72
magnolia-etoile: Royal Star,2.5,ffffff; Rosea,2.5,f0c0d2; Waterlily,3,fbeef2
magnolia-a-grandes-fleurs: Galissonnière,12; Little Gem,5; Goliath,8
cornouiller-du-japon: China Girl,5; Milky Way,5; Satomi,4,e58aa0; Wolf Eyes,2.5,,b9c8a4
cornouiller-des-pagodes: Variegata,5,,c0cc9c
erable-du-japon: Sango-kaku,5; Osakazuki,5; Seiryu,4; Katsura,3,,d8c060; Orange Dream,3,,cfd060; Shishigashira,3
erable-du-japon-pourpre: Bloodgood,5,,5e1c26; Atropurpureum,5; Trompenburg,4,,5a2030; Fireglow,4,,7a1f2a; Skeeter's Broom,2.5
erable-du-japon-lacinie: Dissectum Viridis,1.8,,6f9a3c; Garnet,2,,6a2426; Crimson Queen,1.8,,6e1f2a; Inaba-shidare,2,,5e1f28; Tamukeyama,1.8,,561c26
mimosa-d-hiver: Gaulois Astier,6; Mirandole,5; Clair de Lune,6,f6e68a
arbousier: Rubra,4,e58a94; Compacta,2
robinier-faux-acacia: Frisia,10,,c8d048; Umbraculifera,5; Casque Rouge,9,c85a9a; Bessoniana,14
catalpa: Aurea,8,,c6cc4a; Nana,4
cedre-du-liban: Sargentii,2
cedre-bleu-de-l-atlas: Glauca Pendula,4; Fastigiata,12
sequoia-geant: Glaucum,28,,5e8078; Pendulum,9
cypres-chauve: Nutans,14; Cascade Falls,5
metasequoia: National,18; Gold Rush,12,,c6cc4c
pin-sylvestre: Watereri,4,,6d8a90; Fastigiata,8; Aurea,5; Globosa Viridis,1.5; Beuvronensis,1
pin-de-monterey: Aurea,10,,b8bc4a
pin-mugo-nain: Mops,1; Pumilio,1.2; Humpy,.5; Winter Gold,.8,,b9b848
epicea-commun: Cupressina,12; Inversa,6; Nidiformis,1; Little Gem,.5
sapin-de-nordmann: Pendula,5; Golden Spreader,1,,c9c050
sapin-pectine: Pyramidalis,12; Pendula,10; Green Spiral,5; Compacta,1.5
douglas: Glauca,18,,5f8584; Glauca Pendula,6,,5f8584; Fletcheri,2
if-commun: Fastigiata (if d'Irlande),5; Fastigiata Aurea,4,,a8a83c; Dovastoniana,4; Semperaurea,2,,b0ac3a; Repandens,.6
cypres-de-provence: Stricta,14; Totem,8; Swane's Gold,6,,b4b44c
cryptomere-du-japon: Elegans,6; Sekkan-sugi,8,,c3c878; Globosa Nana,1.5; Vilmoriniana,.8
hortensia-bleu: Nikko Blue,1.5,5f86dc; Blaumeise,1.6,5a78cc; Renate Steiniger,1.4,4f74d8; Endless Summer The Original,1.3,7a90dc; Mariesii Perfecta (Blue Wave),1.8,6f86d0
hortensia-rose: Bouquet Rose,1.5,ea86ac; Hamburg,1.5,c8466e; Ayesha,1.4,d8a8cc; Altona,1.3,cc4f86; Masja,1.2,cc3458; Leuchtfeuer,1.4,c82e4e
hortensia-blanc-mme-e-mouillere: Mme Émile Mouillère,1.5; Sœur Thérèse,1.5; Lanarth White,1.3
hortensia-panicule-limelight: Limelight,2.2; Little Lime,1.2; Grandiflora,2.5,fbf6ea; Phantom,2,fbf3e0; Vanille Fraise,2,f0a8b4; Wim's Red,2,c8586c; Bobo,.8,fbf8f0
hortensia-a-feuilles-de-chene: Snow Queen,1.7; Snowflake,2; Pee Wee,1; Ruby Slippers,1.1,d88a98
hortensia-annabelle: Annabelle,1.4; Strong Annabelle,1.4; Pink Annabelle,1.2,e08aa8
rhododendron-hybride-rose: Cynthia,3.5,d23a78; Pink Pearl,3,f0a4c0; Anna Rose Whitney,3,dc5a8c; Germania,1.8,e0588a
rhododendron-mauve: Fastuosum Flore Pleno,2.5,a488cc; Blue Peter,2,8f86d8; Purple Splendour,2,5c2f96; Azurro,1.6,7a3aa0; Blue Tit,1,8a94dc
rhododendron-blanc: Cunningham's White,2; Madame Masson,2.2; Sappho,2.5; Loderi King George,4,fbf0f0
rhododendron-rouge: Nova Zembla,2; Lord Roberts,2.2,9c1a30; Jean Marie de Montague,1.8,cc1f38; Elizabeth,1.5,d82c3c
azalee-japonaise-rose: Hinomayo,1.2,f094bc; Amoena,1.2,b8308a; Hino Crimson,.9,d83058; Kirin,.9,f08cb0; Blaauw's Pink,.9,f09098
azalee-japonaise-blanche: Palestrina,1.1; Adonis,.9
azalee-de-chine-jaune: Klondyke,1.8,f09a28; Gibraltar,1.8,ec6426; Golden Sunset,1.8,f6cc58; Persil,1.8,fdf6dc; Homebush,1.8,d84a78
camelia-du-japon-rose: Debbie,3,e05c94; Donation,3,f0a0bc; Spring Festival,3,f2b8c8; Elegans,2,e88098
camelia-du-japon-rouge: Adolphe Audusson,3,b81c30; Dr King,3,cc2036; Black Lace,2.2,8c1228; Kramer's Supreme,3
camelia-blanc: Nobilissima,3; Alba Plena,3; Cornish Snow,3; Hagoromo,2.5,fbe8e8
camelia-d-automne: Narumigata,3,fdf4f4; Plantation Pink,3,ee9ab8; Cleopatra,2.5,f0a0bc; Yuletide,2.5,d02030
pieris-du-japon: Forest Flame,2.5; Mountain Fire,2; Valley Valentine,2,c86a80; Debutante,1; Little Heath,.7,,b4c4a0
skimmia: Rubella,1,c8586a; Kew Green,1,eef0c8; Reevesiana,.7
kalmia: Ostbo Red,1.8,d83858; Olympic Fire,1.5,d8486a; Elf,.9,fbeef2
bruyere-d-hiver: Springwood White,.3,ffffff; Vivellii,.25,c03a78; Myretoun Ruby,.25,a82a60
bruyere-cendree: C.D. Eason,.25,d83888; Alba Minor,.2,ffffff
callune: H.E. Beale,.5,e0a0cc; Alba Plena,.4,ffffff; Gold Haze,.4,ffffff,c8c048; Dark Beauty,.3,b02858
fuchsia-de-magellan: Riccartonii,2; Alba (Molinae),2,f6e4ec; Aurea,1.2,,c8c848; Versicolor,1.2,,a0a898
escallonia: Iveyi,3,ffffff; Donard Seedling,2.5,fbe4ec; Apple Blossom,2,f4b8c8; Red Dream,1,d0304a
ceanothe-persistant: Trewithen Blue,5; Concha,2.5,2f50c4; Skylark,2; Yankee Point,.9,5a78d0; Repens,.8,7a94dc
oranger-du-mexique: Aztec Pearl,1.6; Sundance,1.5,,ccd048; White Dazzler,1.2
viorne-boule-de-neige: Roseum,3.5
viorne-de-bodnant: Dawn,2.6; Charles Lamont,2.6,f09cb8; Deben,2.6,fdf0f2
viorne-tin: French White,3; Eve Price,2; Gwenllian,1.8
lilas-commun: Charles Joly,4,8a3a72; Madame Lemoine,4,ffffff; Andenken an Ludwig Späth,4,7a3a80; Michel Buchner,4,b49ad4; Katherine Havemeyer,4,a88acc
seringat: Virginal,3; Belle Étoile,1.8; Manteau d'Hermine,1; Aureus,2,,c8d050
weigelia: Bristol Ruby,2,b8284c; Candida,2,ffffff; Alexandra,1.4,d04a80,5a2f38; Eva Rathke,1.5
forsythia: Lynwood,2.5; Spectabilis,2.5; Week-End,2; Marée d'Or,1
cognassier-du-japon: Nivalis,2,ffffff; Moerloosei,2,f8c0c8; Pink Lady,1.5,ee8098; Crimson and Gold,1.2,c02030; Jet Trail,.8,ffffff
buddleia-de-david: Black Knight,2.6,4a2a80; Royal Red,2.6,a02a74; White Profusion,2.5,ffffff; Pink Delight,2.2,e88abc; Nanho Blue,1.6,6f78cc
hibiscus-des-jardins: Oiseau Bleu,2.4,6f7cd8; Woodbridge,2.4,d0487e; Diana,2.2,ffffff; Hamabo,2.2,f6ccd8; Red Heart,2.2,fdf8f8
mahonia: Charity,3; Winter Sun,2.5; Soft Caress,1.2
fusain-aile: Compactus,1.5
cornouiller-a-bois-rouge: Sibirica,2; Elegantissima,2,,b8c8a4; Spaethii,2,,c8c860; Kesselringii,2
houx-commun: J.C. van Tol,5; Argentea Marginata,5,,a0b090; Alaska,4
laurier-palme: Rotundifolia,4; Caucasica,4; Otto Luyken,1.2
osmanthe-a-feuilles-de-houx: Variegatus,2,,a8b890; Goshiki,1.5,,a8aa60
pittosporum: Silver Queen,3,,b0c0a8; Purpureum,3,,4e3038; Irene Paterson,2,,c0ccb0; Tom Thumb,1,,4a2a30; Golf Ball,1
eleagnus: Limelight,2.5,,a8b060; Gilt Edge,2.2,,b0b050
troene: Aureum,2.5,,c4c84a
buis-commun: Rotundifolia,2.5; Elegans,1.5,,a8b890; Suffruticosa,.8
houx-crenele-a-la-place-du-buis: Fastigiata,2; Convexa,1.5; Dark Green,1.4; Golden Gem,.8,,c4c048; Stokes,.8
hamamelis: Arnold Promise,3.5,f0cc2c; Pallida,3,f4e070; Jelena,3,e08a34; Diane,3,b83a28
rosier-anglais-rose: Gertrude Jekyll,1.5,e0588e; Constance Spry,2,f0a0b8; Mary Rose,1.3,ee90b0; Olivia Rose Austin,1.1,f6bccb
rosier-rouge: Papa Meilland,1.2,6e0c22; Munstead Wood,1.1,7a1030; Darcey Bussell,1,a01438; Ingrid Bergman,1,a8142a
rosier-ancien-creme: Buff Beauty,1.6,f0c890; Graham Thomas,1.5,f4cc38; Winchester Cathedral,1.2,fffaf0
rosier-rugueux: Roseraie de l'Haÿ,2,a0286c; Hansa,1.6,a8387c; Blanche Double de Coubert,1.6,ffffff; Alba,1.5,ffffff
glycine-de-chine: Prolific,5; Alba,5,ffffff
clematite-des-montagnes: Grandiflora,7,ffffff; Rubens,6,f0a8c4; Mayleen,6; Tetrarose,5,e48ab4
clematite-violette: Jackmanii,3,5a3aa0; The President,3,5a48b4; Étoile Violette,3.5,5c2a80; Ville de Lyon,3,c02c68; Madame Le Coultre,3,ffffff; Nelly Moser,3,eec0dc
chevrefeuille: Serotina,4,d88a90; Graham Thomas,4,f6e8a0
jasmin-etoile: Star of Toscane,3,f6e088
lierre: Goldheart,4,,8a9440; Glacier,3,,9aaa98
romarin: Miss Jessop's Upright,1.6; Corsican Blue,1; Prostratus,.4
sauge-officinale: Purpurascens,.6,,6a5a70; Berggarten,.5; Icterina,.5,,b4b860
thym: Silver Posie,.25,,a0b098
digitale-pourpre: Alba,1.4,ffffff; Sutton's Apricot,1.2,f4c4a4
geranium-sanguin: Album,.3,ffffff; Max Frei,.2; Striatum,.2,f4c4d0
agapanthe-bleue: Headbourne Hybrids,.9; Donau,.8; Northern Star,.8,3a40a0; Peter Pan,.5
agapanthe-blanche: Albus,.9; White Heaven,.9
hosta-bleu: Blue Angel,.9; Elegans,.8; Big Daddy,.7; Halcyon,.5; Blue Mouse Ears,.2
hosta-panache: Frances Williams,.7; Patriot,.6; Francee,.6; Wide Brim,.5; June,.4
heuchere-pourpre: Palace Purple,.5; Obsidian,.4,,3a1f2a; Caramel,.4,,c8844c; Marmalade,.4,,b86a48; Lime Rickey,.4,,b4cc50
astilbe-rose: Bressingham Beauty,.9; Amethyst,.8,b080c0; Fanal,.6,a01c3c; Europa,.5
astilbe-blanche: Brautschleier,.7; Weisse Gloria,.6; Deutschland,.5
anemone-du-japon: Honorine Jobert,1.2,ffffff; Königin Charlotte,1,e8a0bc; September Charm,.9,e8a4c4; Pamina,.8,c85a8c
aster-d-automne: Violetta,1.4,5a3a94; Andenken an Alma Pötschke,1.1,e0407c; Mönch,.8,8a94dc
echinacee-pourpre: Magnus,.9; White Swan,.8,ffffff; Green Jewel,.6,c0cc80
rudbeckie: Herbstsonne,2; Goldsturm,.7; Little Goldstar,.4
marguerite: Becky,.9; Alaska,.8; Snowcap,.4
achillee-jaune: Cloth of Gold,1.2; Coronation Gold,.9; Moonshine,.6,f4ec80; Paprika,.6,d04830
delphinium-bleu: Black Knight,1.6,3a2a78; King Arthur,1.6,5a3a9c; Summer Skies,1.6,94b8ec; Galahad,1.6,ffffff
lupin: The Governor,.9,4a50b0; The Châtelaine,.9,ea88aa; My Castle,.9,c03a44; Chandelier,.9,f4dc60; Noble Maiden,.9,fbf8ec
pivoine-rose: Sarah Bernhardt,.9,f4bccc; Bowl of Beauty,.9,e86a9c; Coral Charm,.9,f08a70; Karl Rosenfield,.8,a81c48; Duchesse de Nemours,.8,fdfaec
iris-des-jardins-violet: Jane Phillips,.9,a0b4e4; Superstition,.9,2c1c38; Immortality,.8,ffffff
sauge-des-bois: Caradonna,.6,5a38a8; Mainacht,.5,4a3aa0; Ostfriesland,.4; Schneehügel,.4,ffffff
sauge-de-graham-rouge: Hot Lips,.9,e03848; Royal Bumble,.9
nepeta: Six Hills Giant,.9; Walker's Low,.6; Kit Cat,.3
euphorbe-des-garrigues: Wulfenii,1.2; Silver Swan,.9,,b0bca8; Humpty Dumpty,.6
hemerocalle-orange: Kwanso,1; Catherine Woodbury,.75,e8b4cc; Pardon Me,.45,a82030; Stella de Oro,.4,f4c22c
sedum-d-automne: Herbstfreude,.6; Matrona,.6; Brilliant,.45; Stardust,.4,ffffff
petite-pervenche: Alba,.15,ffffff; Atropurpurea,.15,7a2c58; Argenteovariegata,.15,,b0bc98
bugle-rampante: Catlin's Giant,.25,,4a3a34; Atropurpurea,.15,,5a3038; Burgundy Glow,.12,,a07a78
herbe-aux-ecouvillons: Hameln,.7; Moudry,.7,4a3040; Little Bunny,.35
cheveux-d-ange: Pony Tails,.5
roseau-de-chine: Zebrinus,2; Malepartus,2; Gracillimus,1.6; Morning Light,1.5; Kleine Silberspinne,1.2
fetuque-bleue: Elijah Blue,.25; Azurit,.3
canche-cespiteuse: Bronzeschleier,1; Goldtau,.7
panic-erige: Northwind,1.5; Heavy Metal,1.3; Shenandoah,1.1,,8a5a48
herbe-de-la-pampa: Sunningdale Silver,3; Rosea,2.5,eec8cc; Pumila,1.5
jonquille: King Alfred,.4; Carlton,.4; Tête-à-Tête,.2
narcisse-blanc: Mount Hood,.4; Ice Follies,.4; Thalia,.35
tulipe-rouge: Apeldoorn,.55; Red Impression,.55
tulipe-violette: Queen of Night,.6,3a1c38; Black Parrot,.5
tulipe-rose: Pink Impression,.55; Menton,.6; Angélique,.45,f4c0d0
dahlia: Thomas Edison,1.1,6a2a80; Café au Lait,1.1,f0d4bc; Kelvin Floodlight,1.1,f4dc40; Bishop of Llandaff,1,c81c28
nenuphar-blanc: Marliacea Albida,.15; Gonnère,.15
nenuphar-rose: Marliacea Rosea,.15; James Brydon,.15,d04870; Attraction,.15,a0284a
iris-du-japon: Variegata,.7; Rose Queen,.8,e0a8c8
bambou-noir: Boryana,8; Henonis,9
bambou-non-tracant: Jumbo,3; Rufa,2.5; Simba,2
lin-de-nouvelle-zelande: Variegatum,2,,a8b070
lin-de-nouvelle-zelande-pourpre: Platt's Black,1,,2f2428; Bronze Baby,.6
cordyline-australe: Red Star,3,,5a2f38; Torbay Dazzler,3,,a8b48c
yucca-filamenteux: Bright Edge,.8,,a8b05a; Color Guard,.8,,b8b860
`;
const VAR={};for(const l of TXT.trim().split('\n')){const i=l.indexOf(':');VAR[l.slice(0,i)]=Object.fromEntries(l.slice(i+1).split(';').map(s=>{const[n,h,fl,fe]=s.trim().split(',');return[n,{h:+h,fl:fl&&'#'+fl,fe:fe&&'#'+fe}]}))}
export const inconnues=()=>Object.keys(VAR).filter(e=>!PLANTES[e]);
export const varietesDe=e=>[...new Set([...(CULTURES[e]?.varietes||[]).map(v=>v.n),...Object.keys(VAR[e]||{})])];
// hauteur adulte de la variété, ou celle de l'espèce
export const hauteur=(e,v)=>VAR[e]?.[v]?.h||PLANTES[e].h;
// couleurs propres à la variété, en rapport de celles de l'espèce : {fl,fe} ou null
const T={},rap=(c,b)=>{const a=new THREE.Color(c),d=new THREE.Color(b);return a.setRGB(...['r','g','b'].map(k=>Math.min(12,(a[k]+.004)/(d[k]+.004))))};
export function teinte(e,v){if(!v)return null;const q=VAR[e]?.[v];if(!q||!q.fl&&!q.fe)return null;const p=PLANTES[e];return T[e+'|'+v]??={fl:q.fl&&p.fleur?rap(q.fl,p.fleur.c):null,fe:q.fe?rap(q.fe,p.feuille):null}}
