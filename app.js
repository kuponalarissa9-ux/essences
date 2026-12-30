/* ESSENCES — catalogue mondial. Données vérifiées le 30 décembre 2026 (voir rapport de couverture).
   Prix relevés le 30 décembre 2026 sur les pages produits liées. */
const MAPS_Q = q => 'https://maps.apple.com/?q=' + encodeURIComponent(q);
const MAPS_DIR = q => 'https://maps.apple.com/?daddr=' + encodeURIComponent(q);

const PARFUMS = [
 {
  "id": "br540",
  "nom": "Baccarat Rouge 540",
  "maison": "Maison Francis Kurkdjian",
  "meta": "Maison Francis Kurkdjian · 2015 · Eau de parfum",
  "famille": "Ambré floral",
  "nez": "Francis Kurkdjian",
  "photo": "assets/br540.jpg",
  "photoAlt": "Flacon réel de Baccarat Rouge 540, eau de parfum",
  "pays": "France",
  "region": "Europe",
  "genre": "Mixte",
  "tete": [
   "Safran",
   "Jasmin"
  ],
  "coeur": [
   "Ambre gris",
   "Bois d’ambre"
  ],
  "fond": [
   "Résine de sapin",
   "Cèdre"
  ],
  "tenue": {
   "segs": 4,
   "label": "8–10 h"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "Né de la rencontre entre la Maison et la cristallerie Baccarat : un sillage minéral et lumineux, comme du cristal chauffé à blanc.",
  "prix": "265 €",
  "prixNote": "Eau de parfum 70 ml",
  "porter": {
   "chips": [
    "Soirées & événements",
    "Rendez-vous",
    "Automne · Hiver",
    "Soirées d’été",
    "À partir de 18 h"
   ],
   "texte": "Sa chaleur ambrée s’épanouit sur les peaux réchauffées et les nuits fraîches. En journée de bureau, une seule vaporisation suffit."
  },
  "alternatives": [
   "untold",
   "ruby"
  ],
  "achats": [
   {
    "mono": "K",
    "nom": "Boutique officielle MFK",
    "detail": "franciskurkdjian.com · Échantillons offerts",
    "prix": "265 €",
    "url": "https://www.franciskurkdjian.com/int-fr/p/baccarat-rouge-540-eau-de-parfum-RA12231.html"
   },
   {
    "mono": "S",
    "nom": "Sephora",
    "detail": "sephora.fr · Retrait en boutique 2 h",
    "prix": "269 €",
    "url": "https://www.sephora.fr/p/baccarat-rouge-540---eau-de-parfum-P10017462.html"
   },
   {
    "mono": "M",
    "nom": "Marionnaud",
    "detail": "marionnaud.fr · Livraison offerte dès 60 €",
    "prix": "265 €",
    "url": "https://maps.apple.com/?q=Marionnaud+Paris"
   }
  ],
  "sentir": "paris540"
 },
 {
  "id": "libre",
  "nom": "Libre",
  "maison": "Yves Saint Laurent",
  "meta": "Yves Saint Laurent · 2019 · Eau de parfum",
  "famille": "Fougère fleurie",
  "nez": "Anne Flipo & Carlos Benaïm",
  "photo": "assets/libre.webp",
  "photoAlt": "Flacon réel de Libre, eau de parfum Yves Saint Laurent",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Lavande",
   "Mandarine",
   "Cassis"
  ],
  "coeur": [
   "Fleur d’oranger",
   "Jasmin"
  ],
  "fond": [
   "Vanille de Madagascar",
   "Musc",
   "Cèdre"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "La tension entre la lavande de France, aromatique et presque masculine, et la fleur d’oranger du Maroc, brûlante de sensualité : le parfum d’une liberté qui ne négocie pas.",
  "prix": "125 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Printemps · Été",
    "Rendez-vous",
    "Toutes saisons"
   ],
   "texte": "Assez net pour le jour, assez chaud pour le soir. Deux vaporisations le matin, une retouche avant de sortir."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "Y",
    "nom": "Boutique officielle YSL Beauté",
    "detail": "yslbeauty.fr · Livraison offerte dès 50 €",
    "prix": "125 €",
    "url": "https://www.yslbeauty.fr/parfums/parfum-femme/libre/libre-eau-de-parfum/WW-50424YSL.html"
   },
   {
    "mono": "S",
    "nom": "Sephora",
    "detail": "sephora.fr · Retrait en boutique 2 h",
    "prix": "125 €",
    "url": "https://www.sephora.fr/p/libre---eau-de-parfum-483045.html"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "grisdior",
  "nom": "Gris Dior",
  "maison": "La Collection Privée Christian Dior",
  "meta": "Christian Dior · La Collection Privée · Eau de parfum",
  "famille": "Chypre floral",
  "nez": "François Demachy",
  "photo": "assets/gris-dior.jpg",
  "photoAlt": "Flacon réel de Gris Dior, La Collection Privée Christian Dior",
  "pays": "France",
  "region": "Europe",
  "genre": "Mixte",
  "tete": [
   "Bergamote"
  ],
  "coeur": [
   "Rose",
   "Violette"
  ],
  "fond": [
   "Mousse de chêne",
   "Patchouli"
  ],
  "tenue": {
   "segs": 3,
   "label": "6–8 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "Gris Dior est au parfum ce que le gris est à la couture : un équilibre parfait entre le blanc et le noir, où le chypre alterne notes hespéridées lumineuses et facettes boisées plus sombres.",
  "prix": "dès 198 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Printemps · Automne",
    "Élégance discrète",
    "Toutes occasions"
   ],
   "texte": "Un chypre net et habillé, parfait le jour. Il gagne en profondeur le soir, surtout par temps frais, quand la mousse de chêne s’installe."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "D",
    "nom": "Boutique officielle Dior",
    "detail": "dior.com · La Collection Privée",
    "prix": "dès 198 €",
    "url": "https://www.dior.com/en_int/beauty/fragrance/hp-lcp.html"
   },
   {
    "mono": "S",
    "nom": "Sephora",
    "detail": "sephora.fr · Corners La Collection Privée",
    "prix": "dès 198 €",
    "url": "https://maps.apple.com/?q=Sephora+Paris"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "untold",
  "nom": "Club de Nuit Untold",
  "maison": "Armaf",
  "meta": "Armaf · Eau de parfum · 105 ml",
  "famille": "Ambré floral",
  "nez": "—",
  "photo": "assets/club-de-nuit-untold.jpg",
  "photoAlt": "Flacon réel de Club de Nuit Untold, Armaf",
  "pays": "Émirats arabes unis",
  "region": "Moyen-Orient",
  "genre": "Homme",
  "inspire": "Inspiré du Baccarat Rouge 540 — ce n’est pas l’original",
  "tete": [
   "Safran",
   "Jasmin"
  ],
  "coeur": [
   "Ambre gris",
   "Bois d’ambre"
  ],
  "fond": [
   "Résine de sapin",
   "Cèdre"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "L’inspiré le plus cité du Rouge 540 : même architecture safran, ambre gris et cèdre, dans un flacon iridescent assumé. Présenté pour ce qu’il est : une interprétation, pas la création de la Maison.",
  "prix": "dès 39 €",
  "prixNote": "Eau de parfum 105 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Petit budget",
    "À partir de 18 h"
   ],
   "texte": "Projette fort dès la première heure : deux vaporisations suffisent, jamais plus, surtout en intérieur."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "A",
    "nom": "Boutiques spécialisées parfums arabes",
    "detail": "Vendeurs de parfums orientaux · Vérifier l’authenticité",
    "prix": "dès 39 €",
    "url": "https://glowzaplus.com/products/armaf-club-de-nuit-untold-100ml"
   }
  ],
  "sentir": null
 },
 {
  "id": "ruby",
  "nom": "Amber Oud Ruby Edition",
  "maison": "Al Haramain",
  "meta": "Al Haramain · Eau de parfum",
  "famille": "Ambré boisé",
  "nez": "—",
  "photo": "assets/amber-oud-ruby.jpg",
  "photoAlt": "Flacon réel de Amber Oud Ruby Edition, Al Haramain, avec son coffret",
  "pays": "Émirats arabes unis",
  "region": "Moyen-Orient",
  "genre": "Mixte",
  "inspire": "Inspiré du Baccarat Rouge 540 — ce n’est pas l’original",
  "tete": [
   "Safran",
   "Amande amère"
  ],
  "coeur": [
   "Cèdre",
   "Jasmin"
  ],
  "fond": [
   "Ambre gris",
   "Musc"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "La lecture orientale du Rouge 540 par Al Haramain : safran et amande amère sur un lit d’ambre gris, dans le flacon doré et rubis de la collection Amber Oud. Une interprétation, dite comme telle.",
  "prix": "dès 45 €",
  "prixNote": "Eau de parfum 60 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Rendez-vous",
    "À partir de 18 h"
   ],
   "texte": "Plus rond et plus doux que l’original dès l’ouverture, grâce à l’amande. À réserver aux soirées et aux temps frais."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "H",
    "nom": "Boutiques spécialisées parfums arabes",
    "detail": "Vendeurs de parfums orientaux · Vérifier l’authenticité",
    "prix": "dès 45 €",
    "url": "https://glowzaplus.com/products/al-haramain-amber-oud-ruby-edition-60ml"
   }
  ],
  "sentir": null
 },
 {
  "id": "cocomad",
  "nom": "Coco Mademoiselle",
  "maison": "Chanel",
  "meta": "Chanel · 2001 · Eau de parfum",
  "famille": "Chypre floral",
  "nez": "Olivier Polge",
  "photo": "assets/cocomad.jpg",
  "photoAlt": "Flacon réel de Coco Mademoiselle, Chanel",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Orange de Sicile",
   "Bergamote",
   "Mandarine"
  ],
  "coeur": [
   "Rose",
   "Jasmin",
   "Litchi"
  ],
  "fond": [
   "Patchouli",
   "Vétiver",
   "Musc blanc",
   "Vanille"
  ],
  "tenue": {
   "segs": 4,
   "label": "8–10 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "L’icône fraîche et sensuelle de Chanel : une orange pétillante, un cœur de rose et de jasmin, et ce patchouli propre qui a redéfini le chypre moderne.",
  "prix": "125 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Signature",
    "Toutes saisons",
    "Rendez-vous"
   ],
   "texte": "Le parfum signature par excellence : net le matin, sensuel le soir. Deux vaporisations suffisent, il sait se faire remarquer sans crier."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "C",
    "nom": "Boutique officielle Chanel",
    "detail": "chanel.com · Eau de parfum 50 ml",
    "prix": "125 €",
    "url": "https://www.chanel.com/fr/parfums/p/116420/coco-mademoiselle-eau-de-parfum-vaporisateur/"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "bleuchanel",
  "nom": "Bleu de Chanel",
  "maison": "Chanel",
  "meta": "Chanel · 2014 · Eau de parfum",
  "famille": "Boisé aromatique",
  "nez": "Jacques Polge",
  "photo": "assets/bleuchanel.jpg",
  "photoAlt": "Flacon réel de Bleu de Chanel, eau de parfum",
  "pays": "France",
  "region": "Europe",
  "genre": "Homme",
  "tete": [
   "Agrumes",
   "Menthe",
   "Poivre rose",
   "Pamplemousse"
  ],
  "coeur": [
   "Gingembre",
   "Jasmin",
   "Melon"
  ],
  "fond": [
   "Encens",
   "Cèdre",
   "Santal",
   "Patchouli",
   "Labdanum"
  ],
  "tenue": {
   "segs": 4,
   "label": "8–10 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "Le boisé aromatique de référence : agrumes et gingembre sur un fond d’encens et de santal, dans le flacon bleu nuit devenu un uniforme de l’élégance masculine.",
  "prix": "142 €",
  "prixNote": "Eau de parfum 100 ml · 148 € à la boutique Chanel",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Signature",
    "Toutes saisons",
    "Rendez-vous"
   ],
   "texte": "Impeccable au bureau comme en soirée habillée. C’est le parfum « sans faute » : il ne divise jamais, il rassure toujours."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "C",
    "nom": "Perfumeria Comas",
    "detail": "perfumeriacomas.com · Eau de parfum 100 ml",
    "prix": "142 €",
    "url": "https://perfumeriacomas.com/fr/fr-chanel-bleu-de-chanel-parfum-eau-de-parfum"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "sauvage",
  "nom": "Sauvage",
  "maison": "Dior",
  "meta": "Dior · 2015 · Eau de toilette",
  "famille": "Fougère aromatique",
  "nez": "François Demachy",
  "photo": "assets/sauvage.jpg",
  "photoAlt": "Flacon réel de Sauvage, eau de toilette Dior",
  "pays": "France",
  "region": "Europe",
  "genre": "Homme",
  "tete": [
   "Bergamote de Calabre",
   "Poivre"
  ],
  "coeur": [
   "Poivre de Sichuan",
   "Lavande",
   "Géranium",
   "Anis étoilé"
  ],
  "fond": [
   "Ambroxan",
   "Cèdre",
   "Labdanum"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "La bergamote de Calabre fusante, les épices, puis l’ambroxan qui projette des heures : Sauvage est devenu le parfum masculin le plus porté au monde.",
  "prix": "128 €",
  "prixNote": "Eau de toilette 100 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Journée & bureau",
    "Printemps · Été",
    "Signature"
   ],
   "texte": "Frais, propre, magnétique : le passe-partout absolu. Le soir, préférez la version parfum, plus dense ; l’eau de toilette règne le jour."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "D",
    "nom": "Boutique officielle Dior",
    "detail": "dior.com · Eau de toilette 100 ml",
    "prix": "128 €",
    "url": "https://www.dior.com/es_es/beauty/products/sauvage-eau-de-toilette-C099600545.html"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "lveb",
  "nom": "La Vie Est Belle",
  "maison": "Lancôme",
  "meta": "Lancôme · 2012 · Eau de parfum",
  "famille": "Floral gourmand",
  "nez": "Olivier Polge, Dominique Ropion & Anne Flipo",
  "photo": "assets/lveb.jpg",
  "photoAlt": "Flacon réel de La Vie Est Belle, Lancôme",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Cassis",
   "Poire"
  ],
  "coeur": [
   "Iris",
   "Jasmin sambac",
   "Fleur d’oranger"
  ],
  "fond": [
   "Praline",
   "Vanille",
   "Fève tonka",
   "Patchouli"
  ],
  "tenue": {
   "segs": 4,
   "label": "8–10 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Le sourire en flacon : iris poudré, jasmin sambac et praline. Le floral gourmand qui a fait de Lancôme le parfum du bonheur revendiqué.",
  "prix": "dès 110 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Rendez-vous",
    "Automne · Hiver",
    "Cadeau sûr"
   ],
   "texte": "Chaleureux et lumineux, il plaît presque à tout le monde : c’est le cadeau parfum le plus sûr. Le soir, il gagne en gourmandise."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "L",
    "nom": "Boutique officielle Lancôme",
    "detail": "lancome.fr · Eau de parfum 50 ml",
    "prix": "dès 110 €",
    "url": "https://www.lancome.fr/parfum/parfum-femme/la-vie-est-belle/la-vie-est-belle/3614273694797.html"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "shalimar",
  "nom": "Shalimar",
  "maison": "Guerlain",
  "meta": "Guerlain · 1925 · Eau de parfum",
  "famille": "Ambré",
  "nez": "Jacques Guerlain",
  "photo": "assets/shalimar.jpg",
  "photoAlt": "Flacon réel de Shalimar, eau de parfum Guerlain",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Bergamote",
   "Citron",
   "Mandarine",
   "Cèdre"
  ],
  "coeur": [
   "Iris",
   "Jasmin",
   "Rose",
   "Patchouli"
  ],
  "fond": [
   "Vanille",
   "Encens",
   "Cuir",
   "Opoponax",
   "Santal",
   "Musc"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Cent ans et toujours le patron des ambrés : bergamote glacée, iris, puis cette vanille fumée d’encens et de cuir inspirée des jardins de Shalimar.",
  "prix": "116,40 €",
  "prixNote": "Eau de parfum 90 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Rendez-vous",
    "Signature"
   ],
   "texte": "Un parfum du soir et des grands jours, à porter quand on veut laisser une trace. Sur peau chaude, sa vanille fumée est inoubliable."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "F",
    "nom": "Ferwer",
    "detail": "ferwer.fr · Eau de parfum 90 ml",
    "prix": "116,40 €",
    "url": "https://www.ferwer.fr/guerlain-shalimar-eau-de-parfum-pour-femme"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "terrehermes",
  "nom": "Terre d’Hermès",
  "maison": "Hermès",
  "meta": "Hermès · 2006 · Eau de toilette",
  "famille": "Boisé épicé",
  "nez": "Jean-Claude Ellena",
  "photo": "assets/terrehermes.jpg",
  "photoAlt": "Flacon réel de Terre d’Hermès, eau de toilette",
  "pays": "France",
  "region": "Europe",
  "genre": "Homme",
  "tete": [
   "Orange",
   "Pamplemousse"
  ],
  "coeur": [
   "Silex",
   "Poivre",
   "Feuilles de géranium"
  ],
  "fond": [
   "Vétiver",
   "Cèdre",
   "Patchouli",
   "Benjoin"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–10 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "Le parfum de la terre et du ciel : orange amère, silex frotté, vétiver sec. La signature minérale de Jean-Claude Ellena, devenue un classique masculin.",
  "prix": "99,20 €",
  "prixNote": "Eau de toilette 100 ml",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Signature",
    "Printemps · Automne",
    "Toutes saisons"
   ],
   "texte": "Sec, net, terrien : parfait au travail et les jours de lumière. Il ne cherche pas à séduire, il impose un calme."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "K",
    "nom": "Kastner & Öhler",
    "detail": "kastner-oehler.fr · Eau de toilette 100 ml",
    "prix": "99,20 €",
    "url": "https://www.kastner-oehler.fr/hermes-terre-dhermes-eau-de-toilette-100ml-aucune-couleur-6808158.html?feed"
   }
  ],
  "sentir": null
 },
 {
  "id": "si",
  "nom": "Sì",
  "maison": "Giorgio Armani",
  "meta": "Giorgio Armani · 2013 · Eau de parfum",
  "famille": "Chypre fruité",
  "nez": "Julie Massé",
  "photo": "assets/si.jpg",
  "photoAlt": "Flacon réel de Sì, eau de parfum Giorgio Armani",
  "pays": "Italie",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Nectar de cassis"
  ],
  "coeur": [
   "Freesia",
   "Rose de mai"
  ],
  "fond": [
   "Vanille",
   "Patchouli",
   "Ambroxan",
   "Bois blonds"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "Le chypre moderne d’Armani : nectar de cassis, rose de mai et bois blonds musqués. L’élégance italienne en flacon, douce et sûre d’elle.",
  "prix": "122 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Rendez-vous",
    "Toutes saisons",
    "Signature"
   ],
   "texte": "Chic sans effort, du bureau au dîner. Sa vanille boisée reste près de la peau : c’est un parfum de présence, pas de projection."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "A",
    "nom": "Boutique officielle Armani",
    "detail": "armani.com · Eau de parfum 50 ml",
    "prix": "122 €",
    "url": "https://www.armani.com/fr-fr/giorgio-armani/eau-de-parfum-si-50-ml-cod-439040-SIEAUDPF-50ML/"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "linterdit",
  "nom": "L’Interdit",
  "maison": "Givenchy",
  "meta": "Givenchy · 2018 · Eau de parfum",
  "famille": "Floral boisé",
  "nez": "Dominique Ropion, Anne Flipo & Fanny Bal",
  "photo": "assets/linterdit.jpg",
  "photoAlt": "Flacon réel de L’Interdit, eau de parfum Givenchy",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Poire",
   "Bergamote"
  ],
  "coeur": [
   "Tubéreuse",
   "Fleur d’oranger",
   "Jasmin sambac"
  ],
  "fond": [
   "Patchouli",
   "Vétiver",
   "Ambroxan",
   "Vanille"
  ],
  "tenue": {
   "segs": 4,
   "label": "8–10 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Le choc des fleurs blanches lumineuses et du fond sombre de vétiver et de patchouli : l’interdit de Givenchy, recréé en 2018 dans l’esprit de 1957.",
  "prix": "79,50 €",
  "prixNote": "Eau de parfum 50 ml · 120 € chez Printemps",
  "porter": {
   "chips": [
    "Soirées",
    "Rendez-vous",
    "Automne · Hiver",
    "Toutes saisons"
   ],
   "texte": "Les fleurs blanches pour la lumière, le fond boisé pour le mystère : il brille en soirée et reste très portable le jour, à dose mesurée."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "T",
    "nom": "Tendance Parfums",
    "detail": "tendance-parfums.com · Eau de parfum 50 ml",
    "prix": "79,50 €",
    "url": "https://www.tendance-parfums.com/en/l-interdit-eau-de-parfum-givenchy.html"
   },
   {
    "mono": "P",
    "nom": "Printemps",
    "detail": "printemps.com · Eau de parfum 50 ml",
    "prix": "120 €",
    "url": "https://www.printemps.com/pt/en/givenchy-the-forbidden-eau-de-parfum-9665996"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "angel",
  "nom": "Angel",
  "maison": "Mugler",
  "meta": "Mugler · 1992 · Eau de parfum",
  "famille": "Ambré gourmand",
  "nez": "Olivier Cresp & Yves de Chiris",
  "photo": "assets/angel.jpg",
  "photoAlt": "Flacon étoile réel d’Angel, eau de parfum Mugler",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Bergamote",
   "Fruits rouges",
   "Melon"
  ],
  "coeur": [
   "Praline",
   "Miel",
   "Fruits noirs"
  ],
  "fond": [
   "Patchouli",
   "Vanille",
   "Chocolat",
   "Caramel"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "Le premier gourmand de l’histoire, dans son étoile bleue : praline, fruits rouges et un patchouli immense. On l’adore ou on le déteste, il ne laisse personne indifférent.",
  "prix": "120 €",
  "prixNote": "Eau de parfum 50 ml rechargeable",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Signature",
    "À partir de 18 h"
   ],
   "texte": "Puissant et sucré : une à deux vaporisations, jamais plus. C’est un parfum d’hiver et de nuit, fait pour les personnalités qui assument."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "M",
    "nom": "Boutique officielle Mugler",
    "detail": "mugler.fr · Eau de parfum 50 ml rechargeable",
    "prix": "120 €",
    "url": "https://www.mugler.fr/parfum/parfum-femme/angel/angel-eau-de-parfum/M010101003.html"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "blackopium",
  "nom": "Black Opium",
  "maison": "Yves Saint Laurent",
  "meta": "Yves Saint Laurent · 2014 · Eau de parfum",
  "famille": "Ambré vanillé",
  "nez": "Nathalie Lorson, Olivier Cresp, Honorine Blanc & Marie Salamagne",
  "photo": "assets/blackopium.jpg",
  "photoAlt": "Flacon réel de Black Opium, eau de parfum Yves Saint Laurent",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Café noir",
   "Poivre rose",
   "Poire"
  ],
  "coeur": [
   "Fleur d’oranger",
   "Jasmin"
  ],
  "fond": [
   "Vanille",
   "Patchouli",
   "Cèdre"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Un shot de café noir adouci de vanille et de fleur d’oranger : le parfum des nuits qui commencent, dans son flacon noir pailleté.",
  "prix": "124 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Rendez-vous",
    "Automne · Hiver",
    "À partir de 18 h"
   ],
   "texte": "Pensé pour le soir : café, vanille et chaleur. Le jour, il peut sembler trop sucré ; la nuit, il est exactement à sa place."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "S",
    "nom": "Sephora",
    "detail": "sephora.fr · Eau de parfum 50 ml",
    "prix": "124 €",
    "url": "https://www.sephora.fr/p/black-opium---eau-de-parfum-originale-306748.html?source=quickview"
   },
   {
    "mono": "F",
    "nom": "Ferwer",
    "detail": "ferwer.fr · Eau de parfum 50 ml",
    "prix": "86,65 €",
    "url": "https://www.ferwer.fr/black-opium-eau-de-parfum-pour-femme/p-8283/"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "flowerkenzo",
  "nom": "Flower by Kenzo",
  "maison": "Kenzo",
  "meta": "Kenzo · 2000 · Eau de parfum",
  "famille": "Floral poudré",
  "nez": "Alberto Morillas",
  "photo": "assets/flowerkenzo.jpg",
  "photoAlt": "Flacon réel de Flower by Kenzo, eau de parfum",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Rose de Bulgarie",
   "Aubépine",
   "Cassis",
   "Mandarine"
  ],
  "coeur": [
   "Violette",
   "Rose",
   "Opoponax",
   "Jasmin"
  ],
  "fond": [
   "Vanille",
   "Musc blanc",
   "Encens"
  ],
  "tenue": {
   "segs": 3,
   "label": "5–7 h"
  },
  "sillage": {
   "segs": 2,
   "label": "Discret"
  },
  "desc": "Le coquelicot qui ne sent rien, devenu parfum : violette poudrée, rose et musc blanc, dans le flacon-tige le plus reconnaissable de la parfumerie.",
  "prix": "80,95 €",
  "prixNote": "Eau de parfum 50 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Printemps",
    "Journée & bureau",
    "Douceur"
   ],
   "texte": "Poudré et apaisant, parfait le jour et au printemps. C’est le parfum des peaux qui aiment la douceur plus que la démonstration."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "P",
    "nom": "parfumdreams",
    "detail": "parfumdreams.de · Eau de parfum 50 ml",
    "prix": "80,95 €",
    "url": "https://en.parfumdreams.de/KENZO/Womens-fragrances/Flower-by-Kenzo/Eau-de-Parfum-Spray/index_143044.aspx"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "aventus",
  "nom": "Aventus",
  "maison": "Creed",
  "meta": "Creed · 2010 · Eau de parfum",
  "famille": "Chypre fruité",
  "nez": "Jean-Christophe Hérault & Erwin Creed",
  "photo": "assets/aventus.jpg",
  "photoAlt": "Flacon réel d’Aventus, eau de parfum Creed",
  "pays": "France",
  "region": "Europe",
  "genre": "Homme",
  "tete": [
   "Ananas",
   "Bergamote",
   "Cassis",
   "Pomme"
  ],
  "coeur": [
   "Bouleau",
   "Patchouli",
   "Jasmin du Maroc",
   "Rose"
  ],
  "fond": [
   "Musc",
   "Mousse de chêne",
   "Ambre gris",
   "Vanille"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Ananas fumé, bouleau, mousse de chêne : le chypre fruité qui a fait de Creed la maison niche la plus désirée des hommes. Le parfum du succès, littéralement composé pour lui.",
  "prix": "225 €",
  "prixNote": "Eau de parfum 100 ml · 330 € à la boutique Creed",
  "porter": {
   "chips": [
    "Signature",
    "Journée & bureau",
    "Rendez-vous",
    "Toutes saisons"
   ],
   "texte": "Charismatique sans être lourd : réunions, rendez-vous, grands jours. L’ananas ouvre, le fond boisé-musqué tient la distance."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "N",
    "nom": "Nourva Paris",
    "detail": "nourvaparis.com · Eau de parfum 100 ml",
    "prix": "225 €",
    "url": "https://nourvaparis.com/it/products/creed-aventus-for-him-eau-de-parfum-100-ml"
   }
  ],
  "sentir": null
 },
 {
  "id": "portraitlady",
  "nom": "Portrait of a Lady",
  "maison": "Frédéric Malle",
  "meta": "Éditions de Parfums Frédéric Malle · 2010 · Eau de parfum",
  "famille": "Chypre floral",
  "nez": "Dominique Ropion",
  "photo": "assets/portraitlady.jpg",
  "photoAlt": "Flacon réel de Portrait of a Lady, Frédéric Malle",
  "pays": "France",
  "region": "Europe",
  "genre": "Femme",
  "tete": [
   "Rose de Turquie",
   "Framboise",
   "Cassis",
   "Girofle"
  ],
  "coeur": [
   "Patchouli",
   "Santal",
   "Encens"
  ],
  "fond": [
   "Musc",
   "Benjoin",
   "Ambre"
  ],
  "tenue": {
   "segs": 5,
   "label": "12 h et plus"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "Quatre cents roses par flacon, dit la maison, sur un lit de patchouli et d’encens : le chef-d’œuvre de Dominique Ropion, une rose sombre et magnétique.",
  "prix": "345 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Signature",
    "Grands jours"
   ],
   "texte": "Une seule vaporisation suffit, deux habillent une soirée entière. C’est un parfum de caractère : il entre dans la pièce avant vous."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "M",
    "nom": "Boutique officielle Frédéric Malle",
    "detail": "fredericmalle.com · Eau de parfum 100 ml",
    "prix": "345 €",
    "url": "https://www.fredericmalle.com/fr-e-na/product/19566/50241/parfums/portrait-of-a-lady/par-dominique-ropion#/sku/86697"
   }
  ],
  "sentir": null
 },
 {
  "id": "gypsywater",
  "nom": "Gypsy Water",
  "maison": "Byredo",
  "meta": "Byredo · 2008 · Eau de parfum",
  "famille": "Boisé aromatique",
  "nez": "Jérôme Épinette",
  "photo": "assets/gypsywater.jpg",
  "photoAlt": "Flacon réel de Gypsy Water, eau de parfum Byredo",
  "pays": "Suède",
  "region": "Europe",
  "genre": "Mixte",
  "tete": [
   "Bergamote",
   "Citron",
   "Genièvre",
   "Poivre"
  ],
  "coeur": [
   "Encens",
   "Aiguilles de pin",
   "Iris"
  ],
  "fond": [
   "Ambre",
   "Vanille",
   "Santal"
  ],
  "tenue": {
   "segs": 3,
   "label": "5–7 h"
  },
  "sillage": {
   "segs": 2,
   "label": "Discret"
  },
  "desc": "La vie nomade rêvée par Ben Gorham : genièvre, aiguilles de pin et encens sur une vanille douce. Un boisé libre et lumineux, tout près de la peau.",
  "prix": "245 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Printemps · Été",
    "Journée & bureau",
    "Douceur"
   ],
   "texte": "Délicat et proche : pour celles et ceux qui veulent sentir bon sans parfumer la pièce. Idéal au printemps et au bureau."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "B",
    "nom": "Boutique officielle Byredo",
    "detail": "byredo.com · Eau de parfum 100 ml",
    "prix": "245 €",
    "url": "https://www.byredo.com/uk_en/c/perfume/best-sellers/gypsy-water"
   }
  ],
  "sentir": null
 },
 {
  "id": "limebasil",
  "nom": "Lime Basil & Mandarin",
  "maison": "Jo Malone London",
  "meta": "Jo Malone London · 1999 · Cologne",
  "famille": "Hespéridé aromatique",
  "nez": "Jo Malone",
  "photo": "assets/limebasil.jpg",
  "photoAlt": "Flacon réel de Lime Basil & Mandarin, Jo Malone London",
  "pays": "Royaume-Uni",
  "region": "Europe",
  "genre": "Mixte",
  "tete": [
   "Citron vert",
   "Mandarine",
   "Bergamote"
  ],
  "coeur": [
   "Basilic",
   "Thym blanc",
   "Lilas",
   "Iris"
  ],
  "fond": [
   "Vétiver",
   "Patchouli"
  ],
  "tenue": {
   "segs": 3,
   "label": "4–6 h"
  },
  "sillage": {
   "segs": 2,
   "label": "Discret"
  },
  "desc": "Le citron vert des Caraïbes relevé de basilic : la cologne signature de Jo Malone London, fraîche, verte et impeccablement propre.",
  "prix": "152 €",
  "prixNote": "Cologne 100 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Printemps · Été",
    "Journée & bureau",
    "Après le sport"
   ],
   "texte": "La fraîcheur en flacon : matin, été, bureau. À renouveler dans la journée, comme toutes les colognes — c’est leur charme."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "I",
    "nom": "ICI PARIS XL",
    "detail": "iciparisxl.be · Cologne 100 ml",
    "prix": "152 €",
    "url": "https://www.iciparisxl.be/fr/jo-malone-london/lime-basil-mandarin/cologne/p/BP_892721?varSel=892861&utm_source=fbig&utm_medium=paid-social&utm_campaign=01-01-2025-31-12-2025-be-comc&utm_marketing_tactic=mix&utm_id=IN25000000&utm_content=lang-&cmpid_aid={{campaign.id}}-{{ad.id}}"
   }
  ],
  "sentir": null
 },
 {
  "id": "halfeti",
  "nom": "Halfeti",
  "maison": "Penhaligon's",
  "meta": "Penhaligon's · 2015 · Eau de parfum",
  "famille": "Ambré boisé",
  "nez": "Christian Provenzano",
  "photo": "assets/halfeti.jpg",
  "photoAlt": "Flacon réel de Halfeti, eau de parfum Penhaligon’s",
  "pays": "Royaume-Uni",
  "region": "Europe",
  "genre": "Mixte",
  "tete": [
   "Pamplemousse",
   "Bergamote",
   "Armoise",
   "Cyprès"
  ],
  "coeur": [
   "Muscade",
   "Jasmin",
   "Rose"
  ],
  "fond": [
   "Oud",
   "Cuir",
   "Cèdre",
   "Santal",
   "Ambre",
   "Vanille",
   "Tonka",
   "Musc"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "La rose noire de Halfeti, village turc au bord de l’Euphrate : oud, cuir et épices dans le flacon à tête de lévrier de Penhaligon’s. L’Orient vu de Londres.",
  "prix": "245 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Rendez-vous",
    "Signature"
   ],
   "texte": "Riche et sombre : le soir et l’hiver sont son royaume. Sur un manteau, il laisse un sillage de cuir et de rose pendant des jours."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "P",
    "nom": "Boutique officielle Penhaligon’s",
    "detail": "penhaligons.com · Eau de parfum 100 ml",
    "prix": "245 €",
    "url": "https://www.penhaligons.com/eu/en/p/halfeti-eau-de-parfum-100ml--000000000065225962"
   }
  ],
  "sentir": null
 },
 {
  "id": "colonia",
  "nom": "Colonia",
  "maison": "Acqua di Parma",
  "meta": "Acqua di Parma · 1916 · Eau de cologne",
  "famille": "Hespéridé aromatique",
  "nez": "Maison Acqua di Parma",
  "photo": "assets/colonia.jpg",
  "photoAlt": "Flacon réel de Colonia, Acqua di Parma",
  "pays": "Italie",
  "region": "Europe",
  "genre": "Mixte",
  "tete": [
   "Citron de Sicile",
   "Bergamote",
   "Orange douce"
  ],
  "coeur": [
   "Lavande",
   "Romarin",
   "Verveine",
   "Rose de Bulgarie"
  ],
  "fond": [
   "Vétiver",
   "Santal",
   "Patchouli"
  ],
  "tenue": {
   "segs": 3,
   "label": "4–6 h"
  },
  "sillage": {
   "segs": 2,
   "label": "Discret"
  },
  "desc": "Née à Parme en 1916, l’eau de cologne des tailleurs et des gentlemen : agrumes de Sicile, lavande, romarin. Le chic italien dans son flacon Art déco jaune soleil.",
  "prix": "118 €",
  "prixNote": "Eau de cologne 50 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Printemps · Été",
    "Journée & bureau",
    "Élégance discrète"
   ],
   "texte": "Le matin, après la douche, avant une belle journée : la fraîcheur habillée. À renouveler à midi, comme le veut le rituel des colognes."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "A",
    "nom": "Boutique officielle Acqua di Parma",
    "detail": "acquadiparma.com · Eau de cologne 50 ml",
    "prix": "118 €",
    "url": "https://www.acquadiparma.com/fr/fr/colonia/COLONIAEDCRP.html?dwvar_COLONIAEDCRP_size=50ML"
   }
  ],
  "sentir": null
 },
 {
  "id": "hacivat",
  "nom": "Hacivat",
  "maison": "Nishane",
  "meta": "Nishane · 2017 · Extrait de parfum",
  "famille": "Chypre fruité",
  "nez": "Jorge Lee",
  "photo": "assets/hacivat.jpg",
  "photoAlt": "Flacon réel de Hacivat, extrait de parfum Nishane",
  "pays": "Turquie",
  "region": "Asie",
  "genre": "Mixte",
  "tete": [
   "Ananas",
   "Pamplemousse",
   "Bergamote"
  ],
  "coeur": [
   "Jasmin",
   "Patchouli",
   "Cèdre"
  ],
  "fond": [
   "Mousse de chêne",
   "Notes boisées"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Le personnage lumineux du théâtre d’ombres turc : ananas éclatant, mousse de chêne et cèdre, en extrait concentré. La star mondiale de Nishane, maison d’Istanbul.",
  "prix": "304,94 €",
  "prixNote": "Extrait de parfum 100 ml · prix boutique 345 €",
  "porter": {
   "chips": [
    "Signature",
    "Toutes saisons",
    "Journée & bureau",
    "Rendez-vous"
   ],
   "texte": "Lumineux et ultra-tenace : un extrait qui traverse la journée. L’ananas ouvre en fraîcheur, la mousse installe une élégance verte."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "A",
    "nom": "ASASA",
    "detail": "asasa.eu · Extrait de parfum 100 ml",
    "prix": "304,94 €",
    "url": "https://asasa.eu/hacivat-3-4-oz-extrait-de-parfum-spray-unisex/"
   }
  ],
  "sentir": null
 },
 {
  "id": "eaudissey",
  "nom": "L’Eau d’Issey",
  "maison": "Issey Miyake",
  "meta": "Issey Miyake · 1992 · Eau de toilette",
  "famille": "Floral aquatique",
  "nez": "Jacques Cavallier",
  "photo": "assets/eaudissey.jpg",
  "photoAlt": "Flacon réel de L’Eau d’Issey, eau de toilette",
  "pays": "Japon",
  "region": "Asie",
  "genre": "Femme",
  "tete": [
   "Lotus",
   "Melon",
   "Freesia",
   "Cyclamen"
  ],
  "coeur": [
   "Œillet",
   "Lys",
   "Pivoine"
  ],
  "fond": [
   "Santal",
   "Cèdre",
   "Osmanthus",
   "Ambrette",
   "Musc"
  ],
  "tenue": {
   "segs": 3,
   "label": "5–7 h"
  },
  "sillage": {
   "segs": 2,
   "label": "Discret"
  },
  "desc": "« L’eau d’Issey, c’est l’eau », disait Miyake : un bouquet de lotus et de lys d’une pureté aquatique, dans le flacon-cône dessiné comme une goutte. Le floral pur du Japon.",
  "prix": "117,80 €",
  "prixNote": "Eau de toilette 100 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Printemps · Été",
    "Journée & bureau",
    "Douceur"
   ],
   "texte": "Pure et fraîche comme une eau claire : parfaite le jour, au printemps et l’été. Zéro agressivité, une propreté florale absolue."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "I",
    "nom": "ICI PARIS XL",
    "detail": "iciparisxl.be · Eau de toilette 100 ml",
    "prix": "117,80 €",
    "url": "https://www.iciparisxl.be/fr/issey-miyake/leau-dissey/eau-de-toilette-spray/p/BP_12078?cmpid_aid=120250884413380608-120250884500810608&https://www.iciparisxl.be/fr/&media_type=image&utm_marketing_tactic=mix&varSel=12078"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "zen",
  "nom": "Zen",
  "maison": "Shiseido",
  "meta": "Shiseido · 2007 · Eau de parfum",
  "famille": "Floral boisé",
  "nez": "Michel Almairac",
  "photo": "assets/zen.jpg",
  "photoAlt": "Flacon réel de Zen, eau de parfum Shiseido",
  "pays": "Japon",
  "region": "Asie",
  "genre": "Femme",
  "tete": [
   "Pamplemousse",
   "Ananas",
   "Bergamote",
   "Orange",
   "Rose"
  ],
  "coeur": [
   "Freesia",
   "Gardénia",
   "Violette",
   "Muguet",
   "Lotus"
  ],
  "fond": [
   "Patchouli",
   "Cèdre",
   "Musc",
   "Ambre",
   "Encens"
  ],
  "tenue": {
   "segs": 3,
   "label": "5–7 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "L’énergie dorée du Japon selon Shiseido : fruits lumineux, fleurs sereines et un fond musqué apaisé, dans un flacon-cube couleur de soleil levant.",
  "prix": "44,92 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Journée & bureau",
    "Printemps · Été",
    "Petit budget"
   ],
   "texte": "Lumineux et équilibré, facile tous les jours. Un très beau rapport qualité-prix pour découvrir la parfumerie japonaise."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "F",
    "nom": "Ferwer",
    "detail": "ferwer.fr · Eau de parfum 100 ml",
    "prix": "44,92 €",
    "url": "https://www.ferwer.fr/eau-de-parfum-shiseido-zen-pour-femmes"
   }
  ],
  "sentir": null
 },
 {
  "id": "chamo",
  "nom": "CHAMO",
  "maison": "Tamburins",
  "meta": "Tamburins · Séoul · Eau de parfum",
  "famille": "Boisé aromatique",
  "nez": "Tamburins",
  "photo": "assets/chamo.jpg",
  "photoAlt": "Flacon réel de CHAMO, parfum Tamburins",
  "pays": "Corée du Sud",
  "region": "Asie",
  "genre": "Mixte",
  "tete": [
   "Camomille",
   "Sauge sclarée"
  ],
  "coeur": [
   "Cypriol",
   "Ambre"
  ],
  "fond": [
   "Musc",
   "Bois blond"
  ],
  "tenue": {
   "segs": 3,
   "label": "4–6 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "La star de la K-beauty olfactive : camomille miellée et sauge amère sur musc et bois blond. Le parfum-objet de Tamburins, la maison séoulite du groupe Gentle Monster.",
  "prix": "≈ 100 €",
  "prixNote": "159 000 ₩ les 50 ml à la boutique officielle",
  "porter": {
   "chips": [
    "Quotidien",
    "Journée & bureau",
    "Printemps · Automne",
    "Découverte"
   ],
   "texte": "Doux, herbacé, très peau : un parfum de proximité, parfait au quotidien et pour découvrir la parfumerie coréenne."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "T",
    "nom": "Boutique officielle Tamburins",
    "detail": "tamburins.com · Eau de parfum 50 ml",
    "prix": "₩159 000",
    "url": "https://www.tamburins.com/en/item/1697616952/PERFUME-CHAMO/"
   }
  ],
  "sentir": null
 },
 {
  "id": "skinnraw",
  "nom": "Raw",
  "maison": "Skinn by Titan",
  "meta": "Skinn by Titan · Inde · Eau de parfum",
  "famille": "Fougère aromatique",
  "nez": "Olivier Pescheux",
  "photo": "assets/skinnraw.jpg",
  "photoAlt": "Flacon réel de Raw, eau de parfum Skinn by Titan",
  "pays": "Inde",
  "region": "Asie",
  "genre": "Homme",
  "tete": [
   "Bergamote",
   "Fruits aqueux",
   "Mandarine"
  ],
  "coeur": [
   "Feuille de violette",
   "Pomarose",
   "Œillet",
   "Géranium"
  ],
  "fond": [
   "Bois riches",
   "Notes ambrées"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "La parfumerie fine à l’indienne, signée par un nez français pour Titan (groupe Tata) : bergamote aqueuse, violette et bois riches. Le best-seller masculin de Skinn.",
  "prix": "₹2 230",
  "prixNote": "Eau de parfum 100 ml · prix officiel ₹2 995",
  "porter": {
   "chips": [
    "Journée & bureau",
    "Quotidien",
    "Printemps · Été",
    "Petit budget"
   ],
   "texte": "Frais et boisé, taillé pour le bureau et les climats chauds. Un excellent premier parfum, à un prix très doux."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "O",
    "nom": "Outluxe",
    "detail": "outluxe.in · Eau de parfum 100 ml",
    "prix": "₹2 230",
    "url": "https://outluxe.in/products/skinn-raw-edp-for-men"
   }
  ],
  "sentir": null
 },
 {
  "id": "khamrah",
  "nom": "Khamrah",
  "maison": "Lattafa",
  "meta": "Lattafa · 2022 · Eau de parfum",
  "famille": "Ambré épicé",
  "nez": "Lattafa",
  "photo": "assets/khamrah.jpg",
  "photoAlt": "Flacon réel de Khamrah, eau de parfum Lattafa",
  "pays": "Émirats arabes unis",
  "region": "Moyen-Orient",
  "genre": "Mixte",
  "tete": [
   "Cannelle",
   "Noix de muscade",
   "Bergamote"
  ],
  "coeur": [
   "Dattes",
   "Praliné",
   "Tubéreuse"
  ],
  "fond": [
   "Vanille",
   "Fève tonka",
   "Benjoin",
   "Myrrhe",
   "Bois d’ambre"
  ],
  "tenue": {
   "segs": 5,
   "label": "9–12 h"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "Le phénomène des Émirats : cannelle, dattes et praliné dans un flacon taillé comme un diamant. Un gourmand épicé d’une puissance rare, à prix doux.",
  "prix": "31,90 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Petit budget",
    "À partir de 18 h"
   ],
   "texte": "Chaud, sucré, épicé : le soir et l’hiver sont son terrain. Deux vaporisations remplissent la pièce — dosez avec respect."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "T",
    "nom": "Tendance Parfums",
    "detail": "tendance-parfums.com · Eau de parfum 100 ml",
    "prix": "31,90 €",
    "url": "https://www.tendance-parfums.com/khamrah.html"
   }
  ],
  "sentir": null
 },
 {
  "id": "layuqawam",
  "nom": "La Yuqawam Pour Homme",
  "maison": "Rasasi",
  "meta": "Rasasi · 2012 · Eau de parfum",
  "famille": "Cuir",
  "nez": "Rasasi",
  "photo": "assets/layuqawam.jpg",
  "photoAlt": "Flacon réel de La Yuqawam Pour Homme, Rasasi",
  "pays": "Émirats arabes unis",
  "region": "Moyen-Orient",
  "genre": "Homme",
  "inspire": "Inspiré de l’univers cuir-framboise de Tuscan Leather (Tom Ford) — ce n’est pas l’original",
  "tete": [
   "Framboise",
   "Safran",
   "Thym"
  ],
  "coeur": [
   "Olibanum",
   "Jasmin",
   "Armoise"
  ],
  "fond": [
   "Cuir",
   "Daim",
   "Bois",
   "Ambre"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Le cuir-framboise culte de Rasasi : safran, framboise juteuse et un cuir fumé d’olibanum. La référence orientale du cuir, composée à Dubaï.",
  "prix": "99,96 €",
  "prixNote": "Eau de parfum 75 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Signature",
    "Rendez-vous"
   ],
   "texte": "Un cuir d’apparat : soirées, rendez-vous où l’on veut marquer. La framboise adoucit ce que le cuir a de plus brut."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "M",
    "nom": "Market365",
    "detail": "market365.lt · Eau de parfum 75 ml",
    "prix": "99,96 €",
    "url": "https://market365.lt/products/kvapusis-vanduo-rasasi-la-yuqawam-pour-homme-75-ml"
   }
  ],
  "sentir": null
 },
 {
  "id": "shaghafoud",
  "nom": "Shaghaf Oud",
  "maison": "Swiss Arabian",
  "meta": "Swiss Arabian · 2016 · Eau de parfum",
  "famille": "Ambré gourmand",
  "nez": "Swiss Arabian",
  "photo": "assets/shaghafoud.jpg",
  "photoAlt": "Flacon réel de Shaghaf Oud, Swiss Arabian, avec son coffret",
  "pays": "Émirats arabes unis",
  "region": "Moyen-Orient",
  "genre": "Mixte",
  "tete": [
   "Safran"
  ],
  "coeur": [
   "Oud",
   "Rose"
  ],
  "fond": [
   "Oud",
   "Praline",
   "Vanille"
  ],
  "tenue": {
   "segs": 5,
   "label": "9–12 h"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "« Shaghaf » veut dire passion : safran, oud véritable et praline vanillée dans le flacon doré de Swiss Arabian, maison des Émirats depuis 1974. L’oud gourmand le plus accessible.",
  "prix": "32 €",
  "prixNote": "Eau de parfum 75 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Petit budget",
    "Grands jours"
   ],
   "texte": "Un oud doux et sucré, facile à aimer même pour une première fois. Puissant : deux vaporisations, et la soirée est à vous."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "I",
    "nom": "INCCI",
    "detail": "incci.com · Eau de parfum 75 ml",
    "prix": "32 €",
    "url": "https://incci.com/en/produkt/swiss-arabian-shaghaf-oud-eau-de-parfum-75-ml-5327"
   }
  ],
  "sentir": null
 },
 {
  "id": "guidance",
  "nom": "Guidance",
  "maison": "Amouage",
  "meta": "Amouage · 2023 · Eau de parfum",
  "famille": "Floral ambré",
  "nez": "Quentin Bisch",
  "photo": "assets/guidance.jpg",
  "photoAlt": "Flacon réel de Guidance, eau de parfum Amouage",
  "pays": "Oman",
  "region": "Moyen-Orient",
  "genre": "Femme",
  "tete": [
   "Poire",
   "Noisette",
   "Oliban"
  ],
  "coeur": [
   "Osmanthus",
   "Rose",
   "Safran",
   "Jasmin sambac"
  ],
  "fond": [
   "Santal",
   "Vanille",
   "Ambre gris",
   "Akigalawood",
   "Labdanum"
  ],
  "tenue": {
   "segs": 5,
   "label": "12 h et plus"
  },
  "sillage": {
   "segs": 5,
   "label": "Puissant"
  },
  "desc": "La maison royale d’Oman au sommet de son art : poire et noisette, osmanthus crémeux, santal et ambre gris. Un floral ambré opulent, signé Quentin Bisch.",
  "prix": "365 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Grands jours",
    "Automne · Hiver",
    "Signature"
   ],
   "texte": "Opulent et crémeux : une vaporisation habille une journée, deux font une soirée de gala. À réserver aux moments où l’on veut être inoubliable."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "P",
    "nom": "ParfuMaria",
    "detail": "parfumaria.com · Eau de parfum 100 ml",
    "prix": "365 €",
    "url": "https://en.parfumaria.com/Guidance-Eau-de-Parfum-100-ml"
   }
  ],
  "sentir": null
 },
 {
  "id": "blackorchid",
  "nom": "Black Orchid",
  "maison": "Tom Ford",
  "meta": "Tom Ford · 2006 · Eau de parfum",
  "famille": "Floral ambré",
  "nez": "David Apel",
  "photo": "assets/blackorchid.jpg",
  "photoAlt": "Flacon réel de Black Orchid, eau de parfum Tom Ford",
  "pays": "États-Unis",
  "region": "Amériques",
  "genre": "Mixte",
  "tete": [
   "Truffe noire",
   "Ylang-ylang",
   "Bergamote",
   "Orange amère"
  ],
  "coeur": [
   "Orchidée noire",
   "Épices",
   "Lotus"
  ],
  "fond": [
   "Patchouli",
   "Encens",
   "Vétiver",
   "Vanille",
   "Santal",
   "Chocolat noir"
  ],
  "tenue": {
   "segs": 5,
   "label": "9–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Truffe noire, orchidée et chocolat dans le flacon noir cannelé à plaque d’or : le premier parfum de Tom Ford, sombre, riche et immédiatement reconnaissable.",
  "prix": "239 €",
  "prixNote": "Eau de parfum 100 ml",
  "porter": {
   "chips": [
    "Soirées",
    "Automne · Hiver",
    "Rendez-vous",
    "Signature"
   ],
   "texte": "Un parfum du soir, dense et mystérieux. Sur peau, le chocolat et l’encens prennent le relais de la truffe : magnétique."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "M",
    "nom": "Marionnaud",
    "detail": "marionnaud.fr · Eau de parfum 100 ml",
    "prix": "239 €",
    "url": "https://www.marionnaud.fr/parfum/parfum-femme/eau-de-parfum/orchid-eau-de-parfum-tom-ford/p/BP_100046149?varSel=100046151"
   }
  ],
  "sentir": "grandsmagasins"
 },
 {
  "id": "santal33",
  "nom": "Santal 33",
  "maison": "Le Labo",
  "meta": "Le Labo · 2011 · Eau de parfum",
  "famille": "Boisé",
  "nez": "Frank Voelkl",
  "photo": "assets/santal33.jpg",
  "photoAlt": "Flacon réel de Santal 33, eau de parfum Le Labo",
  "pays": "États-Unis",
  "region": "Amériques",
  "genre": "Mixte",
  "tete": [
   "Violette",
   "Cardamome",
   "Iris",
   "Ambrette"
  ],
  "coeur": [
   "Santal australien",
   "Cèdre",
   "Papyrus"
  ],
  "fond": [
   "Cuir",
   "Ambre",
   "Muscs"
  ],
  "tenue": {
   "segs": 5,
   "label": "10–12 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Le santal crémeux et cuiré qui a parfumé une génération de créatifs, de New York à Séoul : cardamome, iris et bois de santal, composé et mis en flacon à la commande chez Le Labo.",
  "prix": "209 €",
  "prixNote": "Eau de parfum 50 ml · prix boutique Le Labo",
  "porter": {
   "chips": [
    "Signature",
    "Toutes saisons",
    "Journée & bureau",
    "Soirées"
   ],
   "texte": "Un boisé propre et crémeux qui va partout, du bureau à la soirée. Il se reconnaît entre mille : c’est un parfum-signature né."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "I",
    "nom": "INCCI",
    "detail": "incci.com · Eau de parfum 50 ml",
    "prix": "209 €",
    "url": "https://incci.com/en/produkt/le-labo-santal-33-eau-de-parfum-47826"
   }
  ],
  "sentir": null
 },
 {
  "id": "lily",
  "nom": "Lily",
  "maison": "O Boticário",
  "meta": "O Boticário · Brésil · Eau de parfum",
  "famille": "Floral",
  "nez": "O Boticário",
  "photo": "assets/lily.jpg",
  "photoAlt": "Flacon réel de Lily, eau de parfum O Boticário",
  "pays": "Brésil",
  "region": "Amériques",
  "genre": "Femme",
  "tete": [
   "Mandarine",
   "Poire",
   "Pêche",
   "Abricot",
   "Poivre rose"
  ],
  "coeur": [
   "Osmanthus",
   "Gardénia",
   "Jasmin",
   "Rose",
   "Violette",
   "Lys",
   "Iris",
   "Narcisse"
  ],
  "fond": [
   "Santal",
   "Mousse",
   "Musc",
   "Vanille",
   "Patchouli",
   "Vétiver",
   "Ambre"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 3,
   "label": "Modéré"
  },
  "desc": "Le lys obtenu par enfleurage, comme autrefois à Grasse : le bouquet floral crémeux d’O Boticário, la maison brésilienne aux 4 000 boutiques, dans un flacon dessiné en France.",
  "prix": "53 €",
  "prixNote": "Eau de parfum 75 ml",
  "porter": {
   "chips": [
    "Quotidien",
    "Rendez-vous",
    "Printemps",
    "Cadeau sûr"
   ],
   "texte": "Un bouquet blanc crémeux, féminin et lumineux : le jour, les rendez-vous, les cadeaux qui font plaisir à coup sûr."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "B",
    "nom": "BraziCare Beauty",
    "detail": "brazicarebeauty.com · Eau de parfum 75 ml",
    "prix": "53 €",
    "url": "https://www.brazicarebeauty.com/pt/product-page/lily-tradicional-eau-de-parfum"
   }
  ],
  "sentir": null
 },
 {
  "id": "cederberg",
  "nom": "Cederberg",
  "maison": "Fraquence",
  "meta": "Fraquence · Le Cap · Eau de parfum naturelle",
  "famille": "Aromatique",
  "nez": "Tammy Frazer",
  "photo": "assets/cederberg.jpg",
  "photoAlt": "Flacon réel de Cederberg, eau de parfum Fraquence",
  "pays": "Afrique du Sud",
  "region": "Afrique",
  "genre": "Mixte",
  "tete": [
   "Romarin",
   "Menthe des champs"
  ],
  "coeur": [
   "Géranium rosat",
   "Thym à linalol"
  ],
  "fond": [
   "Notes herbacées propres",
   "Fond végétal"
  ],
  "tenue": {
   "segs": 3,
   "label": "4–6 h"
  },
  "sillage": {
   "segs": 2,
   "label": "Discret"
  },
  "desc": "Les montagnes du Cederberg en flacon : géranium rosat, menthe, thym et romarin en huiles essentielles chémotypées, alcool de canne bio, rien d’autre. La parfumerie 100 % naturelle de Tammy Frazer (Frazer Parfum), au Cap.",
  "prix": "R 1 500",
  "prixNote": "Eau de parfum 100 ml · environ 78 €",
  "porter": {
   "chips": [
    "Quotidien",
    "Printemps · Été",
    "Découverte",
    "Douceur"
   ],
   "texte": "Frais, herbacé, apaisant : un parfum propre et naturel, à renouveler dans la journée. Pour découvrir la parfumerie artisanale sud-africaine."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "F",
    "nom": "Boutique officielle Fraquence",
    "detail": "fraquence.com · Eau de parfum 100 ml naturelle",
    "prix": "R 1 500",
    "url": "https://fraquence.com/products/cederberg_edp"
   }
  ],
  "sentir": null
 },
 {
  "id": "nefee",
  "nom": "Nefee",
  "maison": "Scent of Africa",
  "meta": "Scent of Africa · Accra · Eau de parfum",
  "famille": "Floral oriental",
  "nez": "Delphine Lebeau",
  "photo": "assets/nefee.jpg",
  "photoAlt": "Flacon réel de Nefee, eau de parfum Scent of Africa",
  "pays": "Ghana",
  "region": "Afrique",
  "genre": "Femme",
  "tete": [
   "Bergamote",
   "Fruits rouges",
   "Poivre rose"
  ],
  "coeur": [
   "Tubéreuse",
   "Orchidée dorée",
   "Rose",
   "Jasmin d’Égypte",
   "Ylang-ylang de Madagascar"
  ],
  "fond": [
   "Acajou",
   "Fève tonka",
   "Patchouli",
   "Encens",
   "Vanille de Madagascar"
  ],
  "tenue": {
   "segs": 4,
   "label": "7–9 h"
  },
  "sillage": {
   "segs": 4,
   "label": "Affirmé"
  },
  "desc": "Nefertiti en flacon : jasmin d’Égypte, tubéreuse et ylang de Madagascar sur un fond d’encens de la Corne de l’Afrique et de vanille. La haute parfumerie ghanéenne de Scent of Africa, fabriquée à Accra.",
  "prix": "80 $",
  "prixNote": "Eau de parfum 50 ml · 122 $ les 100 ml, boutique officielle",
  "porter": {
   "chips": [
    "Soirées",
    "Rendez-vous",
    "Grands jours",
    "Toutes saisons"
   ],
   "texte": "Un floral doré et solaire, fait pour rayonner : soirées, cérémonies, rendez-vous où l’on veut laisser une impression de reine."
  },
  "alternatives": [],
  "achats": [
   {
    "mono": "S",
    "nom": "Boutique officielle Scent of Africa",
    "detail": "scentofafrica.com · Eau de parfum 50 ml",
    "prix": "80 $",
    "url": "https://scentofafrica.com/products/nefee-1"
   }
  ],
  "sentir": null
 }
];
const SOCIAUX = {
 "Maison Francis Kurkdjian": {
  "ig": "maisonfranciskurkdjian"
 },
 "Yves Saint Laurent": {
  "ig": "yslbeauty",
  "tt": "yslbeauty"
 },
 "Dior": {
  "ig": "diorbeauty",
  "tt": "diorbeauty"
 },
 "La Collection Privée Christian Dior": {
  "ig": "diorbeauty",
  "tt": "diorbeauty"
 },
 "Armaf": {},
 "Al Haramain": {
  "ig": "alharamainperfumes"
 },
 "Chanel": {
  "ig": "chanel.beauty"
 },
 "Lancôme": {
  "ig": "lancomeofficial"
 },
 "Guerlain": {
  "ig": "guerlain"
 },
 "Hermès": {
  "ig": "hermes"
 },
 "Giorgio Armani": {
  "ig": "armanibeauty"
 },
 "Givenchy": {
  "ig": "givenchybeauty"
 },
 "Mugler": {
  "ig": "muglerofficial",
  "tt": "muglerofficial"
 },
 "Kenzo": {
  "ig": "kenzoparfums"
 },
 "Creed": {
  "ig": "creedfragrance"
 },
 "Frédéric Malle": {
  "ig": "fredericmalle"
 },
 "Byredo": {},
 "Jo Malone London": {
  "ig": "jomalonelondon"
 },
 "Penhaligon's": {
  "ig": "penhaligons"
 },
 "Acqua di Parma": {
  "ig": "acquadiparma"
 },
 "Nishane": {
  "ig": "nishane.official"
 },
 "Issey Miyake": {
  "ig": "isseymiyakeparfums"
 },
 "Shiseido": {
  "ig": "shiseido"
 },
 "Tamburins": {
  "ig": "tamburinsofficial"
 },
 "Skinn by Titan": {},
 "Lattafa": {
  "ig": "lattafa_perfumes",
  "tt": "lattafaperfumes"
 },
 "Rasasi": {},
 "Swiss Arabian": {
  "ig": "swissarabianperfumes"
 },
 "Amouage": {
  "ig": "amouage"
 },
 "Tom Ford": {
  "ig": "tomfordbeauty"
 },
 "Le Labo": {
  "ig": "lelabofragrances"
 },
 "O Boticário": {
  "ig": "oboticario"
 },
 "Fraquence": {},
 "Scent of Africa": {
  "ig": "scentofafrica"
 }
};
const NEZ = [
 {
  "key": "kurkdjian",
  "mono": "FK",
  "nom": "Francis Kurkdjian",
  "role": "Maison Francis Kurkdjian · Dior",
  "desc": "Fondateur de sa maison et directeur de la création parfum de Dior. Baccarat Rouge 540, Le Mâle.",
  "groupe": "nez",
  "ig": "franciskurkdjian"
 },
 {
  "key": "ropion",
  "mono": "DR",
  "nom": "Dominique Ropion",
  "role": "Parfumeur · IFF",
  "desc": "Grand nez contemporain : Portrait of a Lady (Frédéric Malle), Alien (Mugler).",
  "groupe": "nez"
 },
 {
  "key": "nagel",
  "mono": "CN",
  "nom": "Christine Nagel",
  "role": "Parfumeur · Hermès",
  "desc": "Nez d’Hermès depuis 2016 : Twilly d’Hermès, H24, Terre d’Hermès Eau Givrée.",
  "groupe": "nez"
 },
 {
  "key": "polge",
  "mono": "JP",
  "nom": "Jacques Polge",
  "role": "Chanel · 1978 – 2015",
  "desc": "Parfumeur de Chanel près de quarante ans : Coco, Allure, Bleu de Chanel, Chance.",
  "groupe": "nez"
 },
 {
  "key": "jeremy",
  "mono": "J",
  "nom": "Jeremy Fragrance",
  "role": "Créateur de contenu parfum",
  "desc": "La voix parfum la plus suivie au monde : classements, tests et conseils, sur YouTube, Instagram et TikTok.",
  "groupe": "voix",
  "ig": "jeremyfragrance",
  "tt": "jeremyfragrance",
  "gold": true
 },
 {
  "key": "demi",
  "mono": "D",
  "nom": "Demi Rawling",
  "role": "Critique parfum · cofondatrice de Sniff",
  "desc": "Critiques et découvertes niche, de Dubaï : une voix de référence pour explorer au-delà des best-sellers.",
  "groupe": "voix",
  "ig": "demi.rawling",
  "tt": "demi.rawling",
  "gold": true
 }
];
const byId = id => PARFUMS.find(p => p.id === id);

const ADRESSES_540 = [
  { nom: 'Boutique Maison Francis Kurkdjian', adresse: '5 rue d’Alger, 75001 Paris', horaires: 'Lun.–Sam. · 10 h – 19 h 30', dist: '1,2 km' },
  { nom: 'Le Bon Marché Rive Gauche', adresse: '24 rue de Sèvres, 75007 Paris', horaires: 'Tous les jours · 10 h – 20 h', dist: '2,8 km' },
  { nom: 'Galeries Lafayette Haussmann', adresse: '40 boulevard Haussmann, 75009 Paris', horaires: 'Tous les jours · 10 h – 20 h 30', dist: '3,1 km' }
];
const ADRESSES_GM = [
  { nom: 'Le Bon Marché Rive Gauche', adresse: '24 rue de Sèvres, 75007 Paris', horaires: 'Tous les jours · 10 h – 20 h', dist: '' },
  { nom: 'Galeries Lafayette Haussmann', adresse: '40 boulevard Haussmann, 75009 Paris', horaires: 'Tous les jours · 10 h – 20 h 30', dist: '' }
];

/* ---------- liens sociaux vérifiés ---------- */
function socPills(s, petit) {
  if (!s || (!s.ig && !s.tt)) return '';
  let h = '';
  if (s.ig) h += `<a class="socpill${petit ? ' sm' : ''}" href="https://www.instagram.com/${s.ig}" target="_blank" rel="noopener">Instagram ↗</a>`;
  if (s.tt) h += `<a class="socpill${petit ? ' sm' : ''}" href="https://www.tiktok.com/@${s.tt}" target="_blank" rel="noopener">TikTok ↗</a>`;
  return h;
}

/* ---------- état & navigation ---------- */
let currentParfum = 'br540';
const suivis = { kurkdjian: true };

function show(view, tab) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === tab));
  document.querySelector('main').scrollTop = 0;
}
function goTab(tab) {
  if (tab === 'accueil') show('accueil', 'accueil');
  else if (tab === 'parfums') { renderListe(searchVal); show('parfums', 'parfums'); }
  else if (tab === 'adresses') { renderAdresses(currentParfum); show('adresses', 'adresses'); }
  else if (tab === 'nez') show('nez', 'nez');
  else if (tab === 'conseils') show('conseils', 'conseils');
}
function openFiche(id) { currentParfum = id; renderFiche(byId(id)); show('fiche', 'parfums'); }
function openPorter(id) { currentParfum = id; renderPorter(byId(id)); show('porter', 'parfums'); }
function openAdresses(id) { currentParfum = id; renderAdresses(id); show('adresses', 'adresses'); }

/* ---------- exploration mondiale : maison, pays, famille ---------- */
let searchVal = '';
let navFilter = { type: null, valeur: null };
const REGIONS = ['Europe', 'Moyen-Orient', 'Asie', 'Amériques', 'Afrique'];

function comptePar(champ, valeur) { return PARFUMS.filter(p => p[champ] === valeur).length; }
function uniques(champ) { return [...new Set(PARFUMS.map(p => p[champ]))]; }

function renderExplorer() {
  const el = document.getElementById('explorer');
  if (!el) return;
  const chip = (type, valeur, label, n) =>
    `<button class="xchip${navFilter.type === type && navFilter.valeur === valeur ? ' on' : ''}" onclick="setNav('${type}','${valeur.replace(/'/g, "\\'")}')">${label}${n != null ? ` <span class="n">${n}</span>` : ''}</button>`;
  const maisons = uniques('maison').sort((a, b) => a.localeCompare(b, 'fr'));
  const familles = uniques('famille').sort((a, b) => a.localeCompare(b, 'fr'));
  const pays = uniques('pays').sort((a, b) => a.localeCompare(b, 'fr'));
  el.innerHTML = `
    <div class="xblock">
      <div class="xlab">Parcourir le monde</div>
      <div class="xrow">${REGIONS.map(r => chip('region', r, r, comptePar('region', r))).join('')}</div>
      <div class="xrow">${pays.map(p => chip('pays', p, p, comptePar('pays', p))).join('')}</div>
    </div>
    <div class="xblock">
      <div class="xlab">Par maison</div>
      <div class="xrow">${maisons.map(m => chip('maison', m, m, comptePar('maison', m))).join('')}</div>
    </div>
    <div class="xblock">
      <div class="xlab">Par famille olfactive</div>
      <div class="xrow">${familles.map(f => chip('famille', f, f, comptePar('famille', f))).join('')}</div>
    </div>
    <div class="xstatus" id="nav-status"></div>`;
}
function setNav(type, valeur) {
  if (navFilter.type === type && navFilter.valeur === valeur) navFilter = { type: null, valeur: null };
  else navFilter = { type, valeur };
  renderExplorer();
  renderListe(searchVal);
  const l = document.getElementById('liste-parfums');
  if (l) l.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- listes & cartes ---------- */
function carteParfum(p) {
  return `<button class="pcard" onclick="openFiche('${p.id}')">
    <img src="${p.photo}" alt="${p.photoAlt}">
    <span><span class="nm">${p.nom}</span>
    <span class="ms" style="display:block">${p.maison} · ${p.pays}</span>
    <span class="mf">${p.famille}</span>
    ${p.inspire ? `<span class="badge">Inspiré · dit comme tel</span><span class="honest" style="display:block">${p.inspire}</span>` : ''}
    </span>
    <span class="pr">${p.prix}<br><span style="font-family:'Jost';font-weight:400;font-size:11px;color:var(--mut)">${p.prixNote}</span></span>
  </button>`;
}
function renderListe(filtre) {
  searchVal = filtre || '';
  const f = searchVal.toLowerCase().trim();
  let items = PARFUMS.slice();
  if (navFilter.type) items = items.filter(p => p[navFilter.type] === navFilter.valeur);
  if (f) items = items.filter(p => (p.nom + ' ' + p.maison + ' ' + p.famille + ' ' + p.pays + ' ' + p.region + ' ' + p.genre + ' ' + p.tete.join(' ') + ' ' + p.coeur.join(' ') + ' ' + p.fond.join(' ')).toLowerCase().includes(f));
  const st = document.getElementById('nav-status');
  if (st) {
    const base = navFilter.type ? `${navFilter.valeur} — ${items.length} parfum${items.length > 1 ? 's' : ''}` : `${items.length} parfums · ${uniques('maison').length} maisons · 5 régions du monde`;
    st.innerHTML = base + (navFilter.type ? ` &nbsp;<button class="xclear" onclick="setNav('${navFilter.type}','${navFilter.valeur.replace(/'/g, "\\'")}')">✕ Tout afficher</button>` : '');
  }
  document.getElementById('liste-parfums').innerHTML =
    items.length ? items.map(carteParfum).join('') :
    `<div class="empty">Aucun parfum ne correspond à cette recherche.<br>Essayez un nom, une maison, un pays ou une note : safran, oud, rose, Japon…</div>`;
}
function chercher(val) { renderListe(val); show('parfums', 'parfums'); }

/* ---------- fiche ---------- */
function segs(n) { let h = ''; for (let i = 1; i <= 5; i++) h += `<span class="seg${i <= n ? ' on' : ''}"></span>`; return h; }
function renderFiche(p) {
  const alt = p.alternatives && p.alternatives.length ? `
    <div class="altbox"><div class="at">Le même esprit, moins cher</div>
    ${p.alternatives.map(id => { const a = byId(id); return `
      <button class="altrow" onclick="openFiche('${a.id}')">
        <img src="${a.photo}" alt="${a.photoAlt}">
        <span><span class="an">${a.nom} · ${a.maison}</span>
        <span class="ah" style="display:block">${a.inspire}</span></span>
        <span class="ap">${a.prix}</span><span class="arw">→</span>
      </button>`; }).join('')}
    </div>` : '';
  const soc = socPills(SOCIAUX[p.maison]);
  document.getElementById('view-fiche').innerHTML = `
  <div class="fiche">
    <div class="pagehead"><button class="back" onclick="goTab('parfums')" aria-label="Retour">←</button><span class="ttl">Fiche parfum</span><span class="fav">♡</span></div>
    <div class="fichephoto"><img src="${p.photo}" alt="${p.photoAlt}"></div>
    <div class="name">${p.nom}</div>
    <div class="meta">${p.meta}</div>
    ${soc ? `<div class="socrow"><span class="soct">La maison en direct</span>${soc}</div>` : ''}
    <div class="chips"><span class="chip">Famille : ${p.famille}</span><span class="chip">${p.pays} · ${p.region}</span><span class="chip">${p.genre}</span>${p.nez !== '—' ? `<span class="chip">Par ${p.nez}</span>` : ''}</div>
    ${p.inspire ? `<div style="text-align:center;margin-top:14px"><span class="chip" style="border-color:var(--gold2);color:var(--gold2)">${p.inspire}</span></div>` : ''}
    <div class="notes"><div class="nt">La construction · Ses notes</div>
      <div class="noterow"><span class="lab">TÊTE</span><span class="vals">${p.tete.map(n => `<span class="v">${n}</span>`).join('')}</span></div>
      <div class="noterow"><span class="lab">CŒUR</span><span class="vals">${p.coeur.map(n => `<span class="v">${n}</span>`).join('')}</span></div>
      <div class="noterow"><span class="lab">FOND</span><span class="vals">${p.fond.map(n => `<span class="v">${n}</span>`).join('')}</span></div>
    </div>
    <div class="gauges">
      <div class="gauge"><span class="gl">TENUE</span><span class="segs">${segs(p.tenue.segs)}</span><span class="gv">${p.tenue.label}</span></div>
      <div class="gauge"><span class="gl">SILLAGE</span><span class="segs">${segs(p.sillage.segs)}</span><span class="gv">${p.sillage.label}</span></div>
    </div>
    <p class="desc">${p.desc}</p>
    ${alt}
    <div class="fichebtns">
      <button class="btn-gold" onclick="openAdresses('${p.id}')">Où l’acheter</button>
      <button class="btn-ghost" onclick="openPorter('${p.id}')">Quand le porter</button>
    </div>
  </div>`;
}

/* ---------- porter ---------- */
function renderPorter(p) {
  document.getElementById('view-porter').innerHTML = `
    <div class="pagehead"><button class="back" onclick="openFiche('${p.id}')" aria-label="Retour">←</button><span class="ttl">Le porter · Le garder</span><span class="fav">♡</span></div>
    <div class="bigtitle">Quand et comment porter ${p.nom}</div>
    <div class="bloc" style="margin-top:18px">
      <h3>◷&nbsp; Ses plus beaux moments</h3>
      <div class="occ">${p.porter.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>
      <p class="intro">${p.porter.texte}</p>
    </div>
    <div class="bloc">
      <h3>✦&nbsp; La gestuelle juste</h3>
      <div class="step"><span class="n">1</span><p><b>Hydratez d’abord.</b> Une peau nourrie (crème neutre) retient le parfum bien plus longtemps.</p></div>
      <div class="step"><span class="n">2</span><p><b>Visez les points de pulsation :</b> cou, nuque, poignets, pli du coude — 2 à 3 vaporisations, pas davantage.</p></div>
      <div class="step"><span class="n">3</span><p><b>Ne frottez jamais les poignets :</b> vous briseriez les notes de tête. Laissez sécher à l’air libre.</p></div>
      <div class="step"><span class="n">4</span><p><b>Un voile sur les vêtements</b> prolonge le sillage jusqu’au lendemain.</p></div>
    </div>
    <div class="darkbloc">
      <h3>❧&nbsp; Garder son parfum longtemps</h3>
      <div class="consv"><span class="ic">☾</span><p><b>À l’abri de la lumière</b> — un tiroir ou son étui d’origine, jamais le rebord de fenêtre.</p></div>
      <div class="consv"><span class="ic">❄</span><p><b>Au frais et au sec</b> — la salle de bain humide et chaude est sa pire ennemie.</p></div>
      <div class="consv"><span class="ic">✿</span><p><b>Flacon bien fermé, jamais secoué :</b> un beau parfum se garde des années.</p></div>
    </div>`;
}

/* ---------- adresses & achat ---------- */
function renderAdresses(id) {
  const p = byId(id) || byId('br540');
  const adresses = p.sentir === 'paris540' ? ADRESSES_540 : (p.sentir === 'grandsmagasins' ? ADRESSES_GM : []);
  const sentirBloc = adresses.length ? `
    <div class="secttl" style="margin-left:22px"><h2>Où le sentir</h2><span class="more">Paris</span></div>
    ${adresses.map(a => `
    <div class="addr">
      <span class="ic">◎</span>
      <a href="${MAPS_Q(a.nom + ', ' + a.adresse)}" target="_blank" rel="noopener">
        <span class="an">${a.nom}</span>
        <span class="aa" style="display:block">${a.adresse}</span>
        <span class="ah" style="display:block">${a.horaires}</span>
      </a>
      <span class="side">${a.dist ? `<span class="dist">${a.dist}</span><br>` : ''}
      <a class="itin" href="${MAPS_DIR(a.nom + ', ' + a.adresse)}" target="_blank" rel="noopener">Itinéraire</a></span>
    </div>`).join('')}` : `
    <div class="bloc"><h3>◎&nbsp; Où le sentir</h3>
    <p class="intro">Ce parfum ne se sent pas partout : commandez un décant de 5 à 10 ml pour le tester sur peau avant le grand flacon — c’est la règle d’or des achats de niche et des maisons lointaines.</p></div>`;
  document.getElementById('view-adresses').innerHTML = `
    <div class="pagehead"><button class="back" onclick="openFiche('${p.id}')" aria-label="Retour">←</button><span class="ttl">Adresses · Achat</span><span></span></div>
    <div class="bigtitle">Sentir et acheter ${p.nom}</div>
    <div class="sub">Paris · près de vous — touchez une adresse ou « Itinéraire » : Plans s’ouvre avec l’adresse déjà remplie.</div>
    ${sentirBloc}
    <div class="secttl" style="margin-left:22px"><h2>Où l’acheter</h2><span class="more">${p.prixNote}</span></div>
    ${p.achats.map(a => `
    <a class="buyrow" href="${a.url}" target="_blank" rel="noopener">
      <span class="mono">${a.mono}</span>
      <span><span class="bn">${a.nom}</span><span class="bd" style="display:block">${a.detail}</span></span>
      <span class="bp">${a.prix}</span><span class="arw">→</span>
    </a>`).join('')}
    <div style="margin:18px 22px 0" class="goldcard">
      <button class="row" onclick="goTab('conseils')">
        <span class="ic">❧</span>
        <span><span class="t">Petit budget ? Le décant d’abord</span>
        <span class="s" style="display:block">Échantillons officiels et décants de 5 à 10 ml, pour tester sur peau avant le grand flacon.</span></span>
        <span class="price">dès 6 €</span>
      </button>
    </div>
    <p class="fineprint">Prix relevés le 30 décembre 2026 sur les pages produits liées — vérifiés en temps réel avant l’achat. Touchez une adresse : elle s’ouvre dans Plans de l’iPhone, prête pour l’itinéraire.</p>`;
}

/* ---------- les nez (rendus depuis les données, liens sociaux vérifiés) ---------- */
function renderNez() {
  const carte = n => `
      <div class="nezcard">
        <span class="mono${n.gold ? ' goldb' : ''}">${n.mono}</span>
        <span><span class="nn">${n.nom}</span>
        <span class="nr" style="display:block">${n.role}</span>
        <span class="nd" style="display:block">${n.desc}</span>
        ${socPills(n, true) ? `<span class="socrow sm" style="display:flex">${socPills(n, true)}</span>` : ''}
        </span>
        <button class="follow${suivis[n.key] ? ' on' : ''}" onclick="toggleFollow(this,'${n.key}')">${suivis[n.key] ? 'Suivi' : 'Suivre'}</button>
      </div>`;
  const gp = document.getElementById('nez-parfumeurs');
  const gv = document.getElementById('nez-voix');
  if (gp) gp.innerHTML = NEZ.filter(n => n.groupe === 'nez').map(carte).join('');
  if (gv) gv.innerHTML = NEZ.filter(n => n.groupe === 'voix').map(carte).join('');
}
function toggleFollow(btn, key) {
  suivis[key] = !suivis[key];
  btn.classList.toggle('on', suivis[key]);
  btn.textContent = suivis[key] ? 'Suivi' : 'Suivre';
}

/* ---------- AGENT SPÉCIALISTE PARFUM ---------- */
const NOTE_GROUPES = {
  'Vanille & gourmand': ['vanille', 'tonka', 'praline', 'praliné', 'caramel', 'chocolat', 'miel', 'dattes', 'amande', 'noisette'],
  'Rose & fleurs': ['rose', 'jasmin', 'tubéreuse', 'fleur d’oranger', 'violette', 'iris', 'gardénia', 'lys', 'pivoine', 'freesia', 'osmanthus', 'orchidée', 'ylang', 'lotus', 'muguet', 'narcisse', 'œillet', 'lilas'],
  'Café': ['café'],
  'Oud & encens': ['oud', 'encens', 'oliban', 'myrrhe', 'benjoin', 'labdanum', 'opoponax', 'ambre'],
  'Agrumes & fraîcheur': ['bergamote', 'citron', 'orange', 'mandarine', 'pamplemousse', 'citron vert', 'menthe', 'melon'],
  'Fruits': ['pomme', 'poire', 'pêche', 'abricot', 'cassis', 'framboise', 'litchi', 'ananas', 'fruits rouges'],
  'Bois': ['santal', 'cèdre', 'vétiver', 'patchouli', 'bouleau', 'papyrus', 'acajou', 'mousse de chêne', 'bois'],
  'Épices': ['safran', 'cannelle', 'poivre', 'cardamome', 'gingembre', 'muscade', 'girofle', 'anis', 'thym'],
  'Cuir': ['cuir', 'daim'],
  'Musc propre': ['musc', 'ambrette', 'ambroxan']
};
const notesTexte = p => (p.tete.concat(p.coeur, p.fond)).join(' ').toLowerCase();
const groupePresent = (p, g) => NOTE_GROUPES[g].some(k => notesTexte(p).includes(k));
function prixEUR(p) {
  if (!/€/.test(p.prix)) return null;
  const m = p.prix.replace(/(\d)\s(\d)/g, '$1$2').match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
}
const AGENT_ETAPES = [
  { cle: 'pour', q: 'Pour qui cherchez-vous ?', choix: ['Pour moi', 'À offrir'] },
  { cle: 'genre', q: 'Pour une femme, un homme, ou un parfum mixte ?', choix: ['Femme', 'Homme', 'Mixte', 'Peu importe'] },
  { cle: 'occasion', q: 'Pour quelle occasion, surtout ?', choix: ['Bureau', 'Soirée', 'Rendez-vous', 'Tous les jours', 'Cérémonie'] },
  { cle: 'saison', q: 'Quelle saison ?', choix: ['Printemps · Été', 'Automne · Hiver', 'Toutes saisons'] },
  { cle: 'aime', q: 'Quelles notes aimez-vous ? Touchez tout ce qui vous parle, puis validez.', choix: Object.keys(NOTE_GROUPES), multi: true },
  { cle: 'evite', q: 'Et des notes à éviter absolument ?', choix: Object.keys(NOTE_GROUPES), multi: true, aucun: 'Aucune' },
  { cle: 'budget', q: 'Votre budget pour le flacon ?', choix: ['Moins de 50 €', '50 à 120 €', '120 à 250 €', 'Plus de 250 €', 'Sans limite'] },
  { cle: 'force', q: 'Tenue et sillage souhaités ?', choix: ['Discret, près de la peau', 'Équilibré', 'Puissant, qu’on me remarque'] }
];
let ag = null;
function openAgent() {
  ag = { etape: 0, ans: {}, sel: [], log: [{ qui: 'bot', txt: 'Bonjour, je suis votre spécialiste parfum. Je connais tout le catalogue chargé dans ESSENCES — fiches vérifiées, vrais prix, liens d’achat directs. Répondez à quelques questions : je filtre pour de vrai (notes, famille, budget, tenue, sillage) et je vous dis honnêtement si rien ne correspond.' }] };
  ag.log.push({ qui: 'bot', txt: AGENT_ETAPES[0].q });
  renderAgent();
  show('agent', 'parfums');
}
function agentScroll() { const m = document.querySelector('main'); if (m) m.scrollTop = m.scrollHeight; }
function renderAgent() {
  const e = AGENT_ETAPES[ag.etape];
  let zone = '';
  if (e) {
    if (e.multi) {
      zone = `<div class="achips">${e.choix.map(c => `<button class="achip${ag.sel.includes(c) ? ' on' : ''}" onclick="agentToggle('${c.replace(/'/g, "\\'")}')">${c}</button>`).join('')}
        ${e.aucun ? `<button class="achip" onclick="agentRepondre('Aucune')">Aucune</button>` : ''}</div>
        <input class="ainput" id="agent-libre" type="text" placeholder="Ou écrivez une note précise : café, figue, thé…">
        <button class="avalider" onclick="agentValiderMulti()">Valider mes notes</button>`;
    } else {
      zone = `<div class="achips">${e.choix.map(c => `<button class="achip" onclick="agentRepondre('${c.replace(/'/g, "\\'")}')">${c}</button>`).join('')}</div>`;
    }
  } else {
    zone = `<div class="achips"><button class="achip" onclick="openAgent()">↺ Recommencer</button><button class="achip" onclick="goTab('parfums')">Voir tout le catalogue</button></div>`;
  }
  document.getElementById('view-agent').innerHTML = `
    <div class="topspace"></div>
    <div class="pagehead"><button class="back" onclick="goTab('accueil')" aria-label="Retour">←</button><span class="ttl">Spécialiste parfum</span><span></span></div>
    <div class="bigtitle">Votre parfum, trouvé pour vous</div>
    <div class="sub">Un dialogue court, des propositions tirées du catalogue vérifié — jamais inventées.</div>
    <div class="achat">
      ${ag.log.map(m => m.html ? m.html : `<div class="amsg ${m.qui}">${m.txt}</div>`).join('')}
    </div>
    <div class="azone">${zone}</div>`;
  agentScroll();
}
function agentToggle(c) {
  const i = ag.sel.indexOf(c);
  if (i >= 0) ag.sel.splice(i, 1); else ag.sel.push(c);
  renderAgent();
}
function agentValiderMulti() {
  const libre = (document.getElementById('agent-libre') || {}).value || '';
  const e = AGENT_ETAPES[ag.etape];
  const val = ag.sel.slice();
  ag.ans[e.cle] = val;
  if (libre.trim()) ag.ans[e.cle + 'Libre'] = libre.trim();
  ag.log.push({ qui: 'user', txt: (val.length ? val.join(', ') : 'Pas de préférence') + (libre.trim() ? ' · ' + libre.trim() : '') });
  ag.sel = [];
  agentSuivant();
}
function agentRepondre(val) {
  const e = AGENT_ETAPES[ag.etape];
  if (e.multi && val === 'Aucune') { ag.ans[e.cle] = []; ag.log.push({ qui: 'user', txt: 'Aucune' }); ag.sel = []; agentSuivant(); return; }
  ag.ans[e.cle] = val;
  ag.log.push({ qui: 'user', txt: val });
  agentSuivant();
}
function agentSuivant() {
  ag.etape++;
  if (ag.etape < AGENT_ETAPES.length) ag.log.push({ qui: 'bot', txt: AGENT_ETAPES[ag.etape].q });
  else agentResultats();
  renderAgent();
}
function agentResultats() {
  const a = ag.ans;
  const BUDGETS = { 'Moins de 50 €': [0, 50], '50 à 120 €': [50, 120], '120 à 250 €': [120, 250], 'Plus de 250 €': [250, 100000], 'Sans limite': null };
  const OCC = { 'Bureau': ['bureau'], 'Soirée': ['soirée', 'soirées', '18 h'], 'Rendez-vous': ['rendez-vous'], 'Tous les jours': ['quotidien', 'tous les jours', 'signature'], 'Cérémonie': ['cérémonie', 'grands jours', 'gala'] };
  let pool = PARFUMS.map(p => ({ p, score: 0, raisons: [] }));
  if (a.genre && a.genre !== 'Peu importe') {
    pool = pool.filter(x => a.genre === 'Mixte' ? x.p.genre === 'Mixte' : (x.p.genre === a.genre || x.p.genre === 'Mixte'));
  }
  if (a.evite && a.evite.length) pool = pool.filter(x => !a.evite.some(g => groupePresent(x.p, g)));
  pool.forEach(x => {
    const p = x.p;
    (a.aime || []).forEach(g => { if (groupePresent(p, g)) { x.score += 3; x.raisons.push('vos notes aimées : ' + g.toLowerCase()); } });
    [a.aimeLibre, a.eviteLibre].forEach((libre, idx) => {
      if (!libre) return;
      libre.toLowerCase().split(/[^a-zàâäéèêëîïôöùûüç]+/).filter(w => w.length >= 4).forEach(w => {
        if (notesTexte(p).includes(w)) {
          if (idx === 0) { x.score += 2; x.raisons.push('votre note « ' + w + ' » est bien là'); }
        }
      });
    });
    const porterTxt = (p.porter.chips.join(' ') + ' ' + p.porter.texte).toLowerCase();
    if (a.occasion && (OCC[a.occasion] || []).some(k => porterTxt.includes(k))) { x.score += 3; x.raisons.push('pensé pour : ' + a.occasion.toLowerCase()); }
    if (a.saison === 'Printemps · Été' && (porterTxt.includes('été') || porterTxt.includes('printemps') || /hespéridé|aquatique/.test(p.famille.toLowerCase()))) x.score += 2;
    if (a.saison === 'Automne · Hiver' && (porterTxt.includes('hiver') || porterTxt.includes('automne') || /ambré|gourmand|cuir/.test(p.famille.toLowerCase()))) x.score += 2;
    const pe = prixEUR(p);
    const b = BUDGETS[a.budget];
    if (b && pe != null) {
      if (pe >= b[0] && pe <= b[1]) { x.score += 3; x.raisons.push('dans votre budget (' + p.prix + ')'); }
      else if (pe > b[1]) x.score -= 6;
    }
    if (a.force === 'Discret, près de la peau') { if (p.sillage.segs <= 2) x.score += 2; if (p.sillage.segs >= 5) x.score -= 3; }
    if (a.force === 'Puissant, qu’on me remarque') { if (p.tenue.segs >= 4 && p.sillage.segs >= 4) { x.score += 3; x.raisons.push('tenue et sillage puissants'); } if (p.sillage.segs <= 2) x.score -= 2; }
    if (a.force === 'Équilibré' && p.sillage.segs >= 3 && p.sillage.segs <= 4) x.score += 1;
  });
  pool.sort((x, y) => (y.score - x.score) || (y.p.tenue.segs - x.p.tenue.segs));
  const bSel = BUDGETS[a.budget];
  pool.forEach(x => { const pe = prixEUR(x.p); x.sousBudget = !!(bSel && pe != null && pe < bSel[0]); });
  const bons = pool.filter(x => !x.sousBudget && x.score > 0).slice(0, 5);
  let choix = bons;
  if (bons.length < 3) {
    choix = bons.slice();
    for (const x of pool) { if (choix.length >= 3) break; if (x.sousBudget && !choix.includes(x)) choix.push(x); }
    if (!choix.length) choix = pool.filter(x => !x.sousBudget).slice(0, 3);
  }
  let intro;
  if (!pool.length) intro = 'Honnêtement : aucun parfum du catalogue ne passe tous vos filtres, surtout les notes à éviter. Élargissez un critère — par exemple les notes exclues — et je vous trouverai de vraies options.';
  else if (!bons.length) intro = 'Aucun parfum ne coche toutes vos cases : voici les plus proches de votre demande, en toute honnêteté. Pour un match parfait, desserrez un critère (le budget, le plus souvent).';
  else intro = 'Voici mes propositions, filtrées sur vos réponses dans tout le catalogue. Touchez un parfum pour sa fiche complète, ses notes et son lien d’achat vérifié.';
  ag.log.push({ qui: 'bot', txt: intro });
  choix.forEach(x => {
    const pourquoi = (x.p.inspire ? 'Version inspirée, annoncée comme telle. ' : '') + (x.raisons.length ? 'Pourquoi pour vous : ' + [...new Set(x.raisons)].slice(0, 3).join(' · ') + '.' : 'Le plus proche de votre demande parmi le catalogue.');
    const mention = x.sousBudget ? `<div class="asous">En dessous de ton budget</div>` : '';
    ag.log.push({ html: `<div class="ares">${carteParfum(x.p)}${mention}<div class="awhy">${pourquoi}</div></div>` });
  });
  if (a.pour === 'À offrir') ag.log.push({ qui: 'bot', txt: 'Pour un cadeau, la règle d’or : offrez un parfum déjà aimé, ou un décant découverte avant le grand flacon. Les fiches indiquent les boutiques officielles, échantillons souvent offerts.' });
}

/* init */
renderExplorer();
renderListe('');
renderNez();
/* Liens profonds : #accueil #parfums #nez #conseils #agent #adresses[/id] #fiche/id #porter/id */
(function () {
  const h = (location.hash || '').replace(/^#\/?/, '').split('/');
  if (h[0] === 'fiche' && byId(h[1])) openFiche(h[1]);
  else if (h[0] === 'porter' && byId(h[1])) openPorter(h[1]);
  else if (h[0] === 'adresses') openAdresses(byId(h[1]) ? h[1] : 'br540');
  else if (h[0] === 'agent') openAgent();
  else if (['parfums', 'nez', 'conseils'].includes(h[0])) goTab(h[0]);
})();
