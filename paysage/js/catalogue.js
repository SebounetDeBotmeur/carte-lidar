// Catalogue des végétaux. Une ligne par plante :
// nom|latin|famille|hauteur m|largeur m|forme|texture|feuillage|fleur couleur:type|floraison mois|exposition|P persistant ou C caduc|automne|sol|marques|fruit couleur:mois
// formes : arb eta col ple cep con pin pal arbo bui hyd her gra fou tap bam nym ros gri gun tboule tcone tcube tspirale tnuage
// fleurs : p petites, g grandes, b boule, e épi, m marguerite, o ombelle, t tulipe
// exposition : S soleil, M mi-ombre, O ombre. sol : a acide, n ordinaire, h humide, s sec, e eau
// marques : t toxique, m mellifère, c comestible, i invasive en Bretagne (à éviter), l parfum
// Tailles adultes et périodes : ordres de grandeur horticoles, à ajuster selon la variété achetée.
const TXT=`
Chêne pédonculé|Quercus robur|arbre|22|15|arb|feu|5d7a35||5|S|C|a5722c|anh|m
Chêne vert|Quercus ilex|arbre|14|11|arb|fin|4a5f3a||5|S|P||ns|m
Chêne rouge d'Amérique|Quercus rubra|arbre|22|14|arb|feu|5f8038||5|S|C|b23a1e|an|
Hêtre commun|Fagus sylvatica|arbre|25|15|arb|feu|5c8537||5|SM|C|c0762b|an|
Hêtre pourpre|Fagus sylvatica 'Purpurea'|arbre|22|14|arb|feu|5b2a30||5|S|C|8c4a2a|an|
Châtaignier|Castanea sativa|arbre|20|14|arb|gra|6a8a3a|e8e2b0:e|6-7|S|C|c69a35|a|mc|8a5a2a:10-11
Tilleul à petites feuilles|Tilia cordata|arbre|20|12|arb|feu|6b9440|e9e4a0:p|6-7|SM|C|d8b63a|n|ml
Érable sycomore|Acer pseudoplatanus|arbre|22|14|arb|feu|5f8a3c||4-5|SM|C|c9a03a|n|m
Érable champêtre|Acer campestre|arbre|10|7|arb|fin|6d9142||4-5|SM|C|e0b52c|n|m
Bouleau blanc|Betula pendula|arbre|16|7|cep|fin|7ba04a||4|S|C|e3bd35|an|
Bouleau de l'Himalaya|Betula utilis 'Jacquemontii'|arbre|12|6|cep|fin|6f9645||4|S|C|e6c23c|an|
Charme commun|Carpinus betulus|arbre|15|10|arb|fin|628c3d||4|SM|C|d2a63c|n|
Charme fastigié|Carpinus betulus 'Fastigiata'|arbre|12|4.5|col|fin|628c3d||4|SM|C|d2a63c|n|
Peuplier d'Italie|Populus nigra 'Italica'|arbre|24|4|col|feu|6f9440||4|S|C|e0b93a|nh|
Aulne glutineux|Alnus glutinosa|arbre|16|8|arb|feu|4f7a38||2-3|SM|C|7a7a3a|h|
Saule pleureur|Salix babylonica|arbre|13|12|ple|lan|86a84e||4|S|C|d8c24a|h|m
Saule marsault|Salix caprea|arbre|7|5|cep|feu|73935a|e8d870:p|3-4|SM|C|c9b04a|h|m
Frêne à fleurs|Fraxinus ornus|arbre|9|7|arb|fin|6a9142|f4f0de:o|5|S|C|a06a5a|ns|m
Noyer commun|Juglans regia|arbre|16|13|arb|gra|6c8f40||5|S|C|c0a23c|n|c|6d8a3a:9-10
Marronnier d'Inde|Aesculus hippocastanum|arbre|22|15|arb|gra|4f7a32|f7ece0:e|5|SM|C|c68a33|n|tm
Sorbier des oiseleurs|Sorbus aucuparia|arbre|9|5|arb|fin|6b9145|f3f0e4:o|5|SM|C|c8502a|a|m|d8401f:8-10
Aubépine monogyne|Crataegus monogyna|arbre|6|5|arb|fin|5e8439|fbf5f2:p|5|S|C|b87a35|n|m|b02a22:9-11
Merisier à grappes|Prunus padus|arbre|11|7|arb|feu|68903f|ffffff:e|4-5|SM|C|d58a35|nh|m
Merisier|Prunus avium|arbre|16|9|arb|feu|5f8b3c|ffffff:p|4|S|C|cf5a2d|n|mc|7a1525:6-7
Liquidambar|Liquidambar styraciflua|arbre|18|9|arb|feu|5f8d3e||5|S|C|b8283a|ah|
Tulipier de Virginie|Liriodendron tulipifera|arbre|25|12|arb|gra|6f9a42|dfe08a:g|6|S|C|e2b52e|a|m
Ginkgo|Ginkgo biloba|arbre|18|8|arb|feu|86a850||4|S|C|f0cc2e|n|
Copalme pleureur, parrotie de Perse|Parrotia persica|arbre|8|8|eta|feu|5d873c||2|SM|C|d0522a|an|
Katsura, arbre au caramel|Cercidiphyllum japonicum|arbre|12|8|arb|feu|79a35a||4|M|C|eda63a|ah|l
Arbre aux mouchoirs|Davidia involucrata|arbre|12|8|arb|feu|6d9a45|fcfbf0:g|5|M|C|c9a040|ah|
Arbre de Judée|Cercis siliquastrum|arbre|7|6|arb|feu|7d9c5c|d8569c:p|4-5|S|C|d8b040|ns|m
Magnolia de Soulange|Magnolia x soulangeana|arbre|6|6|cep|gra|6d9445|e9b3cb:g|3-4|SM|C|b98f3a|an|
Magnolia étoilé|Magnolia stellata|arbre|2.8|3|cep|feu|6d9445|fdf6f6:g|3-4|SM|C|c39f45|an|l
Magnolia à grandes fleurs|Magnolia grandiflora|arbre|12|8|arb|gra|3b5e2e|fbf6e6:g|7-9|S|P||an|l
Cerisier du Japon 'Kanzan'|Prunus serrulata 'Kanzan'|arbre|8|7|eta|feu|6f8f46|ee9dbd:g|4-5|S|C|d3702f|n|
Cerisier du Japon blanc 'Shirotae'|Prunus serrulata 'Shirotae'|arbre|5|8|eta|feu|6f9446|ffffff:g|4|S|C|dc8a35|n|l
Cerisier pleureur|Prunus subhirtella 'Pendula'|arbre|5|5|ple|fin|6f9446|f7cfdc:p|3-4|S|C|d88c36|n|m
Cornouiller du Japon|Cornus kousa|arbre|5|5|eta|feu|6b9643|fcf8ea:g|5-6|SM|C|b3303a|a|m|cc3b3f:9-10
Cornouiller des pagodes|Cornus controversa 'Variegata'|arbre|7|7|eta|feu|c2cf94|fbf8ec:o|5-6|M|C|d8b36a|an|
Stewartia faux-camélia|Stewartia pseudocamellia|arbre|7|5|cep|feu|67903f|ffffff:g|6-7|M|C|c23c28|a|
Érable du Japon|Acer palmatum|arbre|5|5|eta|era|7ea645||4|M|C|d13b22|a|
Érable du Japon pourpre|Acer palmatum 'Bloodgood'|arbre|4.5|4.5|eta|era|6d1f28||4|M|C|c01d1d|a|
Érable du Japon lacinié|Acer palmatum 'Dissectum'|arbre|1.8|2.8|ple|era|86a94c||4|M|C|e07a24|a|
Érable à écorce de papier|Acer griseum|arbre|8|6|arb|fin|688f49||4|SM|C|cf3c25|an|
Mimosa d'hiver|Acacia dealbata|arbre|9|7|arb|lan|7d9a78|f3cf28:p|1-3|S|P||a|ml
Arbousier|Arbutus unedo|arbre|5|4|arb|feu|4c7436|f6efdc:p|10-12|SM|P||an|mc|d9421f:10-12
Eucalyptus des neiges|Eucalyptus pauciflora 'Niphophila'|arbre|9|6|cep|lan|8aa394|f7f3e2:p|6|S|P||a|m
Catalpa|Catalpa bignonioides|arbre|11|10|arb|gra|8ab050|fbf6ef:e|6-7|S|C|d6c258|n|m
Robinier faux-acacia|Robinia pseudoacacia|arbre|18|9|arb|fin|7ba34a|ffffff:e|5-6|S|C|e0c84a|s|itm
Cèdre du Liban|Cedrus libani|conifère|24|18|etac|aig|4e6d4e||10|S|P||ns|
Cèdre bleu de l'Atlas|Cedrus atlantica 'Glauca'|conifère|22|13|con|aig|7f9c9c||10|S|P||ns|
Séquoia géant|Sequoiadendron giganteum|conifère|35|10|con|aig|4f7048||3|S|P||an|
Cyprès chauve|Taxodium distichum|conifère|22|8|con|aig|7ba050||4|S|C|b5622c|he|
Métaséquoia|Metasequoia glyptostroboides|conifère|22|7|con|aig|7ca552||4|S|C|c27038|h|
Pin sylvestre|Pinus sylvestris|conifère|18|8|pin|aig|5f8070||5|S|P||as|
Pin maritime|Pinus pinaster|conifère|20|9|pin|aig|567a44||5|S|P||as|
Pin parasol|Pinus pinea|conifère|15|12|pin|aig|5f8a48||5|S|P||s|c
Pin de Monterey|Pinus radiata|conifère|22|12|pin|aig|42703c||3|S|P||as|
Pin mugo nain|Pinus mugo 'Mops'|conifère|0.9|1.2|bui|aig|44703e||5|S|P||ns|
Épicéa commun|Picea abies|conifère|25|8|con|aig|3f6236||5|SM|P||a|
Sapin de Nordmann|Abies nordmanniana|conifère|22|8|con|aig|3e6638||5|SM|P||an|
Sapin pectiné|Abies alba|conifère|30|9|con|aig|34573a||5|MO|P||anh|
Douglas|Pseudotsuga menziesii|conifère|30|9|con|aig|4c7044||4|SM|P||a|
If commun|Taxus baccata|conifère|9|7|arb|aig|2f4f2c||3|SMO|P||n|t|c8302c:9-11
Araucaria du Chili|Araucaria araucana|conifère|16|8|pin|aig|3e6a3a||6|S|P||ah|
Cyprès de Provence|Cupressus sempervirens|conifère|14|2|col|aig|3f5f3a||3|S|P||s|
Cryptomère du Japon|Cryptomeria japonica|conifère|18|7|con|aig|587f45||3|SM|P|8a6a45|ah|
Pommier à cidre|Malus domestica (cidre)|fruitier|6|5|arb|feu|6d9142|fbe3ea:g|4-5|S|C|c9a63c|n|mc|c8372b:9-11
Pommier de table 'Reinette d'Armorique'|Malus domestica|fruitier|5|4.5|arb|feu|6d9142|fbe3ea:g|4-5|S|C|c9a63c|n|mc|c9903a:10-11
Pommier d'ornement 'Everest'|Malus 'Everest'|fruitier|5|3.5|arb|feu|66893e|fdf1f3:g|4-5|S|C|d8a03a|n|m|e0562a:9-12
Poirier|Pyrus communis|fruitier|7|4.5|arb|feu|6a9040|ffffff:g|4|S|C|cf8a35|n|mc|c2b43c:8-10
Prunier 'Reine-Claude'|Prunus domestica|fruitier|5|4.5|arb|feu|6c9142|ffffff:p|3-4|S|C|d0a53c|n|mc|a9b84a:8-9
Cerisier 'Burlat'|Prunus avium 'Burlat'|fruitier|7|6|arb|feu|64893c|ffffff:g|4|S|C|d0602c|n|mc|a01524:6-7
Figuier|Ficus carica|fruitier|4|4.5|eta|gra|6b9443||6|S|C|d2bb45|ns|c|5a2e52:8-10
Cognassier|Cydonia oblonga|fruitier|4.5|4|arb|feu|7a9a5c|fbe9ee:g|4-5|S|C|d6b545|nh|mc|e0c42f:10-11
Néflier|Mespilus germanica|fruitier|4.5|4.5|eta|gra|6b8f42|ffffff:g|5-6|SM|C|cc6f2c|an|mc|8f6238:10-12
Noisetier|Corylus avellana|fruitier|5|4.5|cep|feu|6b9341|d8c870:e|1-3|SM|C|dcbc42|n|mc|9b6d39:8-10
Plaqueminier, kaki|Diospyros kaki|fruitier|6|5|arb|gra|5d8a39||6|S|C|d8572a|n|c|e8731f:10-12
Actinidia, kiwi|Actinidia deliciosa|fruitier|3|4|gri|gra|6d9444|fbf5e0:g|6|S|C|c7b04c|an|c|8a6a3e:10-11
Vigne|Vitis vinifera|fruitier|2|1.5|gri|gra|78a044||6|S|C|c9502c|ns|c|4a2a56:9-10
Framboisier|Rubus idaeus|fruitier|1.6|0.7|bui|feu|78a24e|ffffff:p|5-6|SM|C|c9a647|an|mc|c9284a:6-9
Cassissier|Ribes nigrum|fruitier|1.4|1.3|bui|feu|6f9a48||4|SM|C|cfa545|n|mc|241a2e:7-8
Groseillier à grappes|Ribes rubrum|fruitier|1.4|1.2|bui|feu|74a04b||4|SM|C|cfac45|n|mc|d42a2a:6-7
Myrtillier arbustif|Vaccinium corymbosum|fruitier|1.6|1.3|bui|fin|6f9950|f9f1ea:p|4-5|SM|C|c8301f|a|mc|3d4a7a:7-9
Mûrier sans épines|Rubus fruticosus|fruitier|2|2.5|gri|feu|6a9445|f8e8ee:p|6|S|C|b0683a|n|mc|27182c:8-9
Goyavier du Brésil, feijoa|Acca sellowiana|fruitier|2.8|2.5|bui|feu|82a08c|d23f55:g|6-7|S|P||n|c|6f9450:10-11
Palmier de Chine|Trachycarpus fortunei|exotique|7|2.6|pal|eve|4e7a3a|e8d060:e|5-6|SM|P||n|
Palmier du Chili|Jubaea chilensis|exotique|9|6|pal|pam|5e8248||6|S|P||s|
Fougère arborescente|Dicksonia antarctica|exotique|3|3.4|arbo|pam|5d8f3f|||MO|P||ah|
Cordyline australe|Cordyline australis|exotique|5|2.2|cord|lam|6f8f4c|f6f0dc:o|6|S|P||n|
Yucca filamenteux|Yucca filamentosa|exotique|1|1|ros|lam|7f9a68|fbf7e6:e|7-8|S|P||s|
Lin de Nouvelle-Zélande|Phormium tenax|exotique|2.2|2.2|ros|lam|6d8a4c|a04a34:e|7|SM|P||nh|
Lin de Nouvelle-Zélande pourpre|Phormium tenax 'Purpureum'|exotique|1.8|1.8|ros|lam|6a3a3c||7|S|P||nh|
Bananier du Japon|Musa basjoo|exotique|3.5|3|bana|ban|82b04a||8|SM|C|b0a050|nh|
Gunnera du Brésil|Gunnera manicata|exotique|2.4|3.4|gun|gun|5a8a3a|9a7a4a:e|6-7|M|C|8f7a3c|h|i
Astélia argenté|Astelia chathamica|exotique|1.2|1.4|ros|lam|b0c0ac|||SM|P||ah|
Échium des Canaries|Echium pininana|exotique|3.2|1|her|lan|7d9a72|8a8ad8:e|5-6|S|P||s|m
Bambou noir|Phyllostachys nigra|bambou|5|2.4|bam|lan|6f9a42|||SM|P||nh|
Bambou doré|Phyllostachys aurea|bambou|5|2.4|bam|lan|8aae48|||SM|P||nh|
Bambou non traçant|Fargesia murielae|bambou|2.8|2|bam|lan|7da74a|||MO|P||nh|
Bambou nain|Pleioblastus pygmaeus|bambou|0.5|0.8|tap|lan|7fa84c|||SM|P||n|
Hortensia bleu|Hydrangea macrophylla|terre de bruyère|1.5|1.6|hyd|gra|5f9340|5f7fd8:b|7-9|MO|C|b89a48|a|
Hortensia rose|Hydrangea macrophylla|terre de bruyère|1.5|1.6|hyd|gra|5f9340|e0719f:b|7-9|MO|C|b89a48|n|
Hortensia blanc 'Mme E. Mouillère'|Hydrangea macrophylla|terre de bruyère|1.5|1.6|hyd|gra|649843|fbfaf4:b|6-9|MO|C|b89a48|an|
Hortensia paniculé 'Limelight'|Hydrangea paniculata|terre de bruyère|2.2|1.9|hyd|feu|6b9a45|dfe6b8:b|7-10|SM|C|c9a04c|an|
Hortensia à feuilles de chêne|Hydrangea quercifolia|terre de bruyère|1.7|1.8|hyd|gra|6a9546|f8f3e2:e|6-8|M|C|9c2f30|an|
Hortensia 'Annabelle'|Hydrangea arborescens|terre de bruyère|1.4|1.5|hyd|feu|6fa04a|f6f8ea:b|6-9|M|C|c7a852|n|
Hortensia grimpant|Hydrangea petiolaris|grimpante|5|3|gri|feu|5f9040|fbfaf0:o|6-7|MO|C|d8bf4c|n|m
Rhododendron hybride rose|Rhododendron 'Cynthia'|terre de bruyère|3|3|bui|gra|3f6a34|d8437e:g|4-5|MO|P||a|t
Rhododendron mauve|Rhododendron 'Blue Peter'|terre de bruyère|2.2|2.3|bui|gra|3f6a34|9c86d6:g|5|MO|P||a|t
Rhododendron blanc|Rhododendron 'Cunningham's White'|terre de bruyère|2|2.2|bui|gra|41703a|fbf7f2:g|5|MO|P||a|t
Rhododendron rouge|Rhododendron 'Nova Zembla'|terre de bruyère|2.4|2.4|bui|gra|3e6833|b01f35:g|5|MO|P||a|t
Rhododendron pontique|Rhododendron ponticum|terre de bruyère|4|4|bui|gra|3c6632|9a72c0:g|5-6|MO|P||a|it
Azalée japonaise rose|Rhododendron (azalée japonaise)|terre de bruyère|0.9|1.2|bui|fin|5a8238|ea6fa6:g|4-5|M|P||a|t
Azalée japonaise blanche|Rhododendron (azalée japonaise)|terre de bruyère|0.9|1.2|bui|fin|5f883c|fdfbf8:g|4-5|M|P||a|t
Azalée de Chine jaune|Rhododendron luteum|terre de bruyère|2|1.9|bui|feu|76a048|f4c22c:g|5|M|C|d0482a|a|tl
Camélia du Japon rose|Camellia japonica|terre de bruyère|3|2.3|bui|feu|2f5a2c|e0648a:g|2-4|MO|P||a|
Camélia du Japon rouge|Camellia japonica|terre de bruyère|3|2.3|bui|feu|2f5a2c|c2203a:g|2-4|MO|P||a|
Camélia blanc|Camellia japonica|terre de bruyère|3|2.3|bui|feu|315d2e|fdfaf4:g|2-4|MO|P||a|
Camélia d'automne|Camellia sasanqua|terre de bruyère|2.6|2|bui|fin|37632f|f6b9cd:g|10-12|SM|P||a|ml
Théier|Camellia sinensis|terre de bruyère|1.6|1.3|bui|feu|4a7a34|fbf8ea:p|10-11|SM|P||a|mc
Pieris du Japon|Pieris japonica 'Forest Flame'|terre de bruyère|2|1.8|bui|lan|5a7c3a|fbf6ee:e|3-4|M|P||a|t
Skimmia|Skimmia japonica 'Rubella'|terre de bruyère|1|1.1|bui|feu|3f6e35|e6b8bc:o|3-4|MO|P||a|l
Kalmia|Kalmia latifolia|terre de bruyère|1.8|1.8|bui|feu|466f36|f3c4d2:o|5-6|M|P||a|t
Bruyère d'hiver|Erica x darleyensis|terre de bruyère|0.45|0.6|bui|aig|4f7040|d880b4:p|11-4|SM|P||an|m
Bruyère cendrée|Erica cinerea|terre de bruyère|0.35|0.5|bui|aig|4e6d3f|b8489a:p|6-9|S|P||as|m
Callune|Calluna vulgaris|terre de bruyère|0.45|0.5|bui|aig|65804a|c987bd:p|8-10|S|P||as|m
Ajonc nain|Ulex gallii|terre de bruyère|0.7|0.9|bui|aig|4c6e3a|f2c51e:p|7-10|S|P||as|m
Fuchsia de Magellan|Fuchsia magellanica|arbuste|1.8|1.6|bui|fin|618f45|cc2a5c:p|6-10|M|C|c0a24a|nh|m
Escallonia|Escallonia rubra|arbuste|2.4|2|bui|fin|3f6c33|dc4b70:p|6-9|S|P||n|m
Céanothe persistant|Ceanothus 'Concha'|arbuste|2.4|2.4|bui|fin|3b5f33|3f62cc:p|4-6|S|P||ns|m
Oranger du Mexique|Choisya ternata|arbuste|1.8|1.8|bui|feu|5f9a42|ffffff:p|4-5|SM|P||n|ml
Viorne boule-de-neige|Viburnum opulus 'Roseum'|arbuste|3|2.7|bui|feu|6b9a45|f8fbec:b|5|SM|C|b83a30|nh|
Viorne de Bodnant|Viburnum x bodnantense|arbuste|2.6|1.8|cep|feu|66903f|f3b6c8:o|11-3|SM|C|a8402e|n|ml
Viorne-tin|Viburnum tinus|arbuste|2.4|2|bui|feu|3a6032|fbeef0:o|11-4|SM|P||n|m
Lilas commun|Syringa vulgaris|arbuste|4|3|cep|feu|6b9649|a98ad6:e|4-5|S|C|b8a850|n|ml
Seringat|Philadelphus coronarius|arbuste|2.6|2.2|bui|feu|78a34b|fffef8:g|5-6|SM|C|d0b450|n|ml
Deutzia|Deutzia gracilis|arbuste|1|1.2|bui|fin|74a04b|ffffff:p|5-6|SM|C|c5a24e|n|m
Weigélia|Weigela florida|arbuste|2|2|bui|feu|6b9345|d8557f:g|5-6|SM|C|b98a4a|n|m
Forsythia|Forsythia x intermedia|arbuste|2.4|2.2|bui|feu|74a048|f6d024:p|3-4|S|C|b8a04c|n|m
Spirée arguta|Spiraea x arguta|arbuste|1.7|1.8|bui|fin|7aa44e|ffffff:p|4-5|S|C|d59a42|n|m
Cognassier du Japon|Chaenomeles speciosa|arbuste|1.8|1.8|bui|fin|699442|d83a32:g|2-4|SM|C|b8a24c|n|mc
Buddleia de David|Buddleja davidii|arbuste|2.6|2.4|bui|lan|7d9a72|8f6cc6:e|7-9|S|C|a0a062|ns|im
Hibiscus des jardins|Hibiscus syriacus|arbuste|2.4|1.7|bui|feu|6a9343|8d86d8:g|7-9|S|C|d0b84c|n|m
Mahonia|Mahonia x media 'Charity'|arbuste|2.6|2|bui|fin|42693a|f3ce2c:e|11-2|MO|P||n|m
Fusain ailé|Euonymus alatus|arbuste|2|2.2|bui|fin|6b9744||5|SM|C|d8234a|n|t
Cornouiller à bois rouge|Cornus alba 'Sibirica'|arbuste|2|2|cepr|feu|74a04c|f8f6e8:o|5-6|SM|C|b8323c|h|m
Houx commun|Ilex aquifolium|arbuste|5|3|bui|feu|2f5830|||SMO|P||an|tm|d0281f:10-2
Laurier-sauce|Laurus nobilis|arbuste|4|2.6|bui|feu|456e35|eee6a8:p|3-4|SM|P||n|cm
Laurier-palme|Prunus laurocerasus|arbuste|3.5|2.8|bui|gra|42762f|fbf6e6:e|4-5|SMO|P||n|it
Osmanthe à feuilles de houx|Osmanthus heterophyllus|arbuste|2.4|2|bui|fin|3c6535|ffffff:p|9-11|SM|P||n|ml
Pittosporum|Pittosporum tenuifolium|arbuste|3|2|bui|fin|82a86a||5|S|P||n|l
Éléagnus|Elaeagnus x ebbingei|arbuste|2.6|2.4|bui|feu|80967a|f3eed6:p|9-11|SM|P||ns|mlc
Troène|Ligustrum ovalifolium|arbuste|2.8|1.8|bui|fin|5b8a3c|f6f3e0:o|6-7|SM|P||n|tm
Buis commun|Buxus sempervirens|arbuste|1.5|1.2|bui|fin|3f6b32||4|SMO|P||n|t
Houx crénelé (à la place du buis)|Ilex crenata|arbuste|1.4|1.2|bui|fin|38652f||5|SM|P||an|
Hamamélis|Hamamelis x intermedia|arbuste|3|3|cep|feu|6f9845|eebf2a:p|1-2|SM|C|e0922c|a|l
Rosier blanc 'Fée des Neiges'|Rosa 'Iceberg'|rosier|1.2|0.9|bui|feu|5b8c42|fffdf6:g|6-10|S|C|b8a04c|n|l
Rosier anglais rose|Rosa 'Gertrude Jekyll'|rosier|1.4|1.1|bui|feu|557f3f|e8729c:g|6-10|S|C|b8a04c|n|l
Rosier rouge|Rosa 'Souvenir du Dr Jamain'|rosier|1.4|1.1|bui|feu|4f7a3b|8e1430:g|6-10|SM|C|b8a04c|n|l
Rosier ancien crème|Rosa 'Buff Beauty'|rosier|1.4|1.4|bui|feu|5b8a40|f0c886:g|6-10|SM|C|b8a04c|n|l
Rosier rugueux|Rosa rugosa|rosier|1.5|1.5|bui|feu|5d8b3f|d64a8e:g|6-9|S|C|dcae3c|ns|mlc|d4452a:8-11
Rosier grimpant rose 'Pierre de Ronsard'|Rosa 'Pierre de Ronsard'|grimpante|2.8|2|gri|feu|588440|f6c9d2:g|6-9|S|C|b8a04c|n|l
Rosier liane blanc 'Wedding Day'|Rosa 'Wedding Day'|grimpante|6|4|gri|fin|5f8f45|fffbe8:p|6-7|SM|C|b8a04c|n|ml
Glycine de Chine|Wisteria sinensis|grimpante|5|4|gri|fin|7da84f|a38ade:e|4-5|S|C|d8c04c|n|tml
Clématite des montagnes|Clematis montana|grimpante|5|3|gri|fin|6b9645|f6cadb:g|5|SM|C|b0a050|n|t
Clématite violette|Clematis 'Jackmanii'|grimpante|3|1.2|gri|feu|64914a|5a3aa8:g|6-9|SM|C|a89850|n|t
Chèvrefeuille|Lonicera periclymenum|grimpante|3.5|2|gri|feu|6b9648|f4dc9c:o|6-9|SM|C|b0a050|n|tml
Jasmin étoilé|Trachelospermum jasminoides|grimpante|3|2|gri|feu|36632e|fffdf4:p|6-8|SM|P|8a3a30|n|l
Vigne vierge|Parthenocissus tricuspidata|grimpante|6|4|gri|feu|5b8c3e|||SM|C|c01f22|n|t
Lierre|Hedera helix|grimpante|4|2.5|gri|feu|33582d||9-10|SMO|P||n|tm
Lavande vraie|Lavandula angustifolia|aromatique|0.5|0.6|her|lan|8a9c86|7f6fc4:e|6-8|S|P||s|mlc
Romarin|Salvia rosmarinus|aromatique|1.3|1.2|bui|aig|6d8a6a|8ea2dc:p|3-5|S|P||s|mc
Sauge officinale|Salvia officinalis|aromatique|0.6|0.8|her|lan|96a68a|8f7fd0:e|5-6|S|P||s|mc
Thym|Thymus vulgaris|aromatique|0.25|0.4|bui|fin|758c60|d9a8d4:p|5-7|S|P||s|mc
Menthe|Mentha spicata|aromatique|0.5|0.6|her|feu|6aa04c|c8b0dc:e|7-9|SM|C||nh|mc
Ciboulette|Allium schoenoprasum|aromatique|0.3|0.3|gra|lam|6a9c50|b98ad0:b|5-6|SM|C||n|mc
Fenouil bronze|Foeniculum vulgare|aromatique|1.6|0.6|her|lan|8a7a5c|e0cf4a:o|7-9|S|C||ns|mc
Persil|Petroselinum crispum|aromatique|0.3|0.3|her|fin|4f8f3c|||SM|C||n|c
Géranium vivace 'Rozanne'|Geranium 'Rozanne'|vivace|0.5|0.8|her|feu|6d9c4c|6f74d6:p|6-10|SM|C|b0683c|n|m
Géranium sanguin|Geranium sanguineum|vivace|0.3|0.5|her|fin|64924a|d0489c:p|5-8|SM|C|b84a34|ns|m
Digitale pourpre|Digitalis purpurea|vivace|1.4|0.4|her|gra|6c9448|c65aa0:e|5-7|MO|C||a|tm
Agapanthe bleue|Agapanthus africanus|vivace|0.9|0.6|her|lam|5b8f40|5a70d6:b|7-8|S|P||n|
Agapanthe blanche|Agapanthus africanus 'Albus'|vivace|0.9|0.6|her|lam|5b8f40|fcfcf8:b|7-8|S|P||n|
Hosta bleu|Hosta sieboldiana 'Elegans'|vivace|0.7|1|hos|gra|7fa08c|ece8f4:e|6-7|MO|C|d0b858|nh|
Hosta panaché|Hosta 'Patriot'|vivace|0.5|0.7|hos|gra|a5c07e|c9b4e0:e|7-8|MO|C|d0b858|nh|
Heuchère pourpre|Heuchera 'Palace Purple'|vivace|0.45|0.45|hos|feu|63303a|f0e2dc:e|6-8|M|P||n|
Astilbe rose|Astilbe x arendsii|vivace|0.8|0.5|her|fin|5f8f42|e287ac:e|6-8|MO|C|a87a48|h|
Astilbe blanche|Astilbe 'Deutschland'|vivace|0.6|0.5|her|fin|5f8f42|fbfaf0:e|6-7|MO|C|a87a48|h|
Hellébore orientale|Helleborus orientalis|vivace|0.45|0.5|her|gra|44703a|c79ab0:p|1-4|MO|P||n|tm
Primevère acaule|Primula vulgaris|vivace|0.15|0.25|her|feu|74a450|f3ea9c:p|2-4|MO|P||nh|m
Primevère du Japon|Primula japonica|vivace|0.6|0.35|her|gra|74a54e|c9336e:b|5-6|MO|C||h|
Anémone du Japon|Anemone x hybrida|vivace|1.1|0.6|her|feu|5c8a42|f6dbe6:m|8-10|M|C||n|tm
Aster d'automne|Aster 'Little Carlow'|vivace|1|0.6|her|lan|5f8a42|8486dc:m|9-10|S|C||n|m
Échinacée pourpre|Echinacea purpurea|vivace|0.9|0.5|her|lan|5f8c42|d0669c:m|7-9|S|C||n|m
Rudbeckie|Rudbeckia fulgida 'Goldsturm'|vivace|0.7|0.5|her|feu|5b8a3e|f2b81c:m|7-10|S|C||n|m
Marguerite|Leucanthemum x superbum|vivace|0.8|0.5|her|lan|588a3f|ffffff:m|6-9|S|C||n|m
Achillée jaune|Achillea 'Moonshine'|vivace|0.6|0.5|her|fin|94a684|f0dc4a:o|6-8|S|C||s|m
Delphinium bleu|Delphinium elatum|vivace|1.6|0.5|her|feu|5f9244|3f55cc:e|6-7|S|C||n|tm
Lupin|Lupinus polyphyllus|vivace|1|0.6|her|feu|6a9c48|a65fc4:e|5-7|SM|C||a|tm
Pivoine rose|Paeonia lactiflora|vivace|0.9|0.8|her|feu|4c7f3c|eda0bc:g|5-6|S|C|b05a3c|n|l
Iris des jardins violet|Iris germanica|vivace|0.8|0.4|ros|lam|7c9c70|6a4ab4:g|5-6|S|C||s|t
Sauge des bois|Salvia nemorosa 'Caradonna'|vivace|0.6|0.45|her|lan|5f8648|5b3fa8:e|6-9|S|C||ns|m
Sauge de Graham rouge|Salvia microphylla|vivace|1|0.9|bui|fin|6a9648|d02a3c:p|6-10|S|P||ns|m
Népéta|Nepeta x faassenii|vivace|0.5|0.7|her|fin|8aa080|8d85d2:e|5-9|S|C||ns|m
Verveine de Buenos Aires|Verbena bonariensis|vivace|1.4|0.4|her|lan|6d9250|9a66c8:o|7-10|S|C||ns|m
Euphorbe des garrigues|Euphorbia characias|vivace|1.1|1|her|lan|7f9c80|c8d65a:b|3-5|S|P||s|tm
Crocosmia 'Lucifer'|Crocosmia 'Lucifer'|vivace|1|0.4|ros|lam|6a9a42|e23a1e:e|7-8|SM|C||nh|
Hémérocalle orange|Hemerocallis fulva|vivace|0.9|0.7|ros|lam|70a044|e8862c:g|6-8|SM|C||n|
Sédum d'automne|Hylotelephium 'Herbstfreude'|vivace|0.5|0.5|her|feu|8cae84|c25c70:o|8-10|S|C||s|m
Alchémille|Alchemilla mollis|vivace|0.4|0.6|hos|feu|86aa5c|d4da5a:o|6-8|SM|C||nh|
Pulmonaire|Pulmonaria officinalis|vivace|0.3|0.45|hos|feu|6a9258|7a78d0:p|3-5|MO|P||nh|m
Acanthe|Acanthus mollis|vivace|1.2|1|her|gra|477a38|d6c0d4:e|6-8|SM|C||n|
Rose trémière|Alcea rosea|vivace|2|0.5|her|gra|6d9848|e07a9c:e|7-9|S|C||ns|m
Coquelicot|Papaver rhoeas|vivace|0.5|0.25|her|fin|74a052|e0301e:g|5-7|S|C||n|m
Bleuet|Centaurea cyanus|vivace|0.6|0.25|her|lan|86a07c|4a6ae0:m|5-8|S|C||n|m
Lysimaque nummulaire dorée|Lysimachia nummularia 'Aurea'|couvre-sol|0.08|0.5|tap|fin|b8c848|f4e04a:p|6-7|SM|P||h|
Petite pervenche|Vinca minor|couvre-sol|0.15|0.5|tap|fin|44733a|6a78d4:p|3-5|MO|P||n|t
Pachysandre|Pachysandra terminalis|couvre-sol|0.2|0.4|tap|feu|4c8240|fbfaf2:e|4|MO|P||an|
Bugle rampante|Ajuga reptans|couvre-sol|0.15|0.4|tap|feu|5a5a48|5a5ec8:e|4-6|MO|P||nh|m
Aspérule odorante|Galium odoratum|couvre-sol|0.2|0.4|tap|fin|6ea048|ffffff:p|4-5|MO|C||n|ml
Thym serpolet|Thymus serpyllum|couvre-sol|0.06|0.4|tap|fin|6f8f58|c878c0:p|6-8|S|P||s|m
Géranium macrorrhizum|Geranium macrorrhizum|couvre-sol|0.3|0.5|tap|feu|78a458|e6a6c4:p|5-6|SMO|P|c06a3a|n|m
Épimède|Epimedium x versicolor|couvre-sol|0.3|0.4|tap|feu|6f9c50|f4e67c:p|4-5|MO|P|b0623c|n|
Mousse (hypne)|Hypnum cupressiforme|couvre-sol|0.03|0.4|tap|fin|7f9a34|||MO|P||ah|
Trèfle nain|Trifolium repens 'Pirouette'|couvre-sol|0.08|0.4|tap|fin|5c9a40|fbfbf6:p|5-9|SM|P||n|m
Pâquerette|Bellis perennis|couvre-sol|0.1|0.2|her|fin|6a9c46|ffffff:m|3-10|SM|P||n|m
Herbe aux écouvillons|Pennisetum alopecuroides 'Hameln'|graminée|0.8|0.8|gra|lam|88a452|d8c0a4:e|8-10|S|C|d8b468|n|
Cheveux d'ange|Stipa tenuifolia|graminée|0.6|0.5|gra|lam|b8bc72|e2d8a2:e|6-9|S|C|d8c488|s|
Stipe géante|Stipa gigantea|graminée|2|1|gra|lam|8aa05a|e6cc84:e|6-8|S|P|d8b870|s|
Roseau de Chine|Miscanthus sinensis 'Gracillimus'|graminée|1.7|1.1|gra|lam|7ea04e|e4cfc0:e|9-11|S|C|d8a85c|n|
Calamagrostis 'Karl Foerster'|Calamagrostis x acutiflora|graminée|1.6|0.6|gra|lam|7a9c4c|d8b880:e|6-10|S|C|d8b468|n|
Fétuque bleue|Festuca glauca|graminée|0.3|0.35|gra|lam|8faeb2|cfc49c:e|6-7|S|P||s|
Canche cespiteuse|Deschampsia cespitosa|graminée|1|0.7|gra|lam|6f9848|d8cc98:e|6-9|SM|P|c8b468|h|
Laîche des îles|Carex morrowii 'Ice Dance'|graminée|0.35|0.5|gra|lam|96b878|||MO|P||nh|
Laîche pleureuse|Carex pendula|graminée|1.1|1|gra|lam|5f8f3e|a88a54:e|5-6|MO|P||h|
Herbe du Japon dorée|Hakonechloa macra 'Aureola'|graminée|0.35|0.5|gra|lam|cfd45a|||MO|C|d89a5c|ah|
Panic érigé|Panicum virgatum 'Heavy Metal'|graminée|1.3|0.7|gra|lam|84a27c|d8b8a0:e|8-10|S|C|dcb048|n|
Herbe de la pampa|Cortaderia selloana|graminée|2.6|2|gra|lam|8aa468|f6eedc:e|9-11|S|P||ns|i
Fougère mâle|Dryopteris filix-mas|fougère|1|1|fou|pam|5b8f3a|||MO|C|b0803c|ah|
Fougère femelle|Athyrium filix-femina|fougère|0.9|0.9|fou|pam|76aa4a|||MO|C|c0a050|ah|
Osmonde royale|Osmunda regalis|fougère|1.6|1.4|fou|pam|74a848|a86a34:e|6-7|MO|C|d09a3a|ah|
Polystic à soies|Polystichum setiferum|fougère|0.8|1|fou|pam|57893c|||MO|P||n|
Langue de cerf|Asplenium scolopendrium|fougère|0.4|0.5|ros|lam|5fa040|||MO|P||n|
Blechnum en épi|Blechnum spicant|fougère|0.4|0.5|fou|pam|4a7c36|||MO|P||ah|
Fougère d'automne|Dryopteris erythrosora|fougère|0.6|0.6|fou|pam|a0763c|||MO|P||n|
Jonquille|Narcissus 'Carlton'|bulbe|0.4|0.15|her|lam|5f9a4c|f6d022:g|2-4|SM|C||n|t
Narcisse blanc|Narcissus 'Thalia'|bulbe|0.35|0.15|her|lam|5f9a4c|fffdf0:g|3-4|SM|C||n|tl
Tulipe rouge|Tulipa|bulbe|0.45|0.15|her|lam|6f9c64|cc2230:t|4-5|S|C||n|t
Tulipe violette|Tulipa 'Queen of Night'|bulbe|0.55|0.15|her|lam|6f9c64|42203e:t|4-5|S|C||n|t
Tulipe rose|Tulipa|bulbe|0.5|0.15|her|lam|6f9c64|f090ac:t|4-5|S|C||n|t
Jacinthe des bois|Hyacinthoides non-scripta|bulbe|0.35|0.2|her|lam|5c9244|6a70cc:e|4-5|MO|C||n|tm
Perce-neige|Galanthus nivalis|bulbe|0.15|0.12|her|lam|7aa06a|ffffff:p|1-2|MO|C||n|tm
Crocus|Crocus vernus|bulbe|0.12|0.1|her|lam|6a9a4c|8a5cc4:t|2-3|SM|C||n|m
Ail d'ornement|Allium 'Globemaster'|bulbe|0.9|0.3|her|lam|7a9c60|9a62c4:b|5-6|S|C||n|m
Muscari|Muscari armeniacum|bulbe|0.2|0.12|her|lam|5f9446|3e50c0:e|3-4|SM|C||n|m
Dahlia|Dahlia|bulbe|1.1|0.6|her|feu|4f8238|d8406c:g|7-10|S|C||n|
Lis royal|Lilium regale|bulbe|1.3|0.3|her|lan|5f9244|fdfaf2:g|6-7|SM|C||n|l
Cyclamen de Naples|Cyclamen hederifolium|bulbe|0.12|0.2|tap|feu|5c8a62|e89ac0:p|8-10|MO|C||n|t
Nénuphar blanc|Nymphaea alba|aquatique|0.15|1.4|nym|gra|4f8a3c|fffef6:g|6-9|S|C||e|
Nénuphar rose|Nymphaea 'Marliacea Rosea'|aquatique|0.15|1.3|nym|gra|538a3e|f3a8c0:g|6-9|S|C||e|
Iris des marais|Iris pseudacorus|aquatique|1.1|0.6|ros|lam|6a9c48|f4d420:g|5-6|SM|C||he|tm
Iris du Japon|Iris ensata|aquatique|0.8|0.4|ros|lam|6a9a4a|7a4cc0:g|6-7|SM|C||ah|t
Roseau commun|Phragmites australis|aquatique|2.6|0.8|gra|lam|7c9c54|a88a78:e|8-10|S|C|d8b870|he|
Massette naine|Typha minima|aquatique|0.7|0.4|gra|lam|78a050|6a4428:e|6-8|S|C|c8a860|he|
Prêle du Japon|Equisetum hyemale|aquatique|0.9|0.4|gra|lam|3f7a3a|||SM|P||h|
Populage des marais|Caltha palustris|aquatique|0.35|0.4|her|feu|5c9a40|f8cf1c:p|3-5|SM|C||he|tm
Salicaire|Lythrum salicaria|aquatique|1.2|0.5|her|lan|5f8c42|cc4c9c:e|6-9|S|C||h|m
Menthe aquatique|Mentha aquatica|aquatique|0.5|0.5|her|feu|5f9448|b49adc:b|7-9|SM|C||he|m
Arum d'Éthiopie|Zantedeschia aethiopica|aquatique|0.9|0.7|her|gra|4c8a38|fffef8:t|5-7|SM|C||h|t
Pontédérie|Pontederia cordata|aquatique|0.7|0.5|her|gra|5f9a48|7480dc:e|6-9|S|C||e|m
Jonc épars|Juncus effusus|aquatique|0.8|0.5|gra|lam|4f8240|||SM|P||h|
Boule de buis ou d'if|Buxus ou Taxus taillé|topiaire|1|1|tboule|fin|3a6530||4|SMO|P||n|t
Petite boule taillée|Ilex crenata taillé|topiaire|0.5|0.5|tboule|fin|3f6c32|||SM|P||an|
Cône taillé|Taxus baccata taillé|topiaire|2|1.1|tcone|fin|2f5429|||SMO|P||n|t
Cube taillé|Taxus baccata taillé|topiaire|1.1|1.1|tcube|fin|325a2c|||SMO|P||n|t
Spirale taillée|Buxus ou Taxus taillé|topiaire|1.9|0.8|tspirale|fin|36622e|||SM|P||n|t
Arbre en nuages (niwaki)|Pinus ou Ilex crenata taillé|topiaire|2.6|2.4|tnuage|aig|3f6b38|||S|P||a|
Laurier-tige|Laurus nobilis sur tige|topiaire|1.9|0.7|ttige|fin|44703a|||SM|P||n|c
Artichaut|Cynara scolymus|potager|1.2|1.1|her|lan|94aa90|8a6cc8:b|7-9|S|P||n|mc
Chou-fleur|Brassica oleracea botrytis|potager|0.5|0.6|hos|gra|7fa58c||4|S|C||n|c|f6f2e0:4-11
Chou pommé|Brassica oleracea capitata|potager|0.35|0.5|hos|gra|8ab094||4|S|C||n|c
Poireau|Allium porrum|potager|0.6|0.15|ros|lam|7ea08a||6|S|C||n|c
Carotte|Daucus carota|potager|0.3|0.1|her|fin|68a042||6|S|C||n|c
Laitue|Lactuca sativa|potager|0.2|0.28|hos|feu|94c258||7|SM|C||n|c
Pomme de terre|Solanum tuberosum|potager|0.55|0.45|her|feu|5b9040|fbf4fa:p|6-7|S|C||an|c
Oignon rosé|Allium cepa|potager|0.4|0.12|gra|lam|6fa05c||6|S|C||n|c
Tomate|Solanum lycopersicum|potager|1.6|0.5|her|fin|5f9240|f4d83a:p|6-8|S|C||n|c|d8321f:7-10
Haricot à rames|Phaseolus vulgaris|potager|2|0.4|her|feu|6a9f46|fbf6f2:p|6-8|S|C||n|c
Petit pois|Pisum sativum|potager|1|0.3|her|fin|7aa85c|ffffff:p|4-6|S|C||n|c
Courge|Cucurbita maxima|potager|0.5|1.6|hos|gra|5f9640|f4b41c:g|6-8|S|C||n|mc|e07a1c:8-10
Fraisier|Fragaria x ananassa|potager|0.22|0.35|her|feu|5b963e|ffffff:p|4-6|SM|P||an|c|d8202a:5-9
Rhubarbe|Rheum rhabarbarum|potager|0.9|1.1|hos|gra|5f9a40||5|SM|C||nh|c
Maïs doux|Zea mays|potager|1.9|0.35|her|lam|6a9f42|dcc070:e|7-8|S|C||n|c
Blé noir, sarrasin|Fagopyrum esculentum|potager|0.8|0.2|her|feu|7aa24c|fdf6f2:p|7-9|S|C|a8503a|a|mc
Houblon|Humulus lupulus|potager|5|0.8|gri|feu|6fa048|c8d484:p|7-8|S|C||nh|c
Asperge|Asparagus officinalis|potager|1.2|0.5|her|aig|7aa850||6|S|C|e0c04a|ns|c
Ail|Allium sativum|potager|0.45|0.12|gra|lam|7ea472||6|S|C||n|c
`;
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const mois=s=>{if(!s)return null;const[a,b]=s.split('-').map(Number);return[a,b||a]};
export const PLANTES={},LISTE=[];
for(const l of TXT.trim().split('\n')){const c=l.split('|'),[fc,ft]=(c[8]||'').split(':'),[rc,rm]=(c[15]||'').split(':');
 const p={id:slug(c[0]),nom:c[0],latin:c[1],fam:c[2],h:+c[3],w:+c[4],forme:c[5],tex:c[6],feuille:'#'+c[7],fleur:ft?{c:'#'+fc,t:ft,m:mois(c[9])}:null,expo:c[10],pers:c[11]==='P',automne:c[12]?'#'+c[12]:null,sol:c[13]||'n',marques:c[14]||'',fruit:rc?{c:'#'+rc,m:mois(rm)}:null};
 PLANTES[p.id]=p;LISTE.push(p)}
export const FAMILLES=[...new Set(LISTE.map(p=>p.fam))];
export const dansMois=(m,[a,b])=>a<=b?m>=a&&m<=b:m>=a||m<=b;
export const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
export const EXPO={S:'soleil',M:'mi-ombre',O:'ombre'},SOL={a:'acide',n:'ordinaire',h:'humide',s:'sec, drainé',e:'dans l’eau'};
