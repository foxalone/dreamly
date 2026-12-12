import { article } from "../../dreams/reviewed-content/article";
import type { EntryL10nOverride } from "./types";

function frenchEntry(...args: Parameters<typeof article>) {
  return { ...article(...args), updatedAt: "2026-12-12" };
}

export const ENTRY_OVERRIDES_FR_BATCH_09: Record<string, EntryL10nOverride> = {
  "cancelled-flight": frenchEntry(
    "Rêver d’un vol annulé : que faire du temps qui se libère ?",
    "Vous étiez à l’heure, puis le tableau a changé. Entre le remboursement, le contretemps et le soulagement, repérez à quoi vous teniez dans ce voyage.",
    "Un vol annulé défait un plan auquel vous étiez prêt. Le rêve gagne à être lu à partir de ce que vous faites de la journée ainsi rendue.",
    [
      "Vous avez déjà acheté le sandwich du déjeuner lorsque le mot « annulé » apparaît. Ce n’est pas vous qui avez raté le départ. Vous vous êtes dépêché pour arriver à l’heure et, soudain, vous ne savez plus quoi faire de votre avance. Le sandwich vous rappelle que la journée continue sur place.",
      "Dans [l’attente à l’aéroport](/dreams/waiting-at-airport), il existe encore un départ vers lequel le temps avance. Une annonce d’annulation oblige le rêve à choisir un autre point de repère.",
      "L’échange d’un billet soulage si l’essentiel est d’arriver. Si vous éprouviez une satisfaction secrète à l’idée de rester, ce même échange peut ressembler à une obligation de reconstituer immédiatement un projet dont vous aviez besoin de vous reposer.",
      "Comparez votre première réaction à celle que vous avez montrée au guichet. Regretter de décevoir quelqu’un, redouter de perdre l’argent et être soulagé de ne pas partir sont trois raisons différentes de rester planté devant le panneau.",
      "Le voyage préparé existe toujours dans votre tête alors que l’itinéraire matériel a disparu. Le rêve peut éprouver la distance entre tenir à la destination et tenir à la manière précise d’y parvenir.",
      "Une lecture musulmane peut laisser une place à ce qui échappe au projet et examiner les engagements que l’on peut encore honorer. La patience, ici, peut consister à joindre une personne plutôt qu’à accepter le premier remplacement proposé.",
      "Dans l’épître de Jacques, la fragilité des projets de voyage invite à la modestie à propos du lendemain. Cette lecture laisse tout son poids à la déception du voyageur et à sa capacité de décider pour aujourd’hui.",
      "Écrivez à qui vous auriez annoncé le changement en premier, puis ce que vous auriez aimé avoir le droit de faire de ces heures.",
    ],
    [
      ["Faire la queue pour le dernier vol de remplacement", "La destination conserve sa valeur. La scène permet de voir quel effort supplémentaire vous paraissait encore raisonnable."],
      ["Quitter le terminal avec une légère gaieté", "Le trajet annulé vous rend un choix dont vous n’aviez peut-être pas mesuré le prix lorsque le vol était confirmé."],
    ],
    [
      ["Quelle différence avec un avion que j’ai raté ?", "Votre préparation n’est pas en cause dans cette scène. Voyez plutôt ce que vous faites quand une décision extérieure défait un plan pourtant bien engagé."],
    ],
  ),

  prison: frenchEntry(
    "Rêver d’une prison : de quel côté du mur êtes-vous ?",
    "Une prison aperçue depuis la rue, traversée ou habitée ne pose pas la même question. Votre position dans les lieux aide à comprendre le rêve.",
    "La prison fait ressortir la façon dont une règle distribue la liberté de circuler, de parler ou d’attendre, selon la place de chacun.",
    [
      "Le bâtiment borde la même rue que la boulangerie et l’école, mais les gens qui passent devant baissent la voix. Vous n’avez encore rencontré personne à l’intérieur. Le rêve peut commencer par ce changement de ton : vous reconnaissez une frontière avant de savoir pour qui elle existe.",
      "Si vous avez vécu toute une journée derrière ces murs, le rêve [d’être en prison](/dreams/being-in-prison) aide à préciser le poids d’un horaire sur votre vie quotidienne.",
      "Regarder le bâtiment du dehors, y travailler, y entrer pour quelqu’un ou y rester sont des places très différentes. Demandez-vous quels mouvements vous accomplissiez sans avoir à solliciter une autorisation et quels mouvements paraissaient impensables.",
      "Une règle peut sembler raisonnable à distance et devenir étouffante lorsqu’elle décide de plusieurs détails mineurs à la suite. Le rêve offre parfois l’occasion de voir la même institution depuis deux positions durant la même nuit.",
      "Le mur a une façade publique et une face intérieure. Il peut rendre la séparation visible tout en cachant la vie qu’elle organise de l’autre côté.",
      "Dans une perspective musulmane, distinguer le respect d’une règle et le souci du sort de la personne qui la subit donne une piste. Le rêve n’a pas à répartir les bonnes et les mauvaises consciences.",
      "Les récits bibliques comptent des détenus pour des motifs très différents. Cette pluralité permet de laisser ouverte la question de la faute et de revenir à ce que les personnages pouvaient choisir de faire les uns pour les autres.",
      "Notez comment vous avez appris qu’il s’agissait d’une prison. Une pancarte, le silence d’une personne ou une porte qui change de son peuvent orienter vers des lectures différentes.",
    ],
    [
      ["Apprendre que le bâtiment en face est une prison", "La place reste la même, mais vous la regardez autrement. Le rêve peut faire sentir la proximité de situations auxquelles on pense peu."],
      ["Traverser un hall puis ressortir sans formalité", "Votre circulation est autorisée. Voyez si elle vous paraît naturelle ou étrange au regard de ceux que vous venez de croiser."],
    ],
    [
      ["Rêver d’une prison suppose-t-il de se sentir coupable ?", "Vous pouvez rêver de ce lieu en tant que passant ou visiteur. Identifiez votre rôle et les choix qu’il vous laissait avant de chercher une faute."],
    ],
  ),

  "being-in-prison": frenchEntry(
    "Rêver d’être en prison : une journée réglée par les autres",
    "Promenade, repas et appels viennent sur ordre. Le rêve peut porter sur le temps dont vous ne décidez plus et sur les rares choix qui restent à vous.",
    "Être en prison en rêve peut faire sentir l’accumulation de restrictions ordinaires, jusque dans la façon dont le temps passe.",
    [
      "La lumière s’allume à la même heure, que vous ayez dormi ou non. Vous connaissez ensuite l’ordre des bruits : un plateau posé, des pas, une voix plus loin. Le rêve peut donner à vivre ce qu’on comprend mal de l’extérieur, à savoir tout ce qu’il faut attendre pour faire une chose banale.",
      "Si vous vous souvenez mieux de la largeur de la pièce que du déroulement de la journée, l’article sur [la cellule](/dreams/prison-cell) partira du détail qui vous a le plus marqué.",
      "Certains horaires apportent un repos provisoire lorsqu’il n’y a plus rien à organiser. D’autres prennent toute la place parce que vous n’avez pas le droit de choisir l’ordre de vos propres gestes. Vérifiez si le planning vous soulageait ou s’il vous coupait des gens que vous vouliez joindre.",
      "On se représente facilement la liberté par de grands projets. Le rêve peut la réduire à quelque chose de plus concret : dormir le matin, fermer un livre en cours de page ou décider à quelle heure parler à quelqu’un.",
      "Prêter un savon, garder une phrase pour le lendemain ou choisir où s’asseoir redonne une échelle humaine à une journée administrée. De petits choix restent perceptibles, même si le décor les rend précaires.",
      "Pour un regard musulman, une restriction de mouvement ne définit pas la valeur d’une personne. Une conversation possible ou un acte d’attention minuscule peut encore exister dans ce temps emprunté.",
      "Les lettres écrites dans des conditions de détention, dans le Nouveau Testament, donnent du poids à une liberté qui passe par la parole. Pensez au message que vous auriez aimé pouvoir transmettre dans ce rêve.",
      "Écrivez à quel moment de la journée vous aviez le plus hâte et pourquoi. Appartenait-il à l’emploi du temps, ou fallait-il l’inventer entre deux horaires ?",
    ],
    [
      ["Attendre un appel annoncé pour plus tard", "Le contact a de la valeur parce qu’il vous rend un temps habité autrement. L’attente pèse si vous ne pouvez rien décider entre-temps."],
      ["Tenir un carnet de ce qui arrive chaque jour", "Vous trouvez une manière d’ordonner votre propre récit, alors que l’ordre des événements vous est donné d’avance."],
    ],
    [
      ["Pourquoi la prison pouvait-elle être presque confortable ?", "Le rêve peut distinguer le soulagement d’avoir un rythme et le manque de liberté pour l’ajuster. Les deux sensations peuvent appartenir à la même journée."],
    ],
  ),

  "escaping-prison": frenchEntry(
    "Rêver de s’évader de prison : la première heure dehors",
    "Vous vous retrouvez au grand air. Regardez ce que vous faites de cette liberté immédiate et si l’ancienne règle continue de vous accompagner.",
    "Après l’évasion, le rêve peut s’attacher au soulagement d’être dehors et à la difficulté de décider ce que « dehors » permet désormais.",
    [
      "Vous êtes enfin sur un trottoir et les passants continuent leur chemin. Vous avez passé tout le rêve à vouloir sortir. Maintenant, votre plus grand étonnement est de pouvoir rester à cette place sans devoir expliquer à quelqu’un combien de temps vous comptez y être.",
      "Si vous vous rappelez surtout la seconde où vous avez décidé de sortir, [le moment de l’évasion](/dreams/breaking-out-of-prison) s’attache à un autre temps de la scène.",
      "Certains rêves s’achèvent dès le premier souffle d’air. D’autres vous laissent choisir entre retrouver les gens dont vous étiez séparé et chercher un endroit où rester anonyme un moment. Le trajet qui suit peut révéler si vous aviez surtout envie de retrouver une relation, de vous reposer ou d’être laissé tranquille.",
      "On peut sortir d’une situation exigeante et continuer à se lever à l’heure qu’elle fixait, à demander confirmation des petits choix ou à guetter la prochaine réprimande. Le rêve peut montrer ce décalage entre la liberté disponible et les habitudes restées en place.",
      "La rue fait un contrepoint au couloir : les gens y vont dans des directions différentes, sans que chaque mouvement ait une raison commune. La multitude des choix peut griser ou désorienter.",
      "Dans un cadre musulman, retrouver une marge d’action peut conduire à reconsidérer les engagements auxquels vous souhaitez répondre librement. Regardez si la première chose que vous avez faite hors du lieu allait déjà dans ce sens.",
      "L’Exode est un récit de sortie suivi d’un long trajet. Cette succession permet de réfléchir à la différence entre un soulagement réel et la vie, encore inconnue, rendue possible par ce soulagement.",
      "Commencez votre récit au premier lieu où vous vous êtes vraiment senti dehors. Décrivez ce que vous pouvez y prendre le temps de faire.",
    ],
    [
      ["Contempler une vitrine sans chercher à avancer", "Le rêve accorde de la valeur au simple droit de s’attarder alors que rien ne vous retient."],
      ["Surveiller l’heure alors que vous êtes libre de rester", "Une ancienne exigence guide encore vos gestes. Le décalage peut compter davantage que la poursuite elle-même."],
    ],
    [
      ["Pourquoi ai-je encore peur une fois dehors ?", "Une scène peut se prolonger dans votre corps après avoir changé de décor. Regardez ce qui vous rassurait et ce que vous attendiez pour vous croire véritablement sorti."],
    ],
  ),

  "visiting-someone-in-prison": frenchEntry(
    "Rêver de rendre visite à quelqu’un en prison",
    "Une visite au parloir laisse peu de temps et impose une distance. Le premier sujet abordé et les mots gardés pour la fin orientent la lecture.",
    "Le parloir fait tenir une relation dans un cadre que ni vous ni votre proche n’avez choisi, quitte à donner du poids à une chose très ordinaire.",
    [
      "Le temps est compté. Assis face à votre proche, vous lui montrez les deux billets d’un concert dont vous aviez parlé des mois plus tôt. Il vous demande de lui décrire la salle. Le temps de votre récit, un peu du dehors entre au parloir.",
      "Le rêve [d’être emprisonné à tort](/dreams/being-wrongly-imprisoned) place la difficulté de se faire croire au centre. Dans la visite, vous pouvez aussi être celui qui écoute sans pouvoir changer les conditions sur le moment.",
      "La scène dépend de la personne qui vous attend de l’autre côté. Un proche peut vouloir des nouvelles, un inconnu peut demander simplement de ne pas être oublié. Une personne dont vous êtes fâché peut rester digne d’attention sans que la visite règle le différend.",
      "Si vous faites très attention à l’heure, vos phrases prennent peut-être le rythme des choses que vous croyez indispensables. Regardez si l’autre souhaitait un récit précis ou un moment où la relation échappe, même un peu, aux conditions du lieu.",
      "Une vitre ou une table donne une forme concrète à la distance. La visite vérifie ce qui parvient tout de même à la traverser : un accent, une manière de tenir le regard ou un souvenir commun.",
      "Un regard musulman peut s’intéresser au fait de préserver la dignité d’une personne qu’un lieu isole. La qualité de votre écoute est une question à part de ce que vous connaissez ou ignorez de son dossier.",
      "Dans l’Évangile de Matthieu, visiter les détenus est un geste de présence. La scène rêvée peut prendre cette invitation au sérieux à l’échelle d’une poignée de minutes, même lorsque vous ne rapportez aucune solution.",
      "Relevez un mot ordinaire entendu à la visite et une phrase que vous aviez voulu dire mais que vous avez remise à plus tard.",
    ],
    [
      ["Arriver avec un sujet délicat et parler finalement de la famille", "Le retour aux nouvelles communes peut retisser un contact dont vous aviez besoin avant une conversation difficile."],
      ["Voir la personne vous demander de revenir", "La répétition de visites modestes prend le dessus sur l’idée d’un grand geste qui réparerait tout."],
    ],
    [
      ["Pourquoi rêver d’une personne qui n’est pas détenue dans la réalité ?", "Le rêve peut imaginer une difficulté d’accès très nette pour figurer une séparation, un silence ou le sentiment que cette personne manque de marge dans sa vie."],
    ],
  ),

  "prison-cell": frenchEntry(
    "Rêver d’une cellule de prison : les mesures du quotidien",
    "Une fenêtre haute, un second lit ou quelques mètres à traverser plusieurs fois : la cellule met en jeu la part d’intimité disponible.",
    "La cellule réunit sous un regard continu des gestes qu’on a l’habitude de séparer : dormir, se laver, attendre et se taire.",
    [
      "Le soleil dessine un rectangle à la même hauteur sur le mur, puis le rectangle disparaît alors que vous n’avez changé de place qu’une fois. Il y a peut-être deux lits. Très vite, vous distinguez ce qui vous manque le plus : de l’air, des affaires à vous ou la possibilité de n’être observé par personne.",
      "Dans le rêve [d’être enfermé en prison](/dreams/locked-in-prison), le bruit de la fermeture peut suffire à faire toute la scène. Ici, c’est le temps passé dans l’espace réduit qui compte.",
      "Une cellule partagée peut apporter une compagnie inattendue ou rendre l’intimité encore plus rare. Le rêve devient particulièrement précis lorsqu’on sait quel détail vous protège : une couverture, un angle hors du regard ou une règle établie avec la personne présente.",
      "Le rêve a parfois en mémoire une sensation très ordinaire : manquer de place pour isoler une pensée alors qu’une conversation se prolonge autour de soi. L’espace physique est alors une manière concrète de mesurer ce manque.",
      "La fenêtre haute découpe le monde en une toute petite image. Elle peut être l’endroit à partir duquel vous donnez une durée à la journée, ou simplement le signe que l’extérieur suit un autre rythme.",
      "Dans une approche musulmane, le retrait peut avoir une valeur quand il est choisi. Voyez si vous pouviez encore vous réserver un temps calme dans le rêve et si ce temps vous appartenait vraiment.",
      "Les récits bibliques de détention montrent notamment des échanges qui se poursuivent derrière les murs. Ici, ce que deux personnes réussissent à se dire dans une pièce trop petite peut retenir votre attention.",
      "Relevez le seul objet que vous arriviez à déplacer comme vous le vouliez. Montrez, par ce geste, la place dont vous disposiez encore.",
    ],
    [
      ["Observer la lumière changer sans quitter le lit", "Vous mesurez une journée que vous ne pouvez pas organiser autrement. Le détail rend l’attente perceptible, heure après heure."],
      ["Partager une couverture pour séparer deux espaces", "Une décision minuscule rend possibles la compagnie et l’intimité au même endroit."],
    ],
    [
      ["Une cellule solitaire et une cellule partagée ont-elles le même sens ?", "L’absence de témoin peut être un soulagement ou une privation. Dans une pièce partagée, regardez plutôt si la présence voisine vous rend de l’espace ou vous en retire."],
    ],
  ),

  "being-wrongly-imprisoned": frenchEntry(
    "Rêver d’être emprisonné à tort : la version qu’on vous refuse",
    "Votre nom ou votre récit a été mal compris et la décision paraît déjà prise. Demandez-vous quelle personne est encore prête à entendre une correction.",
    "La détention injuste peut donner corps à l’impossibilité de rectifier l’histoire que les autres racontent sur vous.",
    [
      "Vous reconnaissez votre nom en tête du document. Le reste pourrait concerner n’importe qui. La personne à qui vous le montrez lit sans lenteur particulière, puis revient au nom comme si c’était la preuve que toutes les phrases suivantes vous appartenaient.",
      "Le rôle des [gardiens](/dreams/prison-guards) mérite un examen à part si quelqu’un entend votre objection mais n’a pas le droit de rouvrir la décision.",
      "L’erreur importe, tout comme son caractère révisable. Quelqu’un peut écouter, vous croire et ne rien pouvoir changer. Une autre personne peut avoir le pouvoir de rectifier la situation et s’abriter derrière une procédure qui la dispense de parler avec vous.",
      "Repérez la phrase que vous recommencez le plus souvent. Peut-être ne cherchez-vous pas seulement à exposer les faits, mais à retrouver l’autorité de dire ce que vous aviez voulu faire.",
      "Le papier portant un nom rend visible la distance entre une identité et le récit attaché à cette identité. Le rêve vous place à l’endroit où les deux devraient pouvoir être séparés.",
      "Dans un regard musulman, la justice demande de tenir compte du témoignage et de la possibilité d’une erreur. Le rêve peut mettre l’accent sur le temps que l’on consent à écouter, avant de choisir quel récit semble le plus commode.",
      "Joseph en prison, dans la Genèse, est un écho possible lorsque l’accusation a déjà pris une place que sa parole ne peut occuper. La lecture peut s’arrêter sur cette disproportion, sans comparer en détail les vies.",
      "Notez une erreur matérielle dans le rêve et la première personne à qui vous avez voulu la montrer. Qu’attendiez-vous exactement de cette personne ?",
    ],
    [
      ["Quelqu’un retrouve le document original mais la décision demeure", "Établir un fait et disposer d’une voie pour le faire valoir sont deux besoins distincts."],
      ["Un autre détenu connaît votre histoire et la raconte correctement", "L’écoute vous rend une part de votre récit même si elle ne produit pas de changement immédiat."],
    ],
    [
      ["Est-ce un rêve de culpabilité ?", "La colère d’être décrit de travers peut constituer à elle seule la charge de cette scène. Vérifiez si vous vouliez être pardonné ou simplement entendu avec exactitude."],
    ],
  ),

  "prison-guards": frenchEntry(
    "Rêver de gardiens de prison : qui peut dire oui ?",
    "Un gardien connaît votre prénom, transmet une consigne ou vous renvoie vers un autre service. Ce qu’il peut décider compte plus que son uniforme.",
    "Le gardien peut représenter l’endroit où une règle abstraite prend un visage, avec ou sans pouvoir de la modifier.",
    [
      "La même personne vous a refusé une demande la veille et vous remet aujourd’hui une lettre. Rien ne vous dit si elle a changé d’avis ou ne fait que transmettre deux décisions différentes. Observez l’instant où vous essayez de déterminer à qui parler pour être réellement entendu.",
      "Dans [la journée d’une personne détenue](/dreams/being-in-prison), l’emploi du temps peut dominer la scène. Quand vous vous souvenez d’une voix à chaque seuil, le personnage mérite sa propre lecture.",
      "Un gardien poli qui répète une consigne sans pouvoir y déroger appelle une autre réaction qu’un gardien qui vous propose une explication. Dans le premier cas, vous cherchez peut-être un interlocuteur. Dans le second, sa façon de s’adresser à vous fait déjà partie de ce que vous vouliez obtenir.",
      "Les règles anonymes sont difficiles à négocier. Dès qu’une personne en devient le visage, on risque de lui demander des réponses qu’elle ne possède pas, ou de ne pas entendre l’aide modeste qu’elle peut offrir.",
      "L’uniforme rend plusieurs personnes interchangeables à première vue. Le rêve change quand un détail singulier, un prénom ou une intonation, fait de nouveau apparaître un interlocuteur.",
      "Une perspective musulmane permet de réfléchir à la manière d’exercer une responsabilité sans humilier ni trahir la confiance donnée. Ce point de vue vaut aussi lorsque vous portiez vous-même l’uniforme.",
      "Les récits évangéliques de rencontres avec des détenteurs d’autorité peuvent ouvrir une question simple : ce qui était légal dans votre rêve vous paraissait-il aussi attentif à la personne qui le subissait ?",
      "Retenez une consigne et un geste humain effectués par le même personnage. Regardez celui qui a vraiment modifié le déroulement de la scène.",
    ],
    [
      ["Être accueilli par son prénom", "La règle reste présente. Vous retrouvez cependant une place de personne dont la situation mérite d’être distinguée des autres."],
      ["Devoir répéter la même demande à chaque relève", "La difficulté tient à l’absence de continuité. Vous pouvez vous sentir seul à porter l’histoire d’une conversation jamais terminée."],
    ],
    [
      ["Et si j’étais le gardien ?", "Regardez ce que vous étiez tenu d’appliquer, puis ce sur quoi on vous laissait décider. Le rêve peut porter sur la façon d’exercer cette part de pouvoir."],
    ],
  ),

  "breaking-out-of-prison": frenchEntry(
    "Rêver de sortir de force d’une prison : la décision de rompre",
    "La scène s’attarde sur le moment où vous refusez de rester. Est-ce un geste solitaire, un choix collectif ou la fin d’une trop longue attente ?",
    "Le rêve de sortie forcée peut faire sentir le passage de l’endurance à une décision qui transforme le rapport au lieu.",
    [
      "Vous répétez à voix basse la phrase que vous n’avez jamais réussi à prononcer ici : vous partez. Le reste paraît presque abstrait, comme un décor qui change brusquement. Ce qui revient au réveil est la seconde pendant laquelle vous avez cessé de vous demander quand quelqu’un viendrait décider pour vous.",
      "La scène peut continuer [au-delà de cette sortie](/dreams/escaping-prison). La longueur de la première heure dehors pose une autre question que la décision difficile de rompre.",
      "Le point de bascule peut arriver quand une autre personne dit enfin ce qu’elle endure, ou quand vous vous entendez promettre encore une fois que vous allez patienter. Le mouvement prend un sens différent selon que la décision vous rapproche des autres ou vous en sépare.",
      "Pensez à un engagement qui continuait parce qu’aucune occasion de le reconsidérer ne semblait se présenter. Le rêve peut prêter une force spectaculaire au geste très sobre qui consiste à cesser de le reconduire.",
      "La sortie rêvée donne une forme nette à un changement d’accord. Avant, vous vous demandiez comment tenir dans les conditions existantes. Après, même si rien n’est résolu, la question devient l’usage de ce que vous êtes prêt à changer.",
      "Dans un cadre musulman, la réflexion peut porter sur la liberté intérieure, la difficulté d’endurer et la recherche d’une issue juste. La vigueur du rêve ne fait pas de ses gestes une conduite à transposer.",
      "Les Actes des Apôtres décrivent plusieurs sorties de prison sur des registres très différents. Retenez cette diversité pour accueillir une question concrète : le choix est-il venu de vous ou vous est-il devenu possible grâce à quelqu’un ?",
      "Notez la phrase entendue juste avant la décision. Puis écrivez le choix qu’elle a rendu possible, sans détailler les mouvements de la scène.",
    ],
    [
      ["Déclarer à voix haute que vous partez", "Nommer une décision peut être le point le plus inhabituel du rêve si vous attendiez jusque-là qu’elle devienne évidente pour les autres."],
      ["Se retrouver dehors avec les mêmes personnes", "Le changement peut concerner le cadre plutôt que les liens. Voyez qui a traversé la rupture avec vous, par choix propre."],
    ],
    [
      ["Pourquoi la décision paraît-elle plus intense que la sortie ?", "Le rêve donne du relief à l’instant où endurer cesse d’être la seule posture imaginable. La suite peut rester vague tout en laissant ce choix très net."],
    ],
  ),

  "locked-in-prison": frenchEntry(
    "Rêver d’être enfermé en prison : le bruit de la décision",
    "Vous entendez la porte se fermer et la pièce familière change de nature. Regardez ce qui devient impossible à l’instant précis de la fermeture.",
    "Le verrou donne un son à la perte de choix : en un instant, rester devient une décision qui a été prise à votre place.",
    [
      "Vous êtes encore debout, le manteau sur le bras, lorsque le pêne claque. Il y a du mobilier, peut-être même une fenêtre. Tout à l’heure c’était une pièce où passer. Maintenant c’est une pièce dans laquelle vous devez attendre qu’une autre personne définisse la suite.",
      "Une [cellule où la journée s’étire](/dreams/prison-cell) fait sentir d’autres aspects du confinement. Commencez par la fermeture elle-même si c’est son bruit, et non le lieu qui vous revient.",
      "Parfois vous avez encore le droit de parler à travers la porte et c’est le départ de l’interlocuteur qui rend l’enfermement complet. Si quelqu’un se tient de l’autre côté du seuil, votre possibilité d’expliquer une objection fait encore partie de la scène.",
      "Un changement de consigne annoncé comme définitif peut produire le même sentiment de bascule. Repérez ce que vous vouliez demander juste après : le délai, la raison donnée ou la possibilité d’être entendu par quelqu’un de différent.",
      "Le pêne est minuscule au regard du lieu qu’il transforme. Un détail matériel peut changer la définition complète d’une décision, alors que le reste du décor demeure strictement identique.",
      "Un regard musulman peut distinguer l’impuissance face au choix d’un autre et ce que cette impuissance ne retire pas à votre dignité. Même immobilisé, à qui auriez-vous voulu confier votre parole ?",
      "Les portes fermées des récits bibliques ont des fonctions variées, depuis l’abri choisi jusqu’à la séparation subie. Le souvenir du verrou permet de demander qui contrôlait cette fonction dans votre rêve.",
      "Écrivez le verbe que vous étiez sur le point d’accomplir quand la porte a fermé. La scène s’éclaire souvent à partir de ce geste suspendu.",
    ],
    [
      ["La porte se ferme pendant que vous parlez", "La coupure atteint le récit que vous étiez en train de faire, pas seulement votre trajet."],
      ["La lumière reste allumée mais le couloir se tait", "L’obstacle devient plus complet quand disparaît le dernier signe qu’on pourrait encore vous répondre."],
    ],
    [
      ["Est-ce différent d’une longue détention en rêve ?", "La fermeture concentre le rêve sur un changement de pouvoir très rapide. Une détention longue vous ferait davantage remarquer les règles qui se répètent après ce changement."],
    ],
  ),

  castle: frenchEntry(
    "Rêver d’un château : pouvoir, distance et accès",
    "Derrière la silhouette spectaculaire, cherchez l’endroit où les gens vivent, prennent des décisions ou attendent d’être admis.",
    "Un château peut donner une architecture aux privilèges : qui franchit quel seuil, jusqu’où et pour faire quoi ?",
    [
      "Depuis la cour, vous levez la tête vers les appartements dont les fenêtres sont toutes allumées. Au rez-de-chaussée, une personne balaie les copeaux de bois. Le château change de sens quand l’œil redescend de la silhouette royale vers le travail qui maintient l’endroit habitable.",
      "Si la visite vous fait assister à une réception ou chercher la salle du trône, [le château royal](/dreams/royal-castle) porte plus précisément sur les usages du pouvoir.",
      "Le bâtiment peut abriter tout un groupe ou tenir les visiteurs à distance. Regardez qui apparaissait chez soi, qui devait se faire annoncer et qui prenait les décisions sans être vu. Le tableau des accès peut être aussi net que la façade.",
      "Certains lieux vous donnent l’impression qu’une personne ordinaire doit faire deux fois plus d’efforts pour qu’une demande atteigne celui qui pourrait l’entendre. Le château peut matérialiser cet écart sous la forme de couloirs, d’attentes et de personnes intermédiaires.",
      "L’épaisseur des murs sert à la fois la protection et la séparation. Le sentiment du rêve dépend de ce qui devait être gardé dedans et de ce que cette protection tenait également dehors.",
      "Une lecture musulmane peut s’intéresser aux responsabilités qui accompagnent l’autorité. Dans votre château, qui bénéficiait de l’abri et qui s’assurait que d’autres pouvaient en profiter ?",
      "Le château peut rappeler les images bibliques de forteresse. Si vous veniez chercher refuge, regardez si l’endroit protégeait un corps vulnérable ou le rang de la personne reconnue à l’entrée.",
      "Écrivez le nom de la pièce dont vous connaissiez déjà l’usage et celui de la pièce pour laquelle vous avez dû poser une question.",
    ],
    [
      ["Attendre qu’on vous indique où vous asseoir", "La hiérarchie se manifeste par un geste courant. Votre hésitation peut compter plus que la magnificence du lieu."],
      ["Traverser la cour avec les gens qui y travaillent", "Le château devient un lieu de tâches concrètes. Ces personnes vous montrent une manière d’y avoir une place sans en admirer les dorures."],
    ],
    [
      ["Est-ce un rêve d’ambition ?", "Parfois. Le château peut aussi figurer une protection recherchée, une préférence pour la solitude ou le coût d’un ordre dont on reste à la périphérie."],
    ],
  ),

  "old-castle": frenchEntry(
    "Rêver d’un vieux château : habiter des règles héritées",
    "Pierres lisses, lourdes tentures et pièces toujours entretenues : l’âge du château se remarque par ce qu’il exige aujourd’hui de ses occupants.",
    "Le vieux château peut faire sentir le pouvoir d’un ordre ancien encore en service, même lorsque sa raison première a été oubliée.",
    [
      "Les marches sont profondément creusées au milieu. Vous les prenez de côté, parce que la personne devant vous le fait depuis toujours. Personne n’a le temps de vous expliquer d’où vient cet usage, mais vous voyez déjà que les gestes du présent se déposent sur ceux du passé.",
      "Si le toit ou le plan ne sont plus lisibles, [les ruines du château](/dreams/castle-ruins) appellent une autre lecture. Un vieux château peut être entièrement habité et étouffant ou chaleureux pour cette raison même.",
      "Un usage transmis peut rendre le lieu plus simple à partager. À l’inverse, une salle conservée à l’identique peut réclamer tout le chauffage et ne servir que deux fois par an. Voyez quelle partie du bâtiment vous auriez réellement gardée en état.",
      "Lorsque vous arrivez dans une organisation traditionnelle, beaucoup d’anciens choix vous apparaissent comme des faits. Le rêve peut offrir la liberté d’en examiner un seul, et de demander à quoi il sert maintenant.",
      "Les couches de pierre maintiennent à la fois l’empreinte des anciens usages et la possibilité de modifier ceux qui sont en cours. Observer une retouche visible vaut parfois mieux que chercher la date de tout le bâtiment.",
      "Dans une réflexion musulmane, le soin de ce qu’on a reçu n’exige pas d’oublier ceux qui en assurent aujourd’hui l’entretien. Regardez à qui l’usage du château profitait et ce qu’il lui coûtait.",
      "La parabole du vin nouveau dans des outres neuves peut éclairer un détail précis lorsque la vieille forme ne convient plus au projet présent. Elle ne retire pas sa valeur à l’abri qu’elle a longtemps donné.",
      "Retenez un aménagement dont vous avez tout de suite compris le sens et un autre que vous appliquiez sans pouvoir l’expliquer.",
    ],
    [
      ["Découvrir un interrupteur moderne au milieu d’une boiserie", "Une amélioration discrète suffit peut-être à rendre vivable un endroit dont vous aimez encore la forme."],
      ["Préparer une grande pièce pour un événement rare", "Le respect du passé réclame un travail actuel. Regardez si cette dépense vous paraissait librement choisie."],
    ],
    [
      ["Un vieux château représente-t-il ma famille ?", "Une famille peut faire partie des échos possibles, surtout si les places sont attribuées à l’avance. Le même décor convient aussi à une école, un métier ou une institution."],
    ],
  ),

  "haunted-castle": frenchEntry(
    "Rêver d’un château hanté : qui garde la version officielle ?",
    "Une galerie conserve les portraits tandis qu’une pièce fermée laisse entendre des voix. Regardez qui connaît l’autre histoire du château.",
    "Un château hanté peut abriter deux récits : celui qui s’expose aux visiteurs et celui qui revient sous forme de bruit ou d’apparition.",
    [
      "Le guide vient de dire que personne n’habitait l’aile est à cette époque. Une voix vous demande alors de refermer une fenêtre, exactement à cet endroit. Le malaise ne tient pas seulement à la voix. Il vient aussi du fait que vous ignorez qui oserait vous dire qu’il l’a entendue.",
      "Dans [une maison hantée](/dreams/haunted-house), une pièce peut inquiéter parce qu’elle appartient à votre quotidien. Ici, la mise en scène du prestige aide à comprendre pourquoi l’apparition est si embarrassante. Dans [un vieux château](/dreams/old-castle), l’impression que le passé affleure peut venir des lieux eux-mêmes, même si vous ne croisez personne.",
      "Ce qui revient peut contredire l’histoire du lieu, mais aussi la compléter avec des gestes oubliés : une domestique ferme les rideaux, un invité attend que le repas soit fini. Remarquez si la présence vous menace ou vient seulement occuper la place que l’on disait vide.",
      "Une famille ou une équipe peut connaître plusieurs versions du même épisode et n’en raconter qu’une en public. Le rêve vous donne parfois à entendre cette différence avant de vous laisser choisir comment la recevoir.",
      "Le portrait fixé au mur et la voix de passage n’ont pas les mêmes moyens d’être crus. La pièce animée par un détail inattendu donne une réalité aux personnes peu visibles dans le décor officiel.",
      "Dans une lecture musulmane, laissez à l’apparition sa part de doute. Le geste important peut être d’écouter un récit écarté sans transformer cette écoute en accusation.",
      "Les voix écartées que les récits bibliques font de nouveau entendre offrent un écho à ce déséquilibre. Le rêve invite surtout à regarder qui était autorisé à raconter l’histoire au grand jour.",
      "Mettez d’abord par écrit ce qu’on vous avait raconté du lieu. Sous cette phrase, notez le détail précis qui vous a empêché d’y croire sans réserve.",
    ],
    [
      ["Entendre des pas dans une salle que le guide affirme vide", "Un indice fragile vous pousse à vérifier une histoire donnée pour acquise. L’important est la place laissée au doute."],
      ["Voir une silhouette reprendre une tâche banale", "Le chantier du rêve consiste peut-être à rendre visible ce qui soutenait le lieu et dont personne ne parlait."],
    ],
    [
      ["Le fantôme compte-t-il plus que le château ?", "La présence donne un visage au trouble. Le château explique pourquoi cette présence surprend et pourquoi les autres personnages hésitent à l’admettre."],
    ],
  ),

  "living-in-castle": frenchEntry(
    "Rêver de vivre dans un château : l’envers de la vie somptueuse",
    "Vous y dormez et y prenez vos repas. Entre les belles salles et les tâches de chaque jour, cherchez l’endroit qui vous ressemble vraiment.",
    "Habiter un château peut mettre à l’épreuve la promesse du prestige en lui demandant de convenir aux gestes les plus ordinaires.",
    [
      "Le soir, le plus court chemin de votre chambre à la cuisine passe par une galerie qu’on ne chauffe pas. Vous avez pourtant choisi le petit siège près de la cuisinière pour y laisser vos livres. Le rêve d’habiter un château devient précis lorsqu’on cesse de le visiter et qu’on cherche à y vivre un mardi quelconque.",
      "Lorsqu’une invitation ou une première audience occupent toute la scène, [entrer dans un château](/dreams/entering-a-castle) pose la question de l’admission plutôt que celle du quotidien.",
      "Vous pouvez aimer recevoir des gens dans une salle magnifique sans vouloir y passer toutes vos soirées. Demandez-vous qui gardait la maison en état, avec qui vous partagiez les tâches et de quelle pièce vous aviez la liberté de changer l’usage.",
      "Une situation enviable de l’extérieur peut réclamer une vigilance qui n’apparaît pas sur la photo. L’effort consenti pour maintenir le lieu diffère du plaisir de raconter qu’on y habite.",
      "Entre la pièce immense destinée au regard extérieur et un fauteuil choisi pour sa chaleur, le rêve peut organiser sa propre notion du luxe.",
      "Dans une perspective musulmane, l’aisance peut s’apprécier à la façon dont elle allège la tâche d’autres personnes ou leur fait une place. Voyez si vous aviez le contrôle de cet usage.",
      "L’attention biblique à la table partagée peut rendre le repas plus parlant que le plafond peint. Qui se sentait invité à s’asseoir chez vous, et pour combien de temps ?",
      "Décrivez votre trajet le plus répété dans les lieux. À quel endroit auriez-vous voulu un raccourci, et où preniez-vous plaisir à vous arrêter ?",
    ],
    [
      ["Condamner des chambres pour passer l’hiver", "Votre préférence va à la partie dont vous pouvez vraiment prendre soin. Le château conserve une étendue qui n’a pas à être occupée toute l’année."],
      ["Laisser une pièce ouverte pour les voisins", "Le prestige devient une capacité d’accueil. Le geste tient notamment au fait que l’ouverture dépend de vous."],
    ],
    [
      ["Pourquoi n’ai-je pas aimé vivre dans un lieu aussi beau ?", "Le rêve peut faire mieux sentir l’inconfort dès que la beauté doit être habitée durablement. Identifiez le premier geste banal qui est devenu difficile."],
    ],
  ),

  "castle-ruins": frenchEntry(
    "Rêver des ruines d’un château : ce qui porte encore",
    "Les murs ne ferment plus les pièces, mais un escalier ou une arcade rendent l’ancien plan perceptible. Regardez ce qui sert aujourd’hui.",
    "Les ruines changent le rapport à l’ancien château : une structure qui se voulait entière devient un paysage traversable autrement.",
    [
      "Des herbes poussent au centre de la salle. Il faut lire les anciennes fondations à partir de morceaux de mur pour savoir où les gens se tenaient. Vous ne ressentez pas nécessairement une perte. Certaines parties du lieu sont devenues accessibles pour la première fois depuis que le toit a disparu.",
      "Le rêve [d’un vieux château encore habité](/dreams/old-castle) s’attache plutôt à ce qu’on continue de faire sous des règles héritées.",
      "Vous pouvez chercher à remettre chaque pièce en état ou préférer garder une arche pour abriter un banc. Le projet choisi renseigne sur ce que vous avez envie de recevoir du passé, sans vous charger du bâtiment entier.",
      "Après la fin d’une activité ou d’un ordre familial, on peut découvrir que l’habitude de se retrouver existe encore sans l’ancien cadre. Le rêve peut donner à cette forme survivante deux pierres et une place au soleil.",
      "La ruine expose des lignes que la façade cachait. Le défaut de protection, souvent très réel dans la scène, s’accompagne parfois d’un nouveau point de vue.",
      "Une lecture musulmane peut faire place à la responsabilité de mémoire : regarder les traces, considérer les personnes qui ont vécu là, puis choisir ce que vos actes peuvent préserver aujourd’hui.",
      "Dans les récits bibliques de reconstruction, la possibilité de relever un mur pose aussi la question de son usage. Remonter entièrement l’édifice et rendre un seul passage de nouveau praticable relèvent de projets différents.",
      "Écrivez ce qu’on peut encore faire là, au présent. Ensuite seulement, racontez à quoi cela aurait servi avant la ruine.",
    ],
    [
      ["Une arche ouvre sur un paysage inattendu", "Il reste une forme qui cadre une vue, même après la fin du rôle pour lequel elle avait été construite."],
      ["Vous remettez debout une petite partie du mur", "Le geste peut répondre à un besoin actuel sans viser une restitution totale du passé."],
    ],
    [
      ["Et si les ruines me semblaient plus belles que le château entier ?", "Vous avez peut-être apprécié une ouverture dont les occupants d’origine n’auraient pas voulu. Le rêve vous laisse la liberté d’aimer l’usage présent des pierres."],
    ],
  ),

  "castle-on-a-hill": frenchEntry(
    "Rêver d’un château sur une colline : la distance jusqu’au sommet",
    "Le bâtiment est visible de toute la vallée. La pente, le temps de montée et le désir d’être vu depuis le haut orientent la lecture.",
    "Une place élevée peut donner la vue et coûter l’accès. Le rêve peut mettre ces deux dimensions de la hauteur en regard.",
    [
      "Vous voyez votre destination depuis le village et la perdez à chaque tournant du sentier. À certains endroits, il n’y a plus que le versant de la colline devant vous. La hauteur du château tient alors moins au panorama qu’à tout le chemin parcouru sans avoir confirmation de votre arrivée.",
      "Dans [le rêve d’entrer au château](/dreams/entering-a-castle), c’est le seuil qui porte l’attente. Sur la colline, la montée a déjà donné sa forme à la visite.",
      "Depuis le bas, le bâtiment paraît proche parce qu’il domine tout. Depuis le haut, la simple décision de descendre chercher quelqu’un a un coût. Ce changement d’échelle peut faire apparaître une responsabilité plus isolante que prévu.",
      "Un objectif souvent visible peut tirer les pas vers lui et rester indifférent à la fatigue du trajet. Regardez à quel moment de la montée vous avez cessé de penser au sommet pour vous occuper du prochain tournant.",
      "L’altitude donne une vue d’ensemble et retire une partie de la proximité. Une scène de rêve peut avoir besoin des deux perspectives pour que l’on voie ce que vaut réellement la place la plus haute.",
      "Un regard musulman peut relier la hauteur à la responsabilité envers ceux qui ne font pas le même trajet. Le rêve invite à considérer qui pouvait participer aux décisions prises là-haut.",
      "La ville située sur une montagne, dans l’Évangile de Matthieu, ne passe pas inaperçue. Si le château vous rendait visible de loin, quels gestes souhaitiez-vous vraiment que l’on voie ?",
      "Notez un détail perdu à mesure que vous montiez et un détail devenu visible seulement depuis le sommet.",
    ],
    [
      ["Faire halte sur un replat avant la dernière montée", "L’ambition et le besoin de ménager ses forces coexistent. La halte peut être une manière de poursuivre le chemin."],
      ["Rester dans le village alors que le château s’allume", "Il est possible d’apprécier un lieu depuis le bas et de choisir le genre de vie auquel on souhaite participer."],
    ],
    [
      ["Pourquoi est-ce que je regardais surtout le village une fois arrivé ?", "Le trajet a peut-être changé l’objet de votre attention. La vue rend certaines attaches plus précises au moment même où le sommet cesse d’être un but."],
    ],
  ),

  "entering-a-castle": frenchEntry(
    "Rêver d’entrer dans un château : franchir le premier seuil",
    "On vous annonce, vous invite ou vous fait attendre devant la porte. Retenez ce qu’on vous demande juste avant de vous laisser avancer.",
    "Le seuil du château peut porter sur l’accès à un milieu dont vous voulez comprendre les usages, sans savoir encore quelle place on vous y donnera.",
    [
      "On prononce enfin votre nom dans le grand vestibule. Vous aviez préparé une présentation longue mais, ici, on vous demande simplement à qui vous êtes venu parler. Le reste de la visite dépend de ce que vous réussissez à préciser dans cette phrase.",
      "Pour un château qu’on voit de loin sans savoir si on aura la force d’y monter, le [bâtiment sur une colline](/dreams/castle-on-a-hill) déplace l’attention vers le chemin.",
      "Entrer comme invité, porter une livraison ou accompagner une personne déjà attendue sont trois qualités différentes. Le rêve peut rendre la première porte facile à passer et réserver au seuil suivant la véritable question de votre place.",
      "Avant un rendez-vous décisif, on prépare volontiers une justification plus complète que ce que demande la situation. Si un signe de reconnaissance a suffi, notez votre surprise : elle peut mesurer tout l’effort que vous aviez prévu pour y être légitime.",
      "Le seuil ne dit pas seulement qui est dehors ou dedans. Il sépare une idée que vous vous faisiez du milieu et une expérience à partir de laquelle vous pourrez le juger pour vous-même.",
      "Une lecture musulmane peut regarder l’invitation et la manière de demander accès. Vous vouliez peut-être entrer pour être reconnu, rencontrer quelqu’un ou faire un travail précis : ces intentions donnent des poids différents au même accueil.",
      "Les images évangéliques de l’invitation à la table font réfléchir à la place donnée après l’admission. Dans votre scène, entrer suffisait-il ou restait-il à savoir où s’asseoir ?",
      "Retenez la formule employée à l’accueil. Écrivez la version de votre intention que vous auriez donnée à une personne connue.",
    ],
    [
      ["On vous donne un manteau après avoir vérifié votre nom", "L’accès s’accompagne d’un rôle reconnu. Regardez si l’objet facilite votre présence ou la rend moins naturelle."],
      ["On laisse entrer votre groupe mais vous conduisez la visite", "Il se peut que vous apportiez un savoir du lieu que vous n’aviez pas encore osé revendiquer."],
    ],
    [
      ["Pourquoi est-ce que le rêve s’arrête à la porte ?", "La décision d’approcher, de frapper ou de donner son nom peut suffire à l’histoire. Le château intérieur reste une possibilité plutôt qu’un lieu dont il faudrait inventer la visite."],
    ],
  ),

  "being-trapped-in-castle": frenchEntry(
    "Rêver d’être coincé dans un château : l’abri sans sortie",
    "Les chambres chauffent, les gens vous rassurent et pourtant aucune porte ne vous ramène dehors. Relevez le moment où l’accueil change de nature.",
    "Un château qui vous retient peut donner une forme à la tension entre bénéficier d’une protection et rester libre d’en sortir.",
    [
      "On vous a trouvé une couverture et vous a montré une chambre. Depuis la fenêtre, la route se dessine très nettement. Plusieurs personnages trouvent naturel que vous restiez ; aucun ne répond lorsque vous demandez à quelle heure il est possible de repartir.",
      "Si vous êtes heureux d’en avoir fait votre adresse et votre rythme, [habiter un château](/dreams/living-in-castle) pose la question de la maison. Ici, l’endroit paraît habitable alors que votre présence devient difficile à choisir.",
      "Dans le rêve, le malentendu grandit parfois parce que tout le monde est aimable. La contrainte ne prend pas toujours la forme d’une querelle : une simple information dont vous ne disposez jamais peut transformer un séjour agréable en obligation.",
      "Une situation peut offrir un abri ou des avantages et demander en échange une disponibilité qui n’a jamais été annoncée. La scène vous permet d’entendre la question concrète d’un départ, avant d’essayer de nommer toute la relation.",
      "Un mur qui donne de la chaleur et un mur qui vous sépare de la route peuvent être la même pierre. La possibilité d’ouvrir le passage modifie l’usage de la protection.",
      "Un regard musulman peut distinguer soin et contrainte. Accepter un abri peut engager de la reconnaissance tout en laissant entière la question de savoir si l’accueil demeure libre.",
      "La parole biblique sur l’accueil recouvre une place faite à l’autre, y compris quand l’autre ne peut offrir la même chose en retour. Le rêve peut vous aider à repérer l’instant où l’on vous demande une présence en échange de ce soin.",
      "Écrivez comment on vous a invité puis comment vous avez demandé de partir. La différence de ton peut être plus utile que le plan des couloirs.",
    ],
    [
      ["Chaque hôte vous renvoie vers une autre personne", "Le départ dépend d’une réponse qui reste diffuse alors que l’accueil possède un visage très précis."],
      ["Voir clairement une route où personne ne vous mène", "Vous gardez une idée de votre prochaine destination. La difficulté est de savoir si quelqu’un reconnaît votre droit de la choisir."],
    ],
    [
      ["Pourquoi le sentiment de piège apparaît-il dans un décor agréable ?", "Profiter d’un lieu et pouvoir mettre fin à la visite sont deux questions séparées. Le rêve peut isoler la seconde alors que la première vous paraît parfaitement réglée."],
    ],
  ),

  "royal-castle": frenchEntry(
    "Rêver d’un château royal : la place que le protocole vous donne",
    "Dans la salle du trône ou à l’extrémité d’une table, regardez ce que l’on attend de votre rôle et ce que vous vouliez faire entendre.",
    "Le château royal distribue des places visibles. Le rêve peut demander si cette reconnaissance laisse une possibilité réelle de parler ou de décider.",
    [
      "Les sièges sont préparés longtemps avant votre arrivée. Le vôtre est plus près du trône que prévu, mais on vous demande de ne pas intervenir. Le rêve peut ainsi vous faire goûter la reconnaissance et l’impuissance au même endroit, avant même que le repas commence.",
      "Dans [un château que vous découvrez](/dreams/castle), le contraste entre la taille des murs et le rôle des occupants peut suffire. Le décor royal insiste sur un ordre présenté comme exemplaire.",
      "Une cérémonie vous donne une place sur laquelle tout le monde peut s’accorder. Une audience change de sens si, une fois admis, vous découvrez que la personne qui devrait décider vous renvoie à quelqu’un assis très loin.",
      "Le besoin d’être reconnu et celui d’exercer un jugement s’alimentent parfois l’un l’autre. Il peut aussi y avoir un soulagement à recevoir publiquement un honneur dont vous n’avez rien à faire.",
      "La couronne concentre l’attention mais dit peu du circuit par lequel les demandes sont entendues. Regardez quelles personnes étaient vraiment en mesure de modifier le déroulement de la scène.",
      "Une perspective musulmane peut porter sur le lien entre autorité et service. Que faisait la personne la plus honorée lorsqu’une demande embarrassante arrivait au milieu de la cérémonie ?",
      "Dans les livres bibliques sur les rois, l’exercice du jugement importe autant que le faste du règne. L’endroit où vous pouviez faire entendre une demande peut devenir le centre du récit plutôt que la salle la plus belle.",
      "Notez la place attribuée à votre arrivée, puis ce que vous aviez le droit de faire une fois installé.",
    ],
    [
      ["Recevoir un titre que personne ne vous explique", "La distinction ne règle pas la question de votre rôle. Elle peut même rendre plus difficile le fait de demander des précisions."],
      ["Être présenté au roi dans une cuisine plutôt que dans la grande salle", "Une conversation réelle devient possible lorsque les détails imposés par la cérémonie perdent de leur importance."],
    ],
    [
      ["Et si le rêve me faisait roi ou reine ?", "Regardez sur quoi vous pouviez effectivement décider, et pour qui. La portée du rôle peut être bien plus réduite ou bien plus exigeante que le titre lui-même."],
    ],
  ),

  beach: frenchEntry(
    "Rêver d’une plage : choisir où poser ses affaires",
    "La plage peut être un lieu de pause, une frontière ou un espace à partager. Repérez à quelle distance de l’eau vous choisissez de vous installer.",
    "Le rivage doit permettre des usages différents en peu d’espace. Le rêve peut rendre visible la marge que vous souhaitez garder entre eux.",
    [
      "Vous posez votre sac assez près de l’eau pour la voir, puis vous le remontez lorsque la vague atteint la serviette. Quelqu’un s’est déjà baigné pendant que vous cherchiez encore votre place. La plage devient dans ce rêve une série de décisions sur la distance, bien avant d’être un paysage de carte postale.",
      "Lorsque vous suivez le rivage sans jamais poser vos affaires, [marcher sur la plage](/dreams/walking-on-beach) fait du déplacement lui-même le sujet principal.",
      "Le sable sec permet de rester longtemps au même endroit. Plus bas, le sol ferme se laisse parcourir facilement, mais la marée modifie bientôt ce qui était praticable. Il vaut la peine de remarquer comment votre projet s’accordait au mouvement du rivage.",
      "En vacances comme ailleurs, on peut vouloir avoir la mer à portée de regard sans avoir envie d’y entrer. Cette nuance peut éclairer la façon dont vous continuez à participer à quelque chose en choisissant votre distance.",
      "Le rivage figure une limite qui change tout en restant reconnaissable. On ne place pas ses affaires exactement au même endroit deux fois lorsqu’on tient compte des deux côtés.",
      "Une lecture musulmane peut prendre appui sur la mesure : se réjouir de ce qu’offre le lieu tout en reconnaissant les changements naturels sur lesquels on n’a pas prise.",
      "Pour une lecture biblique, les scènes d’appel au bord de l’eau rappellent que deux personnes peuvent se tenir sur le même rivage en attendant des choses différentes. La vôtre aurait-elle aimé partir, rester ou rejoindre quelqu’un ?",
      "Indiquez ce que vous aviez prévu de faire en arrivant et l’endroit exact où vous avez posé le premier objet.",
    ],
    [
      ["Choisir le bord sans se baigner", "Vous restez proche de quelque chose qui vous attire en vous laissant le temps de décider de la suite."],
      ["Transporter sa chaise à mesure que l’eau monte", "Vous pouvez garder l’intention générale tout en adaptant votre place. La répétition du geste peut être plaisante ou fatigante."],
    ],
    [
      ["Les plages rêvées ont-elles toutes le même rapport au repos ?", "Certaines mettent le corps au repos, d’autres demandent de surveiller la marée ou le groupe. Le premier moment où vous vous sentez libre de fermer les yeux indique ce que la plage permettait réellement."],
    ],
  ),

  "walking-on-beach": frenchEntry(
    "Rêver de marcher sur la plage : trouver son propre rythme",
    "Vos pas suivent le sable ferme, s’enfoncent ou laissent des traces que l’eau efface. Le rythme et l’existence d’un point d’arrivée font la différence.",
    "Sur la plage, vous pouvez avancer sans avoir à raccourcir le trajet. Le rêve montre parfois la liberté de ralentir sans perdre sa direction.",
    [
      "Vous quittez un groupe pour marcher sur la partie mate du sable, là où il vient juste de sécher. Vous n’avez pas décidé combien de temps vous allez marcher. C’est seulement quand vous n’entendez plus la conversation derrière vous que vous remarquez la régularité de vos pas.",
      "Si le vent et l’eau vous obligent à changer de trajet, retrouvez la lecture d’[une plage en pleine tempête](/dreams/stormy-beach). Votre rythme de marche devient alors une variable parmi d’autres.",
      "Un rêve de promenade peut glisser d’un plaisir de solitude à l’impatience d’arriver si l’on cherche brusquement une personne ou un repère. La distance au kilomètre importe moins que l’instant où vous avez commencé à calculer.",
      "Vous faites parfois de la place à une pensée en réglant le rythme de votre corps plutôt qu’en avançant directement vers une réponse. Regardez si quelqu’un a marché à votre pas ou vous a obligé à reprendre le sien.",
      "Les traces effacées par une vague ne retirent rien à la distance parcourue. Elles donnent seulement au rivage son propre moyen de retenir ou de rendre invisible un déplacement.",
      "Une perspective musulmane peut donner sa place à la marche comme temps d’attention. Ce qui comptait dans votre scène tenait peut-être à la qualité d’un trajet libre d’urgence plutôt qu’à son arrivée.",
      "Les récits bibliques dans lesquels on parle en chemin rappellent les conversations dont on découvre la teneur sans se presser. Si vous marchiez à deux, notez ce qui serait resté tu dans un face-à-face.",
      "Écrivez quelle surface portait le mieux vos pas, et le moment où vous avez réglé l’allure en fonction de vous-même ou de quelqu’un d’autre.",
    ],
    [
      ["Revenir par ses empreintes après avoir marché seul", "Vous vérifiez que le détour vous ramène quelque part. Le trajet compte même si vous ne changez pas de destination."],
      ["Laisser partir devant une personne qui accélère", "Le point intéressant peut être votre choix de garder l’allure avec laquelle vous pensiez le mieux."],
    ],
    [
      ["Le fait de ne jamais atteindre le bout de la plage est-il inquiétant ?", "Cela dépend de votre projet. Si vous promeniez votre attention sans but précis, la plage qui continue peut être le confort du rêve plutôt que son problème."],
    ],
  ),

  "empty-beach": frenchEntry(
    "Rêver d’une plage vide : silence de fin de saison",
    "Vous arrivez sur un sable sans serviettes et ne savez pas si vous êtes en avance ou trop tard. Le calme et l’absence n’ont pas forcément la même couleur.",
    "Le vide d’une plage peut offrir le large tout entier ou rappeler les personnes avec qui vous vous attendiez à le partager.",
    [
      "L’alignement des cabines ne change pas, mais seules deux ombres bougent sur le sable, celles des nuages. Il n’y a pas de fête à laquelle vous joindre ni de voix au loin. Vous pourriez avoir la plage pour vous, ou ne plus savoir trop bien à qui faire signe.",
      "La différence entre solitude à découvert et pénombre se dessine dans [la plage de nuit](/dreams/beach-at-night), où quelqu’un peut se tenir tout près sans être visible.",
      "Une plage seule est parfois le seul lieu du rêve où vous pouvez faire du bruit sans être entendu. Si vous ne vouliez rien de tel et que vous aviez préparé une rencontre, le vide peut plutôt rendre très perceptible le rendez-vous manqué.",
      "Voyez à quel moment vous préservez le calme et à quel moment vous l’interprétez comme un abandon. Cette frontière peut changer en cours de rêve, sans que le paysage ait bougé.",
      "Les équipements rangés et le sable resté intact disent à leur manière qu’il y a eu, ou qu’il y aura, d’autres usages. Le vide peut signaler un intervalle avant l’affluence autant qu’une saison déjà passée.",
      "Pour un regard musulman, la solitude ouvre parfois un temps de recueillement. Elle prend une autre couleur si vous cherchiez activement la compagnie d’une personne dont vous aviez besoin.",
      "Les scènes bibliques de retrait vers des lieux déserts laissent coexister l’élan d’y aller de soi-même et l’impression d’être isolé. Comparez le départ que vous avez choisi au silence que vous avez finalement trouvé.",
      "Précisez qui vous pensiez croiser et ce que vous vous êtes permis une fois certain d’avoir la plage pour vous.",
    ],
    [
      ["Trouver la plage intacte très tôt le matin", "Ce qui manque encore peut s’appeler de l’espace, plutôt que de l’absence. Votre anticipation de la foule dit comment vous souhaitez en profiter."],
      ["Attendre un ami parmi les parasols déjà rangés", "Le lieu rend le rendez-vous plus incertain sans que vous ayez reçu de message. La saison du décor et la durée de l’attente peuvent se répondre."],
    ],
    [
      ["Pourquoi le vide était-il si différent de la solitude chez moi ?", "À découvert, vous pouvez voir loin et souhaiter encore une présence auprès de vous. Le rêve laisse paraître les deux sensations dans le même regard."],
    ],
  ),

  "beach-waves": frenchEntry(
    "Rêver de vagues sur la plage : écouter l’intervalle",
    "L’eau revient à vos pieds à intervalles réguliers ou atteint une fois la serviette. Retenez le rythme et ce qui se passe entre deux arrivées.",
    "Les vagues peuvent rendre perceptible le retour d’une même question, et le temps dont vous disposez avant qu’elle revienne.",
    [
      "Vous bâtissez un petit talus de sable en regardant monter l’eau. Les trois premières vagues meurent plus bas, puis une seule dépasse la ligne. Le souvenir peut s’arrêter sur la hauteur de cette vague ou sur les secondes calmes pendant lesquelles vous aviez cru avoir suffisamment de temps.",
      "Dans [le rêve d’une plage sous l’orage](/dreams/stormy-beach), le vent et le ciel changent aussi votre rapport à la mer. Un rêve de vagues conserve parfois, au contraire, un ciel parfaitement calme.",
      "S’il s’agit toujours de la même vague qui revient, le rêve peut mesurer votre capacité à préparer un geste entre deux sollicitations. Si chacune est différente, le rythme est plus difficile à prévoir et vous pouvez surtout chercher un endroit où l’observer.",
      "Parfois la réponse qui vous repose est celle qui reste disponible lorsque l’émotion revient. Examinez le rôle de la pause entre deux passages : vous laisse-t-elle récupérer, ou vous force-t-elle à guetter le prochain mouvement ?",
      "Sur le sable, on voit à la fois l’arrivée de l’eau et sa trace après le retrait. Le souvenir déposé par une émotion peut rester plus longtemps que sa partie la plus spectaculaire.",
      "Un regard musulman peut rapprocher le rythme des vagues de celui d’un retour à l’attention. Dans la scène, l’attente pouvait déjà être un geste actif si vous appreniez à ne plus réagir précipitamment.",
      "Les images bibliques de la mer qui s’agite peuvent accompagner une peur que vous ne maîtrisez pas entièrement. Le lieu où vous vous sentiez capable de rester debout précise alors ce que le rivage vous apportait.",
      "Relevez le détail que l’eau a laissé en se retirant. Il peut rendre le rythme plus concret que le seul chiffre approximatif de la hauteur.",
    ],
    [
      ["L’eau revient chaque fois jusqu’aux chevilles", "Le mouvement a une mesure reconnaissable. Vous pouvez vous en approcher sans être surpris par l’ensemble de la scène."],
      ["Une vague unique efface un dessin que vous veniez de faire", "La disparition peut donner à l’acte de dessiner plus de poids qu’au projet de conserver l’image."],
    ],
    [
      ["Une grande vague suffit-elle à parler d’un événement important ?", "La taille est un indice, tout comme la distance qui vous séparait de l’eau et l’intérêt que vous portiez à ce qu’elle pouvait atteindre."],
    ],
  ),

  "stormy-beach": frenchEntry(
    "Rêver d’une plage en pleine tempête : quand partir ?",
    "Vent latéral, parapluies couchés, cris couverts par la mer. La question devient souvent le moment où l’on choisit de prendre la situation au sérieux.",
    "Une tempête sur la plage redistribue les priorités : rester pour comprendre, aider quelqu’un ou rejoindre un endroit abrité.",
    [
      "Au bout de la digue, deux personnes regardent encore la mer et vous perdez une moitié de leurs phrases dans le vent. Vous ne savez pas si elles jouent à braver l’endroit ou si elles n’ont pas perçu la même chose que vous. L’attente tourne au choix dès que vous sentez qu’il faudrait faire quelque chose avant qu’elles ne se décident.",
      "Lorsque les vagues se répètent sans détériorer tout le décor, leur [rythme sur la plage](/dreams/beach-waves) mérite une attention propre. Sur une plage battue par le vent, l’eau peut gagner l’endroit où vous pensiez attendre. Le rêve de [pluie](/dreams/rain) explore au contraire le répit que l’on trouve parfois sous un abri qui tient.",
      "Une scène de tempête peut faire apparaître votre besoin d’être rejoint dans une décision de prudence. Quelqu’un vous encourageait-il à rester alors que vous souhaitiez rejoindre un abri ? Voyez ce qu’il fallait éventuellement accepter de laisser derrière soi.",
      "Dans un groupe, on peut attendre trop longtemps qu’un autre exprime tout haut l’inquiétude que plusieurs personnes partagent. Le rêve se souvient parfois de la première voix qui donne une forme concrète à ce que chacun surveillait en silence.",
      "Les objets renversés placent sur un même plan le contenu de la journée et son équipement provisoire. La plage redevient un lieu sans abri permanent dès que les toiles et les chaises ne suffisent plus.",
      "Dans une approche musulmane, la confiance peut s’accompagner de décisions prudentes et de l’attention à ceux qui avancent moins vite. Repérez ce que vous pouviez faire sans attendre une certitude sur la suite.",
      "Les Évangiles donnent à l’image de la tempête une question vive sur la peur et la confiance. Depuis la plage, votre scène peut aussi demander qui pouvait vous entendre, bien avant que le mauvais temps se calme.",
      "Notez le premier signe qui vous a fait abandonner le programme du jour. Quelle personne vous a semblé la plus importante à joindre ensuite ?",
    ],
    [
      ["Observer les embruns depuis la fenêtre d’un café", "Vous restez attentif aux événements sans être obligé de prendre le même risque que ceux qui sont encore dehors."],
      ["Abandonner les affaires et ramener quelqu’un sous un toit", "Votre décision donne un ordre très net aux priorités. Voyez si elle est venue d’un calcul ou de la réponse à un geste de l’autre."],
    ],
    [
      ["Et si la tempête s’apaise dès que je fais demi-tour ?", "Le calme peut accompagner la décision de changer de place. Le rêve peut suggérer à quel point l’attente, avant de décider, rendait le vent plus difficile à supporter."],
    ],
  ),

  "sunny-beach": frenchEntry(
    "Rêver d’une plage ensoleillée : où le repos vous convient",
    "Lumière sur l’eau, chaleur dans le dos, ombre trop courte : votre place dans la scène dit ce que vous attendez du temps de repos.",
    "Une plage ensoleillée peut offrir un répit et faire ressortir que le repos dépend de conditions très concrètes, même dans un décor attendu comme parfait.",
    [
      "Vous avez pile la vue dont vous parliez avant de venir. Il fait pourtant si clair que vous plissez les yeux au point de ne plus voir le visage de la personne à côté. Votre premier plaisir est peut-être de reculer jusqu’à l’ombre et de continuer à regarder l’eau depuis un siège plus frais.",
      "Quand la clarté disparaît et que les repères changent avec le vent, [la plage sous la tempête](/dreams/stormy-beach) vous met devant d’autres choix que celui de la meilleure place au soleil.",
      "La chaleur peut donner envie de ne compter ni les heures ni les tâches. Il arrive aussi qu’on ait prévu tant d’activités agréables que la première pause véritable survient enfin sous un parasol, après avoir renoncé à suivre tout le programme.",
      "Comparez l’image de la détente que vous aviez en tête, et le geste qui a réellement détendu vos épaules. Un retrait de quelques mètres, un verre d’eau ou une conversation moins animée valent parfois plus que le décor dans son ensemble.",
      "Dans la lumière forte, certaines choses apparaissent avec netteté et d’autres deviennent difficiles à voir. L’ombre fait partie des conditions dans lesquelles la clarté devient agréable.",
      "Un regard musulman peut mettre la gratitude en relation avec la mesure. Votre plaisir tient-il aux circonstances exceptionnellement faciles ou au fait que vous vous donniez enfin le droit de répondre à des besoins ordinaires ?",
      "Les images bibliques du soleil et de l’ombre portent souvent une idée d’abri au milieu de la lumière. Votre scène peut reconnaître la générosité du beau temps à partir de l’endroit où le corps pouvait réellement rester.",
      "Notez ce que vous auriez eu envie de photographier, puis ce que vous avez fait pour vous sentir mieux avant de sortir l’appareil.",
    ],
    [
      ["Changer de place pour lire sans plisser les yeux", "Votre manière de goûter le lieu privilégie un confort concret sur l’idée que chaque minute devrait être passée près des vagues."],
      ["Rester au soleil pour ne pas quitter le groupe", "Deux formes de plaisir deviennent momentanément incompatibles. Regardez celle pour laquelle vous auriez voulu que les autres se déplacent un peu."],
    ],
    [
      ["Rêver d’un beau jour peut-il laisser un mauvais souvenir ?", "Oui. La chaleur ou l’obligation de paraître enchanté peuvent occuper la scène. La valeur du décor pour les autres est distincte de la façon dont vous avez réussi à en profiter."],
    ],
  ),
};
