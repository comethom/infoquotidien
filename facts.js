// Base des infos du jour. Pour en ajouter une, copiez un bloc et complétez-le.
// L'ordre détermine l'ordre de diffusion (une par jour, puis on reboucle).
const FACTS = [
  {
    emoji: "🌤️",
    categorie: "Physique",
    question: "Pourquoi le ciel est-il bleu ?",
    reponse: "Parce que l'air diffuse beaucoup plus la lumière bleue que la lumière rouge.",
    details: "La lumière du Soleil contient toutes les couleurs. En traversant l'atmosphère, elle rencontre des molécules d'azote et d'oxygène qui la dispersent dans toutes les directions : c'est la diffusion Rayleigh. Or cette diffusion est bien plus forte pour les courtes longueurs d'onde (le bleu) que pour les longues (le rouge). Résultat : où que l'on regarde, du bleu nous arrive de partout dans le ciel.",
    bonus: "Le violet est encore plus diffusé que le bleu, mais le Soleil en émet moins et nos yeux y sont peu sensibles. Voilà pourquoi le ciel nous paraît bleu et non violet."
  },
  {
    emoji: "🌅",
    categorie: "Physique",
    question: "Pourquoi le coucher de soleil est-il orange ?",
    reponse: "Le soir, la lumière traverse beaucoup plus d'atmosphère : le bleu est dispersé en route, il ne reste que l'orange et le rouge.",
    details: "Quand le Soleil est bas sur l'horizon, ses rayons parcourent une épaisseur d'air bien plus grande qu'à midi. Le bleu, très diffusé, est dévié avant d'atteindre nos yeux. Les couleurs aux grandes longueurs d'onde, jaune, orange et rouge, passent mieux et colorent le ciel.",
    bonus: "Les poussières, la pollution ou les cendres volcaniques peuvent rendre les couchers de soleil encore plus spectaculaires."
  },
  {
    emoji: "🥱",
    categorie: "Corps humain",
    question: "Pourquoi bâille-t-on ?",
    reponse: "On ne le sait pas encore avec certitude, mais la piste la plus sérieuse est que le bâillement aide à rafraîchir le cerveau.",
    details: "L'idée reçue selon laquelle on bâille par manque d'oxygène a été testée et réfutée : respirer un air plus riche en oxygène ne fait pas moins bâiller. Les chercheurs pensent plutôt que la grande inspiration et l'étirement de la mâchoire augmentent le flux sanguin et refroidissent le cerveau, notamment lors des transitions entre veille et sommeil.",
    bonus: "Le bâillement est contagieux : rien que lire ce texte vous a peut-être donné envie de bâiller."
  },
  {
    emoji: "🛁",
    categorie: "Corps humain",
    question: "Pourquoi nos doigts se rident-ils dans l'eau ?",
    reponse: "Ce n'est pas la peau qui « gonfle » : c'est une réaction active du système nerveux, qui pourrait améliorer notre prise sur les objets mouillés.",
    details: "Au contact prolongé de l'eau, les nerfs déclenchent une contraction des vaisseaux sanguins sous la peau des doigts et des orteils. Le volume diminue et la peau se plisse. Preuve qu'il s'agit d'un réflexe nerveux : chez les personnes dont les nerfs du doigt sont sectionnés, les rides n'apparaissent pas.",
    bonus: "Une étude de 2013 a montré qu'avec les doigts fripés, on manipule plus vite des billes mouillées. Comme des pneus à rainures sous la pluie."
  },
  {
    emoji: "🧅",
    categorie: "Cuisine",
    question: "Pourquoi les oignons font-ils pleurer ?",
    reponse: "En coupant l'oignon, on déclenche une réaction chimique qui libère un gaz irritant pour les yeux.",
    details: "Les cellules de l'oignon contiennent des composés soufrés et des enzymes rangés séparément. Le couteau casse les cellules, les deux se mélangent et produisent un gaz volatil (le syn-propanethial-S-oxyde). Celui-ci atteint nos yeux et irrite les nerfs de la cornée, qui commandent alors aux glandes lacrymales de rincer l'œil.",
    bonus: "Astuce : un couteau bien aiguisé écrase moins de cellules, et un oignon passé au frais libère moins de gaz."
  },
  {
    emoji: "🌊",
    categorie: "Planète",
    question: "Pourquoi la mer est-elle salée ?",
    reponse: "Les rivières y apportent depuis des milliards d'années des sels arrachés aux roches ; l'eau s'évapore, le sel reste.",
    details: "La pluie est légèrement acide et dissout peu à peu les minéraux des roches. Les rivières transportent ces sels jusqu'à la mer. Quand l'eau de mer s'évapore pour former les nuages, le sel ne part pas avec elle : il s'est donc accumulé au fil du temps. Les sources hydrothermales au fond des océans en ajoutent aussi.",
    bonus: "En moyenne, un litre d'eau de mer contient environ 35 grammes de sel."
  },
  {
    emoji: "😮",
    categorie: "Corps humain",
    question: "Pourquoi a-t-on le hoquet ?",
    reponse: "Le diaphragme se contracte brusquement de façon involontaire, puis les cordes vocales se ferment d'un coup : « hic ! ».",
    details: "Le diaphragme est le muscle qui nous fait respirer. Quand il est irrité (repas avalé trop vite, boisson gazeuse, émotion, alcool), il peut se contracter par spasmes. L'air s'engouffre, et la glotte se referme aussitôt, ce qui produit le bruit caractéristique.",
    bonus: "La plupart des « remèdes » (retenir sa respiration, boire la tête en bas) agissent en perturbant ce réflexe, avec plus ou moins de succès."
  },
  {
    emoji: "🐈",
    categorie: "Animaux",
    question: "Comment les chats ronronnent-ils ?",
    reponse: "Les muscles de leur larynx vibrent très vite, à l'inspiration comme à l'expiration.",
    details: "Le cerveau du chat envoie des signaux rythmés aux muscles du larynx, qui s'ouvrent et se ferment des dizaines de fois par seconde. L'air qui passe produit ce son continu, typiquement entre 25 et 150 Hz. Le ronronnement exprime souvent le bien-être, mais un chat peut aussi ronronner lorsqu'il est stressé ou blessé, sans doute pour s'apaiser.",
    bonus: "Certains chercheurs pensent que ces basses fréquences pourraient favoriser la guérison des os, mais ce n'est pas encore démontré."
  },
  {
    emoji: "🥶",
    categorie: "Corps humain",
    question: "Pourquoi a-t-on la chair de poule ?",
    reponse: "De minuscules muscles redressent nos poils : un réflexe hérité d'ancêtres bien plus poilus que nous.",
    details: "Chaque poil est relié à un petit muscle, le muscle arrecteur. Sous l'effet du froid ou d'une émotion forte, il se contracte et soulève le poil, formant une petite bosse sur la peau. Chez les mammifères à fourrure, ce réflexe emprisonne de l'air pour mieux isoler, ou fait paraître l'animal plus gros face à un danger.",
    bonus: "Pensez à un chat qui hérisse ses poils face à un chien : c'est exactement le même mécanisme."
  },
  {
    emoji: "🌕",
    categorie: "Espace",
    question: "Pourquoi la Lune semble-t-elle nous suivre en voiture ?",
    reponse: "Elle est tellement loin que notre déplacement ne change quasiment pas l'angle sous lequel on la voit.",
    details: "Quand on roule, les arbres au bord de la route défilent vite, les collines au loin plus lentement : c'est la parallaxe. La Lune est à environ 384 000 km. Quelques kilomètres parcourus ne changent rien à sa position apparente, alors que tout le reste défile. Notre cerveau interprète cela comme si elle avançait avec nous.",
    bonus: "Le même effet vaut pour le Soleil et les étoiles."
  },
  {
    emoji: "🍂",
    categorie: "Nature",
    question: "Pourquoi les feuilles changent-elles de couleur en automne ?",
    reponse: "Le vert de la chlorophylle disparaît et laisse apparaître des pigments jaunes et orange qui étaient déjà là.",
    details: "Quand les jours raccourcissent, l'arbre arrête de produire de la chlorophylle, le pigment vert de la photosynthèse, et récupère ses nutriments avant de perdre ses feuilles. Les caroténoïdes, jaunes et orange, présents toute l'année mais masqués, deviennent visibles. Les rouges, eux, viennent des anthocyanes, que certains arbres fabriquent justement en automne.",
    bonus: "Un automne ensoleillé avec des nuits fraîches donne souvent les rouges les plus vifs."
  },
  {
    emoji: "🐚",
    categorie: "Physique",
    question: "Entend-on vraiment la mer dans un coquillage ?",
    reponse: "Non : on entend les bruits ambiants qui résonnent dans la cavité du coquillage.",
    details: "La forme creuse du coquillage agit comme une caisse de résonance : elle amplifie certaines fréquences du bruit qui nous entoure (conversations, ventilation, circulation…). Le résultat ressemble à un souffle régulier, que notre cerveau associe à des vagues.",
    bonus: "Essayez avec un bol ou un verre placé contre l'oreille : vous « entendrez la mer » aussi."
  },
  {
    emoji: "🎙️",
    categorie: "Corps humain",
    question: "Pourquoi notre voix enregistrée sonne-t-elle bizarrement ?",
    reponse: "Quand on parle, on entend aussi sa voix à travers les os du crâne, ce qui la rend plus grave et plus pleine.",
    details: "Le son de notre voix nous parvient par deux chemins : par l'air jusqu'à nos oreilles, et par vibration directe à travers les os du crâne. Cette conduction osseuse renforce les graves. Un enregistrement ne capte que la voie aérienne : c'est la voix que les autres entendent… et celle qui nous surprend.",
    bonus: "Bonne nouvelle : la voix que vous trouvez étrange est celle que tout le monde connaît déjà."
  },
  {
    emoji: "🧊",
    categorie: "Physique",
    question: "Pourquoi la glace flotte-t-elle sur l'eau ?",
    reponse: "En gelant, l'eau prend une structure cristalline plus aérée : la glace est environ 9 % moins dense que l'eau liquide.",
    details: "Presque toutes les substances sont plus denses à l'état solide. L'eau fait exception : en refroidissant, ses molécules s'organisent en réseau hexagonal grâce aux liaisons hydrogène, en laissant plus d'espace entre elles. Plus légère, la glace flotte.",
    bonus: "C'est vital pour la vie aquatique : les lacs gèlent par le dessus, et la couche de glace isole l'eau liquide en dessous."
  },
  {
    emoji: "✈️",
    categorie: "Technologie",
    question: "Pourquoi les avions laissent-ils des traînées blanches ?",
    reponse: "Ce sont des nuages artificiels : la vapeur d'eau des moteurs gèle instantanément en cristaux de glace.",
    details: "Brûler du kérosène produit beaucoup de vapeur d'eau. À l'altitude de croisière, l'air est souvent sous les -40 °C. La vapeur se condense et gèle presque aussitôt sur les fines particules des gaz d'échappement, formant ces lignes blanches appelées traînées de condensation.",
    bonus: "Si la traînée disparaît vite, l'air en altitude est sec ; si elle s'étale longtemps, il est humide, signe possible d'un changement de temps."
  },
  {
    emoji: "🦵",
    categorie: "Corps humain",
    question: "Pourquoi a-t-on des « fourmis » dans les jambes ?",
    reponse: "Un nerf a été comprimé ; quand la pression cesse, il se « réveille » en envoyant des signaux désordonnés.",
    details: "En restant longtemps dans la même position, on comprime un nerf et les vaisseaux qui l'irriguent. Les messages entre le membre et le cerveau passent mal : le membre s'engourdit. Quand on bouge, le nerf retrouve son fonctionnement et émet en rafale des signaux confus, ressentis comme des picotements. Les médecins appellent cela une paresthésie.",
    bonus: "Le membre n'est pas vraiment « endormi » : c'est la communication qui est coupée un moment."
  },
  {
    emoji: "🦓",
    categorie: "Animaux",
    question: "Pourquoi les zèbres ont-ils des rayures ?",
    reponse: "L'hypothèse la mieux étayée : les rayures gênent les mouches piqueuses, qui n'arrivent pas à se poser correctement.",
    details: "On a longtemps cru que les rayures servaient à tromper les prédateurs. Mais des expériences filmées ont montré que les taons approchent les zèbres comme les chevaux… puis ratent leur atterrissage. Des chevaux recouverts d'une couverture rayée sont eux aussi beaucoup moins piqués.",
    bonus: "Ces mouches transmettent des maladies graves en Afrique : avoir des rayures est un vrai avantage."
  },
  {
    emoji: "🍞",
    categorie: "Physique",
    question: "Pourquoi la tartine tombe-t-elle côté beurre ?",
    reponse: "Ce n'est pas la malchance : depuis la hauteur d'une table, elle n'a le temps de faire qu'un demi-tour.",
    details: "Une tartine qui glisse du bord commence à pivoter. Depuis environ 75 cm de hauteur, la chute est trop courte pour un tour complet : elle fait à peu près un demi-tour et atterrit côté beurre, qui était en haut au départ. Le physicien Robert Matthews l'a démontré en 1995.",
    bonus: "Pour qu'elle retombe côté pain, il faudrait une table d'environ 3 mètres de haut."
  },
  {
    emoji: "✨",
    categorie: "Espace",
    question: "Pourquoi les étoiles scintillent-elles ?",
    reponse: "Ce n'est pas l'étoile qui clignote : c'est notre atmosphère, agitée, qui dévie sa lumière en permanence.",
    details: "Les étoiles sont si loin qu'elles nous apparaissent comme des points. Leur lumière traverse des couches d'air de températures différentes, en mouvement constant, qui la dévient un peu dans tous les sens. Ce point lumineux semble alors trembler et changer d'éclat.",
    bonus: "Astuce : les planètes scintillent beaucoup moins, car elles apparaissent comme de petits disques et non des points."
  },
  {
    emoji: "💭",
    categorie: "Cerveau",
    question: "Pourquoi rêve-t-on ?",
    reponse: "La science n'a pas encore tranché, mais les rêves participeraient au tri des souvenirs et au traitement des émotions.",
    details: "Nous rêvons surtout pendant le sommeil paradoxal, une phase où le cerveau est presque aussi actif qu'éveillé. Plusieurs hypothèses coexistent : consolider ce qu'on a appris dans la journée, digérer des émotions, ou encore s'entraîner à faire face à des situations menaçantes dans un cadre sans danger.",
    bonus: "Nous rêvons chaque nuit, même si nous oublions la grande majorité de nos rêves au réveil."
  },
  {
    emoji: "☕",
    categorie: "Cerveau",
    question: "Pourquoi le café nous réveille-t-il ?",
    reponse: "La caféine bloque l'adénosine, une molécule qui s'accumule dans le cerveau au fil de la journée et signale la fatigue.",
    details: "Plus on reste éveillé, plus l'adénosine s'accumule et se fixe sur des récepteurs qui ralentissent l'activité cérébrale : on a sommeil. La caféine a une forme proche : elle prend la place de l'adénosine sur ces récepteurs sans les activer. Le signal de fatigue est donc masqué, et l'effet se fait sentir environ 15 à 45 minutes après la tasse.",
    bonus: "Il faut environ 5 heures à l'organisme pour éliminer la moitié de la caféine : le café de 17 h peut encore agir à l'heure du coucher."
  },
  {
    emoji: "🤧",
    categorie: "Corps humain",
    question: "Pourquoi certaines personnes éternuent-elles en regardant le soleil ?",
    reponse: "C'est le réflexe photo-sternutatoire : un « court-circuit » entre les nerfs de la vision et ceux qui déclenchent l'éternuement.",
    details: "Une lumière vive stimule le nerf optique. Chez certaines personnes, ce signal semble déborder sur le nerf trijumeau, voisin, qui commande notamment l'éternuement. Ce réflexe est héréditaire et toucherait entre une personne sur cinq et une sur trois.",
    bonus: "En anglais, on l'appelle « ACHOO syndrome »."
  },
  {
    emoji: "🌈",
    categorie: "Physique",
    question: "Pourquoi l'arc-en-ciel est-il courbé ?",
    reponse: "Parce que c'est en réalité un cercle : les gouttes de pluie renvoient les couleurs selon un angle fixe d'environ 42°.",
    details: "Chaque goutte se comporte comme un petit prisme : elle décompose la lumière du Soleil et la renvoie vers nous selon un angle précis. Toutes les gouttes situées à environ 42° du point exactement opposé au Soleil nous envoient des couleurs, et l'ensemble de ces points forme un cercle. Le sol nous en cache simplement la partie basse.",
    bonus: "Depuis un avion, il arrive d'apercevoir un arc-en-ciel en cercle complet."
  },
  {
    emoji: "🦩",
    categorie: "Animaux",
    question: "Pourquoi les flamants roses sont-ils roses ?",
    reponse: "À cause de ce qu'ils mangent : des algues et de petites crevettes riches en pigments, les caroténoïdes.",
    details: "Les flamants filtrent l'eau pour se nourrir de micro-algues et de petits crustacés. Ces aliments contiennent des caroténoïdes, des pigments que l'oiseau assimile et dépose dans ses plumes. Plus son alimentation en est riche, plus il est rose.",
    bonus: "Les poussins naissent gris-blanc. Un flamant privé de ces pigments pâlit peu à peu."
  },
  {
    emoji: "🫃",
    categorie: "Corps humain",
    question: "Pourquoi notre ventre gargouille-t-il ?",
    reponse: "Ce sont les intestins qui se contractent pour faire avancer gaz et liquides, et le bruit s'entend plus quand ils sont vides.",
    details: "Le tube digestif se contracte en permanence pour faire progresser son contenu : c'est le péristaltisme. L'air et les liquides qui circulent produisent ces bruits, appelés borborygmes. À jeun, de grandes vagues de contractions « font le ménage » dans un intestin presque vide, ce qui les rend plus sonores.",
    bonus: "Le mot « borborygme » vient du grec et imite le bruit lui-même."
  },
  {
    emoji: "🦶",
    categorie: "Corps humain",
    question: "Pourquoi les pieds sentent-ils mauvais ?",
    reponse: "Ce n'est pas la sueur qui sent : ce sont les bactéries qui s'en nourrissent.",
    details: "Chaque pied compte environ 250 000 glandes sudoripares. Enfermée dans une chaussure, cette transpiration crée un milieu chaud et humide idéal pour les bactéries. En décomposant sueur et peaux mortes, elles produisent des composés odorants, comme l'acide isovalérique, à l'odeur de fromage.",
    bonus: "Alterner les paires de chaussures pour leur laisser le temps de sécher réduit nettement les odeurs."
  },
  {
    emoji: "🤭",
    categorie: "Cerveau",
    question: "Pourquoi ne peut-on pas se chatouiller soi-même ?",
    reponse: "Notre cerveau prévoit la sensation de nos propres gestes et l'atténue : sans surprise, pas de chatouille.",
    details: "À chaque mouvement, le cervelet prédit les sensations qu'il va provoquer. Quand on se touche soi-même, la sensation correspond à la prédiction : le cerveau la juge sans importance et en réduit l'intensité. Les chatouilles venant d'une autre personne sont imprévisibles, d'où leur effet.",
    bonus: "Ce mécanisme aide aussi le cerveau à distinguer ce qui vient de nous de ce qui vient du monde extérieur."
  },
  {
    emoji: "🌱",
    categorie: "Nature",
    question: "Pourquoi l'herbe coupée sent-elle si bon ?",
    reponse: "Cette odeur est un signal de détresse : la plante libère des molécules volatiles pour se défendre et réparer ses blessures.",
    details: "Quand ses tissus sont abîmés, l'herbe émet en quelques secondes des composés appelés « volatils de feuilles vertes ». Ils aident à cicatriser, à repousser certains microbes et peuvent même attirer les prédateurs des insectes qui la dévorent.",
    bonus: "Cette odeur est si appréciée qu'on la reproduit en parfumerie."
  },
  {
    emoji: "👴",
    categorie: "Corps humain",
    question: "Pourquoi les cheveux blanchissent-ils ?",
    reponse: "Avec l'âge, les cellules qui fabriquent le pigment des cheveux s'épuisent : le cheveu pousse sans couleur.",
    details: "La couleur des cheveux vient de la mélanine, produite par des cellules appelées mélanocytes, renouvelées à partir d'une réserve de cellules souches. Avec les années, cette réserve s'amenuise. Les nouveaux cheveux poussent alors sans pigment, et c'est leur mélange avec les cheveux colorés qui donne l'impression de « gris ».",
    bonus: "Une étude de 2020 chez la souris a montré qu'un stress intense peut accélérer l'épuisement de ces cellules souches."
  },
  {
    emoji: "🌍",
    categorie: "Planète",
    question: "Pourquoi y a-t-il des saisons ?",
    reponse: "Parce que l'axe de la Terre est penché d'environ 23,4°, et non parce que nous serions plus ou moins loin du Soleil.",
    details: "Au fil de l'année, cette inclinaison fait qu'un hémisphère est tantôt tourné vers le Soleil, tantôt à l'opposé. L'hémisphère penché vers le Soleil reçoit ses rayons plus à la verticale et plus longtemps chaque jour : c'est l'été. L'autre reçoit des rayons rasants sur des journées courtes : c'est l'hiver.",
    bonus: "Preuve que la distance n'y est pour rien : la Terre est au plus près du Soleil début janvier, en plein hiver dans l'hémisphère nord."
  },
  {
    emoji: "🌊",
    categorie: "Planète",
    question: "D'où viennent les vagues ?",
    reponse: "Du vent, qui transmet son énergie à la surface de l'eau. Et l'eau, elle, ne voyage presque pas.",
    details: "En soufflant sur la mer, le vent crée des rides qui grossissent à mesure qu'il souffle fort, longtemps et sur une grande distance. Ce qui se déplace, c'est l'énergie : chaque particule d'eau décrit surtout un petit cercle sur place. Une vague peut ainsi traverser un océan entier.",
    bonus: "Observez un objet qui flotte : il monte et descend au passage des vagues, mais avance très peu."
  }
];
