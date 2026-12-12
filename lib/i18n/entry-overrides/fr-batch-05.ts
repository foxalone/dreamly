import { article } from "../../dreams/reviewed-content/article";
import type { EntryL10nOverride } from "./types";

function frenchEntry(...args: Parameters<typeof article>) {
  return { ...article(...args), updatedAt: "2026-12-12" };
}

export const ENTRY_OVERRIDES_FR_BATCH_05: Record<string, EntryL10nOverride> = {
  "falling-into-water": frenchEntry(
    "Rêver de tomber dans l’eau : le choc, puis la remontée",
    "Une chute du quai, un plongeon subi ou de l’eau jusque dans les chaussures : le sens du rêve dépend surtout de ce qui se passe après l’impact.",
    "Dans ce rêve, l’instant décisif vient souvent après le choc : retrouver le fond, attendre une main ou découvrir que vous savez nager.",
    [
      "Vous aviez encore un pied sur le quai et, une seconde plus tard, vos vêtements vous collent à la peau. On se souvient volontiers de la bascule. Pourtant, la suite dit autre chose : avez-vous gagné la rive sans y penser, attendu de l’aide ou éprouvé une étrange envie de rester sous l’eau ?",
      "Quand tout le souvenir tient à l’appel d’air avant l’impact, [la chute qui vous réveille](/dreams/falling-and-waking-up) offre une piste différente. Ici, c’est l’arrivée dans l’eau qui change la scène.",
      "Un bassin où vous avez pied peut réserver une surprise bénigne : vous aviez prévu le pire, et le fond est à deux pas. Dans un courant qui vous emporte, il faut au contraire renoncer au trajet prévu et chercher le prochain endroit où reprendre appui.",
      "Une discussion qui bascule sans avertissement peut laisser le même genre de souvenir. Regardez ce qui, dans le rêve, a suivi l’affolement initial. La personne qui vous aide vous ressemble-t-elle, ou a-t-elle une manière de réagir qui vous manque au quotidien ?",
      "L’air et l’eau n’autorisent pas les mêmes gestes. Le passage brutal d’un élément à l’autre donne à voir un moment où savoir garder l’équilibre ne suffit plus et où une autre habileté devient utile.",
      "Dans un regard musulman, l’attention peut aller vers cette main tendue à la surface. Distinguer dans votre vie l’aide que vous pouvez demander de ce qui échappe à votre contrôle donne une direction à la réflexion, sans chercher à déchiffrer un avertissement.",
      "Le récit biblique de Pierre dans l’eau offre un écho précis : il appelle avant d’être secouru. Dans votre rêve, avez-vous pu signaler que vous aviez besoin d’aide, ou comptiez-vous être deviné ?",
      "Écrivez la dernière image avant la chute et la première image où vous savez quoi faire. Le contraste entre ces deux moments est plus instructif que la profondeur estimée.",
    ],
    [
      ["Tomber dans une piscine où vous avez pied", "L’alarme était réelle dans le rêve, mais l’obstacle s’est révélé différent de celui que vous imaginiez."],
      ["Dériver jusqu’à un escalier de pierre", "Vous trouvez une sortie en acceptant un détour. Le lieu où vous vouliez revenir n’était peut-être pas le seul point sûr."],
    ],
    [
      ["Et si l’eau était glacée ?", "Le froid peut faire de la surprise le centre du souvenir. Regardez si elle vous a bloqué ou, au contraire, poussé à agir plus clairement."],
    ],
  ),

  "falling-and-waking-up": frenchEntry(
    "Rêver de tomber et se réveiller : la chute interrompue",
    "Il n’y a parfois ni sol ni histoire avant le réveil. Distinguez le sursaut qui coupe la nuit de la scène plus longue dont il marque la fin.",
    "Le réveil arrête la chute avant sa résolution. Une seconde d’alerte peut prendre plus de place dans le souvenir que tout ce qui précédait.",
    [
      "Sous votre pied, la dernière marche manque. Vous ouvrez les yeux avant même de voir l’escalier en entier. Cette scène est différente d’un rêve où vous tombez longtemps, car le réveil vous laisse avec une question sans réponse : qu’allait-il se passer ensuite ?",
      "Si l’image décisive était plutôt le plongeon ou les efforts pour sortir, lisez aussi [tomber dans l’eau](/dreams/falling-into-water).",
      "Replongez dans le premier souvenir, sans compléter l’histoire. Une impression très brève de déséquilibre au moment de s’endormir peut suffire à produire une scène de chute. À l’inverse, dans un rêve détaillé, la décision de faire ce pas ou de lâcher un objet peut compter davantage.",
      "Au réveil, il est tentant d’inventer après coup le danger que l’on allait rencontrer. Demandez-vous si la scène était déjà terrifiante avant le sursaut, ou si la peur a surtout commencé dans le lit.",
      "La scène peut rester ouverte, comme une phrase interrompue au milieu d’un mot. Il n’y a pas toujours de signification à aller chercher du côté d’un impact qui n’a jamais eu lieu.",
      "Si vous abordez les rêves à travers l’islam, vous pouvez laisser retomber l’émoi avant d’y revenir. Un instant de peur au réveil ne tranche aucune décision de votre journée.",
      "Le motif biblique du pied qui cherche un appui peut éclairer une scène bien construite, si elle évoque pour vous la confiance. Un simple sursaut ne réclame pas cette lecture.",
      "Inscrivez d’abord les trois détails dont vous êtes certain, puis le moment où vous avez ajouté une explication. Ce petit écart permet de rester proche du souvenir.",
    ],
    [
      ["Un pas dans le vide au début de la nuit", "L’image prend très peu de place avant le réveil. Elle peut accompagner le passage de l’éveil au sommeil sans s’inscrire dans un récit plus long."],
      ["Un escalier familier qui s’effondre en plein rêve", "La chute a un contexte. Regardez ce que vous cherchiez à atteindre à l’étage suivant et ce qui vous paraissait solide jusque-là."],
    ],
    [
      ["Le sursaut confirme-t-il que le rêve était un avertissement ?", "Il confirme surtout que vous vous êtes réveillé en état d’alerte. La sensation n’apporte pas d’information sur ce qui vous attend."],
    ],
  ),

  "fear-of-heights": frenchEntry(
    "Rêver d’avoir le vertige : le bord, la rambarde, le pas",
    "La peur du vide peut surgir sur un balcon solide ou en voyant quelqu’un s’approcher du bord. Le lieu et l’objet de l’inquiétude orientent la lecture.",
    "Dans un rêve de vertige, regardez surtout le moment où le sol cesse de vous rassurer, même lorsque vous ne tombez jamais.",
    [
      "La terrasse est large, la rambarde bien fixée, et pourtant vous avancez à petits pas. Que regardez-vous : vos pieds, le paysage, la personne qui vous presse de venir voir ? Le vide occupe parfois moins de place dans le rêve que le fait de devoir s’en approcher devant quelqu’un.",
      "Sur [une corniche sans rambarde](/dreams/high-ledge-no-railing), on peut craindre un danger très précis. Dans un rêve de vertige, il arrive que tout soit en ordre autour de vous et que l’alarme demeure. [Tomber de haut](/dreams/falling-from-height) raconte le moment où l’appui cède, tandis que le vertige peut se jouer entièrement dans l’attente.",
      "Remarquez si vous aviez choisi de monter. Arriver à cet endroit par votre propre décision n’appelle pas la même lecture qu’y être entraîné sans pouvoir vous arrêter, surtout si les autres paraissent étonnés que vous ayez peur.",
      "Pensez à la dernière fois où l’on vous a dit que vous étiez parfaitement prêt et où cela n’a rien changé à ce que vous ressentiez. Une protection raisonnable peut coexister avec une sensation de fragilité.",
      "Le bord dessine une frontière nette. Vous pouvez être fier du chemin gravi et décider de profiter de la vue depuis un mètre en arrière. Le rêve accorde parfois plus de valeur à ce choix qu’à un pas de plus.",
      "Une réflexion musulmane peut donner sa place à la prudence. Avoir placé sa confiance en Dieu n’oblige pas à faire taire une hésitation ni à prendre le rythme imposé par quelqu’un d’autre.",
      "Dans les Béatitudes, le bonheur n’est pas réservé à ceux qui occupent les places élevées. Si la hauteur du rêve ressemblait à un rang à tenir, demandez-vous ce que valait le paysage une fois éteint le regard du public.",
      "Décrivez le bord, puis la chose qui vous a aidé à vous éloigner ou à rester debout. Ne vous arrêtez pas au mot « vertige ».",
    ],
    [
      ["Tenir la rambarde alors que les autres prennent des photos", "Le cadre est apprécié par tout le monde, mais le regard des autres vous oblige à dissimuler un effort qu’ils ne font pas."],
      ["Regarder son enfant s’approcher du vide", "La peur vise une autre personne. Le rêve peut faire sentir la différence entre protéger et vouloir faire le pas à sa place."],
    ],
    [
      ["Que change le fait de ne pas avoir le vertige à l’éveil ?", "Beaucoup. Le rêve emprunte une sensation pour mettre un enjeu en relief. Cherchez ce qui vous rendait vulnérable dans cette scène, plutôt qu’un trait durable de votre caractère."],
    ],
  ),

  "being-chased": frenchEntry(
    "Rêver d’être poursuivi : où espériez-vous vous arrêter ?",
    "Une course sans fin, une porte qui refuse de s’ouvrir : comparez la menace visible au refuge que vous cherchez, même si vous n’y arrivez jamais.",
    "Dans un rêve de poursuite, la destination que vous cherchiez compte autant que la présence derrière vous.",
    [
      "Vous empruntez des rues à toute vitesse et certaines sont familières, sans conduire là où elles devraient. Quelqu’un vous suit. Le détail à relever est parfois le premier endroit où vous pensiez pouvoir reprendre votre souffle, et la raison pour laquelle vous n’avez pas pu vous y arrêter.",
      "De la course à [une cachette improvisée](/dreams/hiding-from-someone), la question change : par où sortir, ou comment garder quelque chose de soi hors d’atteinte ?",
      "Les poursuites ne commencent pas toutes de la même manière. L’une répond à une menace, une autre débute parce qu’en voyant une silhouette courir vous avez vous-même accéléré. Le premier indice dont vous disposiez compte davantage que ce que vous lui avez prêté en chemin.",
      "Une obligation qu’on ne peut jamais considérer comme réglée peut avoir ce rythme. Il n’est pas nécessaire de lui donner le visage d’un adversaire : une demande qui se renouvelle dès qu’on y répond peut aussi se tenir derrière vous.",
      "La course transforme l’espace en couloir : la boulangerie, le jardin et les maisons ne sont plus que des sorties possibles. Si un lieu a conservé son charme dans la fuite, relevez-le. Il dit ce que l’urgence n’a pas tout à fait effacé.",
      "Pour une lecture musulmane, distinguez la recherche d’un abri et la recherche d’un coupable. Une prière pour retrouver le calme accompagne la première sans vous engager dans la seconde.",
      "Les psaumes parlent du refuge à partir d’une expérience de peur bien réelle. Plutôt que de désigner l’ennemi du rêve, cette image permet de se demander de quoi serait fait un abri fiable.",
      "Dessinez l’itinéraire approximatif, même impossible, et marquez l’endroit où vous auriez volontiers cessé de courir.",
    ],
    [
      ["Courir en entendant des pas sans voir personne", "Le bruit suffit à entretenir la course. Cherchez ce qui vous aurait permis de vérifier si vous étiez réellement suivi dans la scène."],
      ["Atteindre un endroit où les poursuivants s’arrêtent", "Il existe une limite qu’ils ne franchissent pas. Le lieu ou la personne qui l’incarne mérite autant d’attention que la poursuite."],
    ],
    [
      ["Dois-je forcément affronter la personne qui me poursuit ?", "Le rêve n’impose aucune stratégie. S’éloigner, appeler quelqu’un ou fermer une porte peuvent être des choix pertinents dans son récit."],
    ],
  ),

  "chased-by-man": frenchEntry(
    "Rêver d’être poursuivi par un homme : une distance imposée",
    "Un homme vous suit dans la rue, vous appelle ou accélère quand vous changez de trottoir. L’identité du personnage n’explique pas tout le rêve.",
    "La poursuite par un homme peut mettre en scène une distance que vous essayez de préserver sans que l’autre s’y ajuste.",
    [
      "Vous changez de trottoir et l’homme le fait aussi. Vous ne savez toujours pas s’il cherche à vous parler, mais vous savez que vous voulez de l’espace. Les deux incertitudes ne se valent pas. Votre souhait de distance est déjà clair, même si son intention ne l’est pas.",
      "Si le poursuivant n’avait ni visage ni silhouette distincte, revenez au rêve [d’être poursuivi](/dreams/being-chased), où le trajet prend souvent le premier rôle.",
      "Un rêve peut emprunter un visage connu sans reproduire une relation réelle. Une posture, un timbre de voix ou un écart de taille suffisent à donner du relief à la scène. Un inconnu, lui, n’a pas de passé commun à vous rappeler : il faut juger de son comportement sur le moment.",
      "Le moment où vous arrêtez d’hésiter peut éclairer une difficulté à poser une limite tant que vous n’avez pas assez d’éléments pour la justifier. Au réveil, séparez les gestes de l’homme et votre lecture de ses intentions.",
      "Le trottoir partagé, le seuil ou l’entrée d’un magasin sont autant de distances négociables. Le rêve devient plus intense quand il n’est plus possible de choisir celle qui vous convient.",
      "Dans une approche musulmane, il est possible de prendre au sérieux votre gêne et de rechercher un cadre sûr sans attribuer une faute à la personne dont le rêve a pris le visage.",
      "L’hospitalité biblique ne fait pas disparaître le seuil d’une maison. Cette scène peut ouvrir une réflexion sur l’accueil choisi et le droit de décider à qui l’on ouvre.",
      "Quel était le premier geste par lequel vous avez essayé de reprendre de la distance ? Une phrase ou un changement de direction suffisent pour votre note.",
    ],
    [
      ["Un homme connu vous appelle mais ne vous rattrape pas", "L’appel peut peser plus que le risque d’être rejoint. Relevez le mot utilisé et la possibilité que vous aviez d’y répondre."],
      ["Un inconnu vous suit jusqu’à un commerce éclairé", "Le passage d’une rue vide à un lieu public change vos possibilités. La présence des autres compte désormais dans la scène."],
    ],
    [
      ["Est-ce que cela révèle que cet homme me veut du mal ?", "Le rêve ne renseigne pas sur ses intentions. Il peut rappeler ce que vous aimeriez pouvoir faire lorsque quelqu’un vous rapproche d’une conversation dont vous ne voulez pas."],
    ],
  ),

  "chased-by-animal": frenchEntry(
    "Rêver d’être poursuivi par un animal : lire son mouvement",
    "Un chien vous suit, un cheval charge ou un ours défend son passage : regardez ce qui déclenche la course de l’animal et ce qui l’interrompt.",
    "L’animal qui poursuit suit parfois une logique visible dans le rêve. Sa course peut commencer au moment où vous entrez dans son espace.",
    [
      "La barrière est ouverte. Lorsque vous la franchissez, la bête qui se tenait au fond du pré cesse de brouter et lève la tête. Avant de l’appeler agressive, revenez à ce détail : sans votre entrée, la scène aurait-elle même donné lieu à une poursuite ?",
      "Si l’espèce changeait à chaque détour ou ne ressemblait à rien de vivant, [le monstre qui vous poursuit](/dreams/chased-by-monster) déplace la question vers ce qui reste impossible à nommer.",
      "L’espèce importe par son comportement et par votre histoire avec elle. Un chien que vous connaissez peut courir pour vous rejoindre. Une vache qui change de direction quand vous reculez paraît défendre une distance. Le même galop n’a pas le même sens dans ces deux scènes.",
      "Il arrive qu’on réponde à un élan chez l’autre comme à une menace, notamment quand on manque de temps pour l’observer. Cherchez ce qui, dans le mouvement de la bête, vous a fait adopter la fuite sans essayer une autre réponse.",
      "L’animal rappelle une négociation avec ce qui ne suit pas les mêmes règles que vous. Parler plus fort est parfois sans effet, alors que changer de position modifie la scène.",
      "Une lecture musulmane peut revenir à la présence d’un être vivant et à la mesure des gestes de chacun. La peur n’exige pas de faire de l’animal, ou de la personne qu’il vous rappelle, un ennemi moral.",
      "Les images bibliques du berger font une place au soin du troupeau et à l’attention au terrain. Si quelqu’un comprenait mieux que vous la réaction de la bête, regardez comment cette personne s’y prenait.",
      "Notez le dernier mouvement calme de l’animal, puis le vôtre juste avant qu’il se mette à courir. Vous aurez déjà les deux côtés de la scène.",
    ],
    [
      ["Un taureau ne vous suit plus hors du champ", "La limite du territoire donne un sens au mouvement de la bête. Un conflit peut paraître moins diffus quand on sait où il s’arrête."],
      ["Un chien continue avec une balle dans la gueule", "La fuite a peut-être commencé sur un malentendu qui n’a jamais été vérifié. Le détail de la balle remet la peur en perspective."],
    ],
    [
      ["Un animal noir a-t-il une signification particulière ?", "Sa couleur joue sur l’ambiance, surtout quand elle le rend difficile à voir. Demandez-vous ce qu’elle vous empêchait de lire dans ses mouvements."],
    ],
  ),

  "chased-by-monster": frenchEntry(
    "Rêver d’un monstre qui vous poursuit : la peur change de forme",
    "Vos poursuivants ordinaires laissent place à une masse sans visage ou à une bête impossible. La forme du monstre peut changer en cours de rêve.",
    "Un monstre qui poursuit peut donner un corps à plusieurs peurs, surtout quand aucune menace familière ne suffit à les résumer.",
    [
      "Il est trop grand pour le couloir, jusqu’à ce que le couloir se rétrécisse avec vous et que le monstre trouve une manière de passer. Les règles de la scène se déplacent. Même les protections qui devaient suffire au premier regard semblent devoir être recalculées.",
      "Une [poursuite par un animal](/dreams/chased-by-animal) permet parfois de deviner ce que la bête défend. Le monstre, lui, vous laisse sans manuel : regardez ce qu’il gagne ou perd quand vous cessez de courir.",
      "Un monstre assemblé à partir de petites choses familières peut conserver un trait reconnaissable : le souffle d’une vieille chaudière, les dents d’une figurine, le manteau d’un personnage de série. Ces emprunts n’ont pas tous besoin d’être interprétés.",
      "L’inquiétude peut changer d’objet dès qu’on a trouvé une réponse provisoire. Si le monstre vous rattrapait toujours d’une manière nouvelle, repérez la part de la peur qui changeait, plutôt que d’essayer d’identifier la bête une fois pour toutes.",
      "L’échelle impossible du monstre règle la place attribuée à la peur. Dans certaines scènes, le seul geste nouveau consiste à rallumer, à parler ou à voir que le décor n’a pas autant changé que la créature.",
      "Dans un cadre musulman, une image cauchemardesque peut être laissée à sa place, sans diagnostic d’influence surnaturelle. Regardez ce qui rendait la scène plus respirable : sortir, retrouver quelqu’un, ou ne plus rester seul devant elle.",
      "David n’aborde pas Goliath avec la même armure que son adversaire. Le récit peut nourrir la question de votre propre marge de manœuvre, sans attribuer au monstre un nom ou une puissance réelle.",
      "Gardez un détail du corps de la créature et un détail du décor qui ne se transformait pas. Comparez ce qui changeait autour de vous à ce sur quoi vous pouviez encore compter.",
    ],
    [
      ["La créature rapetisse quand vous vous retournez", "L’image ne dit pas qu’il fallait être courageux dès le départ. Elle montre qu’observer la scène l’a rendue plus délimitée."],
      ["Le monstre avance derrière une porte que vous venez de fermer", "La protection perd son effet alors même que vous l’utilisez. Cela peut rappeler la lassitude d’avoir à réinventer sans cesse des limites."],
    ],
    [
      ["Pourquoi le monstre est-il parfois drôle au réveil ?", "Le réveil rétablit les proportions : un assemblage invraisemblable peut faire peur pendant la course et sembler comique une fois hors de la scène."],
    ],
  ),

  "hiding-from-someone": frenchEntry(
    "Rêver de se cacher de quelqu’un : reprendre la main",
    "Derrière un rideau, sous une table ou à l’écart du groupe, la cachette permet parfois de choisir le moment d’être vu.",
    "Se cacher peut offrir un répit. Demandez-vous surtout si la cachette vous laissait libre de ressortir.",
    [
      "Vous apercevez les chaussures de la personne par le bas du rideau. Elle pourrait passer sans vous voir. À cet instant, voulez-vous ne jamais être trouvé, ou pouvoir décider vous-même quand reprendre la conversation ? Le rêve tient parfois tout entier dans cette différence.",
      "La scène reste proche du [rêve d’être poursuivi](/dreams/being-chased) si vous pensez surtout à la prochaine sortie. Si vous écoutez les pas depuis un endroit fixe, elle parle aussi de la possibilité d’attendre.",
      "Se cacher pendant une fête peut être le plaisir de se soustraire au bruit. Se cacher dans un placard sans poignée, c’est perdre le contrôle du moment où l’on pourra se montrer. Le confort et l’issue comptent davantage que la petite taille de l’abri.",
      "Quand on se sent observé, on peut vouloir finir une pensée avant qu’elle soit discutée. Le rêve matérialise parfois ce besoin sous la forme d’un angle mort ou d’une pièce que personne ne pense à visiter.",
      "Une bonne cachette n’efface pas celui qui y entre : elle lui laisse un endroit depuis lequel choisir. Une mauvaise cachette retarde seulement le moment d’être découvert.",
      "Un regard musulman peut reconnaître la valeur de la discrétion. Toute préoccupation ne demande pas à être exposée, mais la solitude prend un autre sens si vous n’avez plus personne à qui parler.",
      "Dans les Évangiles, l’invitation à se retirer dans une pièce pour prier donne une valeur au moment passé hors du regard des autres. Est-ce ce type de calme que vous cherchiez dans le rêve ?",
      "Que pouviez-vous encore voir depuis l’abri ? Notez-le, puis relevez l’instant où vous auriez aimé pouvoir en sortir.",
    ],
    [
      ["Se glisser sous la table pendant un repas", "Vous restez proche de la conversation, mais hors du champ. Écouter sans devoir participer peut être le besoin central."],
      ["Quelqu’un connaît la cachette et vous laisse tranquille", "Le répit est rendu possible par une autre personne qui respecte votre décision, même après vous avoir vu."],
    ],
    [
      ["Se cacher veut-il dire que j’ai quelque chose à me reprocher ?", "Il est possible de vouloir protéger son calme sans cacher une faute. Cherchez ce que vous redoutiez au moment d’être vu."],
    ],
  ),

  house: frenchEntry(
    "Rêver d’une maison : ce que chaque pièce permet",
    "Votre maison est immense, inconnue ou ouverte aux visiteurs. Suivez la pièce vers laquelle vous allez, celle où vous vous arrêtez et celle dont vous avez la clé.",
    "La maison permet de voir sous un seul toit ce que vous accueillez volontiers, ce que vous gardez pour vous et la place dont vous disposez.",
    [
      "Dans la rue, vous reconnaissez les volets. Une fois la porte passée, le couloir mène à des pièces que vous n’avez jamais vues. La maison d’un rêve peut rester reconnaissable tout en étant organisée autrement. Cette différence révèle parfois à quoi sert chaque endroit, bien mieux qu’une photographie fidèle.",
      "L’atmosphère d’une [maison vide](/dreams/empty-house) vient d’abord des absences. Dans une maison occupée, regardez qui peut entrer dans quelle pièce lorsque les autres sont déjà là.",
      "On peut aimer le salon pour les conversations qu’il permet, tout en passant son temps à chercher un endroit où poser son sac sans qu’on y touche. La maison du rêve donne à ces deux besoins des pièces distinctes. Leur proximité ou leur éloignement peut rendre une situation quotidienne plus lisible.",
      "Regardez les portes que vous avez fermées sans hésiter. Une porte fermée parce qu’elle isole du bruit n’a pas le même rôle qu’une porte dont vous surveillez constamment la serrure.",
      "La maison réunit des gestes qui ne se rencontreraient pas autrement : manger, dormir, recevoir, chercher un objet perdu. Une pièce qui change de fonction peut signaler une place à renégocier dans ce petit ensemble.",
      "Dans une lecture musulmane, le seuil invite à réfléchir à la manière d’accueillir une personne tout en préservant la vie privée de ceux qui habitent là. À qui avez-vous spontanément ouvert dans le rêve ?",
      "La maison bâtie sur le roc, dans les Évangiles, invite à examiner ce qui tient lorsque le temps change. Cela peut être une habitude, l’entraide d’un proche ou une manière de trancher que vous conserveriez dans un autre décor.",
      "Notez une pièce où le corps se détendait et une autre où vous restiez debout. Dessinez le passage entre les deux, même s’il paraît impossible.",
    ],
    [
      ["Vous prêtez une chambre à des invités", "Vous faites de la place, mais la maison reste la vôtre. La question est de savoir ce que vous pouviez garder disponible pour vous-même."],
      ["Une porte ouvre sur une pièce de plus", "Le rêve ajoute une possibilité plutôt qu’une certitude. Regardez ce qu’il paraît enfin possible de faire dans cet espace supplémentaire."],
    ],
    [
      ["La maison représente-t-elle toujours la personne qui rêve ?", "Elle peut aussi reprendre un logement visité, une maison de vacances ou l’organisation d’un groupe. Vos déplacements dans le rêve donnent une piste plus solide qu’une équivalence automatique."],
    ],
  ),

  "old-house": frenchEntry(
    "Rêver d’une vieille maison : ce qui mérite d’être gardé",
    "Une maison ancienne grince ou porte plusieurs couches de peinture. L’état des lieux et vos gestes disent ce que vous êtes prêt à conserver ou à réparer.",
    "Une vieille maison peut inviter à distinguer ce qui a simplement vécu de ce qui demande encore des soins.",
    [
      "Sous un papier peint plus récent, vous découvrez des fleurs passées ou un trait de crayon presque effacé. La maison vous raconte plusieurs époques en même temps. Dans le rêve, êtes-vous en train de choisir une couche à retrouver, ou cherchez-vous juste une prise à brancher pour vivre ici maintenant ?",
      "Si vous reconnaissez précisément les gens ou les habitudes qui allaient avec les lieux, comparez plutôt avec [la maison d’enfance](/dreams/childhood-house). L’ancienneté seule invite à une autre lecture.",
      "Les marques du temps peuvent être accueillantes. Un escalier creusé au milieu a servi longtemps sans que personne n’ait besoin de le refaire. Une fenêtre qui gonfle dès qu’il pleut indique un travail bien différent. Regardez les parties dont l’usure change vos gestes aujourd’hui.",
      "On peut dépenser beaucoup d’énergie à travailler autour d’aménagements hérités. Un rêve où vous changez une seule poignée, plutôt que de refaire la maison entière, aide à préciser où se trouve la gêne.",
      "La patine garde la mémoire d’un usage. Retirer une façade, réparer la charpente ou conserver le plancher n’engage pas la même relation avec le passé.",
      "Une perspective musulmane peut donner du poids à la responsabilité envers ce qu’on a reçu. Voyez dans la scène ce que vous auriez volontiers entretenu pour le remettre en service, sans transformer tout héritage en dette.",
      "Le geste de réparer une brèche est souvent plus concret que celui de redonner à un bâtiment son apparence d’autrefois. Dans le livre d’Isaïe, l’image de ruines relevées peut résonner avec ce travail, si c’était bien le vôtre dans le rêve.",
      "Choisissez un élément que vous aviez envie de garder et un autre que vous auriez volontiers remplacé. Précisez à quoi chacun servait.",
    ],
    [
      ["Soulever un tapis et trouver un beau parquet", "Ce qui paraît démodé en surface peut abriter une ressource dont vous n’aviez plus l’usage ou le souvenir."],
      ["Fermer plusieurs fenêtres avant la pluie", "La demeure réclame un effort répété. Demandez-vous si l’attention qu’elle exige fait encore partie du plaisir de l’habiter."],
    ],
    [
      ["Une maison abîmée est-elle toujours source d’inquiétude ?", "L’atmosphère fait la différence. Une réparation choisie peut donner un sentiment d’initiative, alors que se protéger en permanence contre des fuites épuise."],
    ],
  ),

  "new-house": frenchEntry(
    "Rêver d’une maison neuve : prendre ses marques",
    "La clé tourne, les pièces résonnent, les cartons restent fermés. Examinez les premiers usages que vous imaginez pour ce nouveau lieu.",
    "Une maison neuve met de la place à votre disposition. Le rêve peut porter sur la difficulté ou le plaisir de décider de son usage.",
    [
      "Vous posez vos clés sur le sol parce qu’aucune table ne vous attend. Il y a de la lumière, des prises et parfois plus de portes que nécessaire, mais aucun meuble ne dit encore comment vivre ici. Le premier objet que vous déballez indique ce dont vous avez besoin pour que l’espace cesse d’être une simple visite.",
      "Dans [une pièce restée inutilisée](/dreams/unused-room), une possibilité dormait déjà depuis longtemps. Dans la maison neuve, l’ensemble du lieu appelle des choix pour la première fois.",
      "Des murs blancs peuvent donner du courage ou inquiéter parce qu’on ne sait pas encore où faire une première marque. Le rêve peut autant s’arrêter sur les qualités du lieu que sur le temps nécessaire avant de s’y sentir attendu.",
      "Lors d’un nouveau travail ou d’un changement de colocation, des possibilités très concrètes coexistent avec l’absence provisoire de repères. Qu’est-ce que vous faisiez d’abord dans la maison : poser quelque chose à vous, chercher les autres ou lire toutes les consignes ?",
      "Le plan de la maison n’est encore qu’un dessin de ce qui pourrait s’y passer. Les gestes minuscules, répétés après la visite, lui donnent son relief.",
      "Pour un regard musulman, on peut prendre le rêve comme l’occasion de se demander quels usages simples rendraient un lieu neuf bon à vivre pour ceux qui le partagent : un espace calme, une table accessible ou un temps véritablement disponible.",
      "La parabole des deux bâtisseurs porte l’attention vers les fondations avant la façade. Si la maison vous séduisait, que vouliez-vous tout de même vérifier avant de l’habiter ?",
      "Racontez la première demi-heure dans les lieux, sans décrire toute la maison. La première tâche choisie fait souvent apparaître le besoin le plus précis.",
    ],
    [
      ["Entrer par erreur dans une pièce identique à une autre", "L’espace s’est agrandi mais vous n’avez pas encore de repères. Ayez en tête le premier détail qui vous a aidé à vous orienter."],
      ["Allumer une petite lampe dans le séjour vide", "Un geste déjà familier suffit à transformer un lieu anonyme en endroit où passer un moment."],
    ],
    [
      ["Cela annonce-t-il un déménagement ?", "Une visite ou une envie de déménager peut nourrir les images du rêve. La nouveauté peut aussi tenir à une responsabilité ou à l’arrivée dans un groupe, sans changement d’adresse."],
    ],
  ),

  "burning-house": frenchEntry(
    "Rêver d’une maison en feu : qu’emportez-vous d’abord ?",
    "Le feu atteint-il une pièce ou toute la maison ? L’objet que vous prenez, les personnes que vous cherchez et l’endroit où vous allez orientent la lecture.",
    "Dans un rêve de maison en feu, le premier choix révèle ce à quoi vous tenez lorsqu’il n’est plus possible de tout préserver.",
    [
      "Dans le couloir, vous tenez une boîte à chaussures et vous ne savez plus quand vous l’avez prise. Dehors, vous vous apercevez qu’une autre personne a gardé des clés, alors que vous cherchiez des photos. Le rêve donne toute leur importance à des gestes que vous n’avez pas eu le temps de justifier.",
      "Si vous vous souvenez davantage de l’effort pour trouver l’issue, comparez avec [sortir d’un incendie](/dreams/escaping-a-fire). Ici, c’est l’attachement aux pièces, aux objets et aux personnes qui change l’histoire. Si vous êtes revenu après le départ de tous, [la maison vide](/dreams/empty-house) donne un autre éclairage sur ce que laisse une absence.",
      "La maison abrite souvent plusieurs années ou plusieurs personnes à la fois. Un feu limité à un placard n’a pas la même portée qu’une scène où chacun se retrouve dans la rue. Dans la première, on cherche ce qu’il faut isoler. Dans la seconde, ce qui permettra de rester ensemble.",
      "Une urgence réelle ou imaginaire court-circuite la liste des choses que l’on croit importantes. L’objet pris à la volée peut surprendre, surtout s’il a peu de valeur et qu’il ne compte que pour vous.",
      "Le feu défait très vite l’accord entre posséder et habiter. On peut perdre l’accès aux objets tout en retrouvant, sur le trottoir, la personne avec qui le lieu faisait maison.",
      "Dans un regard musulman, les différences entre ce que chacun emporte peuvent ouvrir une réflexion sur les responsabilités et l’entraide. Chercher à qui imputer les flammes détournerait de ces gestes.",
      "La scène biblique de la demeure éprouvée renvoie volontiers à ce qui reste solide dans l’épreuve. Si votre rêve se concentrait sur un album ou un vêtement, c’est peut-être le lien porté par cet objet qui mérite ce rôle.",
      "Écrivez ce que vous avez mis à l’abri, et pas seulement ce que vous avez perdu. Si vous n’avez rien pris, précisez ce que vous cherchiez des yeux en sortant.",
    ],
    [
      ["Une pièce brûle derrière une porte fermée", "Le rêve délimite l’urgence. La fonction de la pièce et la question d’y laisser quelque chose peuvent éclairer ce qui vous occupe."],
      ["Vous comptez les personnes sur le trottoir", "La sécurité du groupe reprend le dessus sur la maison. Repérez sur qui vous comptiez pour rendre ce rassemblement possible."],
    ],
    [
      ["Faut-il s’inquiéter si la maison était la mienne ?", "La familiarité du lieu explique en partie la force du réveil. Le rêve ne prédit pas un incendie. Il peut rendre très présentes les choses que vous voulez préserver."],
    ],
  ),

  "empty-house": frenchEntry(
    "Rêver d’une maison vide : l’écho des pièces démeublées",
    "Une maison sans meubles peut être quittée, gardée au calme ou enfin disponible. Les traces au sol et votre envie d’y rester changent le sens de la visite.",
    "Le vide compte par ce qu’il laisse entendre et par la place qu’il libère, aussi bien après un départ qu’avant une première installation.",
    [
      "Les pas résonnent, et il reste un rectangle plus clair sur le mur à l’endroit d’un tableau. Vous n’appelez personne, ou bien vous appelez et le son revient vers vous. Avant d’y voir un manque, regardez si vous vous attendiez justement à trouver la maison dans cet état.",
      "Une [maison neuve](/dreams/new-house) peut être vide avant d’avoir connu quelqu’un. Ici, une empreinte de meuble ou la trace d’un crochet suffisent parfois à raconter un départ.",
      "Une maison vide calmement traversée peut offrir du silence, surtout si vous venez d’un endroit où tout le monde avait besoin d’une réponse. Si vous attendez quelqu’un qui ne revient pas, les mêmes couloirs donnent plutôt une durée à l’attente.",
      "Regardez à quel moment vous vous êtes demandé pour la première fois si vous pouviez rester. Ce point peut éclairer votre aisance dans un intervalle entre deux habitudes, où la prochaine étape n’est pas encore décidée.",
      "Le vide rend perceptibles des dimensions qu’on ne voyait plus entre les meubles. Une pièce peut manquer de vie et révéler une fenêtre immense dans le même mouvement.",
      "Dans un cadre musulman, le silence peut faire place au recueillement si vous l’avez choisi. Si l’isolement vous pesait, le rêve offre une autre question : qui auriez-vous voulu entendre frapper ?",
      "La Bible contient des temps de retrait volontaires aussi bien que des maisons quittées avec tristesse. Pour aborder ce rêve, retenez la manière dont vous êtes arrivé là : de vous-même, ou après le départ d’un autre.",
      "Notez le son de vos pas et la première chose que vous auriez apportée. Elle peut être utile, décorative ou tout simplement sonore.",
    ],
    [
      ["Faire le tour après un déménagement", "Le lieu ne sollicite plus les mêmes gestes. La trace que vous avez cherchée indique ce dont vous vouliez encore prendre congé."],
      ["S’asseoir au milieu d’une pièce vide", "Vous profitez peut-être d’un espace où rien ne réclame votre attention. Le temps passé assis en dira plus sur le calme que la seule absence de meubles."],
    ],
    [
      ["Pourquoi une maison inhabitée peut-elle être rassurante ?", "Elle peut momentanément vous soustraire au bruit, à la surveillance ou aux tâches d’un lieu plein. Demandez-vous si vous aviez choisi d’être seul et si vous pouviez repartir."],
    ],
  ),

  "childhood-house": frenchEntry(
    "Rêver de sa maison d’enfance : y revenir à sa taille d’adulte",
    "Un couloir trop court, une poignée devenue basse, un proche à sa place habituelle : le retour à la maison d’enfance mélange deux époques.",
    "La maison d’enfance fait cohabiter le souvenir d’une place ancienne et le regard nouveau avec lequel vous y entrez.",
    [
      "Vous reconnaissez le carrelage et, pour la première fois, vous voyez le dessus du buffet. Le lieu semble resté identique, mais votre corps ne l’est plus. Dans d’autres rêves, la poignée redevient tout à coup trop haute. Regardez quelle taille le souvenir vous a donnée.",
      "Quand seuls les planchers et les murs portent le passé, [une vieille maison](/dreams/old-house) peut éclairer le décor. Ici, des attentes et des gestes anciens reviennent avec le lieu.",
      "Peut-être vous servait-on toujours avant de vous demander ce que vous vouliez. Ou bien le plaisir consistait à ouvrir le placard que vous connaissiez sans regarder. Identifiez la règle du lieu qui demeurait valable, et celle que vous vous surpreniez à pouvoir changer.",
      "Sous le stress ou dans la joie, on reprend parfois un ancien ton de voix en présence de certaines personnes. Le rêve peut rendre ce changement très net en donnant de nouveau un cadre à ce comportement.",
      "La maison ancienne permet de placer deux regards au même endroit : celui qui dépendait des grands pour ouvrir une porte et celui qui peut aujourd’hui choisir si la porte doit rester ouverte.",
      "Dans un regard musulman, honorer les liens de famille peut inclure le fait de reconnaître clairement ce qu’on a reçu et ce qui a été difficile. Un retour en rêve autorise ces deux souvenirs à partager un même couloir.",
      "La parabole du retour du fils ne décrit pas un chez-soi laissé intact : celui qui revient et celui qui accueille ont vécu entre-temps. Voyez si votre rêve comportait un échange du même genre.",
      "Notez un détail à hauteur d’enfant et un détail que vous n’auriez remarqué qu’adulte. Gardez-les ensemble, même s’ils se contredisent.",
    ],
    [
      ["Trouver sa chambre transformée en bureau", "Une place qui était donnée peut avoir changé d’usage depuis votre départ. Regardez si le nouveau plan vous laisse une autre manière d’y être invité."],
      ["Refuser cette fois une règle de la maison", "La scène remet une habitude ancienne à l’épreuve de votre voix actuelle. La réaction des autres fait partie de ce nouveau récit."],
    ],
    [
      ["Et si je n’ai jamais aimé cette maison ?", "Un lieu difficile peut rester très présent en mémoire. Le rêve peut éclairer ce qui vous protège maintenant ou ce que vous aimeriez pouvoir nommer, sans exiger de la nostalgie."],
    ],
  ),

  "haunted-house": frenchEntry(
    "Rêver d’une maison hantée : où la présence se fait sentir",
    "Des coups retentissent derrière une cloison ou un objet change de place. Le rêve prend un autre sens selon que vous habitez, explorez ou évitez la maison.",
    "Dans une maison hantée, l’impression de présence se loge dans un endroit précis. Repérer ce lieu évite de donner le même poids à toutes les pièces.",
    [
      "Tous les bruits sont ordinaires jusqu’à celui qui vient de la chambre où personne n’a le droit d’entrer. Votre compagnon ne l’entend pas, ou vous dit qu’il l’entend depuis toujours. La maison paraît hantée par quelque chose qu’elle ne laisse pas saisir, mais les réactions de ceux qui y vivent sont très visibles.",
      "Dans [le rêve d’un fantôme chez soi](/dreams/ghost-in-your-house), une entité peut se détacher du décor. Une maison hantée peut inquiéter sans rien montrer d’autre qu’une succession de petits indices. Dans [une pièce inutilisée](/dreams/unused-room), la porte fermée peut éveiller l’envie d’entrer là où, dans la maison hantée, vous auriez préféré ne rien découvrir. Dans [un château hanté](/dreams/haunted-castle), l’inquiétude peut aussi venir d’une histoire ancienne que les lieux vous laissent entrevoir.",
      "Dans certains rêves, on joue à se faire peur et la visite s’arrête à la sortie. Dans d’autres, c’est votre logement et vous devez traverser le palier chaque soir. L’exposition répétée est une donnée différente de la peur ponctuelle.",
      "Si on vous assure que vous imaginez le bruit, la solitude de votre perception peut compter plus que le bruit lui-même. Qui aurait accepté de rester avec vous le temps d’écouter ?",
      "Un lieu entier prend la couleur d’un souvenir lorsque personne ne délimite l’endroit où il se manifeste. Trouver la pièce concernée peut faire exister tout le reste de la maison de nouveau.",
      "Une lecture musulmane peut laisser l’invisible en suspens sans déclarer le lieu dangereux. Relevez ce qui vous aidait concrètement à vous orienter dans le rêve : une lumière, une voix ou le choix de ressortir.",
      "Quand les disciples des Évangiles prennent une présence pour un fantôme, la scène met en évidence la distance entre leur première impression et ce qu’ils découvrent. Cet écart peut être pertinent si votre peur a changé au fil de la visite.",
      "Choisissez un seul bruit ou déplacement et notez qui l’a confirmé. Si personne ne l’a perçu, décrivez la façon dont vous avez décidé d’y répondre.",
    ],
    [
      ["Seule la chambre au fond reste inquiétante", "La crainte est circonscrite. Nommer cette exception peut rendre le reste des lieux étonnamment ordinaires."],
      ["Les autres habitants font comme si tout allait bien", "Leur indifférence devient l’un des éléments du rêve. Peut-être fallait-il d’abord trouver quelqu’un qui accepte de regarder avec vous."],
    ],
    [
      ["Dois-je comprendre que ma maison est hantée ?", "Un rêve ne renseigne pas sur la présence d’un esprit dans le logement. Il peut en revanche restituer avec précision la sensation d’être mal à l’aise dans un lieu familier."],
    ],
  ),

  attic: frenchEntry(
    "Rêver d’un grenier : sous les cartons, ce qui a été rangé",
    "Pourquoi monter au grenier ? Un objet recherché, des cartons sans étiquette ou une trouvaille inattendue donnent des directions différentes au rêve.",
    "Le grenier rassemble les objets qu’on a gardés sans les laisser à portée de main. Le rêve s’intéresse souvent à la raison de les rouvrir aujourd’hui.",
    [
      "Vous montez à la recherche d’une valise et ouvrez un carton qui ne porte aucun nom. À l’intérieur, les affaires de deux générations se mélangent. Très vite, l’objet que vous étiez venu chercher importe moins que la question de savoir qui a pris la décision de garder tout cela.",
      "La [cave](/dreams/basement) fait davantage sentir le froid, les appuis et les installations qui font tourner la maison. Le grenier expose ce qui a quitté l’usage courant sans être jeté.",
      "Une boîte bien tenue peut rendre un souvenir simple à transmettre. Une accumulation empêche de retrouver les choses qu’on était pourtant heureux de conserver. Repérez si vous étiez libre de trier ou contraint de tout protéger en bloc.",
      "Sans avoir changé d’avis sur un souvenir, on peut cesser de vouloir le transporter tous les jours. Le fait qu’il soit rangé en hauteur lui donne une présence intermittente, à distinguer d’un oubli.",
      "Monter demande un effort, souvent les mains prises ou la tête près des poutres. Redescendre avec un objet peut valoir réappropriation, si vous avez une idée de ce que vous en ferez en bas.",
      "Un regard musulman peut penser à l’usage que l’on conserve pour un objet reçu. Dans votre rêve, était-il enfin temps de le transmettre, de le reprendre à votre compte ou de laisser chacun s’en souvenir autrement ?",
      "Les images bibliques de trésors entreposés invitent à demander ce qui vaut encore la peine d’être gardé. Une petite lettre et une grande malle très remplie peuvent recevoir des réponses inverses.",
      "Notez l’objet trouvé à la place de celui que vous cherchiez. Imaginez à qui vous auriez eu envie de le montrer.",
    ],
    [
      ["Retrouver un instrument facile à réparer", "L’objet peut reprendre un usage plutôt que rester témoin du passé. Le rêve demande de l’écouter avant de le ranger de nouveau."],
      ["Les cartons servent déjà de meubles sous les combles", "Ce qui devait rester provisoire a formé un décor. Vous pourriez vouloir remettre la main sur un objet sans déplacer tout l’équilibre."],
    ],
    [
      ["Un grenier fermé signifie-t-il que j’ai refoulé quelque chose ?", "Une trappe fermée peut simplement matérialiser une différence d’accès. Cherchez ce que vous vouliez retrouver et si quelqu’un vous avait permis de monter."],
    ],
  ),

  basement: frenchEntry(
    "Rêver d’une cave ou d’un sous-sol : sous la vie visible",
    "Un escalier sombre mène au compteur, à des réserves ou à une chambre basse. La fonction du sous-sol compte autant que son obscurité.",
    "Le sous-sol peut montrer les soutiens, les réserves et les tâches de fond qui passent inaperçus tant que le reste de la maison fonctionne.",
    [
      "L’étage du dessus a perdu l’électricité et vous descendez vers le tableau avec la lampe de votre téléphone. Tombé sans bruit au bas des marches, un jouet vous arrête. L’endroit où l’on vient réparer quelque chose est aussi celui où s’attardent toutes sortes de petites choses.",
      "Dans [un grenier](/dreams/attic), on chercherait plutôt ce qu’une personne a décidé de ranger. En sous-sol, demandez-vous ce qui s’y fait encore quand personne ne regarde.",
      "Une cave sèche où tout est en ordre peut apporter exactement ce qui manque en haut. Si vous restez coincé devant le même mur humide, le rêve fait sentir le retour d’une tâche pénible. La direction de vos pas, volontaire ou subie, distingue ces deux scènes.",
      "Un rôle discret devient parfois perceptible seulement lorsqu’il n’est plus tenu. Pensez à ce que vous ou quelqu’un d’autre entretenez continuellement sans en faire le sujet principal de la conversation.",
      "Le sous-sol porte la maison sans en présenter la façade. Il laisse apparaître le réseau de tuyaux et de câbles, ou le sol brut qui se trouve en dessous des images de confort.",
      "Dans une réflexion musulmane, descendre remettre ce qui fonctionne peut rappeler l’attention au travail accompli sans public. Voyez qui faisait ce travail dans votre scène et qui profiterait de son résultat.",
      "Les récits bibliques de la lampe qu’on ne cache pas peuvent éclairer un renversement précis : la lumière portée dans la cave sert soit à mettre un danger au jour, soit à rendre enfin visible ce qui vous aide.",
      "Dessinez les marches, indiquez la source de lumière et écrivez pourquoi vous aviez fait le premier pas vers le bas.",
    ],
    [
      ["Ouvrir une réserve pleine pendant une coupure", "Vous n’avez plus vos moyens habituels mais disposez d’un relais préparé à l’avance."],
      ["La première marche est sèche, la dernière mouillée", "Quelque chose s’est modifié avant que cela se voie au rez-de-chaussée. Le rêve vous place là où le changement peut enfin être observé."],
    ],
    [
      ["Pourquoi je me sens calme dans une cave sombre ?", "L’obscurité peut être accueillante si vous connaissez les lieux, savez remonter ou trouvez ce que vous étiez venu chercher. Le calme vient souvent de cette orientation."],
    ],
  ),

  bathroom: frenchEntry(
    "Rêver d’une salle de bain : enfin la porte fermée",
    "La porte ferme-t-elle, le miroir se couvre-t-il de buée, l’eau coule-t-elle ? Ces détails éclairent l’usage que vous cherchez à faire de la pièce.",
    "La salle de bain peut donner une place aux gestes qu’on préfère faire à son rythme, sans avoir à les expliquer.",
    [
      "On frappe deux fois, comme si le verrou n’avait été posé que pour la forme. Vous venez à peine de passer de l’eau sur votre visage. Que vouliez-vous faire dans cette pièce : vous préparer avant de retrouver les autres, vous sentir propre après une longue journée, ou profiter du premier instant où personne ne vous demandait rien ?",
      "Quand la difficulté principale est d’accéder à un endroit convenable, le rêve de [chercher des toilettes sans en trouver](/dreams/cannot-find-bathroom) éclaire mieux l’errance elle-même.",
      "Une salle de bain chez vous et celle d’un hébergement de passage ne donnent pas les mêmes libertés. Dans la seconde, les serviettes et les règles existent, mais vous ne savez pas où poser vos affaires. Le confort dépend aussi du droit de modifier le moindre détail.",
      "Le miroir rappelle qu’avant de retrouver le monde vous vous voyez vous-même, éventuellement à un âge étrange ou dans un état de fatigue visible. Cette rencontre peut avoir suffi à faire de la pièce un lieu important.",
      "La buée crée un brouillage de courte durée. Vous pouvez l’effacer du bout des doigts, attendre qu’elle passe ou décider de sortir sans vous regarder.",
      "Une perspective musulmane peut évoquer un geste de préparation et de soin par l’eau. Une salle d’eau rêvée ne confère pas un état rituel : l’intérêt tient à ce que vous cherchiez à reprendre ou à apaiser.",
      "Le lavage biblique des pieds ramène le soin à un geste humble. Si quelqu’un vous a préparé de l’eau ou laissé du temps, demandez-vous quelle attention ordinaire vous a touché.",
      "Relevez la première chose que vous avez faite une fois la porte fermée. Puis notez combien de temps vous pensiez avoir pour la suite.",
    ],
    [
      ["L’eau devient tiède exactement au bon moment", "La pièce tient sa promesse et vous pouvez reprendre un rythme qui vous convient."],
      ["Un miroir embué montre seulement un contour", "Le rêve vous laisse une marge avant de vous examiner. Demandez-vous si vous en profitez ou si vous cherchez aussitôt à dégager l’image."],
    ],
    [
      ["Pourquoi l’état du verrou me revient-il mieux que celui du miroir ?", "Vous vouliez peut-être pouvoir choisir qui vous interrompt. Dans ce cas, le détail qui contrôle l’accès est plus important que l’apparence de la pièce."],
    ],
  ),

  "cannot-find-bathroom": frenchEntry(
    "Rêver de chercher des toilettes sans en trouver",
    "Vous tournez en rond, trouvez des portes fermées ou des cabines sans intimité. Le rêve distingue le besoin pressant du droit de s’occuper de soi.",
    "Dans cette quête, une porte ouverte ne suffit pas toujours : il faut aussi que le lieu soit utilisable et qu’on puisse vous laisser tranquille.",
    [
      "Quelqu’un vous indique le couloir au fond. Vous y trouvez toute une rangée de portes, mais la première n’a plus de verrou et la deuxième est occupée sans qu’on sache par qui. Vous cherchez un lieu très simple. Le rêve le rend compliqué à chaque étape, jusqu’à faire du trajet le problème principal.",
      "Si vous aviez déjà franchi le seuil et butiez surtout sur des interruptions, retrouvez le rêve [d’une salle de bain](/dreams/bathroom). Le manque d’espace n’y commence pas au même moment.",
      "Une envie physique peut devenir le point de départ de cette histoire nocturne. Cela ne retire rien au caractère inventif du détour par une école fermée, des panneaux illisibles ou une file qui refuse d’avancer. Voyez ce que vous auriez accepté comme solution assez bonne.",
      "Le rêve peut grossir un embarras très quotidien : savoir qu’on a besoin d’interrompre quelque chose, et ne pas réussir à demander une pause assez tôt pour le faire tranquillement.",
      "Des WC accessibles signalent un lieu où les besoins ordinaires sont prévus. Lorsqu’il faut circuler sans fin pour en trouver, le décor peut figurer une organisation pensée comme si vous n’aviez jamais à vous occuper de vous.",
      "Pour une lecture musulmane, la dignité du corps et le respect de l’intimité offrent des repères plus solides qu’une interprétation littérale de la propreté des lieux. Qu’auriez-vous demandé à quelqu’un pour accéder au calme ?",
      "L’attention biblique aux gestes indispensables, comme offrir à boire ou se retirer pour se reposer, légitime des besoins simples. Dans votre scène, qui acceptait de vous laisser interrompre le programme ?",
      "Repérez le premier obstacle qui vous a fait repartir. Était-ce un panneau, une personne, un manque de place ou une porte que vous pouviez ouvrir sans pouvoir la fermer ?",
    ],
    [
      ["La cabine est libre mais donne sur la rue", "Vous avez trouvé une solution technique, sans que le besoin de discrétion soit entendu. C’est peut-être ce défaut, plutôt que le retard, qui vous épuise."],
      ["Un employé vous mène vers une autre porte", "L’aide consiste à rendre le lieu accessible. Voyez si vous l’avez sollicitée ou si vous attendiez qu’on comprenne seul votre difficulté."],
    ],
    [
      ["Ce rêve a-t-il un sens si j’ai eu envie d’aller aux toilettes au réveil ?", "La sensation au réveil peut expliquer le besoin à partir duquel le rêve a construit son parcours. Vous pouvez retenir un détail du parcours s’il vous parle, sans devoir tout interpréter."],
    ],
  ),

  kitchen: frenchEntry(
    "Rêver d’une cuisine : qui prépare, qui vient à table ?",
    "Un repas démarre, déborde ou s’improvise avec trois ingrédients. Regardez la répartition des tâches et le moment où vous avez pu vous asseoir.",
    "La cuisine donne à voir la façon dont on organise le soin des autres, depuis ce qu’on a sous la main jusqu’à la place qu’on garde pour soi.",
    [
      "Sur le plan de travail, quelqu’un a déjà coupé deux oignons. Vous ne savez pas s’il attend que vous continuiez ou s’il allait simplement finir sa recette. La cuisine d’un rêve rend visibles de petits accords d’habitude : qui commence sans être sollicité, qui choisit ce qu’on mange et qui nettoie au moment où les autres se lèvent.",
      "Dans une [maison que vous explorez](/dreams/house), la cuisine peut n’être qu’une étape. Si vous vous souvenez du bruit de la casserole et de l’ordre des gestes, vous avez déjà de quoi lire cette pièce à part.",
      "Faire à manger avec plaisir et devoir improviser pour une tablée qui grandit sont deux expériences différentes, parfois réunies dans la même scène. Regardez à quel moment vous avez appris combien de personnes comptaient sur vous.",
      "Le soin devient lourd quand il est attendu à la minute près mais invisible tant qu’il arrive à l’heure. Le rêve peut faire apparaître l’aide réellement bienvenue : une personne qui prend la suite, une tâche qu’on renonce à faire, ou du temps pour goûter soi-même.",
      "La chaleur transforme des choses ordinaires en repas commun. Elle peut aussi occuper toute la pièce si personne ne tourne le bouton au bon moment.",
      "Le partage du repas compte dans une lecture musulmane, tout comme le fait d’éviter le gaspillage. Dans cette cuisine, vouliez-vous mieux distribuer ce qui était déjà prêt ou préparer davantage pour accueillir tout le monde ?",
      "Dans l’épisode de Marthe et Marie, l’accueil fait aussi apparaître des rythmes différents entre les personnes réunies. Si vous n’avez jamais rejoint la table du rêve, cette tension peut être plus parlante que la recette.",
      "Notez une tâche que vous avez faite par envie et la suivante que vous vous êtes senti tenu de faire. Était-ce le même geste ?",
    ],
    [
      ["Cuisiner à deux sans se gêner", "Une coordination très simple vous permet de faire votre part tout en laissant de la place à l’autre."],
      ["Découvrir qu’il ne reste qu’une assiette", "La scène peut porter sur la place de celui qui prépare et à qui il ne reste rien une fois le service fini."],
    ],
    [
      ["Que veut dire un plat brûlé dans une cuisine rêvée ?", "Regardez ce qui vous a fait manquer les dernières minutes. On peut se sentir débordé, plaisanter de l’échec ou décider qu’un autre plat fera très bien l’affaire."],
    ],
  ),

  "unused-room": frenchEntry(
    "Rêver d’une pièce inutilisée : une porte souvent dépassée",
    "Une pièce fermée depuis longtemps, éclairée seulement de l’extérieur ou occupée par quelques meubles délaissés : pourquoi l’ouvrir aujourd’hui ?",
    "Une pièce inutilisée réserve de la place à quelque chose que vous ne faites plus, ou que vous n’avez pas encore besoin de faire.",
    [
      "Vous passez devant tous les jours. Pourtant, la poignée est fraîche comme si personne ne l’avait touchée depuis très longtemps. À l’intérieur, la table est trop large pour le couloir et la fenêtre ouvre sur la même cour que les autres. Ce lieu était à portée de pas sans avoir de fonction lisible.",
      "Dans [une maison vide](/dreams/empty-house), l’absence occupe tout le logement. Ici, la vie continue de l’autre côté du mur et fait ressortir ce que la pièce met à part.",
      "Il peut y avoir une bonne raison de ne pas attribuer chaque mètre carré à une tâche. La pièce prend un autre sens si elle contenait votre seul établi, ou si quelqu’un vous empêchait depuis longtemps de l’utiliser. Regardez à la fois ce qu’elle permet et qui peut la fermer.",
      "On peut connaître une activité qui fait du bien et cesser d’y consacrer du temps sans l’avoir véritablement abandonnée. Le détail important est alors la place qu’elle aurait encore parmi les occupations courantes, même à très petite échelle.",
      "Une pièce en attente peut préserver un espace pour la suite. Son potentiel reste distinct de l’obligation de lui trouver immédiatement un usage.",
      "Dans un registre musulman, un endroit calme peut offrir une marge pour se recueillir ou simplement retrouver son attention. Demandez-vous si l’espace vous était donné et si vous aviez le droit de ne rien y installer.",
      "Les récits évangéliques de retrait à l’écart donnent du sens à un temps soustrait aux sollicitations. Si la pièce servait déjà à respirer un peu, sa fonction existait malgré son apparence inutilisée.",
      "Écrivez la première idée d’usage qui vous est venue. Ajoutez l’activité, ou le repos, que vous refuseriez d’y voir disparaître si la pièce se remplissait.",
    ],
    [
      ["Aérer la pièce et repartir sans rien déplacer", "Le lieu reçoit un peu d’attention tout en restant disponible. Vous n’êtes pas obligé d’en avoir arrêté l’usage pour y retourner."],
      ["Retrouver un bureau prêt à servir", "Les conditions sont aussi importantes que le projet. La scène vous montre la place qu’une activité pourrait reprendre sans devoir tout réorganiser."],
    ],
    [
      ["Découvrir une pièce inconnue et rouvrir une pièce inutilisée, est-ce pareil ?", "La découverte crée une option que vous n’aviez pas comptée. La réouverture remet à portée de main quelque chose dont l’existence vous était déjà familière."],
    ],
  ),

  bedroom: frenchEntry(
    "Rêver d’une chambre : où poser la journée",
    "Votre chambre est occupée, étrangère ou encore éclairée alors que vous voulez dormir. L’accès au repos guide mieux la lecture que la décoration.",
    "La chambre dessine la frontière entre les choses qui vous sollicitent et le temps que vous pouvez enfin passer sans répondre.",
    [
      "Le lit est fait, mais sur la couette on a posé le sac d’un invité, une pile de linge et un dossier qu’il faudrait lire. Rien n’est grave en soi. Mis ensemble, ces objets vous empêchent de faire le seul geste pour lequel vous êtes entré dans la pièce : vous allonger.",
      "La [salle de bain](/dreams/bathroom) peut servir de pause courte, entre deux obligations. La chambre porte souvent la question plus longue de savoir où l’on peut cesser d’être disponible.",
      "Si une personne attend déjà dans la chambre, regardez si elle vous accueille comme vous en avez l’habitude ou si sa présence vous impose un autre rôle jusque dans votre propre espace. Une chambre d’hôtel peut avoir le même problème en l’absence de tout occupant, lorsqu’elle ne donne aucun repère à votre corps.",
      "Les objets posés sur le lit peuvent faire penser à une liste de petites tâches qui l’emporte même sur un temps réservé au repos. L’inconfort devient très concret quand il faut déplacer chaque obligation avant de pouvoir s’étendre.",
      "Éteindre la lampe ou fermer les rideaux met parfois fin à quelque chose de tout à fait banal : une journée sur laquelle on ne veut plus revenir. Le geste rend cette fin perceptible.",
      "Pour une lecture musulmane, la chambre peut faire place au besoin d’intimité et au passage paisible vers le repos. Demandez-vous qui respectait votre retrait dans le rêve et quel signe lui permettait de le reconnaître.",
      "La scène du repos dans la tradition biblique donne des limites au travail et aux sollicitations. Le dossier sur la couette peut alors avoir autant de poids que la personne qui vous a dit de le finir.",
      "Notez la dernière chose qu’il fallait déplacer ou dire avant de pouvoir fermer les yeux. Était-elle à vous ?",
    ],
    [
      ["Un enfant vient se coucher près de vous", "La présence peut réchauffer la pièce ou prolonger votre disponibilité. Votre première réaction indique ce que vous cherchiez à préserver."],
      ["Vous retrouvez votre oreiller dans une chambre étrangère", "Un seul repère suffit à faire un peu de place au repos, sans qu’il soit déjà nécessaire de vous sentir tout à fait chez vous."],
    ],
    [
      ["Ce rêve porte-t-il forcément sur la vie intime ?", "L’intimité peut inclure le corps, la solitude, le sommeil ou une conversation qu’on ne veut pas avoir devant tout le monde. Le geste attendu dans la chambre aide à préciser lequel."],
    ],
  ),

  money: frenchEntry(
    "Rêver d’argent : ce que la somme permet de choisir",
    "Billets, pièces oubliées ou addition partagée : regardez à quoi devait servir l’argent et qui avait le droit de décider de sa dépense.",
    "Une somme rêvée peut représenter l’accès à un choix, le prix d’un engagement ou une dette dont vous ne connaissez pas encore les termes.",
    [
      "Vous avez de quoi payer, mais il faut compter la monnaie devant tout le monde. La somme correspond exactement au prix, à condition de vider votre poche. Le même montant aurait une autre saveur si vous le donniez de votre plein gré ou s’il faisait simplement partie d’un budget partagé.",
      "Quand la scène commence avec des billets apparus sans explication, [trouver de l’argent](/dreams/finding-money) relève davantage de la surprise et de la provenance de la somme.",
      "Le rêve ne pose pas forcément la question de la richesse. Une petite somme peut suffire à prendre un bus, à appeler quelqu’un ou à payer sa part sans se justifier. Demandez-vous quel choix concret serait resté inaccessible si vous ne l’aviez pas eue.",
      "Une négociation peut vous laisser soulagé du prix mais gêné d’avoir eu à argumenter pour le faire accepter. Regardez si compter vous rassurait ou vous obligeait à rendre votre situation publique.",
      "L’argent condense des choses aussi différentes que le temps consacré à un travail, le droit de partir ou l’envie de remercier. Son usage dans la scène compte plus que le nombre de zéros.",
      "Un regard musulman peut se tourner vers l’origine de la somme et la manière dont elle circule. L’aide, le travail reconnu et la dette dont les conditions restent floues posent des questions différentes de responsabilité.",
      "Le récit biblique de la veuve et de ses deux petites pièces remet le montant à l’échelle de ce dont elle dispose. Une dépense dérisoire pour un personnage peut changer toute la journée d’un autre.",
      "Remplacez le montant par une phrase commençant par « avec ça, je pouvais… ». La chose que vous mettez après les points est souvent le détail qu’il fallait garder.",
    ],
    [
      ["Pouvoir payer la part d’un ami sans le mettre mal à l’aise", "La somme vous permet une attention dont la discrétion compte autant que le geste."],
      ["Arriver avec le compte exact mais une seule possibilité d’achat", "Vous ne manquez pas de moyens pour ce choix précis. La gêne peut venir de l’impossibilité de modifier le plan."],
    ],
    [
      ["Un gros montant a-t-il plus de sens qu’une petite somme ?", "Tout dépend de la scène. Le billet qui vous permet de rentrer change parfois plus de choses que de grosses coupures inutilisables."],
    ],
  ),

  "finding-money": frenchEntry(
    "Rêver de trouver de l’argent : une somme sans histoire",
    "Trouver un billet, une enveloppe ou des pièces change la scène d’un coup. Regardez où la somme se trouvait et ce que vous avez fait avant de la prendre.",
    "Trouver de l’argent peut mêler plaisir d’avoir une option supplémentaire et hésitation à utiliser une somme dont on ignore l’histoire.",
    [
      "Au fond de la poche d’un manteau, vos doigts rencontrent un billet plié quatre fois. Il pourrait être à vous, ou être resté là depuis que quelqu’un vous a prêté le manteau. La joie vient très vite. La question de ce qu’on peut en faire arrive souvent juste après.",
      "Dans le rêve [de perdre de l’argent](/dreams/losing-money), la scène commence au contraire quand on n’a plus accès à une ressource sur laquelle on comptait.",
      "Des pièces sur un chemin désert n’appellent pas les mêmes gestes qu’une enveloppe portant le nom d’un voisin. Le rêve change lorsqu’un propriétaire possible apparaît. Dans sa première version, la trouvaille est une option. Dans l’autre, elle crée aussi un devoir à l’égard d’une autre personne.",
      "Une ressource inattendue peut réveiller une habitude ancienne : repousser toute dépense, s’autoriser enfin une petite liberté ou chercher aussitôt à rendre quelque chose. La première idée d’usage peut vous surprendre.",
      "Trouver ce qui dormait dans sa propre poche prolonge une autre histoire que recevoir une récompense de l’extérieur. Le geste remet quelque chose en circulation dans votre vie avant même qu’il soit question de gagner davantage.",
      "Dans un cadre musulman, la provenance d’un bien trouvé et le respect de son propriétaire peuvent éclairer l’hésitation. La somme peut aussi rappeler la gratitude lorsqu’elle appartenait clairement à celui qui la redécouvre.",
      "La parabole biblique de la pièce retrouvée raconte la joie de remettre la main sur ce qui comptait déjà. Si le soulagement du rêve tire son origine de ce geste, la joie peut tenir à la récupération plutôt qu’à l’augmentation de la somme.",
      "Écrivez le lieu de la trouvaille et l’usage envisagé avant de vous demander à qui appartenait l’argent.",
    ],
    [
      ["Une enveloppe sous le tapis avec un prénom écrit dessus", "La solution à un problème pratique vous met en relation avec l’histoire de quelqu’un d’autre. Le choix de demander devient central."],
      ["Des pièces oubliées au fond de son propre sac", "Vous retrouvez un moyen d’agir dont vous disposiez déjà. La bonne surprise vient aussi de la facilité du premier geste."],
    ],
    [
      ["Si j’avais peur qu’on me voie ramasser l’argent ?", "Demandez-vous ce qu’un témoin aurait pu penser de votre geste et ce qu’il aurait réellement vu. Le souci d’être bien compris peut compter plus que la somme."],
    ],
  ),

  "losing-money": frenchEntry(
    "Rêver de perdre de l’argent : remonter au dernier geste",
    "Un billet disparaît, le portefeuille n’est plus là ou le compte ne retombe pas juste. Le rêve s’éclaire quand vous savez ce que la somme devait couvrir.",
    "Perdre de l’argent dans un rêve peut mettre en relief la marge de manœuvre perdue avec lui : rentrer, participer ou tenir une promesse.",
    [
      "Vous ouvrez le portefeuille à l’arrêt de bus. La poche où vous rangiez le billet est vide et le prochain bus n’arrivera que demain, selon la logique du rêve. Le montant perdu paraît parfois secondaire dès que l’on sait ce qu’il devait permettre à cet endroit et à cette heure.",
      "Le motif [de l’argent en rêve](/dreams/money) s’intéresse aussi à ce qu’une somme rend possible. Ici, revenez au moment où votre plan cesse de tenir, même si personne ne vous reproche la perte.",
      "Un compte dont il manque deux pièces n’a pas le même effet qu’un portefeuille entier perdu avec le nom et les clés de celui à qui vous deviez rendre service. Le rêve peut dresser l’inventaire de dépendances que vous n’aviez pas eu à remarquer jusque-là.",
      "Pensez à la personne devant qui vous souhaitiez éviter de dire « je ne peux plus ». Le besoin de conserver votre autonomie ou de tenir une promesse peut expliquer pourquoi le rêve prend tant d’ampleur pour une somme modeste.",
      "La poche devenue vide rend le manque très facile à localiser. Chercher une autre manière de rentrer ou de rejoindre le groupe peut ouvrir une nouvelle moitié du récit, même avant de retrouver l’argent.",
      "Une lecture musulmane peut faire de l’épreuve l’occasion de distinguer ce qui vous a effectivement été retiré de ce que vous avez cru perdre par honte de demander de l’aide.",
      "La pièce perdue puis cherchée dans l’Évangile de Luc donne une place au soin de regarder dans les coins ordinaires. Votre rêve insiste-t-il sur le besoin de chercher ou sur ce qui devient possible si quelqu’un vous prête ce qui manque ?",
      "Marquez dans votre récit le dernier moment où l’argent se trouvait encore sur vous. Écrivez ensuite la première option inventée une fois la poche vide.",
    ],
    [
      ["Un billet s’envole au moment du paiement", "L’action vous échappe en public. La réaction de la personne qui attend peut déterminer si la gêne prend la place du problème."],
      ["Vous ressortez sans rien acheter et vous vous sentez libre", "La disparition de l’argent annule aussi un choix que vous vous sentiez obligé de faire. Le soulagement peut indiquer ce qui pesait avant la perte."],
    ],
    [
      ["La perte annonce-t-elle des difficultés financières ?", "Le rêve ne fixe rien à l’avance. Demandez-vous surtout quelle liberté devenait tout de suite plus difficile à garder dans la scène."],
    ],
  ),
};
