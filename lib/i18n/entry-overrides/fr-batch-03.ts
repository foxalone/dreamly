import { article } from "../../dreams/reviewed-content/article";
import type { EntryL10nOverride } from "./types";

function frenchArticle(...args: Parameters<typeof article>) {
  return { ...article(...args), updatedAt: "2026-12-12" };
}

export const ENTRY_OVERRIDES_FR_BATCH_03: Record<string, EntryL10nOverride> = {
  river: frenchArticle(
    "Rêver d’une rivière et chercher où la traverser",
    "Un gué, une rive qui s’éloigne ou un pont trop loin. Relisez votre rêve de rivière en suivant le trajet que vous aviez choisi.",
    "La rivière peut donner une forme au temps qui passe ou à une décision dont le bon moment reste à trouver.",
    [
      "Vous longez la rivière avec un sac à la main. La rive d’en face est toute proche, pourtant vous continuez à marcher pour trouver un passage. Au réveil, aviez-vous surtout envie d’arriver quelque part ou de prolonger ce bout de chemin ?",
      "Si l’eau tombait d’un seul coup et que son bruit couvrait tout, allez voir le rêve de [cascade](/dreams/waterfall). Le trajet s’y organise autour d’une rupture de niveau.",
      "Cherchez ce qui vous retenait sur la berge. Dans certains rêves, on attend quelqu’un qui connaît les lieux. Dans d’autres, on préfère garder les chaussures sèches. Cette petite raison peut rappeler un déplacement très concret qui tarde dans votre vie.",
      "Le courant donne un rythme à une décision. Traverser à la hâte parce que les autres ont déjà franchi le gué ressemble à une expérience bien différente d’une marche à votre propre allure.",
      "Deux rives laissent souvent imaginer deux lieux où la vie continue. On peut changer de côté et garder un lien avec celui qu’on vient de quitter.",
      "Dans une lecture musulmane personnelle, la traversée peut faire réfléchir aux ressources confiées à chacun. Pensez à la personne qui montrait le passage ou attendait son tour.",
      "Un lecteur de la Bible peut penser au Jourdain comme à un seuil. Gardez la géographie de votre rêve en tête, avec ses détours et ceux qui voyagent à vos côtés.",
      "Sur une page de Dreamly, tracez le chemin suivi et marquez l’endroit précis où vous avez changé d’avis.",
    ],
    [
      ["Suivre longtemps la même berge", "Le trajet lui-même peut vous convenir davantage que l’idée de rejoindre l’autre côté."],
      ["Récupérer un objet emporté par l’eau", "Votre attention se porte sur quelque chose que vous pensiez perdre au cours du passage."],
      ["Partager un gué étroit avec d’autres marcheurs", "Cette scène fait ressortir les façons de négocier la place et le rythme de chacun."],
    ],
    [
      ["Le sens change-t-il si la rivière est en crue ?", "Le débordement modifie le paysage et l’accès aux rives. Regardez d’abord ce qu’il vous empêchait de faire, puis ce qui restait possible."],
    ],
  ),

  drowning: frenchArticle(
    "Rêver de se noyer et chercher un point d’appui",
    "Vous coulez avec vos vêtements, appelez quelqu’un ou remontez enfin. Retrouvez le moment où la scène de noyade a changé.",
    "Le sentiment de se noyer dans un rêve peut évoquer le manque de répit et l’urgence de trouver un appui.",
    [
      "À la surface, vous apercevez le bord tout près. Chaque fois que vous essayez de parler, l’eau remonte et vous perdez le fil de votre appel. Cette impossibilité de vous faire entendre mérite autant d’attention que la profondeur.",
      "Si vous suiviez l’eau depuis la berge avant de glisser, le rêve de [rivière](/dreams/river) offre une autre piste sur le passage de l’observation à l’immersion.",
      "Dans une baignoire peu profonde, une noyade peut être vécue comme un mouvement qui échappe au corps. En pleine mer, elle peut surtout donner un visage à l’isolement. Nommez ce qui manquait dans votre scène, de l’air, une prise ou une présence.",
      "Pensez à un moment récent où l’on vous demandait plusieurs choses à la fois. Un rêve peut concentrer cette impression dans la seconde où vous n’avez plus le temps de reprendre votre souffle.",
      "Une main tendue change toute la composition du rêve. La regarder sans pouvoir l’atteindre, la refuser ou sentir qu’elle vous soulève donne trois places très différentes à l’aide.",
      "Si la prière fait partie de votre vie, l’appel dans l’eau peut évoquer la permission de demander du secours. La rêverie laisse aussi de la place aux personnes concrètes capables d’entendre cet appel.",
      "Les psaumes connaissent l’image des eaux qui montent et de la voix qui supplie. Elle peut mettre des mots sur l’effroi ressenti, même dans un rêve sans dénouement.",
      "Notez la dernière chose que vous avez pu faire de votre propre initiative avant le réveil.",
    ],
    [
      ["Se noyer alors que tout le monde continue de nager", "L’indifférence de la scène peut rendre particulièrement sensible le besoin d’être remarqué."],
      ["Remonter en lâchant un sac", "Le récit s’allège au moment où vous renoncez à emporter quelque chose."],
      ["Être rejoint dans l’eau par une personne calme", "Son calme peut être le détail qui vous rend un espace pour agir."],
    ],
    [
      ["Je me suis réveillé avant de savoir si je m’en sortais. Comment lire le rêve ?", "Reprenez la dernière seconde dont vous vous souvenez. L’attente d’une issue peut porter tout le poids du rêve, même sans fin racontée."],
    ],
  ),

  "dirty-water": frenchArticle(
    "Rêver d’eau sale et hésiter avant d’y toucher",
    "Une flaque boueuse, une eau du robinet qui brunit ou un bassin opaque. Reliez l’aspect de l’eau à ce que vous cherchiez à faire.",
    "Une eau sale peut rendre visible un doute sur l’état d’une chose ordinaire à laquelle vous comptiez vous fier.",
    [
      "Vous ouvrez le robinet pour laver un bol et l’eau sort brune. Vous connaissez le geste par cœur, puis vous reposez le bol et laissez couler dans le vide. Ce petit arrêt raconte la surprise de ne plus pouvoir compter sur une routine.",
      "Pour un rêve où le fond restait visible malgré votre réticence, l’article sur [l’eau claire](/dreams/clear-water) aide à préciser ce qui vous faisait hésiter.",
      "Regardez l’origine de la saleté. Après la pluie, des traces de terre peuvent sembler banales. Dans une carafe servie à table, elles changent immédiatement le rapport à l’hôte. La provenance vaut autant que la couleur.",
      "Une chose familière peut devenir incertaine après une remarque, un oubli ou une information contraire à ce qu’on croyait. Le trouble de l’eau permet de sentir ce changement au moment même où il arrive.",
      "Quand la boue se dépose, la scène gagne une dimension de patience. Votre manière d’attendre ou de remuer le fond modifie votre perception du bassin.",
      "Si ce rêve vous fait penser à une ablution, relevez l’intention et le soin apporté au geste. Il ne permet de tirer aucune conclusion sur la valeur de la personne qui rêve.",
      "Les images bibliques du lavage peuvent donner un langage au désir de renouveler un geste ou un lien. La scène peut aussi mettre en relief le besoin de retrouver une source fiable.",
      "Décrivez l’eau comme si vous deviez la reconnaître demain, en notant l’odeur, la couleur, le récipient et votre premier geste.",
    ],
    [
      ["Marcher dans une flaque de boue", "Le passage laisse une trace visible, même si l’obstacle se franchit facilement."],
      ["Voir quelqu’un boire sans relever le trouble", "La différence de réaction met l’accent sur votre propre seuil de confiance."],
      ["Retrouver le fond après avoir laissé le bassin tranquille", "Le temps d’observation peut faire partie de la réponse cherchée dans le rêve."],
    ],
    [
      ["Une eau sombre compte-t-elle comme une eau sale ?", "Elle peut simplement manquer de lumière. Souvenez-vous d’un dépôt, d’une texture ou d’une odeur avant d’adopter cette lecture."],
    ],
  ),

  "clear-water": frenchArticle(
    "Rêver d’eau claire et distinguer le fond",
    "Des cailloux visibles, une source froide ou une vitre d’eau immobile. Explorez ce que la transparence changeait dans votre rêve.",
    "L’eau claire peut évoquer une situation enfin lisible et la liberté de choisir à quelle distance s’en tenir.",
    [
      "Vous voyez des pierres pâles jusqu’au milieu du bassin, au point de croire que vous avez pied. En avançant un peu, vous comprenez que le fond est beaucoup plus loin. La scène peut laisser une impression de beauté et de vertige à la fois.",
      "Si vous étiez déjà porté par un courant, rapprochez la scène du rêve de [rivière](/dreams/river), qui donne davantage de place à la direction du mouvement. Si vous restiez sur la rive à suivre des silhouettes du regard, les [poissons en eau claire](/dreams/fish-in-clear-water) s’intéressent à ce que la transparence vous laissait voir.",
      "Le paysage peut être limpide et l’envie d’entrer encore incertaine. Demandez-vous quelle information la transparence vous donnait et quelle décision restait à prendre avec cette information.",
      "Lorsque les attentes deviennent explicites, on peut ressentir du soulagement, puis mesurer ce qu’elles demandent vraiment. La découverte du fond peut évoquer ce second temps.",
      "Une surface claire laisse passer le regard tout en conservant une profondeur. L’image se prête bien à l’idée d’un lien où les choses se disent et gardent leur complexité.",
      "La gratitude pour une eau disponible peut nourrir une lecture musulmane, surtout si vous la partagiez ou la recueilliez avec soin.",
      "Le motif biblique de l’eau vive peut inspirer une lecture centrée sur ce qui désaltère ou remet en mouvement. La soif et le geste du rêve donnent leur sens à l’association.",
      "Écrivez ce que vous pouviez voir depuis le bord et ce que vous avez découvert seulement en vous approchant.",
    ],
    [
      ["Boire à une source très froide", "Le soulagement et la surprise physique peuvent être les deux éléments à retenir."],
      ["Regarder le fond avec une autre personne", "Vous partagez une observation, avec la liberté de réagir chacun à sa manière."],
      ["Voir votre reflet sans parvenir à distinguer les pierres", "L’attention peut revenir vers votre propre présence au moment où vous cherchiez autre chose."],
    ],
    [
      ["Pourquoi marcher au bord si l’eau semblait accueillante ?", "Vous pouviez apprécier la scène et préférer rester libre de partir. Le plaisir d’observer vaut la peine d’être noté."],
    ],
  ),

  rain: frenchArticle(
    "Rêver de pluie et décider de rester dehors",
    "Un orage vous coince sous un auvent ou une bruine vous accompagne. Le sens du rêve change avec votre abri et votre destination.",
    "La pluie peut donner un climat à une attente, à un soulagement ou à un changement de programme.",
    [
      "Vous avez raté le dernier bus. Sous l’abri, vous entendez la pluie battre le toit, puis vous réalisez que pour la première fois de la journée, vous n’avez plus à vous presser. Le retard et le répit peuvent cohabiter dans la même scène.",
      "Lorsque les rues disparaissent sous l’eau et que le décor lui-même change, le rêve d’[inondation](/dreams/flood) permet de suivre cette montée. S’il reste surtout un courant à franchir, le rêve de [rivière](/dreams/river) s’intéresse au choix du passage. Sur [une plage en pleine tempête](/dreams/stormy-beach), le vent et la mer peuvent aussi déplacer les limites de votre abri.",
      "Votre destination compte. La pluie peut compliquer le retour chez vous, donner une raison de rester avec quelqu’un ou rendre une promenade enfin respirable. Cherchez ce que le ciel a changé dans vos projets.",
      "Le bruit de la pluie peut couvrir des pensées qui reviennent en boucle. Retrouvez la seconde où vous avez commencé à écouter ce bruit pour lui-même.",
      "Un imperméable oublié ou prêté est un petit objet narratif très parlant. Il peut faire apparaître la préparation, l’improvisation et la générosité dans le même paysage humide.",
      "Une lecture musulmane peut accueillir la pluie comme occasion de gratitude quand la terre ou un jardin en profitaient. La même scène peut comporter le souci légitime de rentrer à l’abri.",
      "La pluie qui tombe sur plusieurs maisons évoque, dans une perspective biblique, un bien reçu en partage. Voyez comment le rêve traite la différence entre ceux qui ont un toit et ceux qui attendent dehors.",
      "Relisez la scène en vous rappelant si vous protégiez un objet, une autre personne ou simplement votre temps.",
    ],
    [
      ["Entendre la pluie par une fenêtre entrouverte", "Le rêve peut chercher une présence sonore qui laisse intact votre espace."],
      ["Accepter qu’un inconnu partage son parapluie", "Vous découvrez la proximité d’un trajet commun de courte durée."],
      ["Voir la pluie commencer après des jours de chaleur", "Votre première réaction peut être une détente, même si la scène devient ensuite encombrante."],
    ],
    [
      ["Rêver d’averse signifie-t-il toujours qu’on est triste ?", "Vous pouviez être soulagé, contrarié, ravi ou indifférent. Le détail de votre geste sous l’averse donne une piste plus personnelle."],
    ],
  ),

  waterfall: frenchArticle(
    "Rêver d’une cascade et s’arrêter devant le bruit",
    "Une chute d’eau à contempler ou à franchir. L’écho, la hauteur et votre manière de vous approcher orientent la lecture.",
    "La cascade peut mettre en scène un élan arrivé à un point de bascule, avec l’attrait ou le vacarme qui l’accompagne.",
    [
      "À quelques pas de la chute, votre compagnon parle encore. Vous voyez ses lèvres bouger et n’entendez plus sa voix. La grandeur du paysage peut vous plaire, tout en vous laissant seul avec votre impression.",
      "Quand c’était surtout l’idée de perdre pied qui comptait, retrouvez le rêve de [noyade](/dreams/drowning) et comparez les points d’appui dont vous disposiez.",
      "Dans une cascade, une eau qui suivait son trajet change brusquement de niveau. Cela peut rappeler une démarche longtemps préparée qui prend soudain de l’ampleur. Le point de vue placé en haut ou en bas indique à quel moment vous entrez dans l’histoire.",
      "Recherchez ce qui vous attirait vers le bruit. S’y abriter peut procurer un moment où aucun commentaire n’arrive jusqu’à vous. S’en éloigner peut vous permettre de recommencer à parler.",
      "Le rideau d’eau qui cache un sentier laisse imaginer un espace derrière l’événement spectaculaire. Le rêve réserve parfois sa scène la plus intime à cet arrière-plan.",
      "Si vous abordez le rêve depuis une sensibilité musulmane, prenez le temps d’observer les gestes de mesure. Ils peuvent vous ramener à ce que vous saviez pouvoir porter et à ce qui dépassait votre prise.",
      "Le paysage peut appeler une lecture biblique de la puissance de la création. Le fait de vous sentir petit devant lui peut susciter de l’émerveillement, de l’inquiétude ou les deux.",
      "Inscrivez d’abord le son dont vous vous souvenez. Ajoutez la première parole prononcée après vous être éloigné, si elle revient.",
    ],
    [
      ["Passer derrière le rideau d’eau", "Le décor cesse d’être un spectacle de face et devient un lieu que vous explorez."],
      ["Regarder la chute depuis une passerelle", "Le support sous vos pieds laisse plus de place à l’observation de la force de l’eau."],
      ["Revenir en arrière pour entendre une voix", "La conversation prend la priorité sur le spectacle."],
    ],
    [
      ["Et si j’avais envie de sauter sans jamais le faire ?", "Arrêtez votre description au bord. Le rêve peut s’intéresser à l’élan et à ce que vous éprouvez en restant libre de choisir le moment du geste."],
    ],
  ),

  death: frenchArticle(
    "Rêver de la mort et reconnaître ce qui s’achève",
    "Dans un rêve de mort, le silence, le décor et les gestes après l’annonce peuvent éclairer le sentiment de fin.",
    "La mort en rêve peut rendre sensible une fin dont vous mesurez soudain les conséquences.",
    [
      "Tout le monde est debout autour d’une table intacte, la main sur le dossier d’une chaise. Vous savez que quelque chose est terminé et personne ne s’est encore assis. L’impression d’un monde suspendu peut survivre au réveil alors que l’identité de la personne a disparu.",
      "Si vous vous souvenez d’un visage, la scène de [quelqu’un qui meurt](/dreams/someone-dying) vous aidera à regarder de près ce qui vous liait à cette personne.",
      "Le mot « mort » recouvre une foule de récits. Quelquefois, la nouvelle tombe et le rêve commence après. Quelquefois, on assiste à une extinction lente. Le rythme permet de préciser à quelle sorte de fin vous étiez confronté.",
      "On peut éprouver de la peine pour une situation que l’on a soi-même choisi de quitter. Le rêve donne une place à ce mélange lorsque les gestes du départ et ceux de la vie quotidienne se côtoient.",
      "Dans certains récits, l’élément décisif est le silence après la fin. Le rêve ouvre alors du temps pour constater ce qui manque et voir ce qui continue autour.",
      "Une sensibilité musulmane peut conduire à méditer sur le temps dont on dispose et sur les liens que l’on souhaite entretenir. Le rêve ne dit rien de la durée de la vie de qui que ce soit.",
      "La perspective biblique offre des images pour pleurer et chercher de l’espérance. Vous pouvez accueillir l’un de ces mouvements, selon ce qui s’est réellement passé dans la scène.",
      "Donnez un nom à l’émotion qui restait après la dernière image. Écrivez ensuite ce que vous croyiez définitivement terminé dans la scène.",
    ],
    [
      ["Recevoir une annonce dans un lieu quotidien", "Le rêve met côte à côte l’irréversibilité de la nouvelle et le rythme ordinaire du lieu."],
      ["Voir un jardin se vider au fil de la scène", "Une fin diffuse peut se faire sentir sans annonce et sans visage précis."],
      ["Entendre la musique reprendre après un long silence", "Le retour d’un son peut concentrer votre étonnement devant la vie qui se poursuit."],
    ],
    [
      ["Rêver de la mort annonce-t-il un décès ?", "Un rêve ne permet pas de prévoir un décès. La scène peut se comprendre à partir de la fin vécue dans le rêve et de ce que vous éprouviez à cet instant."],
    ],
  ),

  "someone-dying": frenchArticle(
    "Rêver que quelqu’un meurt et rester à ses côtés",
    "Un proche, un inconnu ou une voix au téléphone. Explorez la place que vous occupiez au moment de la mort dans le rêve.",
    "Voir quelqu’un mourir peut éveiller la peur de perdre le lien ou l’impuissance à changer ce qui arrive.",
    [
      "Vous restez au bout du lit. On vous a confié le manteau de la personne et vous ne savez plus si elle vous l’a demandé. Ce détail pratique peut condenser votre envie de lui être utile au moment où la situation vous échappe.",
      "Lorsque la personne est déjà morte dans la vie et que le rêve commence avec des retrouvailles, la page sur [un défunt qui revient](/dreams/dead-person) aborde précisément cette rencontre.",
      "Reprenez la dernière chose que vous avez dite ou gardée pour vous. Un rêve de ce type peut donner beaucoup de poids à la manière d’accompagner, surtout lorsque la scène n’offre aucun moyen de modifier son cours.",
      "Si la personne est bien vivante, une simple séparation à venir, un déménagement ou une conversation laissée en suspens peut rendre son absence imaginable. La peur éprouvée mérite une place dans le récit sans devenir un fait à son sujet.",
      "Un visage inconnu peut laisser au premier plan la position du témoin. Votre manière de rester présent est alors un repère plus solide que les tentatives d’identifier la personne.",
      "Dans une lecture musulmane, les gestes de présence et de sollicitude peuvent trouver un écho dans votre manière d’entourer les personnes vulnérables. Ce rêve ne vous renseigne pas sur leur avenir.",
      "Une approche biblique peut s’attacher à la veille, à la peur et à la présence offerte jusque dans le silence. Elle laisse ouverte la possibilité de rester là quand peu de mots semblent convenir.",
      "Notez le geste par lequel vous étiez encore en relation avec la personne au dernier moment du rêve.",
    ],
    [
      ["Voir un ami mourir après lui avoir tenu la main", "Le contact donne à l’accompagnement une place concrète dans cette scène."],
      ["Apprendre la mort au téléphone et demander qu’on répète", "La difficulté d’entendre ou d’admettre la phrase peut être le cœur du rêve."],
      ["Assister à la mort d’un inconnu dans un lieu public", "Regarder ce que font les témoins aide à comprendre le rôle que vous vous sentiez en mesure de prendre."],
    ],
    [
      ["Et si je n’étais pas triste dans le rêve ?", "Une scène irréelle peut laisser de la sidération, du calme ou une attention très pratique. Cherchez l’impression exacte qui vous habitait sans juger la relation sur cette seule réaction."],
    ],
  ),

  "dead-person": frenchArticle(
    "Rêver d’une personne décédée qui revient vous voir",
    "Vous revoyez un défunt à table, dans la rue ou lors d’une conversation. Les détails familiers donnent une piste de lecture.",
    "Une personne décédée peut reparaître dans un rêve à travers une voix, une habitude ou une parole que vous gardez en mémoire.",
    [
      "Vous croisez le défunt dans une file d’attente. Il déplace son sac comme il le faisait toujours pour vous laisser passer. C’est parfois ce mouvement bien connu, plutôt qu’un grand discours, qui rend la rencontre bouleversante.",
      "Si le lien familial et les souvenirs communs dominaient, le rêve d’[un proche de la famille décédé](/dreams/dead-relative) explore cette dimension.",
      "Laissez revenir la manière dont la rencontre s’est faite. Vous pouviez très bien savoir que la personne était morte et lui parler comme si cela ne changeait rien pour quelques secondes. Ces deux niveaux coexistent souvent dans le récit que l’on fait au réveil.",
      "La mémoire conserve des manières de rire, d’attendre ou d’appeler quelqu’un par son prénom. Un rêve peut remettre un de ces détails au premier plan, longtemps après qu’on a cessé d’y penser au quotidien.",
      "Un défunt qui repart par une porte connue peut ramener l’attention vers un lieu partagé. Demandez-vous ce qu’il représente encore pour vous, indépendamment de la fin de la scène.",
      "Une lecture musulmane peut conduire à une prière ou à un souvenir reconnaissant, selon vos convictions. Les paroles du rêve n’établissent pas l’état du défunt et ne créent aucune obligation.",
      "Le souvenir des morts et l’espérance peuvent se côtoyer dans une lecture biblique. La tendresse d’un geste demeure perceptible même quand le rêve ne dit rien sur l’au-delà.",
      "Inscrivez un détail de sa voix ou de ses gestes, puis un souvenir réel auquel ce détail vous fait penser.",
    ],
    [
      ["Reprendre une conversation banale", "La familiarité du lien peut revenir par les choses ordinaires que vous faisiez ensemble."],
      ["Reconnaître le défunt sans le voir de face", "Une allure, une silhouette ou une voix peut porter l’essentiel de votre souvenir."],
      ["Voir la personne repartir sans avoir pu la rejoindre", "La distance qui reste peut faire remonter le désir de reprendre une conversation interrompue."],
    ],
    [
      ["Puis-je prendre ses paroles comme un message vérifié ?", "Le rêve ne confirme pas leur origine. Vous pouvez garder les mots qui vous touchent et les considérer comme une expérience de mémoire ou de réflexion."],
    ],
  ),

  funeral: frenchArticle(
    "Rêver d’un enterrement et chercher sa place",
    "Une cérémonie discrète, un cortège ou une salle trop pleine. Observez comment vous preniez part à l’enterrement.",
    "Un enterrement en rêve peut donner une forme collective à une séparation dont chacun vit un aspect différent.",
    [
      "Vous entrez le dernier et une personne se décale pour vous faire de la place. Tout le monde semble connaître la suite de la cérémonie. Vous regardez surtout cette chaise libre et vous vous demandez auprès de qui vous avez envie de rester.",
      "Pour une scène centrée sur les circonstances de l’annonce, remontez vers le rêve où [quelqu’un meurt](/dreams/someone-dying). Ici, les gestes accomplis ensuite occupent la première place. Dans [la visite à une tombe](/dreams/visiting-a-grave), ces gestes ont lieu loin de l’assemblée et à votre rythme.",
      "Un enterrement rassemble parfois des personnes qui ne se voyaient plus. Si c’étaient ces retrouvailles qui vous troublaient, la scène peut concerner autant les relations entre les vivants que le besoin de rendre hommage.",
      "Un rituel donne une suite d’actions à accomplir quand on ne sait plus quoi dire. Regardez si le déroulement des choses vous rassurait ou vous empêchait de prendre le temps dont vous aviez besoin.",
      "Offrir des fleurs, fermer une porte ou marcher avec un cortège met une trace matérielle sur un changement difficile à saisir. Le plus petit de ces gestes peut avoir plus de poids que la cérémonie entière.",
      "Dans un regard musulman, les funérailles peuvent rappeler la dignité du défunt et la responsabilité de rester présent auprès des vivants. L’important est ce que le rêve fait de votre participation.",
      "Dans un regard biblique, le fait de pleurer ensemble peut compter à lui seul. Une communauté apparaît parfois à travers la personne qui reste près de vous sans chercher les mots justes.",
      "Décrivez le moment où vous avez compris ce que les autres attendaient de vous et la manière dont vous y avez répondu.",
    ],
    [
      ["Arriver après la cérémonie", "Le retard peut concentrer votre regret de n’avoir pu prendre part à un geste commun."],
      ["Porter des fleurs que personne ne prend", "Le rêve fait ressortir l’écart entre l’attention que vous vouliez offrir et la place disponible pour l’accueillir."],
      ["Rester après le départ des invités", "Vous prenez peut-être le temps personnel que le déroulement collectif ne vous donnait pas."],
    ],
    [
      ["Que faire si je ne savais pas qui était enterré ?", "Relevez l’ambiance, les personnes venues et votre rôle. Une scène d’adieu peut rester intelligible même lorsque le rêve ne nomme pas la perte."],
    ],
  ),

  "being-killed": frenchArticle(
    "Rêver d’être tué et perdre toute possibilité de répondre",
    "Attaque, sidération ou réveil brutal. Retrouvez l’instant où vous avez senti que le rêve vous enlevait la possibilité de choisir.",
    "Rêver d’être tué peut donner une forme extrême à l’impression d’être coincé ou privé de réponse.",
    [
      "Vous cherchez à dire une phrase et vous comprenez d’un coup que personne ne vous laisse le temps de la finir. L’attaque a peut-être pris toute la place ensuite. Revenez à cet instant précis où vous avez perdu la possibilité de parler, de vous déplacer ou de demander du secours.",
      "Dans le rêve de [sa propre mort](/dreams/own-death), la scène peut commencer par une disparition déjà accomplie. Cette autre piste convient si vous ne vous souvenez d’aucune attaque.",
      "Une agression par une personne connue peut vous ramener à un désaccord ou à la sensation que sa version des faits occupe tout l’espace. Dans la scène, la personne peut aussi simplement avoir pris le visage le plus marquant de la journée.",
      "Quand le rêve vous laisse sans choix, l’intérêt de la lecture peut être de retrouver les dernières options que vous aperceviez encore. Cela remet des détails dans un souvenir dominé par la peur.",
      "Le regard qui se détache du corps ou le son qui s’arrête marquent parfois une coupure narrative. Dans ce cas, cherchez de quel côté de la coupure se trouve l’émotion la plus vive.",
      "Une lecture musulmane peut accueillir l’effroi sans rendre la personne rêvée responsable d’un danger réel. Vous pouvez vous attarder sur ce qui vous aide à retrouver un sentiment de protection une fois réveillé.",
      "Dans une perspective biblique, le droit de crier dans une situation sans issue a sa place. L’attention peut se porter sur la voix que vous cherchiez et sur la personne à laquelle elle s’adressait.",
      "Écrivez les deux dernières secondes du rêve à la première personne, puis indiquez le détail qui vous a fait sentir que vous étiez de nouveau réveillé.",
    ],
    [
      ["Reconnaître l’agresseur au dernier moment", "La surprise de voir son visage peut peser autant que la scène elle-même."],
      ["Se réveiller juste avant le choc", "L’anticipation et l’absence d’issue peuvent suffire à expliquer l’intensité laissée par le rêve."],
      ["Voir la scène depuis l’extérieur après l’attaque", "Le changement de point de vue peut offrir la distance qui manquait pendant la scène."],
    ],
    [
      ["Dois-je éviter la personne qui m’a attaqué dans le rêve ?", "Le rêve ne donne pas d’information fiable sur ses intentions. Vous pouvez réfléchir à ce que vous avez éprouvé et examiner vos relations à partir de situations réelles."],
    ],
  ),

  "killing-someone": frenchArticle(
    "Rêver de tuer quelqu’un et mesurer la portée du geste",
    "Un geste subi, voulu ou immédiatement regretté. Examinez ce qui se déroulait avant et après la scène, et vos réactions.",
    "Un acte mortel dans un rêve peut mettre au premier plan la colère, la peur d’aller trop loin ou le poids d’un geste irréversible.",
    [
      "Vous vous rappelez bien le silence qui a suivi. Les secondes précédentes sont floues et, dans le rêve, vous cherchez déjà à comprendre votre propre geste. Cette réaction peut être le meilleur point de départ.",
      "Lorsque le rêve vous place à l’autre bout de la scène, la page sur [le fait d’être tué](/dreams/being-killed) aborde plus directement la perte de contrôle.",
      "Comparez le rôle que vous pensiez jouer et ce qui se produit réellement. La violence peut surgir après une longue dispute dans le rêve. Elle peut aussi apparaître d’un coup, et vous laisser incrédule face à votre propre place dans le récit.",
      "Une dispute ordinaire laisse parfois la crainte d’avoir dit une phrase qui change la relation. Le rêve peut amplifier ce sentiment d’irréversibilité sans traduire un souhait de nuire.",
      "Ce qui occupait la scène ensuite mérite de l’attention. Vous pouviez être préoccupé par l’absence de l’autre, par le regard des témoins ou par la difficulté de comprendre ce qui s’était passé.",
      "Dans une lecture musulmane, les choix que vous faites éveillé restent le point de référence. Sur le plan personnel, le contraste entre la colère du rêve et le respect que vous souhaitez garder peut devenir un sujet de réflexion.",
      "Une perspective biblique peut ouvrir une réflexion sur la colère, la responsabilité et la possibilité de reconnaître un tort. Le rêve ne suffit pas à décider qu’un tort réel a été commis.",
      "Notez l’émotion qui arrive immédiatement après le geste, sans compléter les parties du récit dont vous ne vous souvenez pas.",
    ],
    [
      ["Découvrir les conséquences seulement après le geste", "La scène peut tourner autour de la prise de conscience tardive et de la peur qu’il soit impossible de revenir en arrière."],
      ["Reconnaître dans la scène une dispute familière", "Retrouvez la phrase qui précède la rupture. Elle peut porter une part de la tension que le rêve amplifie."],
      ["Chercher d’abord à comprendre ce qui s’est passé", "Le trouble face à votre rôle tient plus de place que le geste dans ce souvenir."],
    ],
    [
      ["Ce rêve révèle-t-il une envie réelle de faire du mal ?", "Un scénario rêvé ne suffit pas à décrire vos intentions éveillées. Vous pouvez examiner la peur, la colère ou le regret qu’il a fait surgir, sans vous définir par cette image."],
    ],
  ),

  "dead-relative": frenchArticle(
    "Rêver d’un membre de la famille décédé",
    "Retrouver une tante, un frère ou un grand-parent en rêve. Les lieux de famille et les souvenirs partagés aident à lire la scène.",
    "Un proche décédé peut faire revenir les gestes et les rôles d’une famille à l’époque où vous le fréquentiez.",
    [
      "Vous participez à un repas comme autrefois et votre tante remet les verres au même endroit. Vous avez le même âge qu’aujourd’hui et la cuisine ressemble à celle de votre enfance. Cette superposition d’époques peut dire beaucoup de votre place autour de la table.",
      "Lorsque c’est votre mère ou votre père qui revient, la page sur [un parent décédé](/dreams/dead-parent) s’attache plus précisément à cette relation.",
      "Interrogez la présence des autres membres de la famille. Rencontrer votre proche seul peut vous ramener à une complicité précise. Le retrouver au milieu de tous ravive parfois la manière dont il reliait les gens entre eux.",
      "Les anniversaires, les recettes et les maisons transmises remettent des souvenirs en circulation. Un rêve peut venir au moment où vous participez à l’un de ces gestes en tenant pour la première fois une autre place.",
      "Une clé, une recette ou une expression familiale peut porter une histoire de transmission. Regardez si l’objet vous est donné, confié un instant ou simplement montré.",
      "Dans une perspective musulmane personnelle, le souvenir peut inspirer une invocation ou un geste de bienveillance. Votre manière de rester lié à cette personne peut se poursuivre indépendamment du rêve.",
      "La mémoire des générations tient une place dans la Bible. Vous pouvez observer avec douceur ce qui vous a été transmis et ce que vous souhaitez aujourd’hui transmettre à votre tour.",
      "Relevez un objet ou une phrase que seul ce membre de la famille pouvait apporter au rêve. Cherchez ensuite qui, dans votre vie, se souvient aussi de ce détail.",
    ],
    [
      ["Revoir le proche lors d’une fête de famille", "La rencontre peut raviver la manière dont il occupait une place singulière parmi les autres."],
      ["Recevoir une chose qui lui appartenait", "Le rêve peut se nouer autour de ce que vous souhaitez garder de votre lien."],
      ["Être le seul à remarquer sa présence", "Votre souvenir de la personne peut avoir une dimension intime, même dans une histoire partagée par toute la famille."],
    ],
    [
      ["Pourquoi rêver d’un proche longtemps après sa disparition ?", "Un lieu, un objet ou un changement de rôle peut raviver un souvenir bien des années après. Regardez ce qui composait exactement les retrouvailles."],
    ],
  ),

  "own-death": frenchArticle(
    "Rêver de sa propre mort et regarder ce qui continue",
    "Voir sa propre disparition ou observer la vie qui suit. Repérez ce que le rêve vous laisse encore voir, dire ou choisir.",
    "Sa propre mort en rêve peut faire apparaître la place tenue dans une histoire et ce qui continue lorsque vous vous en retirez.",
    [
      "Vous comprenez que vous êtes mort et voyez les gens chercher votre nom sur une feuille. Une part de vous voudrait leur dire où regarder. La scène peut frapper par ce décalage entre ce que vous savez et votre impossibilité d’intervenir.",
      "Si vous vous souvenez avant tout d’une agression et de la recherche d’une issue, le rêve où [vous êtes tué](/dreams/being-killed) se lit à partir de cette menace.",
      "La scène peut se poursuivre au-delà de votre disparition et rester étonnamment ordinaire. Regardez qui reprend vos habitudes, qui vous cherche et quelles choses n’ont pas bougé. Votre point de vue raconte souvent autant que la disparition.",
      "Si vous passez votre temps à organiser ou à rassurer, l’idée que des choses continuent en votre absence peut faire naître du soulagement en même temps que de la peine. Gardez les deux impressions si elles se présentent.",
      "La disparition du personnage principal permet parfois de revoir des gestes familiers depuis la périphérie. Dans cet espace, une place occupée par habitude peut redevenir visible.",
      "Une lecture musulmane peut inviter à prendre au sérieux le temps présent et les responsabilités librement assumées. Le rêve ne prédit pas le moment de la mort.",
      "La perspective biblique peut mettre en avant l’humilité devant ce qui continue au-delà de soi. Selon votre rêve, la pensée de ce que vous laissez aux autres peut prendre la forme d’une relation, d’un geste ou d’un souvenir.",
      "Détachez la scène où vous mourez du premier événement qui a lieu ensuite. Décrivez ce que vous cherchez à voir dans chacun des deux moments.",
    ],
    [
      ["Regarder vos proches poursuivre un déjeuner", "Votre attention peut se poser sur ce que vous apportez à leurs habitudes et sur ce qu’ils savent continuer seuls."],
      ["Vouloir corriger la façon dont on raconte votre histoire", "Le besoin de rester maître de votre récit occupe peut-être encore la scène."],
      ["Éprouver du calme en vous retirant", "Le rêve peut donner de l’espace au soulagement de déposer un rôle qui vous demande beaucoup."],
    ],
    [
      ["Si je meurs en rêve, est-ce un présage pour moi ?", "La scène ne prédit rien sur votre durée de vie. Vous pouvez la relire à partir de ce que vous pensiez laisser et de la position depuis laquelle vous le regardiez."],
    ],
  ),

  "dead-parent": frenchArticle(
    "Rêver d’un parent décédé, père ou mère",
    "Une réponse attendue, un trajet en voiture ou un geste familier. Explorez ce que la présence de votre parent changeait dans le rêve.",
    "Un parent décédé peut revenir en rêve avec une manière reconnaissable de vous écouter, d’agir ou de vous laisser vous débrouiller.",
    [
      "Vous cherchez une adresse et votre mère sort son ancien carnet du tiroir. Ou votre père vous laisse prendre le volant sur une route qu’il connaissait par cœur. La scène peut remettre en mouvement la manière dont vous receviez une aide et dont vous appreniez à faire sans elle.",
      "Avec [un autre membre de la famille décédé](/dreams/dead-relative), regardez comment les souvenirs communs et les habitudes collectives façonnent la scène.",
      "Certaines rencontres sont douces, d’autres reprennent un désaccord jamais vraiment réglé. Relevez le ton de la conversation. Il peut vous aider à comprendre quelle part du lien avait besoin de refaire surface cette nuit-là.",
      "Un changement dans votre vie d’adulte peut remettre en jeu ce que vous avez appris de votre parent et ce que vous avez construit à votre manière. Son retour peut raviver la question de votre autonomie.",
      "Rendre un objet ou prendre le relais dans une tâche familière donne une forme visible aux rôles qui ont changé. Ce genre de geste peut évoquer autant la continuité que le manque.",
      "Dans une sensibilité musulmane, penser à un parent disparu peut offrir une occasion de gratitude, de prière ou de générosité à sa mémoire. Un rêve ne permet pas de connaître sa volonté.",
      "Dans une perspective biblique, honorer un parent peut aussi vouloir dire regarder le lien avec vérité, y compris là où il était compliqué. La scène peut laisser de la place à la reconnaissance et aux questions restées ouvertes.",
      "Écrivez la question que vous lui posiez, ou celle que vous aimeriez lui poser aujourd’hui, et relisez-la pour voir ce qu’elle dit de votre moment présent.",
    ],
    [
      ["Entendre son conseil avant de choisir seul", "La scène rapproche le souvenir de son soutien et une décision que vous prenez désormais à votre manière."],
      ["Porter pour lui un bagage autrefois trop grand pour vous", "Le changement de rôle peut rendre palpable le temps passé depuis vos souvenirs communs."],
      ["Repartir après une dispute sans la résoudre", "Votre rêve peut rouvrir une tension ancienne tout en vous laissant libre de mettre fin à la conversation."],
    ],
    [
      ["Pourquoi me parle-t-il comme lorsque j’étais enfant ?", "Un rêve peut remettre ensemble l’âge que vous aviez avec lui et celui que vous avez aujourd’hui. Ce mélange aide parfois à voir comment ses paroles continuent de résonner."],
    ],
  ),

  baby: frenchArticle(
    "Rêver d’un bébé et trouver comment s’en occuper",
    "Un bébé vous est confié, vous suit du regard ou s’apaise enfin. Le premier besoin que vous remarquez éclaire la scène.",
    "Un bébé en rêve peut susciter l’envie de prendre soin d’un lien qui commence et l’hésitation sur la manière de vous y prendre.",
    [
      "Au milieu d’une fête, on vous tend un bébé avec son manteau. Vous ne connaissez ni les habitudes de l’enfant ni la personne qui reviendra le chercher. Le sentiment d’être chargé de quelqu’un peut arriver avant même que vous ayez le temps de vous attendrir.",
      "Lorsque l’enfant vient tout juste d’arriver et que vous découvriez son visage, la page sur [le nouveau-né](/dreams/newborn-baby) s’attarde sur cette première rencontre.",
      "Commencez par ce que le bébé faisait. Un regard qui attend, un poids qui s’abandonne et un geste qu’il répète orientent votre attention vers des besoins différents.",
      "Dans un rôle nouveau, on peut être très attentif aux autres tout en se demandant qui vous expliquera les règles. La présence du bébé peut faire jouer ces deux attentes ensemble.",
      "Ce petit personnage oblige à ralentir pour voir ce qui se passe à hauteur de ses mains. La scène peut gagner de l’intérêt une fois que vous avez retrouvé ce changement d’échelle.",
      "Dans une lecture musulmane, être chargé d’un soin peut évoquer une responsabilité confiée. La façon dont les personnes présentes vous relaient donne une dimension concrète à cette réflexion.",
      "Une sensibilité biblique peut voir dans l’accueil d’un enfant une attention portée à une personne qui dépend des autres. Regardez où cette attention apparaît dans le rêve.",
      "Notez ce que vous espériez que quelqu’un vous explique et ce que vous avez découvert par vous-même.",
    ],
    [
      ["Recevoir un bébé sans aucune explication", "Votre réaction dit comment vous abordez un rôle avant d’en connaître les limites."],
      ["Suivre son regard vers un coin de la pièce", "L’enfant peut attirer votre attention sur un détail auquel les adultes ne prêtaient plus attention."],
      ["Trouver un autre adulte pour le prendre un instant", "Le relais peut être la première chose qui rend la situation agréable ou soutenable."],
    ],
    [
      ["Rêver d’un bébé traduit-il toujours une envie d’enfant ?", "Le rêve peut partir d’un désir de famille, d’une scène vue dans la journée ou de l’expérience de veiller sur quelque chose de récent. Reprenez le geste qui vous a le plus marqué."],
    ],
  ),

  "newborn-baby": frenchArticle(
    "Rêver d’un nouveau-né et découvrir son visage",
    "Un enfant vient de naître et chacun s’approche à sa façon. Le premier regard et les gestes hésitants donnent des indices.",
    "Un nouveau-né en rêve peut évoquer un commencement dont vous découvrez les détails en temps réel.",
    [
      "Quelqu’un vient d’ouvrir le lange et la pièce se tait un instant. Vous essayez de distinguer la couleur des yeux. Le rêve peut s’attarder précisément là, au moment où ce que tout le monde attendait devient une présence singulière.",
      "Si l’instant le plus net est celui où l’enfant change de bras, comparez avec [tenir un bébé dans ses bras](/dreams/holding-a-baby).",
      "Qui connaissait déjà le prénom ? Qui regardait sans savoir quoi faire ? Ces petites différences aident à distinguer la joie de la découverte et l’impression d’arriver dans une histoire déjà écrite par les autres.",
      "Une fois des mois d’attente terminés, on peut éprouver une étrange lenteur intérieure. Le temps d’apprendre à reconnaître ce qui commence ne suit pas toujours celui des annonces.",
      "La première empreinte, un bonnet trop grand ou une couverture préparée d’avance disent quelque chose de l’écart entre la préparation et l’accueil réel.",
      "Dans une sensibilité musulmane, la naissance peut éveiller gratitude et bienveillance. Le rêve laisse cette gratitude s’exprimer à travers une attention concrète, comme la façon dont on fait place au plus petit.",
      "La fragilité d’un nouveau-né peut, dans une lecture biblique, rappeler le soin dû aux commencements modestes. Voyez quelle part de préparation laisse encore la place à la surprise.",
      "Écrivez trois choses nouvelles que vous avez réellement remarquées dans la scène. Évitez de compléter avec ce que vous supposiez avant de voir l’enfant.",
    ],
    [
      ["Rencontrer le nouveau-né avant que les autres n’arrivent", "L’instant peut vous offrir une découverte à votre rythme, avant la foule et ses commentaires."],
      ["Chercher le prénom déjà choisi", "Une part du rêve porte sur la manière dont on donne un nom à ce qui commence."],
      ["Voir le bébé dormir malgré l’agitation des adultes", "Son calme fait ressortir le décalage entre l’événement et le bruit qui l’entoure."],
    ],
    [
      ["Que signifie ne pas bien voir le visage du nouveau-né ?", "Vous pouviez sentir sa présence avant de savoir à quoi elle ressemblait. Relevez quelles autres informations étaient déjà accessibles, par exemple sa voix ou son poids."],
    ],
  ),

  "crying-baby": frenchArticle(
    "Rêver d’un bébé qui pleure et écouter l’origine du cri",
    "Des pleurs qui s’arrêtent près de vous ou traversent un mur. Repérez ce que vous avez entendu et votre première réaction.",
    "Les pleurs d’un bébé peuvent faire sentir l’urgence d’une demande à laquelle il vous manque encore des mots pour répondre.",
    [
      "Vous réglez le volume d’une radio et, quand la pièce devient silencieuse, le cri est encore là. Pendant quelques secondes, vous vous demandez d’où il vient et si quelqu’un d’autre l’a entendu. Cette recherche peut compter davantage que la résolution des pleurs.",
      "Si le cri s’est arrêté au moment où vous avez pris l’enfant, rapprochez l’instant du rêve où vous [tenez un bébé](/dreams/holding-a-baby).",
      "On peut savoir que quelque chose ne va pas et chercher encore la bonne manière de le dire. Le rêve peut placer cette situation du côté de l’enfant, de la personne qui écoute ou des deux.",
      "Quand on se sent responsable du calme d’une pièce entière, un cri suffit à faire accélérer les gestes. Revenez au moment où vous étiez encore en train de reconnaître le besoin.",
      "Les pleurs perdent parfois leur caractère alarmant dès que le bébé voit un visage familier. Dans ce cas, votre présence peut être la réponse que le récit cherchait.",
      "Dans une lecture musulmane, l’attention au petit peut rappeler la valeur de la douceur face à une demande répétée. Observez aussi qui se rend disponible lorsque vos propres forces diminuent.",
      "Les images bibliques de la plainte et de l’écoute peuvent orienter le regard vers ce qui a été entendu. La scène peut montrer une présence patiente avant tout apaisement.",
      "Sur votre carnet, séparez le son, le geste que vous avez tenté et le moment où votre propre respiration a changé.",
    ],
    [
      ["Entendre les pleurs à travers une cloison", "Le besoin se laisse entendre avant que vous sachiez à qui il appartient."],
      ["Trouver quelqu’un qui distingue la voix de l’enfant", "Le geste du relais ou la connaissance de cette personne peut être le détail le plus rassurant."],
      ["Entendre le bébé se calmer lorsque vous parlez", "La scène accorde autant d’importance au ton de votre voix qu’à vos actions."],
    ],
    [
      ["Le rêve a continué alors que le bébé pleurait encore. Comment l’interpréter ?", "Prenez en compte l’effort de demeurer auprès de lui alors que la situation durait. Il y a déjà là une histoire, même sans apaisement final."],
    ],
  ),

  "baby-boy": frenchArticle(
    "Rêver d’un petit garçon et entendre ce qu’on attend de lui",
    "Un bébé garçon reçoit un prénom ou passe d’un bras à l’autre. Les attentes exprimées par l’entourage éclairent le rêve.",
    "Un petit garçon peut mettre en relief les attentes que les autres déposent autour d’un nouveau venu.",
    [
      "On vous présente un bébé et quelqu’un annonce qu’il a « déjà le regard de son grand-père ». Vous vous souvenez mieux de cette phrase que du visage. Le rêve peut s’intéresser à la vitesse avec laquelle l’entourage raconte déjà une vie qui commence.",
      "L’article sur [le nouveau-né](/dreams/newborn-baby) vous invite à comparer ce qui se disait autour de l’enfant et ce que vous pouviez observer de lui.",
      "Cherchez l’instant où vous avez appris que c’était un garçon. Était-ce important pour vous, pour la personne qui parlait ou simplement un détail ? La place de cette annonce dans le récit fournit une piste plus précise qu’une idée générale sur les garçons.",
      "Les comparaisons familiales peuvent rassurer et peser à la fois. Un rêve peut faire entendre ces deux effets à travers une phrase enthousiaste reçue avec hésitation.",
      "Un prénom transmis met dans la même pièce une histoire plus ancienne et quelqu’un qui commence la sienne. Regardez ce que vous espériez voir continuer et la marge que vous laissiez à la nouveauté.",
      "Une lecture musulmane peut se centrer sur la manière d’accueillir et de prendre soin d’un enfant. Elle laisse aux personnes présentes la responsabilité de l’attention qu’elles donnent, quels que soient leurs espoirs.",
      "Dans une perspective biblique, un prénom donné à un enfant peut rappeler la force des histoires transmises. Le rêve permet d’éprouver leur poids à côté de la liberté de ce qui commence.",
      "Recopiez la première parole dite à propos du garçon, puis écrivez ce que vous aviez remarqué de lui avant de l’entendre.",
    ],
    [
      ["Écouter les adultes chercher une ressemblance", "Leurs phrases peuvent donner à voir l’histoire familiale qu’ils voudraient prolonger."],
      ["Proposer un prénom que personne ne connaît", "La scène peut donner de l’espace à un commencement qui vous semble singulier."],
      ["Observer l’enfant alors que les autres parlent de son avenir", "Votre intérêt peut se porter sur sa présence actuelle et sur ce qu’il fait déjà de sa propre initiative."],
    ],
    [
      ["Ce rêve permet-il de connaître le sexe d’un futur bébé ?", "Un rêve n’apporte aucune information fiable sur une grossesse ou sur un futur enfant. Son intérêt ici tient à la place donnée à ce détail dans la scène."],
    ],
  ),

  "baby-girl": frenchArticle(
    "Rêver d’une petite fille et rencontrer une présence nouvelle",
    "Un bébé fille capte votre regard dans une scène que les adultes commentent. Repérez ce qui vous surprenait chez elle.",
    "Une petite fille en rêve peut rendre sensible l’écart entre la présence d’un enfant et les premières histoires que l’on raconte à son sujet.",
    [
      "Dans le salon, on change trois fois la place du berceau pour prendre une photo. La petite fille glisse une main hors de la couverture et c’est ce mouvement minuscule que vous retenez. À cet instant, elle existe pour vous en dehors de la scène que les adultes avaient préparée.",
      "Si vous vous souvenez surtout de ce qui se passait quand l’enfant a été confiée à vos bras, reprenez le rêve de [tenir un bébé](/dreams/holding-a-baby).",
      "Le rêve peut faire surgir le prénom d’une personne aimée, une pièce de votre enfance ou un vêtement que vous n’aviez pas revu depuis longtemps. Le chemin de ces associations reste personnel, même lorsque les objets ressemblent à ceux d’autres familles.",
      "Regardez à quel moment vous aviez l’impression de la rencontrer vraiment. Cela peut correspondre, dans une relation présente, à l’envie de découvrir quelqu’un autrement que par ce que votre entourage en dit.",
      "Dans la photo que l’on voudrait réussir, tout doit rester à sa place. La main qui bouge apporte un détail que personne n’avait prévu et rend sa présence singulière.",
      "Une lecture musulmane peut partir de l’accueil que reçoit l’enfant. Si des personnes s’affairent autour d’elle, recherchez un geste qui prend en compte son confort et sa présence.",
      "Dans une approche biblique, accueillir une enfant peut mettre en lumière la dignité reconnue à quelqu’un dès son arrivée. L’attitude des personnes autour d’elle donne du relief à ce thème.",
      "Notez une chose que la petite fille a faite et une phrase qu’on a dite à son sujet. Comparez ce que ces deux souvenirs vous ont laissé.",
    ],
    [
      ["Croiser son regard à l’écart des autres", "L’instant peut laisser une trace personnelle, à distance des idées formulées autour de sa venue."],
      ["Reconnaître un vêtement de votre enfance", "Le toucher ou le souvenir lié à cet objet peut expliquer pourquoi la scène vous est restée."],
      ["Lui faire une place dans une pièce encombrée", "La réorganisation du lieu peut rendre visible l’accueil qu’un commencement vous demande."],
    ],
    [
      ["Le fait que ce soit une fille change-t-il forcément la lecture ?", "Regardez si ce détail a joué un rôle dans votre émotion ou dans les paroles prononcées. Il peut porter une histoire précise ou être secondaire dans votre rêve."],
    ],
  ),

  "holding-a-baby": frenchArticle(
    "Rêver de tenir un bébé dans ses bras",
    "Le bébé s’abandonne ou se met à gigoter contre vous. Suivez la manière dont vous ajustez vos gestes et trouvez une position.",
    "Porter un bébé peut évoquer une attention rapprochée qui demande de trouver la bonne prise et parfois de passer le relais.",
    [
      "Au début, vos coudes sont raides et vous craignez de faire un faux mouvement. Puis quelqu’un rapproche une chaise et vous sentez le poids de l’enfant se poser contre vous. C’est tout un changement de relation qui passe par ce déplacement de quelques centimètres.",
      "Lorsque le son guidait surtout vos gestes, la page sur [un bébé qui pleure](/dreams/crying-baby) permet de reprendre la scène du côté de ce que vous entendiez.",
      "Vous avez peut-être reconnu une manière de faire apprise auprès de quelqu’un. Vous avez aussi pu improviser jusqu’à trouver une position qui vous convenait à tous les deux. Ces détails renseignent sur la confiance que vous aviez dans vos gestes.",
      "Certaines responsabilités paraissent surtout abstraites tant qu’on ne les tient pas à bout de bras. Le rêve peut rendre sensible le poids d’une attention que vous donnez déjà à une personne ou à une activité.",
      "Les bras procurent à la fois un appui et un contour. Demandez-vous si, dans votre scène, ce contour offrait une sécurité ou devenait trop serré.",
      "Dans une sensibilité musulmane, la responsabilité du soin peut se lire dans sa délicatesse. Le visage de la personne qui vous laisse vous asseoir rappelle aussi que le soin peut circuler.",
      "Une perspective biblique peut mettre l’accent sur l’hospitalité du geste. Il y a plusieurs façons d’accueillir quelqu’un, y compris en rendant possible le repos de celui qui le porte.",
      "Décrivez la position de vos bras au début et à la fin, puis repérez la chose qui vous a permis de vous détendre.",
    ],
    [
      ["S’asseoir sans réveiller l’enfant", "Le geste peut évoquer un compromis entre le soin que vous donnez et votre besoin de tenir dans la durée."],
      ["Porter un bébé qui tend les bras vers quelqu’un d’autre", "Vous voyez l’enfant orienter lui-même la relation et pouvez vous demander comment vous accueillez ce mouvement."],
      ["Demander à quelqu’un de le tenir à son tour", "La demande de relais peut donner à la confiance une forme concrète dans la scène."],
    ],
    [
      ["L’enfant me semblait lourd malgré sa petite taille. Qu’en tirer ?", "Le poids peut vous avoir rassuré, gêné ou fait prendre conscience du temps passé à porter l’enfant. Que ressentiez-vous à l’idée de le confier un moment à quelqu’un d’autre ?"],
    ],
  ),

  "lost-baby": frenchArticle(
    "Rêver d’avoir perdu un bébé et le chercher partout",
    "Un berceau vide ou un bébé perdu de vue dans la foule. Reconstituez les lieux, les appels et les personnes qui vous aident.",
    "Chercher un bébé perdu peut rendre très vive la peur d’avoir laissé échapper un lien ou une responsabilité fragile.",
    [
      "Vous retrouvez la poussette à l’endroit prévu et elle est vide. La scène se met aussitôt à tourner autour du dernier lieu où vous êtes certain d’avoir vu l’enfant. La tension peut tenir à cette recherche intérieure autant qu’aux lieux que vous traversez.",
      "Si le rêve ravive le souvenir d’une perte de grossesse réelle, [l’article sur le rêve de fausse couche](/dreams/miscarriage) aborde ce vécu avec plus de précision.",
      "Distinguez ce que vous savez dans le rêve de ce que vous redoutez. Un enfant hors de vue dans une gare, une personne partie le chercher et un berceau dont vous êtes séparé laissent des impressions très différentes.",
      "Dans les périodes où beaucoup de choses vous sont confiées, la peur d’en avoir oublié une peut se concentrer dans un détail manquant. Si le rêve touche une perte réelle, vous pouvez aussi accueillir ce qu’il ravive sans lui chercher d’équivalent symbolique.",
      "Un lieu vide est parfois l’image la plus présente au réveil. Regardez ce que vous y attendiez et si quelqu’un demeurait à côté de vous pendant l’attente.",
      "Dans une perspective musulmane personnelle, le rêve peut ouvrir un temps pour reconnaître le chagrin ou le besoin de soutien. Il ne constitue ni un jugement sur votre attention, ni une annonce.",
      "Dans une lecture biblique, l’appel et la recherche peuvent exprimer l’attachement. La scène peut aussi mettre en valeur les personnes qui se joignent à la recherche quand vous ne savez plus où aller.",
      "Si vous choisissez de garder une trace, commencez par les lieux ou les voix dont vous vous souvenez, en vous arrêtant là où le récit devient trop douloureux à écrire.",
    ],
    [
      ["Perdre le bébé de vue au milieu d’une foule", "La vitesse des déplacements et la difficulté de distinguer les visages peuvent concentrer votre impression de débordement."],
      ["Revenir devant un berceau qui reste vide", "L’attente peut prendre plus de place dans ce rêve que la recherche d’un responsable ou d’une issue."],
      ["Entendre une personne vous appeler pendant la recherche", "La présence de quelqu’un qui vous rejoint peut faire surgir le besoin d’être accompagné."],
    ],
    [
      ["Ce rêve annonce-t-il qu’un enfant sera perdu ?", "Non. Une image rêvée ne permet pas de prévoir une perte. Reprenez la scène comme une expérience émotionnelle, en tenant compte des souvenirs réels qu’elle peut raviver."],
    ],
  ),

  pregnancy: frenchArticle(
    "Rêver de grossesse et habiter une période d’attente",
    "Une grossesse dans le rêve peut commencer par une nouvelle, un mouvement ou une pièce préparée. Retrouvez ce qui donnait son rythme à l’attente.",
    "Dans un rêve de grossesse, ce qui grandit prend du temps et peut transformer votre manière d’attendre ou de faire de la place.",
    [
      "Vous ouvrez un placard et découvrez que quelqu’un l’a vidé, à l’exception d’une seule étagère. Le rêve vous laisse comprendre qu’on prépare la place pour un enfant. Ce petit espace disponible peut vous marquer davantage que l’annonce elle-même.",
      "Pour une scène vécue à la première personne, lisez [rêver d’être enceinte](/dreams/being-pregnant), qui donne plus de place au ressenti dans votre propre corps.",
      "Une grossesse peut concerner quelqu’un de proche, une personne inconnue ou vous-même. Votre position dans le rêve change le genre d’attente auquel vous participez et la liberté dont vous disposez.",
      "Un changement se prépare parfois pendant que la vie visible continue à son rythme. Le rêve peut faire sentir cette coexistence à travers les choses que vous réservez, remettez à plus tard ou continuez de faire comme d’habitude.",
      "La place préparée à l’avance fait vivre un avenir possible dans le présent. Regardez si l’espace vous réjouissait, vous paraissait prématuré ou vous empêchait de reconnaître autre chose.",
      "Une sensibilité musulmane peut orienter la lecture vers la patience et les attentions concrètes données pendant l’attente. Le rêve ne fournit aucune information sur une grossesse réelle.",
      "Une lecture biblique peut être sensible au temps de veille qui précède une arrivée. Relevez qui choisit de marcher à vos côtés lorsque les préparatifs ne donnent encore aucune certitude.",
      "Dans Dreamly, faites deux colonnes pour ce qui était déjà là et ce qui restait à venir. Ajoutez la part de l’attente que vous pouviez choisir.",
    ],
    [
      ["Apprendre la grossesse d’une amie au détour d’une phrase", "La nouvelle peut modifier votre place auprès d’elle alors que la scène semblait ordinaire jusque-là."],
      ["Préparer une chambre dont la destination reste floue", "Le rêve donne à voir la place faite avant même que vous ayez trouvé un nom pour le changement."],
      ["Regarder une personne attendre seule", "Vous pouvez avoir été sensible à la façon dont elle vivait ce temps et à la place disponible pour l’accompagner."],
    ],
    [
      ["Peut-on tirer une conclusion sur une grossesse réelle ?", "Le rêve ne renseigne pas sur une grossesse. Il permet en revanche de regarder ce que l’attente, la nouvelle ou la présence de cette personne vous a fait éprouver."],
    ],
  ),

  "being-pregnant": frenchArticle(
    "Rêver d’être enceinte et découvrir ce qui change",
    "Un ventre visible, un mouvement inattendu ou une annonce gardée pour vous. Relisez la grossesse rêvée depuis votre place dans la scène.",
    "Se rêver enceinte peut faire sentir qu’un changement vous engage déjà, alors que les autres n’en perçoivent encore qu’une partie.",
    [
      "Vous êtes la seule personne dans le bus à savoir pourquoi vous posez la main sur votre ventre. Vous observez ensuite qui vous remarque et comment vous choisissez de parler. Le rêve peut s’attarder sur le moment où vous souhaitez garder une expérience pour vous.",
      "Si la scène tourne autour de l’attente d’un résultat concret, la page sur [le test de grossesse](/dreams/pregnancy-test) permet de prendre ce temps d’arrêt comme point de départ.",
      "Comparez votre ressenti avant et après que les autres apprennent la nouvelle. L’intimité, le soulagement d’être soutenu et la gêne d’être commenté peuvent donner des directions différentes à la scène.",
      "Quand une décision commence à modifier vos gestes, il arrive que vous ayez besoin de temps avant de vouloir la raconter. Un rêve à la première personne peut rendre très sensible ce délai.",
      "Porter quelque chose encore invisible aux autres ouvre un intervalle entre l’expérience et le récit que l’on en fera. Observez la place que vous aviez pour habiter cet intervalle.",
      "Dans une lecture musulmane, le respect de l’intimité et le soutien apporté au fil du temps peuvent nourrir la réflexion. Votre situation concrète reste la référence pour toute décision.",
      "Le motif biblique d’une annonce méditée peut faire écho au choix de garder d’abord certains événements en soi. Le chemin vers la parole peut lui-même faire partie du rêve.",
      "Écrivez ce que vous saviez dans la scène, puis à qui vous aviez envie de le dire. Vous pouvez vous souvenir d’une envie de silence aussi nettement que d’une annonce.",
    ],
    [
      ["Sentir un mouvement avant de remarquer votre ventre", "La découverte passe d’abord par un ressenti que vous êtes seul à pouvoir constater."],
      ["Chercher comment annoncer la grossesse à une personne précise", "Vous prêtez attention à la place que cette personne occupe dans le changement, et à la liberté que vous souhaitez garder."],
      ["Comprendre que d’autres avaient déjà deviné", "Le rêve met en relief la différence entre le temps de votre expérience et celui du regard des autres."],
    ],
    [
      ["Ce rêve a-t-il un sens si une grossesse est impossible pour moi ?", "La scène peut être examinée à partir de l’attente, du secret ou du changement vécu de l’intérieur. Vous n’avez besoin d’aucune possibilité de grossesse réelle pour explorer ces éléments."],
    ],
  ),

  "pregnancy-test": frenchArticle(
    "Rêver d’un test de grossesse et attendre le résultat",
    "Un résultat positif, négatif ou illisible. La minute d’attente et votre première réaction donnent un fil pour comprendre le rêve.",
    "Le temps passé devant un test de grossesse peut mettre en scène le besoin d’une réponse et la peur de ce qu’elle changera.",
    [
      "Vous mettez le test à plat sur le bord du lavabo et vous promettez de regarder plus tard. Quelques secondes passent et vous essayez déjà de lire le résultat à distance. Avant même l’apparition du signe, vous savez à quel point vous aviez besoin d’une réponse.",
      "Si la grossesse était déjà certaine dans la scène et que vous réfléchissiez à la suite, revenez au rêve [d’être enceinte](/dreams/being-pregnant).",
      "Le résultat rêvé a parfois moins de relief que le mouvement qui suit. Vous avez pu le cacher, le faire lire à la personne présente ou vous mettre à chercher un deuxième test. Chaque geste indique une manière de recevoir la nouvelle.",
      "Remarquez si la réaction correspondait à celle que vous aviez imaginée pendant l’attente. Un soulagement inattendu ou une déception surprenante peut laisser une question ouverte sans imposer de réponse sur votre vie.",
      "L’apparition progressive d’une ligne condense le passage du possible à une information que l’on va devoir habiter. Un signe qui reste flou maintient vos choix en suspens.",
      "Pour une lecture musulmane, l’attention peut aller à la patience pendant l’incertitude et à la manière de parler avec la personne qui attend avec vous. Le signe du rêve ne donne pas un résultat dans la vie réelle.",
      "Dans une lecture biblique, l’intervalle entre l’annonce et la décision peut inviter au discernement. Observez à qui vous vous adressez lorsque le temps de l’attente vous semble trop long.",
      "Séparez sur la page trois instants, celui où vous posez le test, celui où vous le lisez et celui où vous cherchez ou évitez un regard.",
    ],
    [
      ["Voir un résultat positif et rester immobile", "L’information est arrivée, et vous pouvez encore avoir besoin d’un temps avant de savoir ce qu’elle vous fait."],
      ["Voir un résultat négatif et ressentir une émotion inattendue", "Votre première réaction peut éclairer ce que vous n’arriviez pas à formuler pendant l’attente."],
      ["Ne rien pouvoir lire sur le test", "Le rêve laisse au premier plan l’incertitude et la façon dont vous cherchez un autre indice."],
    ],
    [
      ["Un résultat rêvé correspond-il à une grossesse réelle ?", "Le rêve n’a aucune valeur de test. Sa lecture peut se concentrer sur l’attente et sur ce que vous croyiez que le résultat allait changer."],
    ],
  ),
};
