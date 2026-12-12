import { article } from "../../dreams/reviewed-content/article";
import type { EntryL10nOverride } from "./types";

function articleFr(...args: Parameters<typeof article>): EntryL10nOverride {
  return { ...article(...args), updatedAt: "2026-12-12" };
}

export const ENTRY_OVERRIDES_FR_BATCH_07: Record<string, EntryL10nOverride> = {
  "school-exam": articleFr(
    "Rêver d’un examen à l’école : comprendre ce qu’on attend",
    "Vous découvrez le sujet, l’heure ou le règlement en vous asseyant. Reprenez le moment où l’épreuve a commencé à vous sembler difficile.",
    "L’examen à l’école peut mettre en scène le malaise d’avoir à montrer ce que vous savez dans des conditions que vous découvrez trop tard.",
    [
      "On retourne les feuilles. Vous reconnaissez tous les mots du sujet et pourtant vous ne savez pas ce qu’on attend de vous. En regardant mieux, la salle est peut-être l’ancienne salle de maths, même si la question concerne votre travail d’aujourd’hui. Ce décalage vaut la peine d’être noté.",
      "Si le souvenir tient davantage au verdict qu’au déroulement de l’épreuve, comparez avec [le rêve d’échouer à l’école](/dreams/failing-at-school). Si vous cherchiez encore la salle lorsque l’épreuve a commencé, [le retard à l’école](/dreams/being-late-to-school) s’attache à ce moment en amont.",
      "L’épreuve peut concerner une évaluation récente sans la reproduire. Dans le rêve, tout ce qui était tacite devient soudain urgent, du temps imparti à la façon d’écrire votre nom. Demandez-vous qui avait eu le temps d’apprendre ces règles.",
      "La crainte de paraître mal préparé persiste parfois même quand on connaît bien son affaire. Votre premier réflexe face au sujet permet de retrouver la nuance entre chercher à comprendre et cacher que vous hésitez.",
      "La feuille retournée marque un changement très net. Une question que vous aviez pu imaginer devient enfin lisible et occupe tout le bureau.",
      "Une réflexion inspirée par l’islam peut faire revenir l’attention sur l’intention et l’effort que vous pouviez encore fournir après avoir découvert le sujet.",
      "Dans une lecture chrétienne, remarquez la personne qui passe derrière vous. La manière dont elle laisse place à votre réponse peut rappeler ce que représente pour vous un jugement équitable.",
      "Notez la dernière instruction entendue et ce qui l’a rendue possible à suivre, ou presque impossible.",
    ],
    [
      ["Le temps s’écoule alors que vous n’avez pas de stylo", "L’objet manquant peut raconter à lui seul une difficulté très concrète à montrer ce que vous savez."],
      ["Le sujet devient clair juste avant la fin", "Le soulagement de comprendre peut subsister même si vous auriez aimé davantage de temps pour répondre."],
    ],
    [
      ["Pourquoi ce rêve revient-il longtemps après les études ?", "L’école fournit un décor familier à beaucoup de situations où l’on se sent évalué. L’élément nouveau se trouve souvent dans le sujet posé ou dans la personne qui attend votre réponse."],
    ],
  ),

  "empty-school": articleFr(
    "Rêver d’une école vide alors que la journée devrait commencer",
    "La cour, les couloirs et les salles sont déserts. Votre façon de traverser cette école vide peut éclairer votre réaction au silence.",
    "Une école vide peut donner à un lieu réglé par des horaires un silence nouveau, qui laisse plus de liberté ou soulève la question de votre place.",
    [
      "La grille est ouverte et les portes le sont aussi. Vous entendez vos pas depuis le bout du couloir et commencez à vous demander si vous êtes en avance de quelques minutes ou décalé d’une journée entière. La différence peut changer votre plaisir à être seul.",
      "Si le vide vous empêche surtout de trouver où aller, [se perdre dans une école](/dreams/getting-lost-in-school) aide à lire la question du trajet.",
      "Une salle vide peut vous offrir du temps sans attente extérieure. Vous pouvez aussi avoir l’impression que la raison même de votre présence a disparu avec les autres. Voyez si vous avez continué ce pour quoi vous étiez venu.",
      "Quand un groupe ne réagit plus autour de vous, on peut remarquer des envies qu’on suivait surtout pour rester avec lui. Le silence du rêve laisse parfois ces questions s’entendre.",
      "Les tables et les casiers ont gardé leur fonction apparente alors que la journée qui leur donnait vie a cessé. Cette différence peut évoquer un décor familier dont l’usage a changé.",
      "Dans une réflexion liée à l’islam, le temps où personne ne vous observe peut donner une place particulière à ce que vous choisissez de faire de votre propre initiative.",
      "Une lecture chrétienne peut s’attarder sur la disponibilité que vous éprouvez, ou sur le désir d’une présence avec qui partager le lieu.",
      "Écrivez où vous pensiez retrouver la première personne et ce que vous avez fait en constatant son absence.",
    ],
    [
      ["Vous vous installez dans la cour vide", "Être seul peut vous avoir permis de profiter enfin d’un endroit habituellement traversé à la hâte."],
      ["Vous appelez dans chaque salle", "L’élément marquant peut être l’absence de réponse plutôt que l’inquiétude propre au bâtiment."],
    ],
    [
      ["Le silence de l’école signifie-t-il que je me sens exclu ?", "Une lecture possible dépend de ce que vous vouliez y trouver. Votre solitude peut aussi avoir été bienvenue, surtout si vous étiez libre de repartir."],
    ],
  ),

  "getting-lost-in-school": articleFr(
    "Rêver de se perdre dans les couloirs d’une école",
    "Le numéro de la salle vous échappe ou les couloirs se ressemblent. Regardez ce que vous aviez comme indication et à qui vous pouviez demander.",
    "Se perdre dans une école peut donner forme à l’embarras de devoir s’orienter dans un système que les autres paraissent déjà connaître.",
    [
      "Au mur, les numéros passent de 8 à 10. Votre salle est la 9 et les élèves devant vous tournent tous sans ralentir. Vous pourriez les suivre ou revenir chercher le plan. La décision que vous prenez raconte déjà une partie du rêve.",
      "Quand votre arrivée tardive devient surtout un problème parce que l’épreuve a commencé, [le rêve d’examen à l’école](/dreams/school-exam) permet de préciser cette inquiétude.",
      "On peut connaître le nom de son but et manquer pourtant du prochain pas. Le rêve peut garder la trace d’une situation où les indications reçues étaient exactes pour quelqu’un d’autre ou incomplètes pour vous.",
      "La gêne de demander son chemin peut prolonger l’errance au-delà du nécessaire. Si vous avez demandé de l’aide, rappelez-vous la façon dont elle vous a été donnée.",
      "Deux escaliers identiques permettent d’explorer une question subtile. Qu’est-ce qui différencie réellement deux choix lorsqu’ils se ressemblent au départ ?",
      "Une réflexion inspirée par l’islam peut se concentrer sur le droit de demander une indication claire lorsque vous manquez d’information. Votre manière de vérifier ce qu’on vous a dit fait partie de la scène.",
      "Dans une lecture chrétienne, celui qui marche un bout avec vous peut représenter une aide très concrète, distincte des consignes criées depuis l’étage.",
      "Tracez l’embranchement où vous avez cessé de savoir où vous étiez. Ajoutez à côté le détail qui aurait changé votre décision.",
    ],
    [
      ["Le bâtiment que vous connaissez a gagné un étage", "Vous disposez de repères éprouvés, mais il vous faut comprendre ce qui a changé autour d’eux."],
      ["Un autre élève vous montre calmement une porte", "L’orientation devient plus accessible quand on vous donne un point de départ à votre portée."],
    ],
    [
      ["Pourquoi n’ai-je jamais trouvé la bonne salle ?", "Le trajet peut être le véritable sujet du rêve. Ce qui vous pressait ou vous empêchait de demander mérite alors davantage d’attention que la salle."],
    ],
  ),

  "childhood-school": articleFr(
    "Rêver de retourner dans l’école de son enfance",
    "Votre ancienne cour, un porte-manteau ou la voix d’un enseignant réapparaît. Ce que vous retrouvez de votre ancienne place éclaire le rêve.",
    "L’école d’enfance peut faire coexister la personne que vous étiez autrefois et le regard d’adulte que vous portez maintenant sur la même scène.",
    [
      "Vous retrouvez la rangée de porte-manteaux et le vôtre est presque à hauteur de genou. Quand vous arrivez dans la cour, vous entendez votre prénom prononcé comme à l’époque. Le porte-manteau vous rappelle que vous avez grandi, mais cette voix vous rend un instant votre place d’enfant.",
      "Si ce sont surtout les gestes d’un cours qui reviennent, [la salle de classe en rêve](/dreams/school-classroom) développe cette partie du souvenir.",
      "Vous reconnaissez peut-être l’endroit où vous vous cachiez ou recherchiez la compagnie d’une personne précise. La mémoire du lieu peut rejoindre quelque chose de beaucoup plus récent, comme une attente dans un groupe qui vous ramène à votre ancienne manière de choisir une place.",
      "Repensez à l’âge que vous aviez dans le rêve. Pouvoir expliquer les choses avec vos mots d’aujourd’hui ou perdre soudain votre voix d’adulte donne deux expériences bien différentes.",
      "Un banc devenu petit montre le temps écoulé sans qu’il soit nécessaire de changer le décor. Ce que vous ne pouvez plus faire exactement comme avant peut alors devenir très visible.",
      "La valeur accordée au savoir dans l’islam invite à repenser à la personne qui vous a appris quelque chose dans cette école. Ce peut être celle qui vous laissait chercher un peu plus longtemps avant de donner la réponse.",
      "Une lecture chrétienne peut vous faire réfléchir au regard qu’un adulte porte sur l’enfant dans la cour. La douceur de ce regard peut avoir une valeur propre, même lorsqu’aucune parole n’est échangée.",
      "Notez un détail fidèle au lieu réel et un détail qui a changé. Leur coexistence peut être plus parlante que l’exactitude du souvenir.",
    ],
    [
      ["Vous entrez par le portail actuel avec un cartable d’enfant", "Le mélange des époques peut faire apparaître ce que vous ressentez encore de votre ancienne place."],
      ["Un enseignant a le même âge que dans votre souvenir", "Vous pouvez être revenu chercher une façon d’être accueilli ou écouté que cette personne incarnait à l’époque."],
    ],
    [
      ["Rêver de mon ancienne école signifie-t-il que le passé me manque ?", "La nostalgie est une possibilité. La curiosité de revoir le lieu autrement ou la surprise d’y retrouver une ancienne gêne peuvent aussi expliquer la force du rêve."],
    ],
  ),

  "school-classroom": articleFr(
    "Rêver d’une salle de classe et chercher où s’asseoir",
    "Votre place est prise, les tables ont changé ou l’on vous appelle au tableau. Votre position dans la classe donne une piste de lecture.",
    "Une salle de classe peut rendre visibles les choix de place et de parole qui passent inaperçus dans un groupe ordinaire.",
    [
      "La leçon a commencé. Il reste une chaise juste devant le professeur et une autre près de la fenêtre, où vous entendrez moins bien. La manière dont vous choisissez votre place peut compter davantage que la matière au programme.",
      "Si vous retrouvez un lieu et des visages de vos premières années, [l’école de l’enfance en rêve](/dreams/childhood-school) permet d’explorer la part de souvenir.",
      "Le rêve peut remettre à plat les petites décisions prises dans un groupe. Voir facilement le tableau, rester hors du regard ou s’asseoir près de quelqu’un sont autant de façons d’y appartenir.",
      "Une main levée peut exprimer l’envie de répondre ou le souci de montrer que vous suivez. Repensez à ce que vous avez dit une fois la parole donnée.",
      "La rangée de tables dessine une place que chacun occupe provisoirement. Le fait de changer de rang peut suffire à relancer la scène.",
      "Une lecture inspirée par l’islam peut mettre l’accent sur la manière dont on transmet et reçoit un savoir. Peut-être vous a-t-on permis de demander une explication sans vous exposer.",
      "Dans une réflexion chrétienne, la place laissée au nouvel arrivant peut éclairer l’accueil dans le groupe. Un déplacement d’une seule chaise peut avoir beaucoup compté.",
      "Écrivez d’où vous regardiez le tableau et ce que cette place vous permettait de voir ou d’éviter.",
    ],
    [
      ["On a retourné toutes les tables", "L’habitude d’écouter celui qui se trouvait devant vous peut être remise en question, même si la classe semble toujours fonctionner."],
      ["Vous revenez vous asseoir après être passé au tableau", "La façon dont les autres vous accueillent peut avoir davantage d’importance que votre réponse."],
    ],
    [
      ["Et si je rêve que j’enseigne ?", "La direction du regard change. Demandez-vous si vous cherchiez à être compris, à tenir le groupe ou à donner un peu plus d’espace à quelqu’un."],
    ],
  ),

  "failing-at-school": articleFr(
    "Rêver d’échouer à l’école et entendre le verdict",
    "Vous découvrez une note, un redoublement ou le regard des autres. Le détail qui rend l’échec public ou intime peut expliquer votre réaction.",
    "Échouer à l’école en rêve peut mettre en scène le poids qu’un résultat prend lorsque vous pensez qu’il va changer la manière dont on vous voit.",
    [
      "Votre feuille est posée face contre table. Vous regardez la note en premier, mais vous vous souvenez surtout du moment où quelqu’un a voulu la lire par-dessus votre épaule. La note a pu vous décevoir pour une raison, et le regard par-dessus votre épaule vous blesser pour une autre.",
      "Quand la tension porte avant tout sur le temps de préparation ou sur la compréhension du sujet, voyez [l’examen à l’école en rêve](/dreams/school-exam).",
      "Le rêve peut isoler le moment où un effort très long se résume à un résultat très court. Si vous avez relu la copie, vous cherchiez peut-être à comprendre ce qui avait été jugé et de quelle manière.",
      "Une honte très vive peut venir de ce que vous imaginez que les autres vont conclure. Souvenez-vous des paroles qu’ils ont effectivement prononcées avant de retenir votre propre anticipation.",
      "La note écrite fixe l’évaluation sur un point facilement visible. Ce que la feuille laisse de côté, du chemin accompli à la possibilité de recommencer, peut aussi exister dans le rêve.",
      "Dans une réflexion liée à l’islam, remarquez comment vous avez accordé une place au résultat, à l’effort et à la possibilité de vous relever ensuite.",
      "Une lecture chrétienne peut prêter attention à la personne qui vous adresse la même parole après avoir appris le résultat. Son attitude peut déplacer le centre de la scène.",
      "Notez d’un côté ce qui s’est réellement passé et de l’autre les conclusions que vous en avez tirées pendant le rêve.",
    ],
    [
      ["Vous redoublez aux côtés d’élèves plus jeunes", "La gêne peut venir de la comparaison des parcours et du rythme à suivre."],
      ["La note vous surprend alors que vous étiez satisfait de votre copie", "La scène peut faire apparaître l’écart entre votre propre compréhension du travail et le critère qu’on lui applique."],
    ],
    [
      ["Ce rêve veut-il dire que j’ai peur de l’échec ?", "Vous pouvez préciser la peur en retrouvant votre première réaction. La peur de décevoir, celle d’être retardé et celle de ne pas comprendre le verdict ne portent pas sur la même chose."],
    ],
  ),

  hospital: articleFr(
    "Rêver d’un hôpital et comprendre ce que vous y cherchez",
    "Dans un hôpital en rêve, vous pouvez attendre, accompagner quelqu’un ou chercher votre chemin. Votre rôle compte autant que l’endroit.",
    "Un hôpital en rêve peut évoquer une situation où une attention particulière devient nécessaire et où vous cherchez comment y prendre part.",
    [
      "Les portes automatiques s’ouvrent. Vous savez que vous êtes venu pour une raison précise, mais vous ne la retrouvez qu’en voyant quelqu’un à l’accueil. Peut-être que vous voulez prendre des nouvelles, trouver une personne ou simplement vous asseoir quelques minutes.",
      "Si le rêve se déroule surtout après votre admission, [être à l’hôpital en rêve](/dreams/being-in-hospital) explore plus précisément la place de la personne accueillie.",
      "L’hôpital peut faire revenir un lieu visité récemment, avec ses sons et ses horaires. Dans d’autres scènes, il concentre le moment où vous voyez combien de rôles différents sont nécessaires pour soutenir ce qui réclame une attention.",
      "Se sentir perdu parmi les déplacements des autres et être content que quelqu’un sache enfin s’occuper de la situation peuvent coexister. Retrouvez la rencontre après laquelle le lieu a changé de sens.",
      "La porte de service que vous n’avez pas le droit d’ouvrir marque une limite visible entre l’attention que vous souhaitez porter et le domaine d’autres personnes.",
      "Une réflexion liée à l’islam peut faire place à la visite et à la disponibilité, surtout si le rêve insistait sur un geste discret qui rend l’attente moins solitaire.",
      "Dans une lecture chrétienne, qui remarque la personne restée à la porte ? Son accueil peut montrer ce qu’il est possible d’offrir avant même de connaître toute l’histoire.",
      "Précisez votre rôle dans Dreamly en utilisant un verbe. Attendre, accueillir, chercher et repartir ne racontent pas la même visite.",
    ],
    [
      ["Vous attendez près de l’accueil", "L’incertitude peut surtout porter sur le moment où quelqu’un pourra vous écouter."],
      ["Vous accompagnez une personne jusqu’à une porte", "Voyez si vous deviez rester, repartir ou lui laisser le choix du geste suivant."],
    ],
    [
      ["Est-ce que rêver d’un hôpital annonce un problème de santé ?", "Un rêve ne permet pas de prévoir un événement de santé. Vous pouvez reprendre son cadre, votre rôle et l’émotion qui vous a suivi au réveil."],
    ],
  ),

  "being-in-hospital": articleFr(
    "Rêver d’être hospitalisé et devoir laisser les autres aider",
    "Vous êtes admis à l’hôpital et votre journée change de rythme. Voyez quelles décisions vous gardez et ce que vous acceptez de confier.",
    "Être hospitalisé en rêve peut donner une forme à l’expérience de recevoir de l’attention tout en tenant à garder voix au chapitre.",
    [
      "On vous donne un bracelet et des horaires. Quelqu’un vous demande ce que vous souhaitez manger, puis une autre personne décide que la lumière doit rester allumée. Ces petites décisions disent ce qui restait de votre ressort.",
      "Si l’essentiel de la scène tient à une position allongée ou au désir de vous lever, [le lit d’hôpital en rêve](/dreams/hospital-bed) se concentre sur cet aspect.",
      "Se laisser porter par un rythme prévu par d’autres peut vous décharger de certaines décisions. La même situation peut devenir inconfortable si vous ne connaissez plus la suite ou si personne ne vous laisse formuler votre préférence.",
      "Essayez de vous souvenir de la demande la plus facile à adresser. Un verre d’eau semble parfois bien plus accessible que les mots dont vous auriez eu besoin pour parler de votre état d’esprit.",
      "Le bracelet peut rappeler que l’on vous attend et que quelqu’un sait où vous êtes. Il peut aussi rendre visible votre dépendance à une organisation nouvelle pour vous.",
      "Dans une réflexion nourrie par l’islam, recevoir un soin peut rendre sensible une forme de confiance. Rappelez-vous à quel moment vous pouviez encore accepter ou refuser quelque chose.",
      "Une lecture chrétienne peut prêter attention à la personne qui vous écoute à hauteur de lit alors que d’autres circulent. Ce simple changement de position peut modifier tout l’échange.",
      "Notez le nom de la décision que vous avez voulue garder et celui du geste pour lequel vous étiez content de recevoir de l’aide.",
    ],
    [
      ["Vous faites votre valise avant qu’on vous annonce la sortie", "L’élan de reprendre votre rythme peut avoir devancé la fin de l’attente."],
      ["Vous vous reposez dès que quelqu’un prend le relais", "Le soulagement peut refléter l’importance de pouvoir compter sur une présence sans avoir à tout lui expliquer."],
    ],
    [
      ["Pourquoi étais-je incapable de dire à quoi je voulais qu’on m’aide ?", "L’hospitalisation du rêve peut rendre visible une aide attendue sans lui donner immédiatement de nom. Commencez par ce que vous vouliez pouvoir faire ou décider vous-même."],
    ],
  ),

  "hospital-bed": articleFr(
    "Rêver d’un lit d’hôpital et regarder la pièce depuis le matelas",
    "Vous restez dans un lit d’hôpital, tirez la couverture ou essayez de vous lever. La place que le lit vous donne dans la pièce compte.",
    "Le lit d’hôpital peut faire sentir la différence entre disposer enfin d’un endroit où s’arrêter et se trouver obligé de rester à la même place.",
    [
      "Depuis le matelas, vous distinguez le verre d’eau sans parvenir à l’atteindre. Le reste de la chambre est presque flou. Au réveil, ces quelques centimètres peuvent rester plus vifs que le motif de votre hospitalisation.",
      "Si le regard porte plutôt sur la disposition de la chambre et les personnes qui y entrent, comparez avec [la chambre d’hôpital en rêve](/dreams/hospital-room).",
      "Les bords du lit peuvent vous sembler rassurants si vous avez demandé à souffler. Ils peuvent devenir une contrainte si personne n’écoute votre envie de vous remettre debout. Le rêve permet d’examiner à quel moment votre rapport à ce cadre a changé.",
      "Il y a parfois du réconfort à ce que quelqu’un rapproche le verre en comprenant votre geste. Ce genre d’attention peut être plus important que le fait qu’on s’occupe globalement de vous.",
      "Le lit fixe un point à partir duquel tous les gestes se mesurent. Seulement quelques centimètres séparent parfois ce que vous pouvez faire de ce pour quoi vous avez besoin d’aide.",
      "Pour une lecture liée à l’islam, le droit de retrouver du repos et la gratitude pour les petits soins peuvent tenir ensemble dans la même scène.",
      "Dans le récit chrétien du bon Samaritain, le soin comprend aussi le temps que l’on consacre à un inconnu. Dans votre chambre, demandez-vous qui a pris le temps de s’asseoir et ce que sa présence vous a permis de dire.",
      "Dessinez ce qui était à portée de main. Ajoutez une chose que vous auriez voulu rapprocher.",
    ],
    [
      ["Le lit roule et vous ne voyez que le plafond", "L’impression de mouvement peut être forte alors que vous manquez d’indications sur la destination."],
      ["Vous repliez vous-même la couverture avant de sortir", "Le petit geste peut vous rendre la maîtrise du moment où vous cessez de vous reposer."],
    ],
    [
      ["Que change la présence d’un lit vide ?", "Il peut devenir un objet que vous observez ou une place que vous attendez de voir occupée. Cela change votre rôle et les gestes qui vous sont possibles."],
    ],
  ),

  "visiting-someone-in-hospital": articleFr(
    "Rêver de rendre visite à quelqu’un à l’hôpital",
    "Vous arrivez au chevet d’un proche, cherchez quoi lui dire ou attendez d’entrer. Votre manière d’être présent donne le ton de la visite.",
    "Une visite à l’hôpital peut mettre en scène la difficulté de manifester sa présence quand aucune parole ne semble pouvoir changer la situation.",
    [
      "Vous avez préparé une phrase dans l’ascenseur. En vous asseyant près du lit, vous vous contentez de parler de la pluie sur le parking. Si cette banalité a finalement rendu la pièce plus vivable, elle a peut-être rempli une fonction importante.",
      "Si le souvenir s’attache surtout au fauteuil, à la fenêtre ou à la porte de la pièce, [la chambre d’hôpital en rêve](/dreams/hospital-room) offre des repères complémentaires.",
      "Venir avec quelque chose, repartir trop tôt ou ne pas savoir combien de temps rester peuvent être trois façons de prendre la mesure de votre place. Le rêve peut aussi revenir à une visite réelle dont un détail est resté en suspens.",
      "Chercher la formule juste tient parfois à un désir sincère d’aider et à la peur d’être maladroit. Rappelez-vous si l’autre personne vous demandait vraiment de parler.",
      "Le fauteuil près du lit représente une place offerte à celui qui ne peut pas tout faire. Vous pouvez être utile en occupant simplement cette place, pendant le temps dont vous disposez.",
      "Dans une réflexion nourrie par l’islam, la visite peut mettre en relief l’attention portée à l’autre, y compris le respect de sa fatigue et de son envie éventuelle de rester seul.",
      "Une lecture chrétienne peut partir de la disponibilité à venir. Demandez-vous ce que cette présence rendait possible au-delà des paroles que vous aviez préparées.",
      "Notez la chose que vous aviez envie d’apporter, et ce que la personne a réellement voulu recevoir ou entendre.",
    ],
    [
      ["Vous bavardez de choses ordinaires", "La conversation peut avoir permis de retrouver un lien habituel dans un endroit qui l’avait rendu plus solennel."],
      ["Vous n’arrivez qu’à la fin de l’heure des visites", "La brièveté du temps peut changer ce que vous choisissez réellement de dire."],
    ],
    [
      ["Le rêve dit-il quelque chose sur l’état de la personne visitée ?", "Il ne donne aucune information sur sa santé. Il peut remettre en mémoire ce que vous espériez pouvoir lui apporter ou lui demander."],
    ],
  ),

  "empty-hospital": articleFr(
    "Rêver d’un hôpital vide et entendre son propre écho",
    "Vous trouvez des lits préparés et des couloirs sans personne. Le vide peut vous donner du répit ou rendre la recherche d’aide plus urgente.",
    "Un hôpital vide peut représenter une aide dont le cadre est visible sans que vous sachiez quand quelqu’un sera disponible.",
    [
      "Le carton posé sur le comptoir annonce une permanence. Derrière la vitre, une tasse est encore tiède, mais personne ne revient. Vous avez le choix entre attendre quelques minutes et partir vérifier si une autre porte est ouverte.",
      "Si vous croisez des gens tout en ignorant encore par où passer, comparez avec [se perdre à l’hôpital](/dreams/lost-in-hospital).",
      "Le rêve peut faire sentir un décalage entre les signes d’une réponse prochaine et le manque de contact réel. Dans une scène paisible, il peut au contraire vous surprendre par le calme d’un endroit habituellement tendu.",
      "Vous pouvez avoir du mal à savoir combien de temps attendre sans décevoir quelqu’un qui vous a promis de revenir. La position près de la réception rend ce petit conflit perceptible.",
      "Le bureau éclairé et inoccupé concentre une promesse de présence. Sa lumière peut vous encourager à rester ou rendre l’absence plus nette.",
      "Une lecture liée à l’islam peut revenir à ce que vous choisissiez de faire dans l’attente. Continuer à guetter et chercher un autre lieu d’accueil occupent la patience de façons différentes.",
      "Dans une réflexion chrétienne, l’hôpital désert peut faire réfléchir à ce qu’une structure organisée apporte et à la place nécessaire d’une attention humaine.",
      "Retrouvez le signe le plus convaincant que quelqu’un allait revenir. Décidez ensuite si vous vous fiez encore à ce détail en racontant le rêve.",
    ],
    [
      ["Vous entendez un pas, mais le couloir se vide de nouveau", "L’attente peut prendre tout son poids lorsque vous croyez à plusieurs reprises que la rencontre va enfin avoir lieu."],
      ["Vous vous asseyez et vous vous sentez soulagé", "La vacance du lieu peut vous offrir une pause que vous ne vous accordiez pas tant qu’il y avait du mouvement."],
    ],
    [
      ["Un hôpital vide signifie-t-il forcément que je me sens abandonné ?", "L’absence du personnel peut vous avoir inquiet ou rendu l’endroit apaisant. La réaction que vous avez eue au bout de quelques instants importe davantage que le silence lui-même."],
    ],
  ),

  "hospital-emergency": articleFr(
    "Rêver des urgences quand plusieurs personnes attendent",
    "Une alarme, des appels de noms et une demande pressante se croisent. Situez votre rôle et le moment précis où tout vous semble urgent.",
    "Les urgences peuvent mettre en scène le décalage entre le temps dont vous pensez disposer et celui que les autres estiment nécessaire.",
    [
      "Vous vous levez chaque fois qu’un nom est prononcé. Le vôtre ne vient pas et la personne assise en face vous dit qu’elle est là depuis plus longtemps. L’ordre de passage peut occuper tout le rêve, même si vous ignorez ce qui vous a conduit dans la salle.",
      "S’il s’agit surtout de trouver le service vers lequel on vous envoie, [se perdre à l’hôpital](/dreams/lost-in-hospital) s’attache à la recherche du trajet.",
      "L’urgence ressentie et l’urgence reconnue par les autres ne se recouvrent pas toujours. Le rêve vous fait peut-être attendre quand vous voudriez décider, ou décider vite alors que vous ne disposez que de quelques informations.",
      "Souvenez-vous de la personne qui vous a permis de reprendre le fil. Une information qui vous donne une prochaine étape peut calmer davantage que l’assurance générale que tout suit son cours.",
      "Le nom appelé traverse le bruit et donne à quelqu’un un instant où il peut enfin bouger. Ce passage de l’attente à l’action peut rendre l’environnement lisible.",
      "Dans une réflexion inspirée par l’islam, le rythme pressé peut vous ramener à une priorité concrète. Quelle chose pouviez-vous faire utilement alors que vous ne maîtrisiez pas l’ordre des événements ?",
      "Une lecture chrétienne peut s’intéresser à la place laissée à quelqu’un de très inquiet pendant les déplacements rapides. Une attention brève peut compter quand tout vous semble en suspens.",
      "Notez ce qui devait arriver d’urgence dans votre compréhension du rêve et ce qu’on vous a effectivement répondu.",
    ],
    [
      ["Vous devez annoncer la situation en très peu de mots", "La contrainte peut souligner la difficulté de dire ce qui compte quand les autres attendent une information rapide."],
      ["On finit par vous indiquer à qui parler", "Le changement important peut être cette orientation claire et le soulagement de ne plus avoir à surveiller chaque signe."],
    ],
    [
      ["Pourquoi ressentais-je de l’urgence sans cause visible ?", "Le rythme, les appels et les déplacements peuvent suffire à produire cette impression. Cherchez le moment où vous avez commencé à penser que vous alliez manquer de temps."],
    ],
  ),

  "surgery-in-hospital": articleFr(
    "Rêver d’une opération à l’hôpital et attendre la suite",
    "Vous attendez une opération ou découvrez ce qui s’est passé après coup. La part d’information et de choix que vous aviez peut éclairer le rêve.",
    "L’opération en rêve peut évoquer un changement précis dont vous acceptez le principe tout en redoutant de ne pas pouvoir en suivre le déroulement.",
    [
      "La lumière du couloir s’arrête à la porte du bloc. Vous avez encore une question, mais tout le monde semble déjà prêt. Le rêve s’attarde peut-être sur ces quelques secondes où il vous importe de comprendre ce qu’on attend de vous avant de laisser les autres agir.",
      "Si vous retenez surtout les soins et votre rôle pendant le séjour, [être hospitalisé en rêve](/dreams/being-in-hospital) élargit cette lecture.",
      "Un changement souhaité d’un côté peut réduire sensiblement votre marge de décision de l’autre. Le rêve peut prendre ce moment pour matière, par exemple quand il vous faut autoriser une modification et ensuite attendre ce qu’elle rend possible.",
      "La question oubliée peut traduire un tout autre souci que la peur de l’opération. Vous vouliez peut-être simplement que quelqu’un ralentisse pour vous laisser décider à votre rythme.",
      "La porte battante sépare les préparatifs de ce que vous ne voyez plus. Ce seuil peut rendre perceptible la part d’inconnu comprise dans votre décision.",
      "Dans une réflexion liée à l’islam, la confiance accordée aux intervenants peut coexister avec le besoin de demander des explications. Retrouvez le moment où vous vous êtes senti entendu.",
      "Une lecture chrétienne peut s’attarder sur le retour d’une présence familière après le long temps d’attente. Le fait de pouvoir enfin parler à quelqu’un peut clore la scène.",
      "Distinguez dans votre récit ce que l’on vous a expliqué, ce que vous avez demandé et ce que vous avez imaginé dans l’intervalle.",
    ],
    [
      ["L’opération a eu lieu pendant une ellipse du rêve", "Vous pouvez vous intéresser à ce que vous découvrez de vous-même après le changement plutôt qu’au déroulement absent."],
      ["Vous attendez longtemps une réponse avant d’entrer", "Votre marge de décision peut compter davantage que l’événement précis que les autres préparent."],
    ],
    [
      ["Ce rêve révèle-t-il un besoin de soins ?", "Un rêve ne permet pas de déterminer des besoins de santé. Écoutez plutôt ce qu’il vous laisse comme interrogations sur l’attente, la confiance ou votre place dans les décisions."],
    ],
  ),

  "lost-in-hospital": articleFr(
    "Rêver de se perdre à l’hôpital en cherchant le bon service",
    "Les flèches se contredisent, l’ascenseur ne s’arrête pas ou le bureau d’accueil a fermé. Retrouvez le point où vous avez perdu votre orientation.",
    "Se perdre à l’hôpital en rêve peut rendre sensible la difficulté de se faire orienter lorsqu’une situation dépend de plusieurs personnes.",
    [
      "On vous indique le couloir bleu, mais les bandes au sol changent de couleur au milieu de la montée. Vous connaissez peut-être le nom du service sans savoir comment rejoindre l’étage. Cette différence entre ce que vous savez et l’information qui manque peut suffire à expliquer votre agitation.",
      "Si personne n’est là pour donner la moindre indication, le silence est au premier plan dans [le rêve d’un hôpital vide](/dreams/empty-hospital).",
      "Savoir à qui s’adresser peut demander un effort supplémentaire lorsque vous vous sentez déjà pressé. Retenez la première personne qui donne une indication utilisable, même si elle ne correspond pas à celle que vous alliez voir.",
      "L’accumulation de consignes peut vous désorienter davantage que l’absence de plan. Si les réponses étaient chacune plausibles, votre hésitation avait toutes les raisons de durer.",
      "La ligne peinte au sol offre un choix simple jusqu’à son interruption. Elle matérialise d’un seul trait l’aide que vous receviez et le moment où vous en avez eu besoin de nouveau.",
      "Dans une perspective liée à l’islam, chercher le bon conseil peut faire partie de votre patience. Le rêve peut retenir la qualité de l’indication plutôt que le nombre de personnes consultées.",
      "Une lecture chrétienne peut prêter attention à la personne qui refait avec vous le chemin jusqu’à un embranchement. Son geste peut répondre à un problème que les indications de loin ne résolvaient pas.",
      "Racontez l’itinéraire dans l’ordre, y compris le dernier pas où vous étiez encore sûr de votre direction.",
    ],
    [
      ["Vous revenez plusieurs fois devant le même ascenseur", "Le lieu familier peut devenir un repère, même si vous regrettez de ne pas encore connaître la suite."],
      ["Deux personnes vous indiquent des étages différents", "Vous aviez peut-être besoin de faire préciser la destination avant de choisir l’explication la plus convaincante."],
    ],
    [
      ["Que veut dire ne jamais arriver au service recherché ?", "Le trajet peut retenir toute l’attention parce que la difficulté d’obtenir une réponse vous marque davantage que l’arrivée que vous imaginiez."],
    ],
  ),

  "hospital-room": articleFr(
    "Rêver d’une chambre d’hôpital et observer qui peut y entrer",
    "Vous retenez la fenêtre, le rideau ou une porte laissée entrouverte. La chambre précise ce que vous vouliez partager ou garder pour vous.",
    "La chambre d’hôpital peut matérialiser le besoin d’un espace à soi au sein d’un lieu où des personnes entrent pour prendre soin de vous.",
    [
      "Entre vous et le second lit pend un rideau très mince. Vous ne voyez pas le visage du voisin, mais vous entendez tout ce qui se dit autour de lui. La scène peut donner une image très précise de la proximité et de l’intimité dont chacun dispose.",
      "Si tout se mesure surtout à ce que vous pouvez atteindre depuis votre place, [le lit d’hôpital en rêve](/dreams/hospital-bed) examine ce point de vue. Si quelqu’un vous apporte un [nouveau-né](/dreams/newborn-baby), relevez ce qui change lorsque la chambre accueille aussi cet enfant.",
      "Une chambre à soi peut vous rassurer jusqu’à ce que vous attendiez une voix derrière la porte. La différence entre l’isolement qu’on a souhaité et l’absence dont on se passerait apparaît parfois en quelques minutes dans le rêve.",
      "Rappelez-vous le rôle de celui qui entre sans prévenir. Vous aviez peut-être besoin de son intervention tout en espérant choisir le moment où il verrait votre état.",
      "La fenêtre peut rester le seul endroit par lequel le regard sort sans avoir à demander la permission. Ce petit lien avec l’extérieur peut suffire à changer l’atmosphère.",
      "Une réflexion nourrie par l’islam peut reconnaître la valeur de la discrétion autour d’une personne qui a momentanément moins de prise sur son espace.",
      "Une lecture chrétienne peut faire une place au visiteur qui reste sur le seuil et attend une invitation. Son hésitation peut marquer la reconnaissance de votre espace propre.",
      "Notez ce qui était ouvert ou fermé lorsque vous êtes arrivé, puis le changement que vous avez souhaité faire.",
    ],
    [
      ["Vous déplacez votre chaise près de la fenêtre", "Cette discrète initiative peut représenter l’espace de choix que vous retrouviez dans la pièce."],
      ["On ouvre le rideau au milieu d’une conversation", "Le besoin de préserver certains mots apparaît peut-être aussi important que le besoin d’être accompagné."],
    ],
    [
      ["Et si la chambre ressemble à celle d’un hôpital où j’ai séjourné ?", "Des détails très concrets peuvent venir de ce souvenir. L’écart entre la chambre réelle et celle du rêve peut donner une autre indication sur ce que la scène met en relief."],
    ],
  ),

  church: articleFr(
    "Rêver d’une église et remarquer ce qui vous fait entrer",
    "Vous passez devant une église, hésitez sur le parvis ou vous asseyez à l’intérieur. L’endroit où vous décidez de rester peut éclairer le rêve.",
    "L’église peut être un endroit où vous éprouvez la distance entre ce que le lieu représente pour d’autres et l’usage que vous lui trouvez.",
    [
      "Vous passez sous le porche pour échapper à une averse. Le bruit baisse aussitôt et vous vous asseyez au bout d’un banc, sans savoir si quelque chose va avoir lieu. Peut-être êtes-vous entré pour une raison pratique et resté par curiosité, ou simplement parce que vous aviez enfin un endroit où souffler.",
      "Si vous cherchiez précisément à faire une prière, [prier dans une église en rêve](/dreams/praying-in-church) examine ce geste en particulier.",
      "L’église d’un village où vous avez vécu peut vous ramener à une histoire locale, à des visages ou à un événement de famille. Une église inconnue peut vous faire éprouver pour la première fois la façon dont un lieu marqué par d’autres laisse aussi une place à vos questions.",
      "L’impression de devoir vous comporter d’une certaine façon peut revenir avant même que quelqu’un vous parle. Repérez qui semblait fixer les règles dans le rêve.",
      "Le parvis adoucit ou prolonge le passage de la rue à l’intérieur. On peut avoir envie de rester à cet endroit précis, où ni le départ ni l’entrée ne sont obligatoires.",
      "Dans une réflexion inspirée par l’islam, la présence dans un lieu de culte différent du vôtre peut ouvrir la question du respect accordé à des pratiques qui ont leur propre histoire.",
      "L’accueil tient parfois au mouvement d’une personne qui se décale pour que vous ayez une place sur le banc. Si la scène vous rappelle votre rapport à une communauté chrétienne, c’est peut-être ce geste précis qui mérite d’être retenu.",
      "Décrivez ce qui vous a fait franchir la porte et, si vous êtes resté, ce qui vous a retenu après le premier instant.",
    ],
    [
      ["Vous vous abritez sous le porche", "Le lieu peut d’abord avoir une fonction très concrète. Le calme ou l’étrangeté découverts ensuite méritent une attention distincte."],
      ["Quelqu’un vous propose de vous asseoir avec lui", "L’accueil prend un visage précis. Vous pouvez observer si cette place vous donne envie de rester ou modifie le silence que vous cherchiez."],
    ],
    [
      ["Que signifie cette église si je ne suis pas croyant ?", "Le bâtiment peut avoir une valeur familiale, culturelle ou très personnelle. Revenez à ce qui vous a attiré et à ce que vous avez réellement fait en entrant."],
    ],
  ),

  "praying-in-church": articleFr(
    "Rêver de prier dans une église et chercher ses mots",
    "Vous connaissez les paroles, inventez les vôtres ou restez silencieux. Ce qui rend ce moment intime peut donner du sens au rêve.",
    "Prier dans une église en rêve peut rendre perceptible le besoin de formuler doucement une chose que vous éprouvez sans toujours pouvoir la dire.",
    [
      "Vous avez l’intention de réciter une prière connue. Arrivé au deuxième mot, vous bifurquez vers une phrase beaucoup plus simple. Personne ne semble l’entendre et c’est peut-être ce qui vous autorise à aller jusqu’au bout.",
      "Si votre attention se portait davantage sur les gens qui parlaient ou chantaient avec vous, rapprochez la scène de [l’office religieux en rêve](/dreams/church-service).",
      "Vous rappelez-vous être venu pour demander quelque chose ou pour faire de la place à ce que vous ressentiez déjà ? L’une et l’autre intention peuvent coexister, mais une sensation différente peut rester quand vous quittez le banc.",
      "Une parole qu’il est difficile d’adresser à une personne peut venir plus librement dans une scène où personne ne vous demande de répondre sur-le-champ.",
      "L’espace creux autour de votre voix peut vous permettre de l’entendre autrement. Le rêve peut même conserver ce silence si vous n’avez pas fini par parler.",
      "Dans une réflexion liée à l’islam, la sincérité de ce que vous souhaitez dire peut servir de point de départ. Le rêve ne tranche aucune question de pratique à votre place.",
      "Dans la lettre aux Romains, le soupir trouve sa place lorsque les mots de la prière manquent. Dans votre rêve, souvenez-vous de ce que vous avez fait au moment où la phrase s’est interrompue.",
      "Notez la phrase dont vous vous souvenez. Si elle vous échappe, le sujet que vous aviez envie d’aborder suffit.",
    ],
    [
      ["Vous priez à voix basse pendant que l’église se vide", "Cette solitude peut vous donner le temps de trouver une formulation qui vous appartient davantage."],
      ["Les mots connus s’arrêtent et vous restez un moment", "Le silence peut vous laisser faire l’expérience de ce que la prière vous permettait de porter."],
    ],
    [
      ["Est-ce que ce que j’ai demandé va se réaliser ?", "Le rêve ne permet pas de le savoir. La façon dont vous avez formulé votre demande peut toutefois préciser l’espoir ou la préoccupation que vous portiez."],
    ],
  ),

  "empty-church": articleFr(
    "Rêver d’une église vide et choisir une place dans le silence",
    "Les bancs sont libres et la porte ouverte. Ce que vous faites sans assemblée autour de vous éclaire l’impression laissée par l’église vide.",
    "Une église vide peut faire éprouver le repos qu’offre un silence disponible ou le manque d’une voix avec laquelle le partager.",
    [
      "Vous entrez un peu après l’heure dont vous vous souvenez. Une rangée de chaises est à peine déplacée, mais la salle est vide. Vous pourriez ressortir immédiatement. Pourtant, vous asseoir vous semble tout à coup possible.",
      "Lorsque les signes d’une longue absence sont plus marquants que le silence, comparez avec [l’église abandonnée en rêve](/dreams/abandoned-church).",
      "Le même banc libre peut vous laisser choisir votre place ou vous rappeler que personne ne vous attend. Ce qui arrive après avoir posé votre manteau suffit parfois à savoir de quel silence il s’agit.",
      "Vérifiez si vous guettiez encore ceux qui auraient pu venir. Un lieu momentanément vide n’a pas le même poids qu’un endroit où vous avez cessé d’attendre qui que ce soit.",
      "Une rangée de places inoccupées trace le contour d’une assemblée possible. Votre décision de prendre une place ne dépend alors que du temps que vous souhaitez passer ici.",
      "Dans une réflexion liée à l’islam, un espace où nul ne vous regarde peut vous ramener au caractère personnel d’un moment de recueillement.",
      "L’église vide peut rappeler une prière faite à l’écart, dans le silence, sans que personne ait à en être témoin. Sur quelle chaise avez-vous eu envie de vous arrêter ?",
      "Décrivez le premier son que vous avez reconnu après votre entrée. Il peut vous aider à restituer votre sensation du lieu.",
    ],
    [
      ["Vous allumez une petite lampe et restez assis", "L’espace cesse peut-être d’être vide pour vous dès que vous y faites un geste qui a du sens."],
      ["Vous vous attendez à trouver des gens qui viennent de partir", "Une rencontre manquée peut peser davantage que la solitude proprement dite."],
    ],
    [
      ["Le vide de l’église veut-il dire que j’ai perdu la foi ?", "Le silence ne suffit pas à conclure quoi que ce soit sur vos convictions. Comparez la liberté et le manque ressentis dans la scène."],
    ],
  ),

  "old-church": articleFr(
    "Rêver d’une vieille église et lire les traces du temps",
    "Les marches sont polies, des noms restent gravés ou le mobilier a été remplacé. Regardez ce que l’âge du lieu portait dans votre rêve.",
    "Une vieille église peut faire circuler le regard entre votre propre histoire et les traces de personnes passées au même endroit bien avant vous.",
    [
      "La marche sous votre pied est creusée au milieu. Vous avancez tantôt en regardant les pierres, tantôt en cherchant quelqu’un qui pourrait vous raconter pourquoi telle porte a été murée. Votre curiosité peut tenir autant à l’usage quotidien du lieu qu’à son ancienneté.",
      "Si le temps a surtout laissé des signes de désaffection, [l’église abandonnée en rêve](/dreams/abandoned-church) aide à préciser cette impression.",
      "Un lieu ancien peut porter plusieurs histoires sans que la vôtre soit facile à isoler. Le rêve peut vous rappeler une transmission familière que vous n’avez jamais pris le temps de questionner.",
      "Voyez si l’âge vous rassurait tandis que le reste changeait autour de vous, ou si vous ressentiez le poids d’avoir à conserver quelque chose dont vous saviez peu.",
      "La marche polie ressemble à une archive de gestes ordinaires. Une multitude de passages en apparence insignifiants a laissé une marque que vous pouvez éprouver sous votre pied.",
      "Une réflexion inspirée par l’islam peut s’attarder sur le respect que vous accordiez au travail des gens qui ont préparé et entretenu le lieu.",
      "Dans une lecture chrétienne, les objets qu’on a réparés racontent parfois une transmission plus vivante que les choses demeurées exactement en place.",
      "Écrivez ce qui semblait le plus ancien dans le bâtiment et qui paraissait pourtant servir encore.",
    ],
    [
      ["On a ajouté des chaises neuves au milieu des pierres usées", "Votre attention peut aller vers la manière dont les usages actuels trouvent leur place à côté de traces plus anciennes."],
      ["Vous reconnaissez un prénom gravé sans connaître la personne", "Un petit détail familier peut vous relier momentanément à une histoire qui vous dépasse."],
    ],
    [
      ["Quelle différence avec le rêve d’église abandonnée ?", "L’âge se lit dans les traces de ce qui a duré. L’abandon se manifeste davantage par l’absence des gestes qui faisaient vivre l’endroit."],
    ],
  ),

  "church-wedding": articleFr(
    "Rêver d’un mariage à l’église et trouver sa place parmi les témoins",
    "Vous attendez devant l’autel, accompagnez un proche ou cherchez votre siège. Les personnes dont vous croisez le regard donnent du contexte.",
    "Un mariage à l’église en rêve peut faire sentir la différence entre vivre un engagement et le formuler en présence de ceux qui le reconnaissent.",
    [
      "Les portes s’ouvrent et tout le monde se retourne à la fois. Depuis le premier banc, vous voyez peut-être le visage de la personne qui avance. Depuis l’allée, vous sentez plutôt le poids de tous les regards. Revoyez la place exacte depuis laquelle vous avez vécu cet instant.",
      "Si vous êtes avant tout frappé par la parole partagée et la manière dont le groupe y prend part, [l’office religieux en rêve](/dreams/church-service) permet de prolonger cette observation.",
      "La cérémonie peut donner une forme publique à une décision privée. Le rêve peut alors vous amener à vous demander à qui vous avez besoin d’en parler et quel soutien vous attendez réellement une fois la salle vidée.",
      "Le regard d’un proche au moment d’un engagement peut compter plus que celui de toute l’assemblée. Retrouvez ce que vous cherchiez sur ce visage, un accord, de la fierté ou le signe discret que vous étiez libre de parler.",
      "L’allée matérialise un chemin qu’on parcourt devant les autres. Le fait de pouvoir avancer à votre cadence peut changer ce que cet engagement représente pour vous.",
      "Dans une réflexion liée à l’islam, lorsqu’un mariage prend place dans un édifice qui vous est peu familier, vous pouvez garder votre attention sur la parole donnée et la façon dont elle est acceptée.",
      "Une lecture chrétienne peut reconnaître la place des témoins pendant la cérémonie et au-delà. Le rêve vous laisse voir de qui vous apprécieriez encore l’attention après ce rassemblement.",
      "Notez quelles personnes regardaient les mariés et à qui vous aviez vous-même envie de parler quand la cérémonie prendrait fin.",
    ],
    [
      ["Vous retrouvez votre place seulement au dernier moment", "Le rêve peut mettre l’accent sur votre envie de participer alors que votre rôle dans l’événement restait incertain."],
      ["Vous vous arrêtez au milieu de l’allée et quelqu’un vous attend", "La patience de cette personne peut éclairer le besoin d’avancer à un rythme que vous reconnaissez."],
    ],
    [
      ["Ce mariage à l’église annonce-t-il mon propre mariage ?", "La scène ne donne aucune date ni certitude. Elle peut aider à nommer ce que vous ressentez devant une parole qui engage et que d’autres entendent."],
    ],
  ),

  "church-bells": articleFr(
    "Rêver de cloches d’église et écouter ce qu’elles interrompent",
    "Les cloches rythment votre marche, couvrent les voix ou vous font lever la tête. La manière dont leur son modifie la scène compte.",
    "Les cloches d’église peuvent mettre en scène le moment où un rythme partagé interrompt votre propre occupation et change votre attention.",
    [
      "Vous êtes en train de dire quelque chose et, au milieu de la phrase, les cloches rendent vos derniers mots inaudibles. La personne en face attend. Le rêve tient parfois au bref accord qui se crée entre vous pendant que la conversation est suspendue.",
      "Si le son vous attirait vers un rassemblement que vous vouliez rejoindre, [l’office à l’église en rêve](/dreams/church-service) développe cette idée d’un rythme commun.",
      "Un son familier peut vous rappeler une heure, un village ou l’attente d’une personne. Si la première chose que vous avez cherchée était un endroit plus calme, le volume et l’interruption peuvent primer sur l’histoire du son.",
      "Quand un bruit appelle tout le monde à regarder en même temps, on peut apprécier la pause ou regretter d’avoir perdu le fil de sa propre pensée.",
      "La sonnerie traverse plusieurs pièces ou rues à la fois. Elle les relie momentanément sans dire à chacun ce qu’il doit en faire.",
      "Dans une réflexion liée à l’islam, le son venant d’un autre lieu de culte peut être entendu comme un rythme de voisinage. La réaction des personnes autour de vous peut rendre cette coexistence sensible.",
      "Une lecture chrétienne peut s’attarder sur la pause que la sonnerie a introduite dans une tâche. Ce qui attendra la fin des cloches peut avoir sa place autant que ce qu’elles rappellent.",
      "Décrivez ce que vous faisiez au premier coup et ce que vous avez repris, ou choisi de laisser, après le dernier.",
    ],
    [
      ["Les cloches se font entendre sans que l’église soit visible", "Le son peut donner une direction à votre attention, même si vous ne partez pas chercher sa source."],
      ["La sonnerie s’interrompt au milieu d’un rythme régulier", "Le silence soudain peut être le détail qui vous fait mesurer l’habitude que vous aviez déjà prise."],
    ],
    [
      ["Les cloches annoncent-elles une nouvelle précise ?", "Le rêve ne permet pas de prévoir une annonce. Votre mémoire du son et l’événement auquel vous vous attendiez dans la scène peuvent en revanche l’éclairer."],
    ],
  ),

  "burning-church": articleFr(
    "Rêver d’une église en feu et regarder ce qu’on emporte",
    "Vous voyez des flammes, des personnes sortir ou des objets que l’on met à l’abri. Le rêve peut insister sur ce que chacun pense pouvoir sauver.",
    "Une église en feu peut mettre en scène l’écart entre l’attachement à un lieu partagé et les choix concrets qui vous importent lorsqu’il est menacé.",
    [
      "Vous voyez des gens sortir par une porte latérale. L’un a emporté un livre, l’autre est resté les mains vides et appelle quelqu’un de l’autre côté de la rue. Le rêve peut être construit autour de cette divergence de réactions, même si la hauteur des flammes reste très présente au réveil.",
      "Si vous contemplez surtout un lieu déserté depuis longtemps, [l’église abandonnée en rêve](/dreams/abandoned-church) s’attache à une autre manière de perdre un usage commun.",
      "Si vous connaissez bien le bâtiment, la scène peut ramener des souvenirs directement attachés à ses objets ou à son emplacement. Dans un lieu inconnu, vous pouvez chercher ce qui vous a fait vous sentir concerné malgré votre arrivée tardive.",
      "L’urgence rend visibles des priorités qu’il serait difficile de classer à froid. Rappelez-vous le geste vers lequel vous êtes parti spontanément.",
      "Un objet sorti du lieu peut prendre un autre sens sur le trottoir. Le fait de l’avoir emporté montre ce que vous teniez à rendre encore disponible après la scène.",
      "Une réflexion liée à l’islam peut s’attarder sur le soin accordé aux personnes et au lieu qu’elles respectent. Une image éprouvante ne permet pas de connaître un jugement divin.",
      "Dans une lecture chrétienne, le rassemblement qui se forme dehors peut avoir une importance propre. La présence des uns auprès des autres continue à compter alors que l’édifice change.",
      "Notez ce que vous avez fait avant de regarder les dégâts et ce que vous aviez besoin de revoir intact.",
    ],
    [
      ["Vous aidez à compter les personnes sorties", "Ce comptage peut donner un point très concret à la responsabilité que vous ressentiez."],
      ["Vous regardez le bâtiment depuis la place d’en face", "La distance peut rendre plus net le sentiment de perdre un repère sans encore savoir comment lui donner une suite."],
    ],
    [
      ["Dois-je prendre ce rêve pour un avertissement ?", "Un rêve ne permet pas de prévoir un incendie. Les liens que vous avez avec un lieu ou avec les personnes présentes peuvent éclairer la force de la scène."],
    ],
  ),

  "church-service": articleFr(
    "Rêver d’assister à un office dans une église",
    "Vous écoutez les lectures, chantez avec les autres ou hésitez sur le prochain geste. Votre place dans le déroulement donne le ton du rêve.",
    "L’office en rêve peut faire éprouver ce qui vous relie à un groupe lorsque les corps, les voix et les silences suivent un déroulement commun.",
    [
      "Tout le monde se lève et vous restez assis quelques secondes. Vous avez peut-être oublié la suite ou décidé de continuer à écouter. La réaction de votre voisin peut transformer cette hésitation en petite gêne ou en occasion de mieux comprendre ce qui se passe.",
      "Si une parole personnelle prenait toute la place au milieu du rituel, comparez avec [prier dans une église en rêve](/dreams/praying-in-church).",
      "Reconnaître un chant avant les premiers mots peut vous donner l’impression d’être revenu chez vous, alors que ne pas comprendre les gestes crée parfois une distance dans un endroit pourtant accueillant.",
      "Suivre le groupe peut être agréable et soulager la nécessité de décider à chaque minute. Vous vous souvenez peut-être aussi d’un moment où vous vouliez garder une façon différente de participer.",
      "Le rythme du lever puis du retour sur le banc découpe la scène en passages très nets. Une hésitation de quelques secondes suffit à faire sentir votre place dans ce rythme.",
      "Dans une réflexion liée à l’islam, la présence à une cérémonie dans un autre cadre peut évoquer l’écoute attentive de ce que les participants vivent à leur manière.",
      "Une lecture chrétienne peut prêter attention au geste d’aide très ordinaire. Montrer la bonne page ou déplacer un sac peut vous faire passer de simple présence à personne accueillie.",
      "Rappelez-vous une parole que vous avez entendue et un geste que vous n’avez pas compris tout de suite. Les deux peuvent faire partie du même souvenir.",
    ],
    [
      ["Vous trouvez la page du chant pendant le dernier couplet", "Rejoindre le groupe un instant peut avoir suffi à modifier le sentiment que vous aviez de votre place."],
      ["Vous restez silencieux au milieu des réponses dites ensemble", "Votre silence peut tenir à la façon dont vous écoutez ou au désir de prendre encore un moment pour réfléchir."],
    ],
    [
      ["Quel sens si l’office ne correspondait à aucun service que je connais ?", "Le rêve peut associer des gestes et des sons provenant de souvenirs différents. L’effet de leur rythme sur vous reste un point de départ solide."],
    ],
  ),

  "abandoned-church": articleFr(
    "Rêver d’une église abandonnée qu’on pourrait encore traverser",
    "Le chemin s’efface, des plantes gagnent le seuil et les bancs ont disparu. Ce qui permet encore d’entrer donne souvent sa texture au rêve.",
    "L’église abandonnée peut rendre visible le temps écoulé depuis qu’un lieu ou une habitude a cessé de réunir régulièrement les mêmes personnes.",
    [
      "Vous vous glissez sous une planche et l’ancien passage mène à un espace où le ciel est visible par endroits. On devine la disposition d’autrefois. Votre regard va peut-être d’abord vers ce qui pourrait encore servir ou vers un détail intact que personne ne semble protéger.",
      "Pour une église qui a vieilli tout en gardant des signes d’usage, voyez plutôt la scène de [la vieille église en rêve](/dreams/old-church).",
      "Le rêve peut vous ramener à la fin progressive d’un rassemblement que vous pensiez devoir continuer. Le départ des personnes a parfois peu de visibilité sur le moment, alors que des traces apparaissent lorsque l’on revient des années plus tard.",
      "Vous pouvez vouloir faire revenir quelqu’un dans ce lieu, ou éprouver un intérêt nouveau pour ce que l’absence a permis de pousser et de changer. Ce mouvement du regard donne une indication sur votre rapport à la fin.",
      "La végétation au seuil révèle que le temps du lieu continue. Ce détail peut laisser coexister la mémoire de l’édifice et tout ce qui l’occupe depuis.",
      "Dans une réflexion liée à l’islam, le temps écoulé peut vous rapprocher de ceux qui ont construit et entretenu un lieu que vous ne connaissez plus que par traces.",
      "Une lecture chrétienne peut se demander dans quels gestes l’histoire du lieu s’est déplacée lorsque les personnes ont cessé de s’y retrouver.",
      "Écrivez une chose disparue et une chose nouvelle que vous avez remarquée en franchissant le seuil.",
    ],
    [
      ["De l’herbe pousse entre les anciens bancs", "L’attention peut se déplacer de ce qui ne se tient plus ici vers le temps qui a continué à passer sur place."],
      ["Vous reconnaissez une peinture sous la poussière", "Une trace précise peut garder sa force longtemps après la disparition de l’usage qui l’entourait."],
    ],
    [
      ["Ce rêve traduit-il toujours de la tristesse ?", "La curiosité, la tendresse ou la peur de bouger un objet peuvent être tout aussi présentes. Le souvenir le plus net peut venir de ce qui a continué à changer."],
    ],
  ),

  cemetery: articleFr(
    "Rêver d’un cimetière et suivre les noms le long d’une allée",
    "Vous cherchez une tombe, lisez des noms inconnus ou vous asseyez dans le calme. L’attention que vous portez au lieu éclaire le rêve.",
    "Un cimetière en rêve peut donner une place à la mémoire et au passage du temps, parfois à travers la recherche d’un nom ou d’un chemin précis.",
    [
      "Vous passez devant plusieurs pierres en pensant reconnaître une date. Le nom n’est pas le bon et pourtant vous ralentissez. Cette façon de regarder un souvenir qui n’est pas tout à fait le vôtre peut rendre le cimetière étonnamment proche.",
      "Si vous étiez surtout retenu par un bâtiment désert et les marques de ses anciens usages, [l’église abandonnée en rêve](/dreams/abandoned-church) propose une autre piste sur les traces du temps.",
      "Chercher une tombe connue peut rappeler un lien avec une personne en particulier. S’arrêter devant plusieurs noms inconnus peut plutôt marquer la curiosité ou l’émotion d’imaginer des vies dont vous n’avez vu qu’une trace.",
      "L’allée peut vous permettre de prendre votre temps, ou vous faire sentir que d’autres avancent plus vite que vous. Cette différence de rythme mérite de garder sa place dans le récit.",
      "Une date gravée tient ensemble un temps très long et un morceau de pierre immédiatement lisible. Vous pouvez être touché par ce contraste avant d’en trouver une explication.",
      "Dans une réflexion liée à l’islam, le passage au cimetière peut rappeler la brièveté de la vie et le souvenir que les vivants gardent des morts. Le rêve peut rendre cette pensée plus ou moins proche selon le geste que vous y faites.",
      "Une lecture chrétienne peut prêter attention à une présence qui vous accompagne dans l’allée. Le temps partagé pour se souvenir peut compter même si vous cherchiez deux tombes différentes.",
      "Notez si vous cherchiez un nom précis et la raison pour laquelle vous vous êtes arrêté ailleurs, si vous vous souvenez de cet écart.",
    ],
    [
      ["Vous laissez des fleurs sur une tombe connue", "Le geste peut vous rendre sensible à une relation dont vous prenez encore soin par la mémoire."],
      ["Vous traversez l’allée en appréciant le calme", "Le peu de bruit et la possibilité de ralentir peuvent vous toucher indépendamment de la personne ou du nom que vous cherchiez."],
    ],
    [
      ["Un cimetière en rêve annonce-t-il un décès ?", "Le rêve ne permet pas d’annoncer un décès. Les souvenirs, le rapport au temps et les personnes présentes dans le lieu peuvent expliquer la force de l’image."],
    ],
  ),
};
