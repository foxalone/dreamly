import { article } from "../../dreams/reviewed-content/article";
import type { EntryL10nOverride } from "./types";

function articleFr(...args: Parameters<typeof article>): EntryL10nOverride {
  return { ...article(...args), updatedAt: "2026-12-12" };
}

export const ENTRY_OVERRIDES_FR_BATCH_04: Record<string, EntryL10nOverride> = {
  "giving-birth": articleFr(
    "Rêver d’accoucher et de tenir enfin le bébé dans ses bras",
    "Vous accouchez dans un lieu familier ou sans avoir eu le temps de vous préparer. Ce qui se passe juste après peut éclairer le rêve.",
    "Accoucher en rêve peut évoquer le passage entre une attente dont vous maîtrisiez le rythme et une situation qui réclame désormais votre attention.",
    [
      "Vous remontez le couloir en cherchant la bonne porte. Quelques instants plus tard, vous avez déjà le bébé dans les bras. Si la scène saute d’un moment à l’autre, retrouvez l’émotion qui les relie. Aviez-vous hâte que l’attente finisse ou auriez-vous voulu quelques heures de plus avant de devoir vous en occuper ?",
      "Quand le rêve s’arrête avant la naissance et que l’attente occupe toute la scène, comparez-le avec [le rêve de grossesse](/dreams/pregnancy). Si vous vous souvenez surtout de qui a passé la porte après la naissance, le rêve de [chambre d’hôpital](/dreams/hospital-room) explore ce moment plus calme.",
      "Rendre un travail, emménager ou accepter une nouvelle responsabilité change des choses très concrètes. Ce qu’on préparait dans son coin suscite soudain des questions et des besoins chez d’autres personnes. L’après-naissance peut donner une forme à ce changement d’échelle.",
      "Regardez qui prend le relais. Quelqu’un qui vous apporte de l’eau et quelqu’un qui décide à votre place incarnent deux façons de vous entourer. Le soulagement ou l’agacement éprouvé peut vous renseigner sur l’aide que vous aimeriez demander.",
      "Le premier cri rompt une attente silencieuse. Il donne une présence à quelque chose que vous pouviez jusque-là imaginer sans avoir à y répondre.",
      "Dans une réflexion nourrie par l’islam, prêtez attention aux gestes qui entourent la naissance. La personne qui arrive discrètement au bon moment peut faire réfléchir à la place de l’entraide dans un engagement qui vous dépasse un peu.",
      "Une lecture chrétienne peut s’attarder sur le premier soin donné. Accueillir quelque chose de fragile commence parfois par un geste ordinaire, alors qu’aucun grand discours ne vient expliquer ce qui vous arrive.",
      "Dans Dreamly, notez la toute première chose que vous avez voulu faire après la naissance. Appeler quelqu’un, vous reposer ou regarder le bébé peuvent mener à des lectures différentes.",
    ],
    [
      ["Accoucher dans un endroit inattendu", "Le lieu peut rappeler une situation où il vous a fallu improviser alors que vous comptiez sur des conditions plus prévisibles."],
      ["Le bébé dort pendant que tout le monde s’agite", "Demandez-vous si l’urgence venait du bébé ou de l’entourage qui vous pressait."],
    ],
    [
      ["Pourquoi l’accouchement a-t-il été si rapide dans mon rêve ?", "Le rêve peut condenser une longue attente en quelques secondes. L’arrivée soudaine du bébé peut surtout rendre sensible votre impression de passer rapidement à l’étape suivante."],
    ],
  ),

  miscarriage: articleFr(
    "Rêver d’une fausse couche et se réveiller bouleversé",
    "Ce rêve peut remuer la peur, la tristesse ou un souvenir intime. Le moment où vous apprenez la perte et la réaction de votre entourage comptent.",
    "Un rêve de fausse couche peut remuer un deuil, une peur liée à la grossesse ou la peine de voir un avenir imaginé s’interrompre.",
    [
      "Dans le rêve, vous connaissez parfois la nouvelle avant que quelqu’un ait prononcé le moindre mot. Le détail qui reste au réveil est alors une chaise vide, un vêtement que vous tenez encore ou l’impossibilité de trouver la bonne personne à appeler. Une seule image suffit pour dire à quel point la scène vous a touché.",
      "Si une autre partie du rêve portait surtout sur l’attente, vous trouverez des pistes complémentaires dans [le rêve de grossesse](/dreams/pregnancy).",
      "Si vous avez traversé une perte, la scène peut rejoindre des souvenirs et des émotions très personnels. Dans un autre contexte, elle peut faire écho à quelque chose que vous espériez voir grandir et dont l’arrêt vous a laissé sans suite à envisager. Vous pouvez aussi garder le récit tel quel, sans lui chercher d’équivalent.",
      "L’émotion change parfois au réveil. Une tristesse qui vous semblait lointaine pendant le rêve peut devenir très nette une fois dans votre chambre. Ce décalage fait partie de ce que vous pouvez observer, à votre rythme.",
      "L’objet conservé rend parfois plus présent ce qui manque. Sa place dans la scène peut évoquer les préparatifs, les gestes ou les paroles auxquels l’attente avait déjà donné un sens.",
      "Pour une personne qui se tourne vers l’islam, cette scène peut trouver une place dans un moment de recueillement. La peine mérite de la douceur, y compris lorsqu’elle arrive sans explication au réveil.",
      "Une lecture chrétienne peut faire une place à la plainte. On peut reconnaître une peine sans chercher aussitôt à lui donner une raison ou à en tirer une leçon.",
      "Si écrire vous convient, notez l’émotion restée au réveil. Vous pouvez vous arrêter à quelques mots, sans décrire ce que vous préférez garder pour vous.",
    ],
    [
      ["Apprendre la nouvelle sans voir la scène", "Le silence qui précède ou suit l’annonce peut être le souvenir le plus lourd du rêve."],
      ["Quelqu’un reste à vos côtés sans parler", "La présence de cette personne peut compter davantage que tout ce qu’elle aurait pu dire pour vous consoler."],
    ],
    [
      ["Ce rêve prédit-il une fausse couche ?", "Un rêve ne peut pas prédire une perte ni renseigner sur le déroulement d’une grossesse. Sa charge émotionnelle peut être forte même si rien de ce qu’il montre ne se produit."],
    ],
  ),

  "pregnant-woman": articleFr(
    "Rêver d’une femme enceinte que l’on croise ou que l’on connaît",
    "Une amie, une inconnue ou une parente attend un enfant en rêve. Votre façon de lui parler peut éclairer ce qui vous touche dans la scène.",
    "Voir une femme enceinte en rêve peut éveiller la curiosité, la tendresse ou un sentiment de décalage devant un changement qui concerne quelqu’un d’autre.",
    [
      "Une amie pose la main sur son ventre et vous réalisez qu’elle a attendu ce moment pour vous en parler. Vous pouvez être heureux pour elle tout en vous demandant pourquoi vous l’apprenez si tard. Si le rêve met l’accent sur cette surprise, la place que vous occupez dans la relation mérite autant d’attention que l’annonce elle-même.",
      "Si vous devenez ensuite la personne qui attend un enfant, la scène rejoint [le rêve d’être enceinte](/dreams/pregnancy).",
      "Parfois, la personne est une inconnue aperçue dans les transports. Vous vous souvenez de lui avoir laissé un siège, sans savoir quoi lui dire. Le rêve peut alors porter sur une attention simple que vous offrez à quelqu’un dont vous ignorez presque tout.",
      "Une nouvelle chez un proche peut aussi réveiller une comparaison. Essayez de nommer ce qui vous touche dans son parcours. La liberté de décider ou le fait d’être entouré peuvent vous importer davantage que la grossesse représentée.",
      "Le ventre attire le regard sur une évolution en cours dont une partie reste privée. L’image permet d’explorer la distance entre observer quelque chose et en partager l’intimité.",
      "Une lecture inspirée par l’islam peut s’intéresser à la discrétion avec laquelle vous recevez la nouvelle. Certaines choses se transmettent au moment choisi par la personne concernée.",
      "Dans une réflexion chrétienne, observez le geste d’hospitalité s’il y en a un. Faire de la place à quelqu’un peut être la seule action dont le rêve avait besoin.",
      "Écrivez la première phrase que vous avez dite, ou celle qui vous est venue après coup. Elle aide à distinguer votre réaction de ce que vous imaginiez pour l’autre personne.",
    ],
    [
      ["Une proche vous confie sa grossesse", "Ce qui vous a ému peut tenir à la confiance qu’elle vous accordait en vous choisissant comme interlocuteur."],
      ["Vous croisez une femme enceinte sans lui parler", "L’image a peut-être surtout résonné par sa simplicité ou réveillé une pensée à laquelle vous ne vous attendiez pas."],
    ],
    [
      ["Une femme enceinte en rêve l’est-elle vraiment ?", "Le rêve ne révèle pas la situation de cette personne. La relation que vous avez avec elle et votre réaction dans la scène donnent des pistes plus solides."],
    ],
  ),

  "pregnant-with-twins": articleFr(
    "Rêver d’attendre des jumeaux et devoir faire de la place",
    "Vous découvrez qu’il y a deux bébés et commencez à compter autrement. Le rêve peut éclairer la manière dont vous accueillez deux nouvelles attentes.",
    "Attendre des jumeaux en rêve met parfois en scène deux engagements qui grandissent ensemble et dont il faut apprendre à tenir compte.",
    [
      "On vous annonce qu’il y en a deux. Dans la scène suivante, vous essayez déjà de faire rentrer un second lit dans la pièce. Ce passage d’un nombre à un autre change-t-il surtout votre joie, votre organisation ou la façon dont les autres vous proposent leur aide ?",
      "Si le rêve mettait surtout l’accent sur le moment de la naissance, rapprochez la scène du [rêve d’accouchement](/dreams/giving-birth).",
      "Deux projets peuvent s’alimenter mutuellement ou finir par occuper le même créneau. Le rêve rend sensible la question du partage des ressources, surtout si vous calculez tout seul alors que plusieurs personnes se déclarent prêtes à participer.",
      "Vous pouvez vouloir deux choses sincèrement et vous sentir embarrassé par leur simultanéité. Si quelqu’un vous ordonne de choisir dans le rêve, rappelez-vous si vous étiez d’accord avec lui ou si vous espériez qu’on vous aide à aménager la place.",
      "Les jumeaux appartiennent à la même histoire tout en gardant chacun leur présence. Leur ressemblance éventuelle peut rendre plus visible le besoin de ne pas confondre deux engagements.",
      "Dans une lecture liée à l’islam, la perspective d’un double accueil peut faire réfléchir à la répartition équitable du soin et de l’attention. La scène de préparation sera alors plus parlante que le nombre lui-même.",
      "Une lecture chrétienne peut donner du poids aux personnes qui déplacent les meubles avec vous. La joie devient plus vivable lorsque la charge qu’elle entraîne se partage concrètement.",
      "Notez ce que vous avez compté en premier. Le temps, l’espace ou les personnes disponibles n’indiquent pas la même préoccupation.",
    ],
    [
      ["Deux berceaux sont déjà prêts", "Vous vous imaginiez peut-être faire face à plus que prévu avec des ressources que vous aviez sous-estimées."],
      ["Vous annoncez la nouvelle et tout le monde propose son aide", "L’attention peut se porter sur ce que vous êtes prêt à confier, plutôt que sur la manière de tout prendre en charge."],
    ],
    [
      ["Les jumeaux représentent-ils toujours deux projets précis ?", "Les identifier n’est pas indispensable. La surprise d’avoir à penser pour deux peut être plus significative que l’existence de deux projets dans votre quotidien."],
    ],
  ),

  dog: articleFr(
    "Rêver d’un chien et comprendre ce qui se joue entre vous",
    "Un chien en rêve vous attend, vous accompagne ou hésite à s’approcher. Observez comment chacun règle la distance avant de chercher un sens.",
    "La relation que vous entretenez avec le chien compte souvent davantage que sa race. Qui mène la marche et que se passe-t-il quand vous vous arrêtez ?",
    [
      "Un chien vous suit jusqu’au bout de la rue, puis s’assoit au moment où vous vous retournez. Est-ce vous qui aviez ralenti pour qu’il vous rejoigne ou avez-vous été surpris de ne plus entendre ses pas ? Une scène aussi simple peut avoir une tonalité d’amitié, d’inquiétude ou de liberté.",
      "Si le rapprochement vous a surtout rassuré, l’article sur [le chien amical](/dreams/friendly-dog) permet de préciser cette impression.",
      "Une relation de confiance se reconnaît parfois à de petits réglages. Pourriez-vous changer de direction sans perdre l’animal ? Une laisse que vous oubliez de tenir ou un chien que vous rappelez inutilement donnent des indications sur votre idée de la fidélité.",
      "Un chien réel que vous connaissez ramène souvent des images très personnelles. Pensez à son caractère et à vos habitudes ensemble avant de voir en lui l’image d’une autre personne.",
      "L’animal qui fait le chemin avec vous peut figurer une alliance souple. Le fait qu’il s’arrête de son côté peut éclairer la place que vous laissez à son initiative.",
      "Dans une lecture liée à l’islam, le chien des gens de la Caverne peut évoquer la présence au seuil. Ce détail du récit offre un écho possible si votre rêve insistait lui aussi sur une entrée ou un passage gardé.",
      "Une lecture chrétienne peut relever les attentions ordinaires dont dépend la relation. De l’eau, un arrêt à l’ombre ou le temps pris pour attendre l’autre donnent corps à l’idée de prendre soin.",
      "Dans Dreamly, décrivez le premier geste de chacun. Précisez ensuite lequel de vous a changé de rythme.",
    ],
    [
      ["Le chien vous attend à un carrefour", "La scène peut mettre en relief le plaisir de retrouver quelqu’un qui vous laisse choisir le chemin."],
      ["Vous cherchez un chien que vous avez perdu de vue", "Votre inquiétude peut aller vers le lien lui-même ou vers la responsabilité que recouvrait le fait de le surveiller."],
    ],
    [
      ["Que signifie rêver de mon propre chien ?", "Ses habitudes réelles, les lieux que vous fréquentez et votre histoire avec lui comptent dans la lecture. Une promenade familière peut très simplement revenir en rêve."],
    ],
  ),

  "black-dog": articleFr(
    "Rêver d’un chien noir qui avance à la lisière de la lumière",
    "Vous distinguez d’abord une silhouette ou le bruit de ses pas. Le comportement du chien noir et votre façon de l’observer donnent des pistes.",
    "Un chien noir peut rendre une présence difficile à lire. Son pelage, sa distance et sa façon de bouger n’ont pas le même poids dans chaque rêve.",
    [
      "Dans la cour, le chien se tient hors du cercle formé par la lumière. Son pelage vous laisse à peine distinguer son corps, mais vous entendez sa queue battre contre une marche. Le son, le déplacement et la couleur peuvent susciter trois impressions différentes.",
      "Si vous vous souvenez surtout d’un chien qui vous barrait la route, comparez avec [le rêve de chien agressif](/dreams/aggressive-dog).",
      "La couleur attire parfois toute l’attention au réveil alors que la scène elle-même était tranquille. Reprenez ce que le chien a fait, minute après minute. Vous protégeait-il en restant à côté de vous ou faisait-il sa ronde de son propre côté ?",
      "Dans un endroit mal éclairé, on surveille davantage les mouvements qu’on ne comprend pas. Cela peut rappeler une situation où une personne vous intéresse sans que vous sachiez encore comment lire ses réactions.",
      "La silhouette retarde le moment où l’on reconnaît ce qui vient vers soi. Elle permet au rêve de mettre en scène l’intérêt qu’éveille une présence dont on ne connaît pas tout.",
      "Une réflexion inspirée par l’islam peut revenir à la prudence du jugement. Si vous avez d’abord reculé devant l’ombre, voyez quels gestes vous ont ensuite permis de mieux comprendre l’animal.",
      "Pour une lecture chrétienne, la petite lampe qui révèle ses yeux, son museau ou le mouvement de sa queue peut suffire. Un geste devient lisible alors que le reste de la cour demeure obscur.",
      "Notez quand vous avez reconnu un chien et ce que vous pensiez avoir aperçu juste avant.",
    ],
    [
      ["Le chien noir marche à côté de vous sans aboyer", "C’est peut-être sa constance dans un lieu peu familier qui vous a marqué. La couleur passe alors au second plan."],
      ["Il sort de l’ombre et vous reconnaissez le chien d’un proche", "Votre réaction peut tenir au passage de l’inquiétude à un souvenir bien précis."],
    ],
    [
      ["Un chien noir porte-t-il malheur dans un rêve ?", "Sa couleur ne permet pas d’annoncer ce qui va arriver. Vous pouvez en revanche vous demander si le noir vous a évoqué un animal, un lieu ou une image déjà connue."],
    ],
  ),

  "white-dog": articleFr(
    "Rêver d’un chien blanc et suivre sa trace hors du sentier",
    "Un chien blanc surgit dans un endroit sombre, se salit ou vient vers vous. Sa visibilité et votre façon de le suivre éclairent la scène.",
    "Quand un chien blanc se détache du décor, la facilité avec laquelle vous le repérez peut compter autant que l’affection qu’il vous inspire.",
    [
      "Dans la brume, vous suivez un dos blanc qui apparaît et disparaît derrière les buissons. À un moment, il traverse une flaque et revient couvert de boue. Le reconnaissez-vous tout de suite ou perdez-vous confiance en lui parce qu’il ne ressemble plus à la silhouette que vous suiviez ?",
      "Lorsque vous retenez surtout la façon dont il vous accueille, [le rêve de chien amical](/dreams/friendly-dog) se rapproche davantage de votre scène.",
      "Quelque chose de très visible peut rendre une direction plus facile à choisir. Il peut aussi capter votre regard au point que vous n’observez plus le terrain autour. Si le chien vous entraînait, notez si vous vérifiiez encore votre chemin par vous-même.",
      "La blancheur peut faire ressortir les salissures, même si le chien les oublie aussitôt. Votre réaction à ce pelage transformé peut évoquer une exigence de garder une personne ou une situation telle que vous l’avez connue.",
      "La tache sur le pelage donne à l’animal une histoire visible. Elle marque le terrain qu’il vient de parcourir et peut rendre attachant ce qui paraissait lisse de loin.",
      "Une réflexion liée à l’islam peut s’intéresser à la manière dont vous avez apprécié la conduite du chien avec les informations dont vous disposiez. Le suivre parce qu’il est repérable et lui faire confiance sont deux expériences que le rêve laisse examiner.",
      "Dans une lecture chrétienne, la lumière du chemin peut prendre son sens dans l’acte de s’orienter. Ce que vous décidez au prochain embranchement donne à cette image une portée concrète.",
      "Repérez l’instant où le chien était le plus facile à reconnaître. Était-ce grâce à son pelage, à sa démarche ou à la manière dont il attendait votre arrivée ?",
    ],
    [
      ["Le chien blanc disparaît parmi des murs clairs", "Cherchez le détail que vous guettiez alors pour continuer à savoir où il était."],
      ["Il revient tout sale et vous accueille avec le même entrain", "La familiarité du geste peut avoir compté plus que le changement d’apparence."],
    ],
    [
      ["Que penser si le chien blanc me faisait peur ?", "La menace que vous avez ressentie, ses gestes et la place que vous aviez pour reculer restent des pistes valables. La couleur ne détermine pas le ton du rêve."],
    ],
  ),

  "dog-bite": articleFr(
    "Rêver d’une morsure de chien et repenser au geste d’avant",
    "Dans le rêve, le chien mord la main, le mollet ou les vêtements. Le geste qui précède la morsure aide à comprendre ce qui a changé.",
    "La morsure de chien peut donner une forme précise à une limite franchie ou à une réaction qui vous prend par surprise au milieu d’un échange familier.",
    [
      "Vous approchez la main comme chaque fois et les mâchoires se referment sur votre manche. Le souvenir le plus net peut être celui d’un bruit sec, du regard de quelqu’un, ou de votre main juste avant le contact. Reprendre ce petit enchaînement évite de résumer le rêve à la seule blessure.",
      "Si l’animal gardait ses distances en aboyant, voyez aussi [le rêve de chien agressif](/dreams/aggressive-dog).",
      "Une morsure par un chien que vous pensiez connaître peut faire remonter une surprise récente. La personne en cause, s’il y en a une, importe moins que la règle implicite sur laquelle vous pensiez pouvoir compter. Souvenez-vous de ce que vous croyiez permis dans le rêve.",
      "Certaines scènes vous laissent surtout en colère contre quelqu’un qui a regardé sans intervenir. Votre attente à son égard peut être le point sensible dont le chien a fait surgir l’image.",
      "Le contact des dents rend la limite très concrète. Une invitation ambiguë, un geste mal accueilli ou un signal ignoré deviennent faciles à situer dans le déroulement.",
      "Dans une lecture nourrie par l’islam, reprendre les gestes dans leur ordre peut aider à distinguer le tort ressenti de ce que vous savez des intentions de chacun.",
      "Une réflexion chrétienne peut faire une place à ce qui vient juste après le choc. Vous éloigner, être entendu ou accepter qu’on reste avec vous sont des réponses qui peuvent compter avant toute tentative d’apaisement.",
      "Notez ce que vous faisiez de votre main ou de votre jambe juste avant la morsure. Ajoutez le premier geste que vous avez fait après.",
    ],
    [
      ["Le chien mord puis lâche aussitôt", "L’étonnement de voir un échange basculer peut vous rester davantage que la crainte d’une attaque prolongée."],
      ["Il attrape votre vêtement sans vous atteindre", "Regardez si le rêve vous laissait continuer à bouger ou si la manche retenue suffisait à vous immobiliser."],
    ],
    [
      ["Cela veut-il dire que quelqu’un va me trahir ?", "La morsure ne renseigne pas sur les projets d’un proche. Vous pouvez en revanche examiner la confiance ou l’attente qui s’est brusquement brisée dans la scène."],
    ],
  ),

  "friendly-dog": articleFr(
    "Rêver d’un chien amical qui vient vous tenir compagnie",
    "Un chien vous présente un jouet, attend à vos côtés ou vient poser la tête sur vos genoux. Comparez les façons dont sa présence vous touche.",
    "Un chien amical peut faire revivre le plaisir d’une présence fiable que vous n’avez pas besoin de séduire, de consoler ou de distraire.",
    [
      "Vous êtes assis sur les marches et le chien s’installe une marche plus bas. Il remue la queue, puis détourne la tête comme s’il vous laissait tranquille. Il vous accueille sans vous obliger à sortir tout de suite de votre silence.",
      "Pour distinguer cet accueil d’une présence dont vous ne savez pas encore quoi penser, comparez avec [le chien aperçu dans l’ombre](/dreams/black-dog).",
      "Le rêve peut être agréable par la simplicité de l’échange. Vous êtes peut-être habitué à rendre service ou à tenir une conversation. Ici, être là suffit et personne n’exige que votre humeur change.",
      "Si vous avez malgré tout hésité à le caresser, prenez au sérieux ce temps d’arrêt. Vous vous sentiez peut-être en sécurité à côté de lui et souhaitiez garder cette distance exacte.",
      "Un jouet que le chien dépose entre vous peut représenter une invitation. Sa valeur tient à la possibilité de répondre, de remettre la partie à plus tard, ou simplement de le regarder attendre.",
      "Une lecture inspirée par l’islam peut se laisser conduire par le geste d’attention, qu’il s’agisse de donner de l’eau ou de s’arrêter auprès d’un animal. Regardez quelle attention était réciproque dans votre rêve.",
      "Dans une réflexion chrétienne, rester auprès de quelqu’un sans remplir le silence peut faire écho à la façon dont on soutient une personne fatiguée. Retenez la sensation que ce calme vous a laissée.",
      "Écrivez à quel moment vous avez compris que le chien vous voulait du bien. Un signe concret aide à nommer le genre de compagnie qui vous fait du bien.",
    ],
    [
      ["Le chien vous retrouve chaque fois que vous changez de pièce", "Le retour régulier de l’animal peut rendre l’endroit plus accueillant que s’il avait simplement été joyeux au premier contact."],
      ["Il vient jouer, puis repart se coucher", "L’échange peut vous plaire justement parce que chacun reprend sa place sans malaise."],
    ],
    [
      ["Le chien était inconnu. Pourquoi m’a-t-il semblé familier ?", "Vous avez peut-être reconnu une façon d’être accueilli, même si l’animal n’avait aucun équivalent dans vos souvenirs."],
    ],
  ),

  "aggressive-dog": articleFr(
    "Rêver d’un chien agressif à l’entrée d’un lieu",
    "Le chien aboie derrière un portail, vous suit ou vous laisse vous éloigner. Situer la menace change la lecture de la scène.",
    "Face à un chien agressif, la menace ressentie dépend souvent de l’accès qu’il vous laisse et de la manière dont il réagit à votre retrait.",
    [
      "Le chien donne de la voix derrière une grille. Chaque fois que vous reculez, il s’arrête. À mesure que vous vous rapprochez, il reprend. Le rêve vous montre avec précision à quel endroit votre geste déclenche le sien.",
      "Si vous vous souvenez surtout du contact des mâchoires, la scène est abordée plus précisément dans [le rêve de morsure de chien](/dreams/dog-bite).",
      "Le chien peut vous empêcher d’entrer dans un lieu où l’on vous attendait. Cela peut évoquer la difficulté de savoir qui fixe réellement les règles d’accès. Un propriétaire qui affirme que son chien est inoffensif modifie la scène autant que l’aboiement.",
      "Votre peur peut augmenter quand les personnes autour de vous minimisent ce que vous voyez. Rappelez-vous si elles vous aidaient à prendre une décision ou si elles vous demandaient surtout de passer outre à votre réaction.",
      "La grille donne une forme visible au désaccord sur la distance. Tant que chacun garde son côté, le chien et vous n’êtes pas obligés d’avoir le même avis sur le passage.",
      "Dans une réflexion liée à l’islam, l’agitation de l’animal peut inviter à examiner la façon dont vous vous protégez tout en gardant de la mesure dans votre réponse.",
      "Une lecture chrétienne peut s’arrêter sur la personne qui propose un autre accès. Reconnaître une difficulté sans exposer davantage celui qui la subit constitue déjà une forme d’attention.",
      "Dessinez le passage en quelques traits et indiquez où vous avez commencé à hésiter. Cela rend souvent plus nette la part de choix que vous ressentiez.",
    ],
    [
      ["Le chien s’arrête dès que vous vous éloignez", "Votre mouvement produit un effet que vous pouvez observer. Le rêve peut porter sur le bénéfice d’une distance devenue claire."],
      ["Il aboie tandis que son maître vous presse d’avancer", "Votre malaise peut tenir à la contradiction entre la scène visible et ce qu’on vous demande de croire."],
    ],
    [
      ["Un chien agressif représente-t-il une personne hostile ?", "Cela reste une association possible. La scène ne permet pas de nommer une personne. Vous pouvez commencer par les circonstances qui déclenchent l’alerte dans le rêve."],
    ],
  ),

  "dead-dog": articleFr(
    "Rêver d’un chien mort et retrouver les gestes de l’absence",
    "Vous retrouvez un chien sans vie ou vous l’attendez à son endroit habituel. Le lieu et les gestes que vous faites au réveil peuvent compter.",
    "Un chien mort en rêve peut ramener la peine d’une perte ou rendre sensible l’absence d’une compagnie qui réglait une partie de vos journées.",
    [
      "Vous avancez la main vers la laisse avant de vous souvenir qu’il n’y aura pas de promenade. Peut-être que le rêve montre le corps du chien. Peut-être que vous comprenez son absence simplement parce que le panier est vide, alors que le reste de la maison n’a pas bougé.",
      "Si vous étiez surtout frappé par la présence régulière de l’animal, [les rêves de chien amical](/dreams/friendly-dog) donnent un autre point de départ.",
      "La disparition peut concerner un animal réel. Le souvenir le plus vif est parfois un petit rituel partagé. Dans un rêve où le chien ne vous est pas familier, cherchez ce que vous aviez quand même commencé à attendre de lui.",
      "Un geste peut revenir alors que vous savez très bien que les circonstances ont changé. Rêver de remettre une gamelle en place peut rappeler une habitude dans laquelle le corps garde sa part de mémoire.",
      "La laisse restée au crochet montre le chemin par son absence. Elle donne une forme à tout ce qui s’organisait autour de la promenade.",
      "Une réflexion inspirée par l’islam peut accorder de la place au soin prodigué à l’animal pendant sa vie. Le souvenir d’un geste de douceur a sa valeur propre.",
      "Dans une lecture chrétienne, la peine peut simplement dire qu’un lien a compté. Le temps passé à se souvenir ensemble peut alors être aussi important que les paroles de consolation.",
      "S’il s’agit d’un chien que vous avez connu, vous pouvez noter un souvenir heureux qui ne parle pas de la fin. Un lieu de promenade ou sa façon de vous réveiller suffit.",
    ],
    [
      ["Le chien est dans son panier habituel", "La proximité des objets familiers peut faire ressortir le changement de toute une routine."],
      ["Votre chien disparu revient puis vous quitte de nouveau", "La joie de la rencontre et la peine du départ peuvent coexister. Aucune des deux ne retire sa valeur à l’autre."],
    ],
    [
      ["Est-ce un présage pour mon chien ?", "Un rêve ne permet pas d’annoncer ce qui arrivera à un animal. Si le vôtre est présent dans votre vie, la scène peut surtout vous rendre sensible à la place qu’il occupe."],
    ],
  ),

  cat: articleFr(
    "Rêver d’un chat qui va et vient à sa guise",
    "Un chat s’installe chez vous, laisse sa place vide ou vient vous retrouver. Les allées et venues peuvent aider à comprendre votre réaction.",
    "Le chat qui s’approche et s’éloigne à sa guise peut rendre sensible la liberté que chacun garde dans un lien qui a de l’importance.",
    [
      "Vous ouvrez la fenêtre et le chat sort. Rien ne dit qu’il reviendra. Quand vous le retrouvez quelques instants plus tard sur le dossier de la chaise, vous n’êtes pas certain de l’avoir attendu. La facilité avec laquelle il s’absente ou revient peut donner sa couleur à toute la pièce.",
      "Si l’échange a changé de ton quand vous avez voulu toucher le chat, [le rêve d’un chat qui attaque](/dreams/cat-attack) revient sur ce passage.",
      "Dans un même rêve, le chat peut réclamer de l’attention puis se désintéresser de votre présence. Vous pouvez y retrouver le plaisir d’un lien qui respire, ou le léger désarroi qui vous saisit quand quelqu’un dispose autrement de son temps.",
      "Un chat réel a des manies que vous êtes parfois seul à connaître. Une place favorite ou un bruit de porte peuvent suffire à le ramener en rêve. Commencer par ces souvenirs rend la lecture plus personnelle.",
      "Une fenêtre ouverte figure une circulation laissée possible. Elle maintient un lien avec le dehors sans que personne ait à décider à chaque instant qui peut entrer.",
      "Dans une réflexion nourrie par l’islam, arrêtez-vous sur le soin que peut demander une présence discrète. Avez-vous laissé de l’eau dehors ou ménagé un coin tranquille sans attendre que l’animal y reste ?",
      "Une lecture chrétienne peut s’intéresser à cette façon de faire de la place à une vie qui a son propre rythme. Votre accueil et l’usage qu’en fait le chat ont chacun leur sens.",
      "Dans votre journal, notez une entrée et une sortie. L’endroit où vous attendiez réellement le retour du chat peut vous surprendre.",
    ],
    [
      ["Le chat dort pendant que vous travaillez", "Sa proximité vous apaise peut-être parce qu’elle laisse chacun occupé à sa façon."],
      ["Il s’éloigne, puis revient de lui-même", "La scène peut vous aider à nommer ce que vous ressentez devant une affection qui ne se commande pas."],
    ],
    [
      ["Pourquoi le chat revient-il dans plusieurs rêves ?", "Le souvenir d’un animal, une pièce familière ou une situation de proximité régulièrement vécue peuvent rendre cette image récurrente. Comparez son rôle d’un rêve à l’autre."],
    ],
  ),

  "black-cat": articleFr(
    "Rêver d’un chat noir qui vous fait hésiter au passage",
    "Un chat noir traverse devant vous ou se fond dans un coin sombre. Votre hésitation et l’origine de cette crainte peuvent être le cœur du rêve.",
    "Un chat noir en rêve peut faire apparaître la vitesse avec laquelle une habitude ou un récit familier donne un sens à une rencontre ordinaire.",
    [
      "Le chat traverse exactement au moment où vous alliez partir. Vous vous arrêtez une seconde, sans toujours savoir si vous avez eu peur de le heurter ou si le vieux récit du chat noir vous a traversé l’esprit. Reprenez cette seconde d’hésitation sans lui demander de décider de toute la suite.",
      "Si l’obscurité vous empêchait de comprendre l’animal autant que sa couleur, [le rêve de chien noir](/dreams/black-dog) propose une comparaison avec une autre silhouette.",
      "Le même chat peut vous paraître familier sur un fauteuil et inquiétant sur une route déserte. Cela suggère d’examiner le décor, ce que vous alliez faire et la pensée précise qui vous a fait suspendre votre geste.",
      "On peut être surpris de voir remonter une croyance à laquelle on n’adhère guère. Le rêve laisse alors observer l’effet d’un récit appris, même si votre jugement conscient a déjà évolué.",
      "Le passage du chat coupe brièvement une trajectoire. Ce croisement peut suffire à représenter une interruption qui vous oblige à regarder de nouveau autour de vous.",
      "Une réflexion en lien avec l’islam peut s’appuyer sur votre liberté de reprendre le chemin malgré l’inquiétude. L’apparition de l’animal ne fixe pas ce que vous devez décider.",
      "Une lecture chrétienne peut se tourner vers le geste concret qui suit. Avez-vous fait de la place à l’animal ou êtes-vous resté occupé à imaginer ce que sa venue augurait ?",
      "Notez la première explication qui vous est venue dans le rêve, puis ce que vous avez effectivement vu faire au chat.",
    ],
    [
      ["Le chat traverse et continue sa route", "Vous êtes peut-être resté avec la force de votre propre réaction alors que l’animal n’a montré aucun intérêt pour vous."],
      ["Un proche vous dit qu’il faut faire demi-tour", "Le rêve peut vous ramener au moment où le jugement d’une autre personne vous a fait douter de votre impression."],
    ],
    [
      ["Un chat noir fait-il du rêve un mauvais présage ?", "Sa présence ne donne aucune information sur votre avenir. Si le récit du mauvais présage vous est venu à l’esprit, il peut expliquer en partie le malaise ressenti dans la scène."],
    ],
  ),

  "white-cat": articleFr(
    "Rêver d’un chat blanc qu’on remarque dès son entrée",
    "Sur un fauteuil sombre ou dans une pièce claire, un chat blanc attire le regard. Demandez-vous si vous cherchiez à l’aider ou à l’approcher.",
    "Un chat blanc peut mettre en relief la différence entre être très visible et avoir envie d’être approché.",
    [
      "Le chat blanc est assis au milieu d’une chaise sombre. Vous le regardez depuis un moment quand il tourne enfin la tête et se replie sur lui-même. Peut-être que sa présence vous plaît précisément parce qu’il est là et qu’il ne vous demande rien.",
      "Si vous prêtez surtout attention à ses allées et venues, retrouvez cette piste dans [le rêve de chat](/dreams/cat).",
      "Dans une pièce presque vide, le regard se porte facilement vers ce qui tranche. L’attention que vous accordez au chat peut alors vous renseigner sur votre envie d’aller vers ce qui vous plaît, ou sur la gêne d’être vous-même devenu trop visible dernièrement.",
      "Avez-vous pensé devoir prendre le chat dans vos bras pour lui montrer de l’affection ? L’animal qui se contente de fermer un œil vous laisse imaginer d’autres façons de vous tenir près de lui.",
      "Le pelage clair peut se fondre dans les draps aussi vite qu’il ressort sur un dossier de chaise. Ce contraste aide à explorer les conditions dans lesquelles une présence se fait remarquer.",
      "Une lecture liée à l’islam peut réfléchir au soin mesuré que vous lui apportez. Vous avez peut-être choisi de respecter son retrait après lui avoir préparé une place.",
      "Dans une réflexion chrétienne, donner une place à une petite présence ne suppose pas de la faire parler ou bouger pour vous. Le silence de l’animal peut éclairer votre manière d’accueillir.",
      "Détaillez le fond sur lequel vous avez vu le chat. Demandez-vous si vous l’auriez remarqué aussi vite dans une autre pièce.",
    ],
    [
      ["Le chat blanc reste immobile près d’un rideau", "Ce qui se faisait très discret pouvait vous intéresser dès que vous lui prêtiez un peu d’attention."],
      ["Il change de place quand on le regarde", "Envisagez la différence entre votre désir de l’observer et la liberté que vous lui laissiez de s’éloigner."],
    ],
    [
      ["Pourquoi ai-je voulu le ramener chez moi ?", "L’image peut évoquer un désir de prolonger ce qui vous a fait du bien. Votre réaction si le chat repart est une seconde indication."],
    ],
  ),

  "cat-attack": articleFr(
    "Rêver d’un chat qui attaque après vous avoir laissé approcher",
    "Le chat griffe pendant le jeu, se défend quand vous le saisissez ou surgit sans bruit. Reprenez les secondes précédant sa réaction.",
    "Un chat qui griffe ou saute sur vous peut représenter un contact dont l’intensité change au moment où vous croyiez savoir comment il allait se passer.",
    [
      "Le chat joue avec un bout de ficelle. Quelques secondes plus tard, il s’agrippe à votre poignet. Vous avez à peine le temps de voir si vous avez continué le jeu trop longtemps, ou si lui a simplement cessé de suivre le mouvement. Cette rupture du rythme peut être le souvenir central.",
      "Si le chat s’éloigne de lui-même sans vous toucher, la question de la distance est également développée dans [le rêve de chat](/dreams/cat).",
      "Un départ brusque ou un mot sec peut vous prendre plus au dépourvu quand la situation venait d’être agréable. Le rêve peut remettre en scène ce passage. Repensez aux signes de changement que vous aviez déjà vus, et à ceux qui n’apparaissent qu’après coup.",
      "L’affection peut donner de l’assurance et vous faire oublier de regarder ce que l’autre trouve confortable. Si l’animal vous a surpris en sautant de loin, la scène peut au contraire porter sur la vigilance dans un endroit où vous vous sentiez tranquille.",
      "La griffe trace une limite dont l’existence vient de se manifester. La taille de la marque peut importer moins que le moment où vous réalisez que la situation a changé.",
      "Une réflexion inspirée par l’islam peut s’intéresser à votre retenue une fois la surprise passée. Donner de l’espace à l’animal ou se mettre à l’abri sont des gestes que vous pouvez décrire avant d’expliquer ses intentions.",
      "Dans une lecture chrétienne, il peut être utile de regarder qui vous aide à retrouver une place tranquille quand l’échange prend fin. Le récit du choc peut revenir plus tard, lorsque vous avez un peu de recul.",
      "Dans Dreamly, notez la dernière chose que vous avez trouvée normale et le premier signal qui vous a fait changer de comportement.",
    ],
    [
      ["Le chat vous griffe quand vous essayez de le porter", "Le rêve peut concentrer votre attention sur un contact que vous pensiez bienvenu et qui a été reçu autrement."],
      ["Il s’élance du haut d’une armoire", "Si vous ne pouviez rien voir venir, l’impression d’avoir eu le temps de comprendre mérite d’être distinguée de votre capacité à réagir."],
    ],
    [
      ["Une griffure légère change-t-elle le sens du rêve ?", "La surprise d’un geste minime peut être forte. Regardez ce que vous vouliez faire de la relation juste après la griffure."],
    ],
  ),

  kittens: articleFr(
    "Rêver de chatons et essayer de les garder ensemble",
    "Des chatons se dispersent, dorment en tas ou grimpent sur vos genoux. Ce qui vous oblige à les compter ou à les surveiller éclaire le rêve.",
    "De jeunes chats en rêve peuvent faire sentir le mélange de plaisir et d’attention continue qui accompagne les choses encore fragiles.",
    [
      "Vous comptez les chatons et l’un d’eux disparaît chaque fois que vous relevez la tête. Vous les retrouvez tous sous une couverture, sans parvenir à reprendre tout de suite votre souffle. Peut-être que c’est vous qui faisiez de cette surveillance une affaire de chaque seconde.",
      "Quand un seul animal vous laisse surtout le souvenir d’un va-et-vient tranquille, rapprochez la scène du [rêve de chat](/dreams/cat).",
      "Un atelier qui vient d’ouvrir, une amitié naissante ou une maison qui reprend vie demandent parfois une foule de petits gestes. Les chatons peuvent donner corps à cette profusion. Observez ce qui continuait à bien aller quand vous vous occupiez d’autre chose.",
      "Le plaisir de tenir un chaton chaud peut côtoyer l’agacement de ne jamais avoir les mains libres. Les deux réactions peuvent indiquer des besoins différents qui existaient déjà avant le rêve.",
      "Le tas de chatons donne une forme commune à des mouvements séparés. Dès qu’ils se dispersent, chacun prend une direction que vous n’aviez pas décidée.",
      "Dans une réflexion nourrie par l’islam, la douceur des soins peut compter davantage que la perfection du résultat. Avez-vous rendu possible un peu de sécurité ou essayé de contrôler chaque déplacement ?",
      "Une lecture chrétienne peut s’attarder sur la personne qui s’agenouille à côté de vous et prend doucement un animal dans ses mains. Le partage des gestes donne parfois plus de force au rêve que la sollicitude d’une personne seule.",
      "Notez combien de chatons vous pensiez devoir surveiller et le détail qui vous a enfin permis de vous asseoir.",
    ],
    [
      ["Ils s’endorment dès que vous les rassemblez", "L’apaisement pourrait rejoindre une situation où vos efforts les plus simples ont suffi sans que vous ayez à continuer de veiller."],
      ["Un chaton préfère rester hors du groupe", "Vous pouvez repenser à la place que vous lui avez laissée avant de le ramener auprès des autres."],
    ],
    [
      ["Que veut dire rêver d’un chaton qui me suit partout ?", "Cela peut évoquer une attention agréable devenue plus constante que prévu. Votre réaction la plus spontanée donne un indice sur le ton de la scène."],
    ],
  ),

  "dead-cat": articleFr(
    "Rêver d’un chat mort et sentir que la maison a changé",
    "Le corps du chat, un coussin resté en place ou l’heure à laquelle il revenait peuvent toucher des souvenirs différents. Reprenez le vôtre.",
    "La mort d’un chat en rêve peut faire ressortir la place qu’avait prise une présence discrète, surtout lorsque son absence transforme une pièce très familière.",
    [
      "La maison est silencieuse et, cette fois, vous savez qu’il ne sortira pas de derrière le canapé. Le rêve peut vous laisser l’image d’un endroit où reposait le chat, ou la sensation qu’un bruit attendu n’est jamais arrivé.",
      "Si vous pensez à la disparition d’un autre compagnon familier, [le rêve d’un chien mort](/dreams/dead-dog) donne davantage de place aux gestes réguliers qu’on partageait avec lui.",
      "Si vous reconnaissez un animal disparu, son histoire avec vous peut suffire à éclairer la scène. S’il s’agit d’un chat inconnu, demandez-vous ce qui vous a fait éprouver immédiatement de la peine. Vous avez peut-être reconnu un lieu, une position ou une solitude familière.",
      "Il arrive qu’on commence à regretter une habitude au moment où on s’aperçoit qu’on n’aura plus à la répéter. Rappelez-vous ce que vous prépariez dans la maison avant de comprendre.",
      "Le coussin vide laisse à l’œil la place exacte de ce qui manque. Sa présence silencieuse peut expliquer pourquoi le rêve tient en un seul objet.",
      "Une lecture nourrie par l’islam peut revenir à l’attention que vous avez portée à l’animal ou à quelqu’un qui le pleurait. Ce souvenir de soin peut accompagner la peine sans la faire disparaître d’un coup.",
      "Dans une réflexion chrétienne, gardez l’image de la personne qui vous laisse raconter un détail familier. Il peut être précieux de se souvenir avec quelqu’un dont la présence ne presse pas la fin du récit.",
      "Si vous souhaitez l’écrire, décrivez un bruit ou un mouvement de l’animal que le rêve vous a remis en mémoire.",
    ],
    [
      ["Vous cherchez longtemps sans retrouver le chat", "Le rêve peut faire durer l’instant où une absence est encore incertaine."],
      ["Vous restez assis près de lui", "Vous aviez peut-être besoin de temps auprès de l’animal avant de reprendre le cours habituel des choses."],
    ],
    [
      ["Rêver d’un chat mort veut-il dire que je vais perdre mon chat ?", "Un rêve ne peut pas renseigner sur ce qui arrivera à votre chat. Il peut évoquer tout le soin et l’attention que sa présence mobilise déjà chez vous."],
    ],
  ),

  flying: articleFr(
    "Rêver de voler et sentir comment le sol s’éloigne",
    "Le premier élan, la hauteur et la manière de revenir au sol changent le sens du vol. Suivez votre trajet avant de choisir une interprétation.",
    "Voler en rêve peut faire éprouver le plaisir de choisir son trajet ou la difficulté de contrôler un mouvement qui a déjà commencé.",
    [
      "Vous faites un pas de plus et le trottoir descend sous vous. Vous n’êtes pas encore très haut. Vous pourriez peut-être reposer le pied là où vous étiez, mais vous avez envie de franchir une rue entière ainsi. Un vol commence parfois par une très petite permission qu’on se donne.",
      "Quand vous ne voyez bientôt presque plus ce qui se passe en bas, [rêver de voler très haut](/dreams/flying-high) aide à explorer l’effet de cette distance.",
      "Le changement peut tenir au trajet. Dans la vie éveillée, il faut souvent suivre le seul passage prévu. En rêve, vous pouvez aller droit au balcon, descendre au milieu d’un jardin ou rester en l’air assez longtemps pour choisir votre destination.",
      "Rappelez-vous si vous aviez envie que quelqu’un vous voie. Le plaisir de faire une chose à votre manière et l’envie de montrer que vous en êtes capable peuvent se mêler.",
      "Le sol qui s’éloigne rend visible le moment où les repères habituels deviennent facultatifs. Vous pouvez encore les consulter ou les ignorer le temps d’un détour.",
      "Une réflexion inspirée par l’islam peut se concentrer sur l’usage que vous faites d’une liberté nouvelle. Le trajet qui s’ouvre peut rappeler une marge de décision dont vous souhaitez vous servir avec justesse.",
      "Une lecture chrétienne peut regarder où vous vous posez et qui vous y retrouve. La possibilité de prendre de la hauteur porte ses fruits dans la manière de revenir auprès des autres.",
      "Tracez une ligne du décollage à l’endroit où vous vouliez arriver. Marquez le point où vous avez cessé de regarder derrière vous.",
    ],
    [
      ["Vous volez à hauteur d’épaule au milieu de la rue", "Le plaisir peut venir d’une façon personnelle de traverser un lieu que vous connaissez sans avoir besoin de le quitter des yeux."],
      ["Vous revenez vous poser au point de départ", "L’aller-retour peut vous avoir rendu la liberté de repartir ou de rester en connaissance de cause."],
    ],
    [
      ["Voler dans un rêve signifie-t-il que je veux m’enfuir ?", "Le trajet peut éclairer cette question. Vous éloigniez-vous d’un lieu précis ou essayiez-vous surtout un mouvement que vous trouviez agréable ?"],
    ],
  ),

  "flying-high": articleFr(
    "Rêver de voler haut et de voir les repères rétrécir",
    "Au-dessus des toits ou des nuages, les distances changent. Ce que vous cherchez encore à distinguer en bas aide à lire ce rêve.",
    "Voler très haut peut donner du recul et faire perdre en même temps les détails qui vous permettaient de vous situer.",
    [
      "Les rues ressemblent d’abord à une maquette. Puis les bâtiments disparaissent derrière une couche claire. Vous continuez peut-être à monter parce que l’air est paisible, ou vous tentez de retrouver l’angle d’un toit pour savoir comment redescendre.",
      "Si vous cherchiez surtout un chemin pour vous poser après avoir perdu la maîtrise du vol, comparez avec [le rêve de tomber en plein vol](/dreams/falling-while-flying).",
      "Voir l’ensemble d’une situation peut vous donner une respiration bienvenue. Le même éloignement peut devenir gênant si vous vouliez encore distinguer une personne, une adresse ou un endroit d’où l’on pourrait vous apercevoir.",
      "Le rêve peut rappeler une décision qu’on apprécie d’abord depuis le point de vue le plus large. Cherchez le détail qui vous a rattaché à des conséquences plus concrètes au moment où vous vouliez redescendre.",
      "La couche de nuages donne une limite au regard. On peut savoir que la ville est encore là et ne plus disposer de ses points de repère.",
      "Dans une réflexion liée à l’islam, la hauteur peut rendre très sensible l’étendue de ce qui vous échappe. Retenez ce que vous avez accepté de laisser hors de votre vue pendant quelques instants.",
      "Une lecture chrétienne peut s’intéresser à la taille qu’ont prise les soucis les uns par rapport aux autres. Un lieu devenu minuscule peut rester important à vos yeux.",
      "Notez le dernier repère que vous avez reconnu et le moment où vous avez eu pour la première fois envie de descendre.",
    ],
    [
      ["Vous survolez les nuages au soleil", "Le calme peut venir d’une pause durant laquelle vous ne surveillez plus la scène d’en bas."],
      ["Vous cherchez une rue devenue invisible", "Le point de vue vous plaît peut-être toujours, mais vous avez besoin de retrouver un lien concret avec le lieu quitté."],
    ],
    [
      ["Pourquoi me suis-je senti seul alors que j’aimais voler ?", "La liberté du mouvement et l’éloignement des autres peuvent être des sensations distinctes. Votre envie de retrouver quelqu’un au sol peut en dire plus sur cette solitude."],
    ],
  ),

  "flying-over-water": articleFr(
    "Rêver de voler au-dessus de l’eau et de chercher une rive",
    "Vous frôlez un lac, traversez une mer ou suivez le cours d’une rivière. L’eau vous attire, vous sépare d’un lieu ou vous sert de repère.",
    "Survoler l’eau peut donner du recul devant une situation qui vous touche, tout en faisant sentir combien il vous importe d’y rester attentif.",
    [
      "Vous suivez le courant à quelques mètres de hauteur. Quand l’eau s’élargit, vous ne voyez plus la rive où vous pourriez vous poser. Avant d’interpréter le vol, retrouvez le moment où l’espace est devenu agréable à traverser ou inquiétant à perdre de vue.",
      "Si l’élément marquant était surtout la profondeur ou la couleur de l’eau, retrouvez ces détails dans [le rêve d’eau](/dreams/water). Si le vol a pris fin au contact de la surface, comparez avec [la chute dans l’eau](/dreams/falling-into-water), où la sensation de la traverser passe au premier plan.",
      "Le vol peut vous permettre de suivre plus calmement ce qui se passe en dessous. Si vous aviez envie de descendre, vous cherchiez peut-être à comprendre ce que l’altitude ne vous laissait pas éprouver. Le choix de votre hauteur peut être une façon de régler votre proximité avec ce qui vous émeut.",
      "Quand aucun lieu d’arrivée ne se dessine, même un mouvement facile peut devenir fatigant. L’angoisse peut alors tenir à l’impossibilité de s’arrêter à l’endroit choisi.",
      "La rive relie deux éléments. Son apparition peut redonner une destination à un vol qui avait commencé par le seul plaisir de suivre l’eau.",
      "Dans une réflexion nourrie par l’islam, repérez ce qui vous aide à vous orienter pendant la traversée. Une lumière sur la berge ou une voix familière peuvent évoquer une confiance qui prend appui sur un détail concret.",
      "Une lecture chrétienne peut s’attarder sur l’autre rive et ce que vous y espériez. Le désir de rejoindre un lieu ou quelqu’un peut compter davantage que l’exploit de traverser.",
      "Décrivez le mouvement de l’eau en une phrase, puis ajoutez si vous la suiviez ou si vous la coupiez en travers.",
    ],
    [
      ["Vous frôlez un lac sans toucher sa surface", "L’écart très mince peut dire combien vous teniez à rester proche tout en gardant la possibilité de prendre du recul."],
      ["Vous volez au-dessus des vagues en cherchant une île", "Vous pouviez avancer tout en manquant d’un point d’arrêt. La première terre que vous distinguez peut donner sa force à la scène."],
    ],
    [
      ["Voler au-dessus de la mer ressemble-t-il à suivre une rivière ?", "La rivière offre une direction que la mer ne donne pas forcément. Voyez si vous cherchiez à suivre un mouvement connu ou à traverser un espace resté ouvert."],
    ],
  ),

  "flying-without-wings": articleFr(
    "Rêver de voler sans ailes par un mouvement presque naturel",
    "Vous vous soulevez sans ailes ni appareil. L’effort que vous croyez nécessaire pour monter ou rester en l’air peut être le cœur du rêve.",
    "Voler sans ailes peut évoquer la surprise de trouver un appui dans un geste que vous croyiez trop ordinaire pour vous porter.",
    [
      "Vous inclinez le buste et avancez sans toucher le sol, comme si vous saviez faire depuis longtemps. Peut-être que l’étrangeté du vol ne vous apparaît qu’au moment où quelqu’un vous regarde. Il est utile de distinguer le mouvement lui-même du besoin de l’expliquer.",
      "Si vous vous rappelez le premier instant où le trottoir s’éloigne, [l’article sur le vol en rêve](/dreams/flying) revient sur la façon dont on décolle.",
      "Vous pouvez rapprocher la scène d’une tâche devenue plus naturelle que vous ne l’aviez imaginé. Si voler demandait de retenir votre souffle ou de penser sans cesse au même geste, la découverte tient plutôt à cet effort invisible dont tout dépendait.",
      "Il est parfois plus facile de faire quelque chose seul, quand personne ne vous oblige à décrire comment vous y parvenez. Rappelez-vous si la présence d’un témoin a modifié votre manière de voler.",
      "L’absence d’ailes retire l’explication attendue et laisse un mouvement presque nu. Cette simplicité peut mettre en relief ce que vous savez faire sans signe extérieur pour vous l’attester.",
      "Dans une réflexion liée à l’islam, le passage surprenant à un geste plus aisé peut susciter de la gratitude. Le rêve vous laisse examiner ce qui rendait la légèreté possible à vos propres yeux.",
      "Une lecture chrétienne peut s’attarder sur une capacité qui revient quand vous cessez de chercher à la prouver. Ce que vous faites de cette aisance prolonge l’image.",
      "Décrivez la technique telle que vous la compreniez dans le rêve, même si elle paraît impossible au réveil.",
    ],
    [
      ["Il vous suffit de plier les genoux", "Le rêve peut concentrer le plaisir de réussir dans un geste bien plus simple que les préparatifs que vous aviez imaginés."],
      ["Une fois observé, vous ne réussissez plus à monter", "L’interruption peut rappeler une aisance qui se réduit quand on vous demande de refaire volontairement quelque chose de spontané."],
    ],
    [
      ["Pourquoi savais-je voler sans avoir jamais essayé ?", "La logique du rêve peut vous donner une capacité en cours de scène sans expliquer son apprentissage. Le sentiment de facilité constitue lui-même une piste."],
    ],
  ),

  "falling-while-flying": articleFr(
    "Rêver de tomber en plein vol et chercher à se reprendre",
    "Vous voliez depuis un moment avant de perdre de l’altitude. Ce qui change dans votre élan, puis la façon de réagir, peuvent éclairer la chute.",
    "Tomber au cours d’un vol peut remettre en scène le moment où une liberté joyeuse devient difficile à maintenir au rythme que vous souhaitiez.",
    [
      "Tout allait bien au-dessus du champ. Puis vous sentez qu’il faut fournir deux fois plus d’effort pour monter aussi peu qu’avant. Si la chute est progressive, le passage entre la facilité et l’inquiétude peut être plus riche que la dernière seconde.",
      "Quand vous tombez dès le début depuis un lieu fixe, [la chute de haut](/dreams/falling-from-height) offre d’autres points de repère.",
      "Un élan qui semblait entretenir lui-même un projet peut se tasser en cours de route. Le rêve peut reproduire le moment où vous comprenez qu’il vous faudra trouver une autre manière d’avancer ou un endroit où reprendre appui.",
      "Rappelez-vous ce que vous essayiez de sauver. Souhaitiez-vous simplement réduire votre vitesse ou retrouver la hauteur que vous vous étiez fixée ? Le deuxième objectif peut ajouter de la pression à la chute.",
      "Le terrain que vous distinguez de nouveau peut rendre le retour possible. Vous pouvez voir le sol se rapprocher avec crainte et commencer en même temps à y chercher une issue.",
      "Dans une réflexion nourrie par l’islam, l’attention peut revenir au geste mesuré que vous pouviez encore faire au milieu du changement. Accepter un point d’appui plus proche peut vous aider à comprendre la scène.",
      "Une lecture chrétienne peut donner une valeur à l’atterrissage imparfait. La réussite se mesure alors aussi à votre capacité de retrouver quelqu’un ou un lieu où reprendre pied.",
      "Notez le premier signe de la descente et la chose que vous avez essayé de modifier ensuite.",
    ],
    [
      ["Vous baissez d’altitude pour vous poser et le sol arrive trop vite", "Le passage que vous vouliez régler à votre rythme vous a peut-être laissé moins de marge que prévu."],
      ["Vous récupérez votre élan à quelques mètres du sol", "La reprise peut compter parce que vous avez modifié votre façon de bouger après la première frayeur."],
    ],
    [
      ["Est-ce le signe que je vais perdre ce que j’ai acquis ?", "La scène ne prédit aucune perte. Vous pouvez vous demander quelles ressources vous croyiez faciles à maintenir et sentir ce que leur changement provoque chez vous."],
    ],
  ),

  falling: articleFr(
    "Rêver de tomber et repérer ce qui se dérobe sous vos pieds",
    "Vous trébuchez dans une rue, glissez sur une marche ou chutez dans le vide. Revenir au moment qui précède la chute peut éclairer la scène.",
    "Une chute en rêve peut faire sentir la rapidité avec laquelle un appui familier cesse de répondre sous le poids qu’on lui confiait.",
    [
      "Vous croyiez sentir la prochaine marche sous votre pied. Le corps s’engage et la marche est plus bas que prévu. Il importe parfois de revenir à ce très court moment où vous faites encore confiance à un sol dont vous n’avez pas vérifié la position.",
      "Si la chute survient au bord d’un immeuble, comparez votre scène avec [le rêve de tomber d’un bâtiment](/dreams/falling-off-building).",
      "La raison de la chute vous est-elle connue ? Vous pouvez rater une marche parce que vous alliez vite, parce qu’on vous distrayait ou parce qu’un trajet familier avait changé sans que vous le sachiez. Chacune de ces scènes propose une façon différente de revoir votre degré de confiance.",
      "Le regard des passants compte parfois plus que le choc. Si vous vous souvenez principalement d’avoir relevé la tête pour voir qui regardait, votre gêne face au faux pas mérite de garder sa place.",
      "Entre la perte d’appui et l’arrivée au sol s’ouvre un intervalle très bref. Le rêve peut l’étirer pour vous laisser éprouver le temps où votre action ne produit plus l’effet attendu.",
      "Une réflexion inspirée par l’islam peut s’intéresser aux appuis qui se présentent lorsque vous vous relevez. La personne qui vous tend une main ou celle qui vous laisse du temps peuvent rejoindre des gestes que vous appréciez dans votre vie.",
      "Dans une lecture chrétienne, le faux pas peut orienter l’attention vers la manière dont on accueille une maladresse. L’inquiétude de voir son image changer et le soulagement d’être aidé peuvent coexister.",
      "Racontez la scène jusqu’au dernier contact sûr avec le sol, puis enchaînez avec votre première pensée après la chute.",
    ],
    [
      ["Vous tombez devant des gens que vous connaissez", "Comparez ce que vous vouliez cacher et le geste par lequel l’un d’eux vous a éventuellement aidé."],
      ["Vous vous relevez avec plus de facilité que prévu", "La facilité du retour peut répondre à une peur qui avait pris beaucoup de place quand vous sentiez l’appui se dérober."],
    ],
    [
      ["Pourquoi est-ce que je me réveille avant de toucher le sol ?", "La dernière sensation peut suffire à vous réveiller. Pour réfléchir au rêve, vous pouvez reprendre le moment où vous avez perdu l’équilibre même si la fin vous échappe."],
    ],
  ),

  "falling-from-height": articleFr(
    "Rêver de tomber de haut et mesurer le chemin vers le sol",
    "Du haut d’une plateforme ou d’un rocher, la chute paraît interminable ou vous surprend. L’espace sous vos pieds et le temps ressenti donnent des pistes.",
    "Tomber de haut fait éprouver la distance entre une position qui vous semblait stable et l’endroit que vous voyez maintenant se rapprocher.",
    [
      "Vous regardez le paysage depuis un point élevé. La scène reste presque immobile jusqu’au moment où vous basculez. Pendant la chute, les détails du bas deviennent en quelques secondes de plus en plus lisibles. Vous souvenez-vous d’avoir cherché un point à viser, ou de n’avoir pensé qu’à la distance ?",
      "Pour un faux pas au ras du sol ou une chute sans hauteur précise, retrouvez aussi [l’article sur le fait de tomber](/dreams/falling).",
      "Une situation peut vous inspirer de la fierté et vous rendre très conscient du chemin qui vous sépare d’une position plus ordinaire. Si vous étiez monté volontairement, demandez-vous ce que vous y appréciiez avant que la crainte de tomber prenne toute la place.",
      "L’inquiétude grandit parfois lorsqu’on peut suivre un changement en cours tout en ayant peu de prise sur sa vitesse. Le temps apparemment interminable de la chute peut faire écho à cette attente.",
      "L’espace vertical donne une mesure visible à un écart que vous ressentiez. Les personnes et les objets deviennent petits puis grands suivant votre position, même s’ils n’ont pas bougé.",
      "Dans une réflexion liée à l’islam, la hauteur peut ouvrir une question sur la qualité des appuis auxquels vous faites confiance. Le regard vers le bas a peut-être rendu perceptible ce besoin avant même la chute.",
      "Une lecture chrétienne peut se demander ce qui aurait conservé sa valeur si votre point d’observation avait changé. La place d’une personne que vous reconnaissez en bas offre un point de départ.",
      "Repérez ce que vous pouviez encore atteindre après le premier déséquilibre. Était-ce une main, un rebord ou rien de visible ?",
    ],
    [
      ["Vous tombez très lentement en regardant le sol", "Vous disposiez peut-être de temps pour comprendre le mouvement, même si vous ne pouviez pas l’arrêter."],
      ["Vous glissez au moment où quelqu’un vous appelle", "Regardez si l’appel vous a distrait, vous a rassuré ou vous a fait tourner vers un endroit que vous ne vouliez pas regarder."],
    ],
    [
      ["La hauteur a-t-elle une signification précise ?", "La hauteur participe à votre impression d’écart. La scène change encore selon que vous vouliez monter jusque-là, y rester ou redescendre depuis un moment."],
    ],
  ),

  "falling-off-building": articleFr(
    "Rêver de tomber d’un bâtiment et perdre un appui familier",
    "Vous tombez d’un toit, d’un balcon ou d’un étage que vous connaissez. L’usage du bâtiment et l’endroit où vous glissez donnent du contexte.",
    "Tomber d’un bâtiment peut faire sentir la fragilité d’une place que vous pensiez bien définie, par exemple au travail ou dans votre logement.",
    [
      "L’ascenseur vous dépose au bon étage. Vous traversez une pièce connue et sortez sur un balcon dont la rambarde vous paraît sûre. Revenir à cet endroit précis du rêve peut éclairer l’écart entre l’assurance avec laquelle vous avanciez et la surprise du basculement.",
      "Si le lieu était plutôt un promontoire ou une plateforme à ciel ouvert, comparez avec [le rêve de chuter de haut](/dreams/falling-from-height).",
      "Que représentait le bâtiment dans le rêve ? Pouvoir circuler librement dans un immeuble de bureaux peut évoquer une place acquise. Un immeuble où vous cherchez le bon étage peut surtout rappeler un système dont vous n’avez pas encore compris le fonctionnement.",
      "Le fait que des personnes vous voient depuis les fenêtres peut rendre la chute plus gênante. Demandez-vous à qui appartenait ce regard et quelle image de vous vous espériez conserver.",
      "Les étages superposent plusieurs usages d’un même lieu. Tomber le long de la façade peut vous faire croiser des activités et des personnes que vous aviez cessé de voir en occupant votre propre étage.",
      "Dans une réflexion inspirée par l’islam, l’appui fourni par le bâtiment peut servir à relire les protections concrètes que vous croyiez acquises. Distinguez ce que la scène vous montre de ce que vous aviez supposé solide.",
      "Une lecture chrétienne peut s’intéresser à celui qui reste à hauteur de rue et vous voit arriver. La différence d’étage ne dit pas à elle seule qui est en mesure de vous soutenir.",
      "Décrivez d’abord ce que vous étiez venu faire dans le bâtiment. Votre destination initiale peut donner du sens au lieu sans que vous ayez à interpréter chaque étage.",
    ],
    [
      ["Vous basculez du toit où vous étiez venu prendre l’air", "Le retrait que vous cherchiez a peut-être changé de nature quand l’endroit s’est révélé moins stable que prévu."],
      ["Vous reconnaissez votre bureau durant la chute", "Une pièce où vous avez une place connue peut redevenir étrange depuis la façade. Voyez ce qui vous paraissait soudain différent."],
    ],
    [
      ["Un ancien immeuble importe-t-il autant que mon lieu de travail actuel ?", "Il peut rappeler la confiance, les habitudes ou les difficultés de votre ancienne place. Commencez par l’usage qu’il avait pour vous dans la scène."],
    ],
  ),
};
