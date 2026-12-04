/* =====================================================================
   PROGRAMME INSTAGRAM SUR 4 MOIS (7 décembre 2026 → 4 avril 2027)
   ---------------------------------------------------------------------
   Rythme : lundi = carrousel · mercredi = réel · vendredi = publication
            (carrousel avec page d'accueil) · dimanche = photo
   Chaque contenu a sa légende. Les textes des massages, des prix et des
   avis sont lus directement dans mes-contenus/ par generer.js.
   Pour régénérer : node reseaux-sociaux/generer.js
   ===================================================================== */

const DEBUT = '2026-12-07'; // lundi de la semaine 1

const HEURES = { carrousel: '18h30', reel: '12h30', publication: '18h30', photo: '10h00' };
const DECALAGE = { carrousel: 0, reel: 2, publication: 4, photo: 6 };

/* Fin de légende commune */
const RESA = '📅 Réservez en ligne sur massage-sushumna.com (lien en bio), ou au 07 50 46 01 10 (téléphone ou WhatsApp).';
const CADEAU = '🎁 Commandez votre carte cadeau au 07 50 46 01 10 (téléphone ou WhatsApp), ou avec le formulaire du site.';
const LIEU = '📍 Studio Sushumna, 4 cours Victor Hugo, Orléans';
const TAGS = {
  base: '#massageorleans #massagebienetre #orleans #sushumna #bienetre #detente #prendresoindesoi',
  noel: '#massageorleans #cartecadeau #cadeaunoel #noel #ideecadeau #orleans #sushumna #bienetre',
  valentin: '#massageorleans #saintvalentin #cartecadeau #ideecadeau #orleans #sushumna #bienetre',
  paques: '#massageorleans #paques #cartecadeau #ideecadeau #orleans #sushumna #bienetre',
};

/* ---------- Les 17 semaines ---------- */
const SEMAINES = [
  /* ===== S01 · 7 → 13 décembre : offrir pour Noël ===== */
  {
    theme: 'Offrir un massage pour Noël',
    carrousel: {
      slug: 'offrir-un-massage-pour-noel', deco: 'noel',
      couverture: { sur: 'Noël · Cartes cadeaux', titre: 'Offrir un <em>massage</em> pour Noël', badge: 'Mode d’emploi' },
      slides: [
        { titre: 'Comment ça marche ?', points: [
          'Vous choisissez un massage précis, ou vous laissez la personne choisir.',
          'Vous me contactez par téléphone, WhatsApp ou avec le formulaire du site.',
          'Je prépare la carte avec vous.',
          'Vous l’offrez : la personne me contacte pour choisir son créneau.',
        ] },
        { titre: 'Combien ça coûte ?', prix: true },
        { titre: 'Bon à savoir', points: [
          'La date de validité est écrite sur la carte.',
          'Le règlement se fait uniquement en espèces.',
          'Un massage bien-être est un moment de détente : ce n’est pas un acte médical.',
        ] },
      ],
      legende: `🎄 Vous cherchez un cadeau qui fait vraiment plaisir ?\n\nOffrez un moment de détente avec une carte cadeau massage. Vous choisissez un massage, ou vous laissez la personne choisir : je prépare la carte avec vous.\n\n👉 Glissez pour tout savoir : prix, fonctionnement, bon à savoir.`,
      fin: 'cadeau', tags: 'noel',
    },
    reel: {
      slug: 'offrir-une-carte-cadeau', deco: 'noel', photo: 'photos/ambiance-1.jpg',
      couverture: { sur: 'Idée cadeau', titre: 'Un massage sous le sapin' },
      duree: '15 à 20 secondes', son: 'Une musique douce de Noël de la bibliothèque Instagram.',
      plans: [
        ['0 – 3 s', 'Gros plan sur une carte cadeau vierge posée sur la table du cabinet.', 'Une idée cadeau pour Noël ?'],
        ['3 – 6 s', 'Votre main écrit un prénom sur la ligne « Pour : ».', 'Un massage bien-être 🎁'],
        ['6 – 9 s', 'La carte glisse dans l’enveloppe bordeaux.', 'De 70 € à 130 €'],
        ['9 – 13 s', 'L’enveloppe est posée près d’un sapin ou d’une guirlande.', 'La personne choisit son créneau'],
        ['13 – 17 s', 'Plan large et lent du cabinet, lumière tamisée.', 'Commandez au 07 50 46 01 10'],
      ],
      legende: `🎁 Et si vous offriez une vraie pause pour Noël ?\n\nLa carte cadeau massage : vous choisissez la durée (1h, 1h30 ou 2h), je prépare la carte avec vous, et la personne choisit son créneau.`,
      fin: 'cadeau', tags: 'noel',
    },
    publication: {
      slug: 'carte-cadeau-noel', deco: 'noel',
      couverture: { sur: 'Noël', titre: 'Offrez une <em>carte cadeau</em>', badge: 'À partir de 70 €' },
      visuel: { type: 'carteCadeau', sur: 'Noël · Orléans', sous: 'Offrez un moment de détente pour Noël', cta: 'À glisser sous le sapin' },
      legende: `🎄 CARTE CADEAU : offrez un moment de détente pour Noël\n\nTous les massages sont au même prix, seule la durée change :\n🤍 1h : 70 €\n🤍 1h30 : 100 €\n🤍 2h : 130 €\n\nVous pouvez choisir un massage précis, ou laisser la personne choisir.`,
      fin: 'cadeau', tags: 'noel',
    },
    photo: {
      slug: 'le-cabinet-vous-attend', photo: 'photos/ambiance-1.jpg', position: 'center 60%',
      legende: `✨ Le cabinet est prêt à vous accueillir.\n\nLumière douce, linge frais, musique calme : ici, on prend le temps. Avant les fêtes, offrez-vous une vraie parenthèse.`,
      tags: 'base',
    },
  },

  /* ===== S02 · 14 → 20 décembre : fin du jeu concours ===== */
  {
    theme: 'Fin du jeu concours de Noël',
    carrousel: {
      slug: 'jeu-concours-derniere-chance', deco: 'noel',
      couverture: { sur: 'Jeu concours · Noël', titre: 'Dernière <em>chance</em> !', badge: 'Fin le 15 décembre' },
      slides: [
        { titre: 'Comment participer ?', etapes: [
          ['Prenez un massage', 'Réservez un rendez-vous avant le 15 décembre.'],
          ['Pendant votre rendez-vous', 'Mettez votre nom dans la boîte, dans le cabinet.'],
          ['Le tirage au sort', 'À la fin du jeu, un nom est tiré au sort.'],
        ] },
        { titre: 'À gagner', points: [
          'Une carte cadeau pour Noël, à offrir… ou à garder pour vous.',
          'Une seule condition : prendre un massage.',
        ] },
      ],
      legende: `⏳ DERNIÈRE CHANCE ! Le jeu concours de Noël se termine demain, le 15 décembre.\n\nPrenez un massage, mettez votre nom dans la boîte pendant votre rendez-vous… et tentez de gagner une carte cadeau pour Noël 🎁`,
      fin: 'resa', tags: 'noel',
    },
    reel: {
      slug: 'le-tirage-au-sort', deco: 'noel', photo: 'photos/accueil.jpg',
      couverture: { sur: 'Jeu concours', titre: 'Le tirage au sort' },
      duree: '15 secondes', son: 'Une musique joyeuse de la bibliothèque Instagram (roulement de tambour au moment du tirage).',
      plans: [
        ['0 – 3 s', 'La boîte pleine de noms, posée dans le cabinet.', 'Jeu concours de Noël 🎄'],
        ['3 – 6 s', 'Vos mains mélangent les papiers.', 'Merci pour vos participations !'],
        ['6 – 10 s', 'Vous tirez un papier, sans montrer le nom en entier.', 'Le gagnant est…'],
        ['10 – 15 s', 'Vous souriez face caméra.', 'Il sera contacté aujourd’hui 🎁'],
      ],
      a_faire: 'À publier le jour réel du tirage. Montrez le nom seulement avec l’accord du gagnant.',
      legende: `🎉 Le tirage au sort du jeu concours de Noël a eu lieu !\n\nMerci à toutes et à tous pour vos participations. Le gagnant sera contacté aujourd’hui 🤍`,
      fin: 'resa', tags: 'noel',
    },
    publication: {
      slug: 'le-gagnant-du-jeu-concours', deco: 'noel',
      couverture: { sur: 'Jeu concours · Noël', titre: 'Le <em>gagnant</em> est…', badge: 'Résultat du tirage' },
      visuel: { type: 'annonce', sur: 'Jeu concours · Noël', titre: 'Félicitations !', texte: 'Le tirage au sort a eu lieu : bravo à notre gagnant(e), qui remporte une carte cadeau pour Noël.', bas: 'Merci à toutes et à tous pour vos participations 🤍' },
      a_faire: 'Ajoutez le prénom du gagnant dans la légende (avec son accord). Adaptez la date si le tirage est fait un autre jour.',
      legende: `🎉 Félicitations à [prénom du gagnant], qui remporte une carte cadeau pour Noël !\n\nMerci à toutes et à tous pour vos participations : vous avez été nombreux à jouer le jeu. Rendez-vous très vite pour de nouvelles surprises ✨`,
      fin: 'resa', tags: 'noel',
    },
    photo: {
      slug: 'derriere-sushumna', photo: 'photos/portrait.jpg', position: 'center 30%',
      legende: `👋 Derrière Sushumna, il y a moi : Maxence.\n\nMon but est simple : adapter chaque massage à la personne que j’accueille, à son corps et à son état du moment, pour qu’elle reparte apaisée et détendue.`,
      tags: 'base',
    },
  },

  /* ===== S03 · 21 → 27 décembre : Noël ===== */
  {
    theme: 'Noël',
    carrousel: {
      slug: 'les-fetes-sans-stress', deco: 'noel',
      couverture: { sur: 'Bien-être · Fêtes', titre: 'Les fêtes <em>sans stress</em>', badge: '5 petits gestes' },
      slides: [
        { titre: '5 petits gestes', points: [
          'Gardez des moments rien qu’à vous dans l’agenda.',
          'Respirez lentement quelques minutes quand tout s’accélère.',
          'Sortez marcher au grand air, même 15 minutes.',
          'Buvez de l’eau entre deux repas de fête.',
          'Offrez-vous (ou offrez) une vraie pause : un massage.',
        ] },
        { titre: 'Ma pause préférée', points: [
          'Le massage relaxant : doux et enveloppant, avec des gestes lents et fluides.',
          'Idéal dans une période de stress ou de fatigue.',
          'De 1h à 2h, selon le temps que vous vous accordez.',
        ] },
      ],
      legende: `🎄 Les fêtes, c’est beau… et parfois épuisant !\n\nVoici 5 petits gestes pour les vivre plus sereinement. Lequel allez-vous essayer cette semaine ? 👇`,
      fin: 'resa', tags: 'noel',
    },
    reel: {
      slug: 'cadeau-de-derniere-minute', deco: 'noel', photo: 'graphisme/assets/photos-carrousels/photo-5.jpg',
      couverture: { sur: 'Dernière minute', titre: 'Pas encore de cadeau ?' },
      duree: '12 à 15 secondes', son: 'Une musique de Noël rythmée de la bibliothèque Instagram.',
      plans: [
        ['0 – 3 s', 'Gros plan sur une horloge ou une montre.', 'Pas encore de cadeau ? 😅'],
        ['3 – 6 s', 'Votre téléphone : un message WhatsApp arrive.', 'La carte cadeau massage'],
        ['6 – 10 s', 'Vous remplissez la carte cadeau.', 'Je la prépare avec vous'],
        ['10 – 14 s', 'La carte entre dans l’enveloppe bordeaux.', 'Appelez-moi : 07 50 46 01 10'],
      ],
      legende: `😅 Il vous manque encore un cadeau ?\n\nLa carte cadeau massage se prépare vite : contactez-moi, je la prépare avec vous et vous l’offrez dès que vous la récupérez.`,
      a_faire: 'Précisez dans la légende jusqu’à quand on peut récupérer une carte avant Noël.',
      fin: 'cadeau', tags: 'noel',
    },
    publication: {
      slug: 'joyeux-noel', deco: 'noel',
      couverture: { sur: '25 décembre', titre: 'Joyeux <em>Noël</em>', badge: 'Le bonheur est en vous' },
      visuel: { type: 'annonce', sur: 'Sushumna vous souhaite', titre: 'Joyeux Noël', texte: 'Que ces fêtes vous apportent douceur, repos et beaux moments avec ceux que vous aimez.', bas: 'Le bonheur est en vous' },
      legende: `🎄 Joyeux Noël à toutes et à tous !\n\nMerci pour votre confiance cette année. Que ces fêtes vous apportent douceur, repos et beaux moments avec ceux que vous aimez 🤍`,
      fin: 'aucune', tags: 'noel',
    },
    photo: {
      slug: 'entre-deux-fetes', photo: 'graphisme/assets/photos-carrousels/photo-8.jpg', position: 'center 40%',
      legende: `😌 Entre deux repas de fête, une vraie pause.\n\nUn massage, c’est un moment où l’on ne pense à rien d’autre : juste respirer, relâcher, se retrouver.`,
      a_faire: 'Une personne est reconnaissable sur la photo : vérifiez que vous avez son accord.',
      tags: 'base',
    },
  },

  /* ===== S04 · 28 décembre → 3 janvier : nouvelle année ===== */
  {
    theme: 'Nouvelle année',
    carrousel: {
      slug: 'resolutions-bien-etre-2027', deco: 'base',
      couverture: { sur: 'Nouvelle année', titre: '4 résolutions <em>bien-être</em>', badge: 'Pour 2027' },
      slides: [
        { titre: '4 résolutions faciles', points: [
          'Prendre du temps pour soi chaque semaine.',
          'Préserver son sommeil : éteindre les écrans un peu plus tôt.',
          'Bouger un peu chaque jour.',
          'S’offrir un massage régulièrement.',
        ] },
        { titre: 'À quel rythme ?', points: [
          'Bien-être, détente : 1 fois par mois.',
          'Stress ou tensions chroniques : toutes les 2 à 3 semaines.',
          'Sportifs : avant ou après les efforts, ou 1 fois par semaine en période intense.',
        ] },
        { titre: 'Pour tenir le rythme', points: [
          'Les formules 4 massages : 4 séances à utiliser sur 2 mois.',
          '4 massages d’1h : 200 €, soit 50 € le massage.',
          '4 massages de 2h : 400 €, soit 100 € le massage.',
        ] },
      ],
      legende: `✨ Et si 2027 était l’année où vous prenez vraiment soin de vous ?\n\n4 résolutions simples, et le bon rythme pour vos massages. Laquelle choisissez-vous ? 👇`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'mon-annee-2026-en-images', deco: 'base', photo: 'photos/massage-relaxant.jpg',
      couverture: { sur: 'Merci', titre: 'Mon année 2026 en images' },
      duree: '20 à 25 secondes', son: 'Une musique douce et émouvante de la bibliothèque Instagram.',
      plans: [
        ['0 – 3 s', 'Ouverture de la porte du cabinet.', '2026 au cabinet Sushumna'],
        ['3 – 15 s', '8 à 10 courts extraits de l’année : gestes de massage, détails (huiles, serviettes, bol tibétain), cabinet, vous au travail. 1 seconde chacun environ.', '(pas de texte, ou les mois qui défilent)'],
        ['15 – 20 s', 'Vous face caméra, souriant.', 'Merci pour votre confiance 🤍'],
        ['20 – 23 s', 'Plan sur le logo ou la table prête.', 'Rendez-vous en 2027'],
      ],
      legende: `🤍 2026 au cabinet, en quelques images.\n\nMerci à chacune et chacun d’entre vous pour votre confiance cette année. J’ai hâte de vous retrouver en 2027 !`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'bonne-annee-2027', deco: 'base',
      couverture: { sur: '1er janvier', titre: 'Bonne année <em>2027</em>', badge: 'Le bonheur est en vous' },
      visuel: { type: 'annonce', sur: 'Sushumna vous souhaite une', titre: 'Bonne année 2027', texte: 'Que cette nouvelle année vous apporte sérénité, énergie et de vrais moments pour vous.', bas: 'Le bonheur est en vous' },
      legende: `✨ Bonne année 2027 !\n\nQue cette nouvelle année vous apporte sérénité, énergie et de vrais moments pour vous. Au plaisir de vous accueillir très vite au cabinet 🤍`,
      fin: 'aucune', tags: 'base',
    },
    photo: {
      slug: 'nouvelle-annee-nouvelle-routine', photo: 'graphisme/assets/photos-carrousels/photo-3.jpg', position: 'center',
      legende: `🌿 Nouvelle année, nouvelle routine ?\n\nPrendre soin de son corps, ce n’est pas un luxe : c’est une habitude. Et elle commence par un premier rendez-vous.`,
      tags: 'base',
    },
  },

  /* ===== S05 · 4 → 10 janvier : formules ===== */
  {
    theme: 'Les formules 4 massages',
    carrousel: {
      slug: 'formules-4-massages', deco: 'base',
      couverture: { sur: 'Nos formules', titre: 'Formules <em>4 massages</em>', badge: 'Jusqu’à 120 € d’économie' },
      slides: [
        { titre: 'Deux formules', points: [
          '4 massages d’1h : 200 €, soit 50 € le massage, au lieu de 280 €.',
          '4 massages de 2h : 400 €, soit 100 € le massage, au lieu de 520 €.',
        ] },
        { titre: 'Comment ça marche ?', points: [
          '4 séances à utiliser sur 2 mois.',
          'Les 4 rendez-vous sont pris ensemble.',
        ] },
        { titre: 'Le règlement', points: [
          'En espèces, en une fois, au premier massage.',
          'Formule 4 massages de 2h : possible en deux fois, 200 € au premier massage et 200 € au deuxième.',
        ] },
      ],
      legende: `💛 Envie de prendre soin de vous plus souvent ?\n\nLes formules 4 massages, c’est jusqu’à 120 € d’économie. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'visite-du-cabinet', deco: 'base', photo: 'photos/ambiance-1.jpg',
      couverture: { sur: 'Visite', titre: 'Bienvenue au cabinet' },
      duree: '15 à 20 secondes', son: 'Une musique calme, ou le son réel du cabinet.',
      plans: [
        ['0 – 3 s', 'La porte d’entrée, depuis la rue ou le palier.', 'Bienvenue au Studio Sushumna'],
        ['3 – 7 s', 'Vous entrez : panoramique lent sur la salle et le miroir.', '4 cours Victor Hugo, Orléans'],
        ['7 – 11 s', 'Gros plan sur la table et le linge.', 'Un lieu calme, rien que pour vous'],
        ['11 – 15 s', 'Huiles, serviettes, lumière tamisée.', 'Sur rendez-vous'],
        ['15 – 18 s', 'Vous accueillez la caméra avec un sourire.', 'À très vite 🤍'],
      ],
      legende: `🏡 Petite visite du cabinet !\n\nUn lieu calme et chaleureux, au cœur d’Orléans, pour vous détendre en toute sérénité.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'formules-4-massages', deco: 'base',
      couverture: { sur: 'Nos formules', titre: 'Formules <em>4 massages</em>', badge: 'Jusqu’à 120 € d’économie' },
      visuel: { type: 'formules' },
      legende: `💛 FORMULES 4 MASSAGES\n\n✨ 4 massages d’1h : 200 € (soit 50 € le massage, 80 € d’économie)\n✨ 4 massages de 2h : 400 € (soit 100 € le massage, 120 € d’économie)\n\n4 séances à utiliser sur 2 mois, les 4 rendez-vous sont pris ensemble.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'massage-relaxant', photo: 'photos/massage-relaxant.jpg', position: 'center 35%',
      legende: `🤍 Des gestes lents, une pression douce, une respiration qui ralentit.\n\nC’est ça, le massage relaxant.`,
      a_faire: 'Une personne est reconnaissable sur la photo : vérifiez que vous avez son accord.',
      tags: 'base',
    },
  },

  /* ===== S06 · 11 → 17 janvier : premier massage ===== */
  {
    theme: 'Votre premier massage',
    carrousel: {
      slug: 'votre-premier-massage', deco: 'base',
      couverture: { sur: 'Premier rendez-vous', titre: 'Votre <em>premier massage</em>', badge: 'Étape par étape' },
      slides: [
        { titre: 'Avant', points: [
          'Arrivez 5 minutes avant l’heure du rendez-vous.',
          'Nous échangeons quelques minutes : vos envies, vos zones de tension, votre état de santé.',
        ] },
        { titre: 'Pendant', points: [
          'Vous vous installez tranquillement, recouvert(e) d’une serviette.',
          'Seule la zone massée est découverte.',
          'Pression, température, position : dites-moi tout, à tout moment.',
        ] },
        { titre: 'Après', points: [
          'Relevez-vous doucement.',
          'Buvez un verre d’eau.',
          'Pour une première fois, le massage relaxant ou le massage sur mesure sont parfaits.',
        ] },
      ],
      legende: `🙋 Jamais reçu de massage ? Pas de panique !\n\nJe vous explique tout au fur et à mesure, et le massage s’adapte à vous. Voici comment se passe votre premier rendez-vous 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'un-rendez-vous-en-20-secondes', deco: 'base', photo: 'photos/accueil.jpg',
      couverture: { sur: 'Premier massage', titre: 'Un rendez-vous en 20 secondes' },
      duree: '20 secondes', son: 'Une musique douce de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'Vous ouvrez la porte et accueillez la personne (de dos ou floutée).', '1. Je vous accueille'],
        ['4 – 8 s', 'Échange assis : vous écoutez, vous notez sur la fiche.', '2. On échange sur vos envies'],
        ['8 – 12 s', 'La table prête, la serviette pliée.', '3. Vous vous installez'],
        ['12 – 17 s', 'Premiers gestes de massage, en gros plan.', '4. Le massage commence'],
        ['17 – 20 s', 'Un verre d’eau posé sur la table.', '5. Et vous repartez détendu(e)'],
      ],
      legende: `⏱️ Un rendez-vous au cabinet, en 20 secondes.\n\nAccueil, échange, installation, massage… et un verre d’eau pour finir en douceur.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'mes-tarifs', deco: 'base',
      couverture: { sur: 'Tarifs', titre: 'Mes <em>tarifs</em>', badge: 'À partir de 70 €' },
      visuel: { type: 'tarifs' },
      legende: `💶 MES TARIFS\n\n🤍 1h : 70 €\n🤍 1h30 : 100 €\n🤍 2h : 130 €\n🤍 Massage réconfort (1h10) : 90 €\n\nEt les formules 4 massages : jusqu’à 120 € d’économie.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'a-votre-ecoute', photo: 'photos/ambiance-3.jpg', position: 'center 40%',
      legende: `🤲 Chaque massage commence par une écoute.\n\nVos envies, vos tensions, votre état du jour : je m’adapte à vous, jamais l’inverse.`,
      tags: 'base',
    },
  },

  /* ===== S07 · 18 → 24 janvier : Blue Monday ===== */
  {
    theme: 'Ralentir (Blue Monday)',
    carrousel: {
      slug: 'et-si-on-ralentissait', deco: 'base',
      couverture: { sur: 'Blue Monday', titre: 'Et si on <em>ralentissait</em> ?', badge: '5 idées douces' },
      slides: [
        { titre: '5 idées douces', points: [
          'Commencez la journée sans écran, juste quelques minutes.',
          'Faites une vraie pause déjeuner, assis(e), sans téléphone.',
          'Sortez prendre la lumière du jour.',
          'Appelez quelqu’un qui vous fait du bien.',
          'Réservez un moment rien que pour vous.',
        ] },
        { titre: 'Mes conseils', points: [
          'Le massage relaxant : des gestes lents et fluides, pour relâcher et apaiser.',
          'Le massage au bol tibétain : se laisser porter par les vibrations du son.',
        ] },
      ],
      legende: `💙 On dit que le troisième lundi de janvier est le plus déprimant de l’année…\n\nAlors on ralentit ! 5 idées douces pour faire du bien à votre corps et à votre esprit 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: '15-secondes-de-calme', deco: 'base', photo: 'graphisme/assets/photos-carrousels/photo-4.jpg',
      couverture: { sur: 'Massage relaxant', titre: '15 secondes de calme' },
      duree: '15 secondes', son: 'Une musique très douce, ou le son de la respiration et du bol.',
      plans: [
        ['0 – 4 s', 'Ralenti : l’huile coule dans la paume de votre main.', 'Respirez…'],
        ['4 – 9 s', 'Ralenti : gestes longs et enveloppants sur le dos.', 'Relâchez…'],
        ['9 – 15 s', 'Plan fixe sur les mains qui s’éloignent lentement.', 'Massage relaxant · Orléans'],
      ],
      legende: `😌 Prenez 15 secondes pour vous.\n\nLe massage relaxant : doux et enveloppant, avec des gestes lents et fluides, pour relâcher les tensions et laisser l’esprit ralentir.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'le-massage-relaxant', deco: 'base',
      couverture: { sur: 'Massage', titre: 'Le massage <em>relaxant</em>', badge: 'Relâche et apaise' },
      visuel: { type: 'massage', nom: 'Massage relaxant' },
      legende: `🤍 LE MASSAGE RELAXANT\n\nUn massage doux et enveloppant, avec des gestes lents et fluides. Idéal dans une période de stress ou de fatigue, et un très bon choix pour un tout premier massage.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'la-douceur-des-gestes', photo: 'graphisme/assets/photos-carrousels/photo-7.jpg', position: 'center',
      legende: `🌙 Lundi difficile ? Ce dimanche, on prépare la semaine en douceur.\n\nUn massage, c’est la meilleure façon de recharger les batteries.`,
      tags: 'base',
    },
  },

  /* ===== S08 · 25 → 31 janvier : sport ===== */
  {
    theme: 'Le massage sportif',
    carrousel: {
      slug: 'massage-sportif', deco: 'base', massage: 'Massage sportif',
      couverture: { sur: 'Massage', titre: 'Massage <em>sportif</em>', badge: 'Avant ou après l’effort' },
      legende: `💪 Vous faites du sport, ou vous avez un travail physique ?\n\nLe massage sportif est fait pour vous : plus tonique, plus appuyé, toujours réglé avec vous. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'massage-sportif', deco: 'base', photo: 'photos/massage-sportif.jpg',
      couverture: { sur: 'Massage sportif', titre: 'Avant ou après l’effort' },
      duree: '15 secondes', son: 'Une musique dynamique de la bibliothèque Instagram.',
      plans: [
        ['0 – 3 s', 'Chaussures de sport ou serviette de sport posées au sol.', 'Vous faites du sport ?'],
        ['3 – 9 s', 'Pétrissages profonds sur les mollets ou les épaules.', 'Massage sportif'],
        ['9 – 13 s', 'Étirements doux.', 'Des muscles plus souples'],
        ['13 – 15 s', 'Plan large du cabinet.', 'Avant ou après une compétition'],
      ],
      legende: `💪 Avant une compétition ou après un gros effort, offrez une vraie pause à vos muscles.\n\nGestes profonds, pétrissages et étirements doux : la pression est toujours réglée avec vous.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'avis-chahir', deco: 'base',
      couverture: { sur: 'Avis clients', titre: 'Ce que vous <em>en dites</em>', badge: '★★★★★' },
      visuel: { type: 'avis', nom: 'Chahir Z.' },
      legende: `⭐ Merci Chahir pour ce beau retour !\n\nLe massage sportif, idéal quand on fait de la musculation ou du sport régulièrement 💪`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'muscles-detendus', photo: 'photos/massage-sportif.jpg', position: 'center',
      legende: `💪 Des muscles qui travaillent ont besoin de souffler.\n\nMassage sportif : avant ou après l’effort.`,
      tags: 'base',
    },
  },

  /* ===== S09 · 1 → 7 février : avant la Saint-Valentin ===== */
  {
    theme: 'La Saint-Valentin approche',
    carrousel: {
      slug: 'faut-il-se-deshabiller', deco: 'base',
      couverture: { sur: 'Questions fréquentes', titre: 'Faut-il <em>se déshabiller</em> ?', badge: 'C’est vous qui décidez' },
      slides: [
        { titre: 'Massage à l’huile, sur table', points: [
          'Nu(e) ou en sous-vêtements, selon votre confort.',
          'Vous êtes recouvert(e) d’une serviette.',
          'Je ne découvre que la zone massée (dos, jambe, bras) : le reste reste couvert.',
        ] },
        { titre: 'Vous gardez la main', points: [
          'Vous pouvez demander à garder plus de vêtements.',
          'Vous pouvez signaler une zone que vous ne voulez pas voir massée.',
          'Votre choix est toujours respecté, sans discussion.',
        ] },
      ],
      legende: `🙈 C’est LA question qu’on n’ose pas toujours poser…\n\nLa réponse est simple : c’est vous qui décidez. Votre pudeur est toujours respectée 🤍`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'carte-cadeau-saint-valentin', deco: 'valentin', photo: 'graphisme/assets/photos-carrousels/photo-1.jpg',
      couverture: { sur: 'Saint-Valentin', titre: 'Un cadeau qui vient du cœur' },
      duree: '15 secondes', son: 'Une musique romantique et douce de la bibliothèque Instagram.',
      plans: [
        ['0 – 3 s', 'Une carte cadeau et un petit cœur (papier, bougie ou fleur) sur la table.', 'Saint-Valentin 💝'],
        ['3 – 7 s', 'Vous écrivez « Pour : » sur la carte.', 'Offrez un moment de douceur'],
        ['7 – 11 s', 'La carte entre dans l’enveloppe.', 'Un massage bien-être'],
        ['11 – 15 s', 'Plan large et tamisé du cabinet.', 'Commandez au 07 50 46 01 10'],
      ],
      legende: `💝 Pour la Saint-Valentin, offrez un moment de douceur.\n\nLa carte cadeau massage : vous choisissez la durée, je prépare la carte avec vous, et la personne choisit son créneau.`,
      fin: 'cadeau', tags: 'valentin',
    },
    publication: {
      slug: 'carte-cadeau-saint-valentin', deco: 'valentin',
      couverture: { sur: 'Saint-Valentin', titre: 'Offrez une <em>carte cadeau</em>', badge: 'Un cadeau qui vient du cœur' },
      visuel: { type: 'carteCadeau', sur: 'Saint-Valentin · Orléans', sous: 'Offrez un moment de douceur', cta: 'Un cadeau qui vient du cœur' },
      legende: `💝 SAINT-VALENTIN : offrez une carte cadeau massage\n\n🤍 1h : 70 €\n🤍 1h30 : 100 €\n🤍 2h : 130 €\n\nVous pouvez choisir un massage précis, ou laisser la personne choisir.`,
      fin: 'cadeau', tags: 'valentin',
    },
    photo: {
      slug: 'un-moment-de-douceur', photo: 'photos/massage-reconfort.jpg', position: 'center 40%',
      legende: `🫶 Un moment de douceur, rien que pour vous.\n\nParfois, on a juste besoin de se sentir enveloppé et accueilli.`,
      tags: 'base',
    },
  },

  /* ===== S10 · 8 → 14 février : Saint-Valentin ===== */
  {
    theme: 'Saint-Valentin',
    carrousel: {
      slug: 'massage-ayurvedique', deco: 'base', massage: 'Massage ayurvédique (indien)',
      couverture: { sur: 'Massage', titre: 'Massage <em>ayurvédique</em>', badge: 'Tonique et énergisant' },
      legende: `🌿 Envie d’un massage qui redonne de l’énergie ?\n\nLe massage ayurvédique, inspiré de la tradition indienne, alterne gestes enveloppants et mouvements dynamiques. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: '3-raisons-d-offrir-un-massage', deco: 'valentin', photo: 'graphisme/assets/photos-carrousels/photo-6.jpg',
      couverture: { sur: 'Saint-Valentin', titre: '3 raisons d’offrir un massage' },
      duree: '15 secondes', son: 'Une musique douce et romantique de la bibliothèque Instagram.',
      plans: [
        ['0 – 3 s', 'Une enveloppe posée sur la table du cabinet.', '3 raisons d’offrir un massage 💝'],
        ['3 – 7 s', 'Gestes de massage lents.', '1. Un vrai moment pour soi'],
        ['7 – 11 s', 'La carte cadeau en gros plan.', '2. Tous les massages au même prix'],
        ['11 – 15 s', 'Un téléphone qui affiche le site ou WhatsApp.', '3. La personne choisit son créneau'],
      ],
      legende: `💝 3 raisons d’offrir un massage pour la Saint-Valentin :\n\n1. C’est un vrai moment pour soi.\n2. Tous les massages sont au même prix : seule la durée change.\n3. La personne choisit son créneau.`,
      fin: 'cadeau', tags: 'valentin',
    },
    publication: {
      slug: 'avis-jerome', deco: 'base',
      couverture: { sur: 'Avis clients', titre: 'Ce que vous <em>en dites</em>', badge: '★★★★★' },
      visuel: { type: 'avis', nom: 'Jérôme B.' },
      legende: `⭐ Merci Jérôme pour ce retour !\n\nUn massage relaxant adapté à vos attentes : c’est exactement ce que je cherche à offrir à chacun.\n\n💝 Et pour la Saint-Valentin, pensez à la carte cadeau !`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'bonne-saint-valentin', photo: 'graphisme/assets/photos-carrousels/photo-5.jpg', position: 'center 40%',
      legende: `💝 Bonne Saint-Valentin !\n\nAujourd’hui, on n’oublie pas la personne la plus importante : vous.`,
      tags: 'valentin',
    },
  },

  /* ===== S11 · 15 → 21 février : Chong Mai ===== */
  {
    theme: 'Le massage Chong Mai',
    carrousel: {
      slug: 'massage-chong-mai', deco: 'base', massage: 'Massage Chong Mai (chinois)',
      couverture: { sur: 'Massage', titre: 'Massage <em>Chong Mai</em>', badge: 'Retrouver son axe' },
      legende: `☯️ Une période de changement ou de doute ?\n\nLe massage Chong Mai, issu de la tradition chinoise, suit l’axe central du corps. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'massage-chong-mai', deco: 'base', photo: 'photos/massage-chong-mai.jpg',
      couverture: { sur: 'Massage Chong Mai', titre: 'Retrouver son axe' },
      duree: '15 secondes', son: 'Une musique zen de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'Plan lent sur la personne allongée, détendue.', 'Massage Chong Mai'],
        ['4 – 10 s', 'Pressions et gestes lents le long de l’axe central.', 'Issu de la tradition chinoise'],
        ['10 – 15 s', 'Étirements doux.', 'Pour retrouver son axe et son élan'],
      ],
      legende: `☯️ Le massage Chong Mai : pressions, étirements doux et gestes lents le long de l’axe central du corps.\n\nUn moment de bien-être pour se sentir plus centré et plus posé.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'parrainage', deco: 'base',
      couverture: { sur: 'Parrainage', titre: 'Parrainez <em>un proche</em>', badge: '20 € pour vous deux' },
      visuel: { type: 'image', fichier: 'graphisme/hors-generateur/livrables/parrainage-publication.jpg' },
      legende: `🎁 PARRAINAGE : 20 € offerts pour vous deux !\n\n✨ Pour votre filleul : 20 € de réduction sur son massage.\n✨ Pour vous, le parrain : 20 € de réduction sur votre prochain massage.\n\n⏳ Votre réduction est valable 2 mois, à partir du jour où votre filleul prend son massage.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'massage-chong-mai', photo: 'photos/massage-chong-mai.jpg', position: 'center 30%',
      legende: `☯️ Se sentir plus centré, retrouver de l’élan.\n\nMassage Chong Mai, au cabinet.`,
      a_faire: 'Une personne est reconnaissable sur la photo : vérifiez que vous avez son accord.',
      tags: 'base',
    },
  },

  /* ===== S12 · 22 → 28 février : bol tibétain ===== */
  {
    theme: 'Le massage au bol tibétain',
    carrousel: {
      slug: 'massage-au-bol-tibetain', deco: 'base', massage: 'Massage au bol tibétain',
      couverture: { sur: 'Massage', titre: 'Le <em>bol tibétain</em>', badge: 'Les vibrations du son' },
      legende: `🔔 Votre esprit tourne en boucle ?\n\nLe massage au bol tibétain associe le son et les vibrations des bols à des gestes doux. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'le-son-du-bol-tibetain', deco: 'base', photo: 'photos/massage-bol-tibetain.jpg',
      couverture: { sur: 'Montez le son 🔊', titre: 'Le son du bol tibétain' },
      duree: '15 à 20 secondes', son: 'Le son réel du bol, sans musique.',
      plans: [
        ['0 – 3 s', 'Gros plan sur le bol posé.', 'Montez le son 🔊'],
        ['3 – 10 s', 'Le bol est frappé doucement : on entend la vibration.', 'Massage au bol tibétain'],
        ['10 – 17 s', 'Le bol posé près de la personne allongée, détendue.', 'Se laisser porter par le son'],
      ],
      legende: `🔔 Montez le son…\n\nLe massage au bol tibétain : des bols chantants posés sur le corps ou autour de vous, et des gestes de massage doux.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'avis-francois', deco: 'base',
      couverture: { sur: 'Avis clients', titre: 'Ce que vous <em>en dites</em>', badge: '★★★★★' },
      visuel: { type: 'avis', nom: 'François D.' },
      legende: `⭐ Merci François !\n\nUne ambiance sereine, un vrai moment de déconnexion : c’est ce que je souhaite à chacun en passant la porte du cabinet.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'le-bol-tibetain', photo: 'photos/massage-bol-tibetain.jpg', position: 'center',
      legende: `🔔 Fermez les yeux, et laissez le son faire le reste.`,
      a_faire: 'Une personne est reconnaissable sur la photo : vérifiez que vous avez son accord.',
      tags: 'base',
    },
  },

  /* ===== S13 · 1 → 7 mars : réflexologie abdominale ===== */
  {
    theme: 'La réflexologie abdominale',
    carrousel: {
      slug: 'reflexologie-abdominale', deco: 'base', massage: 'Réflexologie abdominale',
      couverture: { sur: 'Bien-être', titre: 'Réflexologie <em>abdominale</em>', badge: 'Libérer les maux… et les mots' },
      legende: `🌙 Le stress se loge dans votre ventre ?\n\nLa réflexologie abdominale relie le corps, le mental et les émotions, par des gestes doux et précis. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'reflexologie-abdominale', deco: 'base', photo: 'photos/reflexologie-abdominale.jpg',
      couverture: { sur: 'Réflexologie abdominale', titre: 'Libérer les maux… et les mots' },
      duree: '15 secondes', son: 'Une musique très douce de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'La personne allongée, recouverte d’une serviette jusqu’à la taille.', 'Le ventre garde souvent le stress'],
        ['4 – 11 s', 'Gestes doux et précis sur l’abdomen, en gros plan.', 'Réflexologie abdominale'],
        ['11 – 15 s', 'Vos mains qui se posent, immobiles.', 'Libérer les maux… et les mots'],
      ],
      legende: `🌙 Le ventre est une zone où l’on garde souvent le stress et les émotions.\n\nLa réflexologie abdominale, par des gestes doux et précis, offre un espace pour déposer ce qui pèse.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'le-massage-sur-mesure', deco: 'base',
      couverture: { sur: 'Massage', titre: 'Le massage <em>sur mesure</em>', badge: 'Construit avec vous' },
      visuel: { type: 'massage', nom: 'Massage sur mesure' },
      legende: `✨ LE MASSAGE SUR MESURE\n\nVous hésitez entre plusieurs massages ? Nous échangeons d’abord, puis je compose un massage qui peut mêler toutes les techniques que je pratique.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'reflexologie-abdominale', photo: 'photos/reflexologie-abdominale.jpg', position: 'center 50%',
      legende: `🌙 Des gestes doux, précis, et un vrai temps pour soi.\n\nRéflexologie abdominale, au cabinet.`,
      tags: 'base',
    },
  },

  /* ===== S14 · 8 → 14 mars : santé et réservation ===== */
  {
    theme: 'Santé et réservation',
    carrousel: {
      slug: 'contre-indications', deco: 'base',
      couverture: { sur: 'Votre santé', titre: 'Y a-t-il des <em>contre\u2011indications</em> ?', badge: 'À lire avant de réserver' },
      slides: [
        { titre: 'Report ou avis médical préalable', points: [
          'Fièvre, infection, maladie contagieuse.',
          'Phlébite ou thrombose.',
          'Traitement anticoagulant.',
          'Fracture, entorse ou blessure récente.',
          'Cancer en cours de traitement (accord du médecin nécessaire).',
          'Problèmes cardiaques sévères ou hypertension non contrôlée.',
        ] },
        { titre: 'Précautions', points: [
          'Grossesse : massage possible avec l’avis du médecin, mais pas avec moi (je n’ai pas de formation au massage prénatal).',
          'Problèmes de peau : on évite la zone concernée.',
          'Varices : pas de pression directe sur les jambes.',
          'Ostéoporose, hernie discale : pression adaptée, à signaler.',
        ] },
        { titre: 'Le réflexe à avoir', points: [
          'Dites-moi tout en début de séance : médicaments, opérations, douleurs.',
          'En cas de doute, demandez l’avis de votre médecin avant.',
        ] },
      ],
      legende: `🩺 Avant de réserver, quelques précautions à connaître.\n\nUn massage bien-être est un moment de détente : ce n’est pas un acte médical. En cas de doute, demandez l’avis de votre médecin 🤍`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'avant-chaque-massage', deco: 'base', photo: 'graphisme/assets/photos-carrousels/photo-6.jpg',
      couverture: { sur: 'En coulisses', titre: 'Avant chaque massage' },
      duree: '15 secondes', son: 'Une musique douce de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'La fiche client vierge posée sur la table, un stylo.', 'Avant chaque massage…'],
        ['4 – 9 s', 'Vous cochez des cases sur la fiche (sans données réelles).', 'Je vous pose quelques questions'],
        ['9 – 15 s', 'Échange assis, de dos.', 'Pour un massage adapté et en sécurité'],
      ],
      a_faire: 'N’affichez jamais une vraie fiche remplie : utilisez une fiche vierge.',
      legende: `📋 Avant chaque massage, je vous pose quelques questions : santé, envies, zones à éviter.\n\nC’est ce qui me permet de vous proposer un massage adapté, et en toute sécurité.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'comment-reserver', deco: 'base',
      couverture: { sur: 'Réserver', titre: 'Comment <em>réserver</em> ?', badge: '4 façons simples' },
      visuel: { type: 'reserver' },
      legende: `📅 Comment réserver votre massage ?\n\n🌐 Sur le site : choisissez la durée et un horaire libre, c’est réservé tout de suite.\n💬 Par WhatsApp ou 📞 par téléphone au 07 50 46 01 10.\n📩 Par message privé sur Instagram.`,
      fin: 'aucune', tags: 'base',
    },
    photo: {
      slug: 'les-mains-au-travail', photo: 'graphisme/assets/photos-carrousels/photo-6.jpg', position: 'center 25%',
      legende: `🤲 Écouter, puis adapter chaque geste.\n\nC’est comme ça que je travaille, à chaque séance.`,
      tags: 'base',
    },
  },

  /* ===== S15 · 15 → 21 mars : printemps ===== */
  {
    theme: 'Le printemps',
    carrousel: {
      slug: 'massage-reconfort', deco: 'base', massage: 'Massage réconfort',
      couverture: { sur: 'Massage', titre: 'Massage <em>réconfort</em>', badge: 'Un moment de tendresse' },
      legende: `🫶 Besoin de douceur et de réconfort ?\n\nLe massage réconfort : lent, très enveloppant, et toujours respectueux. Glissez pour tout savoir 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'le-printemps-au-cabinet', deco: 'paques', photo: 'photos/ambiance-1.jpg',
      couverture: { sur: 'Printemps', titre: 'Le printemps arrive' },
      duree: '12 à 15 secondes', son: 'Une musique légère et lumineuse de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'Lumière du matin qui entre dans le cabinet.', 'Le printemps arrive 🌸'],
        ['4 – 9 s', 'Une plante ou des fleurs en gros plan.', 'On ouvre les fenêtres'],
        ['9 – 14 s', 'La table prête, linge frais.', 'Et on prend un moment pour soi'],
      ],
      legende: `🌸 Le printemps arrive !\n\nLes jours rallongent, l’énergie revient… le moment idéal pour prendre un vrai moment pour soi.`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'avis-emilie', deco: 'base',
      couverture: { sur: 'Avis clients', titre: 'Ce que vous <em>en dites</em>', badge: '★★★★★' },
      visuel: { type: 'avis', nom: 'Emilie F.' },
      legende: `⭐ Merci Emilie !\n\nUn premier massage, c’est parfois intimidant : je fais tout pour que vous vous sentiez à l’aise dès votre arrivée.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'bienvenue-au-printemps', photo: 'graphisme/assets/photos-carrousels/photo-4.jpg', position: 'center 40%',
      legende: `🌸 Bienvenue au printemps !\n\nNouvelle saison, nouvelle énergie : et si vous commenciez par une pause rien qu’à vous ?`,
      tags: 'base',
    },
  },

  /* ===== S16 · 22 → 28 mars : Pâques ===== */
  {
    theme: 'Pâques',
    carrousel: {
      slug: 'effets-et-frequence', deco: 'base',
      couverture: { sur: 'Après le massage', titre: 'Quels <em>effets</em> attendre ?', badge: 'Et à quelle fréquence' },
      slides: [
        { titre: 'Pendant et juste après', points: [
          'Détente profonde, parfois envie de dormir.',
          'Légère sensation de lourdeur ou de vertige : levez-vous doucement.',
          'Soif et besoin d’uriner : c’est normal.',
        ] },
        { titre: 'Dans les 24 à 48 h', points: [
          'Courbatures possibles, surtout après un massage profond ou sportif.',
          'Fatigue passagère, parfois suivie d’un très bon sommeil.',
        ] },
        { titre: 'Quelle fréquence ?', points: [
          'Bien-être, détente : 1 fois par mois.',
          'Stress ou tensions chroniques : toutes les 2 à 3 semaines.',
          'Sportifs : avant ou après les efforts, ou 1 fois par semaine en période intense.',
        ] },
        { titre: 'Le conseil', points: [
          'Buvez de l’eau après la séance.',
          'Évitez les efforts intenses et l’alcool dans les heures qui suivent.',
        ] },
      ],
      legende: `💭 Que se passe-t-il après un massage ? Et à quel rythme revenir ?\n\nTout ce qu’il faut savoir, en quelques slides 👉`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'une-carte-cadeau-dans-le-panier', deco: 'paques', photo: 'graphisme/assets/photos-carrousels/photo-3.jpg',
      couverture: { sur: 'Pâques', titre: 'Une surprise dans le panier' },
      duree: '12 à 15 secondes', son: 'Une musique joyeuse et légère de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'Un panier avec des œufs en chocolat.', 'Pour Pâques… 🐣'],
        ['4 – 9 s', 'Votre main y glisse l’enveloppe de la carte cadeau.', 'Une surprise toute douce'],
        ['9 – 14 s', 'Gros plan sur la carte cadeau.', 'Commandez au 07 50 46 01 10'],
      ],
      legende: `🐣 Cette année, glissez une surprise toute douce dans le panier de Pâques : une carte cadeau massage !`,
      fin: 'cadeau', tags: 'paques',
    },
    publication: {
      slug: 'carte-cadeau-paques', deco: 'paques',
      couverture: { sur: 'Pâques', titre: 'Offrez une <em>carte cadeau</em>', badge: 'Un cadeau tout doux' },
      visuel: { type: 'carteCadeau', sur: 'Pâques · Orléans', sous: 'Un cadeau tout doux pour Pâques', cta: 'À dénicher dans le jardin' },
      legende: `🐣 PÂQUES : offrez une carte cadeau massage\n\n🤍 1h : 70 €\n🤍 1h30 : 100 €\n🤍 2h : 130 €\n\nVous pouvez choisir un massage précis, ou laisser la personne choisir.`,
      fin: 'cadeau', tags: 'paques',
    },
    photo: {
      slug: 'joyeuses-paques', photo: 'graphisme/assets/photos-carrousels/photo-1.jpg', position: 'center',
      legende: `🐣 Joyeuses Pâques à toutes et à tous !\n\nProfitez de ce week-end pour vous reposer et prendre soin de vous 🤍`,
      tags: 'paques',
    },
  },

  /* ===== S17 · 29 mars → 4 avril : vos avis ===== */
  {
    theme: 'Vos avis',
    carrousel: {
      slug: 'ce-que-vous-en-dites', deco: 'base',
      couverture: { sur: 'Avis clients', titre: 'Ce que <em>vous</em> en dites', badge: '★★★★★ sur Google' },
      slides: [
        { avis: 'Frédéric G.', extrait: 'Je suis un habitué des massages et la qualité de la pratique de Maxence est vraiment exceptionnelle.' },
        { avis: 'Bibi', extrait: 'C’est sans aucun doute l’un des meilleurs massages que j’ai reçus ! Je recommande les yeux fermés, et je reviendrai avec grand plaisir.' },
        { titre: 'Votre avis compte', points: [
          'Vous êtes venu(e) au cabinet ? Laissez-moi un avis sur Google.',
          'Chaque avis aide d’autres personnes à oser leur premier massage.',
        ] },
      ],
      legende: `⭐ Merci pour tous vos avis !\n\nChaque retour me touche, et aide d’autres personnes à oser leur premier massage. Vous êtes venu(e) au cabinet ? Laissez-moi un avis sur Google 🤍`,
      fin: 'resa', tags: 'base',
    },
    reel: {
      slug: 'merci-pour-vos-avis', deco: 'base', photo: 'photos/portrait.jpg',
      couverture: { sur: 'Merci', titre: 'Vos avis ⭐⭐⭐⭐⭐' },
      duree: '20 secondes', son: 'Une musique douce et lumineuse de la bibliothèque Instagram.',
      plans: [
        ['0 – 4 s', 'Vous face caméra, souriant.', 'Ce que vous en dites ⭐⭐⭐⭐⭐'],
        ['4 – 9 s', 'Gestes de massage.', '« Un vrai moment de détente »'],
        ['9 – 14 s', 'Le cabinet, lumière tamisée.', '« Un intense moment de déconnexion »'],
        ['14 – 20 s', 'Vos mains qui se posent.', 'Merci pour votre confiance 🤍'],
      ],
      legende: `⭐ Vos avis me touchent énormément.\n\nMerci à toutes celles et ceux qui ont pris le temps d’écrire quelques mots après leur massage 🤍`,
      fin: 'resa', tags: 'base',
    },
    publication: {
      slug: 'mes-8-massages', deco: 'base',
      couverture: { sur: 'Prestations', titre: 'Mes <em>8 massages</em>', badge: 'Lequel est fait pour vous ?' },
      visuel: { type: 'huitMassages' },
      legende: `✨ Mes 8 massages, en un coup d’œil.\n\nDu plus relaxant au plus tonique : lequel est fait pour vous ? Dites-le-moi en commentaire 👇\n\nVous hésitez ? Le massage sur mesure est fait pour vous.`,
      fin: 'resa', tags: 'base',
    },
    photo: {
      slug: 'merci', photo: 'photos/accueil.jpg', position: 'center 30%',
      legende: `🤍 Merci de me suivre et de me faire confiance.\n\nÀ très vite au cabinet !`,
      tags: 'base',
    },
  },
];

module.exports = { DEBUT, HEURES, DECALAGE, RESA, CADEAU, LIEU, TAGS, SEMAINES };
