import { article } from "../../dreams/reviewed-content/article";
import type { EntryL10nOverride } from "./types";

function frenchArticle(...args: Parameters<typeof article>) {
  return { ...article(...args), updatedAt: "2026-12-12" };
}

export const ENTRY_OVERRIDES_FR_BATCH_08: Record<string, EntryL10nOverride> = {
  "walking-through-cemetery": frenchArticle(
    "Rêver de marcher dans un cimetière",
    "Une allée droite, un détour ou une promenade sans destination. Votre allure et vos arrêts donnent du sens à la traversée du cimetière.",
    "Marcher dans un cimetière peut donner du temps au souvenir tout en gardant la possibilité de poursuivre sa route.",
    [
      "Le gravier crisse à chacun de vos pas. Vous aviez prévu de traverser d’un bout à l’autre et vous vous surprenez à ralentir devant certaines dates. Reprenez le moment où votre promenade change d’allure.",
      "Si vous aviez une tombe précise à trouver, [la visite à une sépulture](/dreams/visiting-a-grave) éclaire ce que vous attendiez de la rencontre. Si vous avanciez derrière un groupe réuni pour quelqu’un, le rêve d’[enterrement](/dreams/funeral) revient sur ce rituel partagé.",
      "On peut traverser un lieu de mémoire tranquillement ou sentir que chaque intersection demande une décision. Votre trajet permet de distinguer le plaisir de marcher avec vos souvenirs et le souci de retrouver une direction.",
      "Si votre compagnon continuait de marcher tandis que vous vous arrêtiez, le rêve peut faire sentir la différence de rythme entre deux personnes confrontées au même passé.",
      "Les allées ménagent des espaces entre les noms. La pause au milieu du trajet peut faire apparaître une possibilité de passer d’un souvenir à l’autre sans tout traiter d’un seul coup.",
      "Dans une lecture musulmane, une marche parmi les sépultures peut faire réfléchir au temps disponible et à la manière de l’employer. Le ton paisible ou inquiet de vos pas garde son importance.",
      "Une sensibilité biblique peut reconnaître une méditation sur le passage des générations. Repérez le lien que vous faisiez entre les noms vus et les personnes encore à vos côtés.",
      "Redessinez deux bifurcations de votre promenade et indiquez ce qui vous a donné envie de les prendre.",
    ],
    [
      ["Rebrousser chemin vers une inscription", "Un détail aperçu à la première traversée revient demander un peu d’attention."],
      ["Partager l’allée avec des visiteurs silencieux", "Le silence commun peut rendre possible une proximité qui laisse à chacun son rythme."],
      ["Ressortir par une petite grille", "Retrouver la rue peut donner du relief au changement de rythme entre le souvenir et la journée ordinaire."],
    ],
    [
      ["Pourquoi marcher si je ne reconnaissais aucun nom ?", "Votre parcours suffit à donner une direction au rêve. Reprenez l’endroit où vous avez ralenti et la raison éventuelle de cet arrêt."],
    ],
  ),

  graveyard: frenchArticle(
    "Rêver d’un cimetière de village : lire les noms",
    "Derrière une église ou au milieu d’un village, un cimetière en rêve raconte parfois l’histoire des inconnus que vous imaginiez.",
    "L’ensemble des tombes peut ramener l’attention vers les vies qui ont façonné un lieu et dont il reste quelques signes.",
    [
      "Le rêve vous laisse devant une série de pierres portant le même nom de famille. Vous vous mettez à imaginer qui a vécu au village avant vous. L’impression de lire un morceau d’histoire peut occuper le premier plan alors qu’aucune personne précise ne vous manque.",
      "Lorsque les inscriptions presque effacées et le passage du temps vous frappent, la page sur [l’ancien cimetière](/dreams/old-cemetery) prolonge ce thème.",
      "Regardez l’organisation du lieu. Des tombes rassemblées autour du même bâtiment peuvent évoquer un groupe et les habitudes d’un quartier. Des pierres dispersées laissent davantage travailler l’impression de solitude ou d’oubli.",
      "Il arrive qu’un changement de maison ou l’arrivée dans une famille donne envie de savoir ce qui existait avant vous. Le rêve peut vous offrir quelques dates et vous laisser compléter l’histoire par vos propres questions.",
      "Le cimetière garde publiquement des traces de vies qui vous restent privées. Vous pouvez vous demander quelles histoires vous intéressaient, et pourquoi il vous importait qu’elles continuent d’avoir un nom.",
      "Une lecture musulmane peut privilégier le respect avec lequel vous abordiez les sépultures, même inconnues. Ce soin porte sur votre geste à vous dans la scène.",
      "Pour une lecture biblique, ces noms réunis peuvent donner une dimension concrète à la mémoire des générations, y compris de personnes dont vous n’avez gardé aucun récit détaillé.",
      "Inscrivez l’endroit où se trouvait le cimetière par rapport aux maisons, puis racontez la vie que vous avez imaginée en lisant un nom.",
    ],
    [
      ["Repérer le nom d’une même famille sur plusieurs pierres", "Vous faites un lien entre des vies dont les dates ne racontent qu’un fragment."],
      ["Voir une petite tombe entretenue parmi des pierres oubliées", "Le contraste peut vous faire penser à la façon dont quelqu’un continue de prendre soin d’un récit précis."],
    ],
    [
      ["Faut-il connaître les morts pour que ce rêve me concerne ?", "L’image peut vous concerner par le lieu et les relations que vous lui prêtez. L’intérêt que vous manifestez envers des inconnus mérite lui aussi d’être observé."],
    ],
  ),

  "visiting-a-grave": frenchArticle(
    "Rêver de se recueillir devant une tombe",
    "Vous venez parler à un proche, réparer un souvenir ou simplement rester là. Le motif de la visite donne un fil au rêve.",
    "Visiter une tombe en rêve peut faire revenir une façon personnelle d’entretenir un lien ou de donner du temps à un adieu.",
    [
      "Vous avez fait le trajet sans hésiter. Devant la pierre, vous découvrez pourtant que vous aviez préparé des mots pour quelqu’un qui, dans le rêve, ne vous demande rien. Le temps que vous passez ensuite à rester là peut correspondre à ce que vous étiez venu chercher.",
      "Lorsque tout tenait à ce que vous aviez apporté, le rêve de [fleurs posées sur une tombe](/dreams/flowers-on-a-grave) s’attache à cette manière de faire un geste. Si [votre proche décédé vous répondait](/dreams/dead-relative), c’est la rencontre elle-même qui prend une autre place.",
      "Précisez ce qui vous conduisait à la sépulture. Vous aviez peut-être envie de transmettre une nouvelle, de reprendre un rituel familier ou de vous asseoir là où personne ne vous pressait de répondre.",
      "Les paroles prévues et celles qui vous viennent sur place peuvent différer. Cela peut mettre en lumière la part du souvenir qui reste vivante et s’ajuste à votre vie présente.",
      "Un petit banc placé près de la tombe rend visible le temps que l’on s’autorise à passer en sa compagnie. Cette présence simple peut être l’image centrale du rêve.",
      "Dans une sensibilité musulmane, le recueillement peut faire une place à la dignité du défunt et, selon vos convictions, à la prière. Le rêve ne peut établir ce que cette personne attend de vous.",
      "Dans une perspective biblique, le geste de venir peut exprimer une fidélité dont vous mesurez le sens pour vous-même. Le silence peut y tenir la même place que les paroles.",
      "Écrivez la phrase que vous aviez prévue, puis le premier détail réel du rêve qui l’a fait changer.",
    ],
    [
      ["Nettoyer doucement la pierre avant de parler", "Le soin matériel vous offre un moyen de commencer la visite et de vous y installer."],
      ["Venir avec quelqu’un qui reste à l’écart", "Sa présence peut vous soutenir tout en vous laissant le temps personnel que vous cherchiez."],
      ["Repartir après quelques secondes", "Une visite brève peut avoir la densité d’un geste décidé, surtout si vous avez senti qu’elle suffisait."],
    ],
    [
      ["Pourquoi est-ce moi qui parle tout le temps dans ce rêve ?", "La scène peut faire de la place à des mots que vous portez encore. Elle reste compréhensible même lorsque le silence face à vous ne se rompt pas."],
    ],
  ),

  "open-grave": frenchArticle(
    "Rêver d’une tombe ouverte et hésiter au bord",
    "Une fosse ouverte, un chantier interrompu ou une pierre déplacée. Repérez à quel moment vous choisissez de regarder ou de passer.",
    "La tombe ouverte peut mettre au premier plan ce qu’une situation laisse exposé alors que vous pensiez la voir close.",
    [
      "La plaque est posée dans l’herbe, à côté de l’ouverture. Une personne continue à vous parler depuis l’autre côté, et vous devez décider où poser les pieds. Le trouble peut venir de l’ouverture elle-même ou de la normalité avec laquelle les autres s’en accommodent.",
      "Si vous lisiez votre nom sur la pierre, le rêve de [voir sa propre tombe](/dreams/seeing-your-own-grave) s’attache à cette découverte particulière.",
      "Distinguez une tombe en préparation et une sépulture que le rêve présente comme rouverte. Une scène de travail peut susciter la curiosité sur les gestes inachevés. Une pierre que l’on vient de bouger peut raviver l’impression qu’un sujet ancien demande encore de la délicatesse.",
      "Quand une affaire que vous pensiez réglée réapparaît, l’attention peut se partager entre ce qui revient et la façon dont les personnes autour de vous en parlent. La scène donne une place visible à ce malaise.",
      "Le bord indique la distance où vous pouvez encore décider de vous approcher. Regardez si quelqu’un la respecte avec vous.",
      "Une sensibilité musulmane peut éclairer l’attention portée au respect du lieu et au seuil de votre regard. Les circonstances rêvées ne donnent pas de renseignement sur les morts.",
      "Pour un lecteur de la Bible, la pierre déplacée peut évoquer la surprise devant une issue que l’on croyait définitive. L’inconfort ou la curiosité ressentis dans votre scène permettent d’apprécier ce rapprochement.",
      "Notez séparément ce que vous avez effectivement vu et ce que vous pensiez trouver au fond.",
    ],
    [
      ["Contourner une fosse qui coupe le passage", "Le trajet se réorganise autour de la chose laissée ouverte et de la distance que vous désirez garder."],
      ["Veiller à ce qu’un enfant ne s’en approche pas", "Votre vigilance peut venir du soin apporté à quelqu’un qui ignore ce qui se trouve là."],
    ],
    [
      ["Une tombe ouverte rend-elle le rêve plus grave ?", "L’ouverture change ce qui est visible et la position que vous devez prendre. Le sentiment que cela vous laisse vaut mieux qu’une échelle de gravité."],
    ],
  ),

  "old-cemetery": frenchArticle(
    "Rêver d’un ancien cimetière et déchiffrer les dates",
    "De la mousse, des pierres de travers et des inscriptions difficiles à lire. Explorez ce que l’âge du lieu change dans le rêve.",
    "Un ancien cimetière peut faire sentir la distance entre les traces qui restent d’une époque et ce que vous pouvez encore en comprendre.",
    [
      "Vous retirez une feuille humide et la gravure apparaît à moitié. Un chiffre se distingue, puis vous ne savez plus dans quel sens lire le nom. Le plaisir de déchiffrer peut aller de pair avec le sentiment que la plupart de ces histoires vous échapperont.",
      "Dans [un cimetière de village](/dreams/graveyard), des noms répétés sur plusieurs pierres peuvent vous faire imaginer l’histoire d’une famille plutôt que celle d’une époque.",
      "Repérez à qui vous attribuiez l’abandon ou l’entretien de l’endroit. Un vieux lieu entretenu par une seule personne peut avoir une tonalité plus intime qu’un site où les noms se confondent tous.",
      "Vieillir dans un lieu ou revenir après longtemps permet parfois de voir des changements que les gens du quartier remarquent moins. Le rêve peut faire sentir votre rôle de lecteur tardif de leur histoire.",
      "Une inscription effacée peut laisser le souvenir d’un soin, même lorsque le détail du nom a disparu. Le matériau garde une autre forme de trace que les mots lisibles.",
      "Une lecture musulmane peut inviter au respect de ce qui demeure lorsque le nom d’une personne vous est inaccessible. Voyez comment vos gestes cherchent à rester doux avec le lieu.",
      "Quand la gravure disparaît, quelqu’un doit prononcer le nom pour qu’il soit encore connu. Vous pouvez rapprocher ce détail des listes de noms que les textes bibliques transmettent, parfois sans autre récit.",
      "Indiquez le détail que vous auriez voulu copier avant de quitter le cimetière. Laissez aussi dans votre description ce que vous n’avez jamais réussi à lire.",
    ],
    [
      ["Retrouver un ancien plan dans une cabane", "Votre curiosité gagne un appui, même si certaines correspondances restent difficiles à faire."],
      ["Rester devant une pierre soulevée par des racines", "La vie du lieu continue autour de la trace, jusque dans le déplacement que vous regardez."],
    ],
    [
      ["Le décor ancien indique-t-il que le rêve parle de mon enfance ?", "Il peut vous y ramener si des lieux ou des personnes vous sont familiers. Il peut aussi faire sentir le temps de vies que vous n’avez jamais connues."],
    ],
  ),

  "cemetery-at-night": frenchArticle(
    "Rêver d’un cimetière de nuit et avancer dans la pénombre",
    "Une grille qui grince, une lampe trop faible ou une sortie repérée à temps. Retrouvez ce que la nuit changeait dans votre trajet.",
    "La nuit réduit les repères dans le cimetière et met en relief la façon dont vous avancez lorsque vous voyez mal autour de vous.",
    [
      "Vous vous servez de la lumière d’un téléphone pour lire les pancartes. Elle révèle la première lettre d’un nom et du gravier tout autour, le reste demeure noir. Votre souvenir peut alors porter sur ce petit champ de certitude au milieu du lieu inconnu.",
      "Pour une traversée où les distances et les détours comptaient davantage que l’obscurité, reprenez [la marche à travers le cimetière](/dreams/walking-through-cemetery).",
      "Interrogez le motif de votre présence à cette heure. Vous aviez pu choisir le calme et l’absence de visiteurs. Si vous vous êtes retrouvé là trop tard, le souci de retrouver la sortie donne une autre trajectoire au récit.",
      "Avec moins d’informations visuelles, un bruit prend facilement toute la place. Repérer sa source ou admettre que vous ne l’aviez jamais trouvée aide à comprendre comment l’inquiétude a pris de l’ampleur.",
      "Une petite lumière tenue à la main laisse la possibilité de choisir le prochain pas. Le rêve peut s’organiser autour de ce progrès limité et suffisant à cet instant.",
      "Si vous abordez ce rêve depuis une sensibilité musulmane, l’inquiétude nocturne peut inviter à chercher le calme et le sentiment d’être accompagné, sans attribuer une présence invisible aux sons du rêve.",
      "Une lecture biblique peut être sensible à l’image d’une lampe proche de vos pas. Elle permet de relire la scène à partir de ce que vous pouviez effectivement éclairer.",
      "Reconstituez le premier son entendu, le dernier objet visible et la direction vers laquelle vous vous tourniez.",
    ],
    [
      ["Entrer pour rester seul quelques minutes", "La nuit peut offrir une tranquillité choisie, surtout si vous connaissiez la sortie."],
      ["Suivre la lumière portée par un compagnon", "L’assurance peut provenir du fait que cette personne partage votre progression."],
      ["Revenir vers la grille au premier bruit", "Le passage du silence au bruit peut être le détail autour duquel toute la scène change."],
    ],
    [
      ["Pourquoi ai-je eu peur alors que rien ne s’est passé ?", "L’impossibilité de vérifier ce que vous entendiez peut suffire à créer la peur. Le rêve a déjà une histoire à cet endroit, même sans rencontre."],
    ],
  ),

  "seeing-your-own-grave": frenchArticle(
    "Rêver de voir sa propre tombe et lire son nom",
    "Votre nom figure déjà sur la pierre. La date, les personnes présentes et ce que vous voudriez corriger orientent la lecture.",
    "Voir sa propre tombe peut rendre tangible l’écart entre la vie que vous menez et l’image très courte que l’on en garderait.",
    [
      "Votre prénom est gravé avec l’orthographe exacte que vous donnez toujours en dictant vos coordonnées. En dessous, quelques mots suffisent à résumer une vie entière. Votre réaction à cette phrase peut révéler ce qui vous semblait manquer sur la pierre.",
      "Si la pierre était déplacée et que vous vous interrogiez surtout sur ce qui restait exposé, comparez avec [la tombe ouverte](/dreams/open-grave). Ici, c’est souvent votre nom qui organise la scène.",
      "Vous pouviez vouloir corriger la date, faire connaître un autre aspect de votre vie ou simplement lire sans gêne. La différence entre ces gestes donne une idée de l’importance que vous attribuiez à votre trace.",
      "Une étiquette trop courte, même heureuse, peut réveiller l’envie d’expliquer qui vous êtes en dehors d’un statut ou du regard d’un groupe. Le rêve place cette question au cœur d’une inscription durable.",
      "La pierre confie votre nom à des lecteurs que vous ne connaissez pas. Cherchez la personne qui, dans la scène, comprenait déjà ce que les mots n’arrivaient pas à dire.",
      "Une perspective musulmane peut conduire à réfléchir à la façon dont vous souhaitez employer votre temps et accomplir vos engagements. La pierre du rêve ne donne aucune date réelle.",
      "Une sensibilité biblique peut accueillir la réflexion sur la durée de la vie et sur le soin inscrit dans les relations. Vous pouvez vous demander qui portait la mémoire de vos gestes ordinaires.",
      "Recopiez l’inscription dont vous vous souvenez, puis écrivez à côté une phrase que vous auriez volontiers ajoutée.",
    ],
    [
      ["Voir seulement une date déjà effacée", "Le rêve peut vous laisser face au fait que vous ne pouviez lire qu’une partie de l’histoire."],
      ["Lire votre nom à voix haute devant des inconnus", "La présence de lecteurs peut donner du poids à votre envie de reprendre la parole à propos de vous-même."],
    ],
    [
      ["Une date précise est-elle un avertissement ?", "Une date rêvée ne permet aucune prévision. Vous pouvez regarder les associations qu’elle évoque et la façon dont vous l’avez lue dans la scène."],
    ],
  ),

  "flowers-on-a-grave": frenchArticle(
    "Rêver de déposer des fleurs sur une tombe",
    "Un bouquet choisi, des fleurs sauvages ou un vase déjà plein. Observez l’attention qui passe par ce que vous apportez.",
    "Les fleurs sur une tombe peuvent faire au souvenir une place visible à travers un geste que vous choisissez.",
    [
      "Vous avez acheté un bouquet symétrique et vous l’avez défait en chemin pour garder une tige de la couleur qu’aimait cette personne. Le geste vaut parfois par ce dernier choix, que vous faites seul au pied de la pierre.",
      "Si le voyage et le temps passé à côté de la tombe étaient plus nets que le bouquet, comparez avec [la visite au cimetière pour se recueillir](/dreams/visiting-a-grave).",
      "Précisez si les fleurs venaient de vous ou si vous les trouviez déjà là. Dans le premier cas, la manière d’offrir peut vous occuper. Dans le second, la découverte qu’une autre personne s’est souvenue en votre absence peut modifier toute l’impression.",
      "Il existe des souvenirs faciles à partager et des détails qui restent à vous. Le choix d’une tige ou d’une couleur permet de mesurer la part personnelle d’un hommage accompli à plusieurs.",
      "Les fleurs sont appelées à changer après le départ. Cette durée courte peut rendre très présent l’intérêt d’un geste accompli au moment où vous en aviez envie.",
      "Dans une lecture musulmane, le souvenir d’un défunt peut prendre des formes personnelles selon vos convictions. Le bouquet rêvé laisse surtout apparaître le soin que vous aviez envie de donner.",
      "Une sensibilité biblique peut voir dans le geste un témoignage de fidélité et de tendresse. Les traits de la scène permettent de comprendre à qui cette fidélité importait.",
      "Nommez le premier détail du bouquet qui a retenu votre attention. S’il était déjà là, écrivez plutôt quelle présence vous avez imaginée derrière lui.",
    ],
    [
      ["Déposer une seule fleur ramassée en chemin", "Le petit format du geste peut créer l’impression d’un souvenir choisi sans préparation."],
      ["Faire de la place à votre bouquet parmi ceux des autres", "Vous donnez une forme à votre lien au milieu de plusieurs manières de se souvenir."],
      ["Trouver un vase renversé et le redresser", "L’entretien de ce qui existait déjà peut compter davantage que l’idée d’apporter quelque chose de neuf."],
    ],
    [
      ["Que signifient des fleurs fanées ?", "Leur état peut faire sentir le temps passé depuis une visite ou l’attachement à un geste ancien. Votre réaction en les voyant donne à ce détail son relief."],
    ],
  ),

  hotel: frenchArticle(
    "Rêver d’un hôtel et trouver une place pour la nuit",
    "Un hall animé, une chambre attribuée ou une valise laissée près du lit. Le rôle que joue l’hôtel dans le voyage éclaire votre rêve.",
    "Un hôtel peut évoquer une place temporaire que vous occupez en apprenant les habitudes de quelqu’un d’autre.",
    [
      "La réception vous indique le chemin du petit déjeuner avant même de vous montrer la chambre. Vous ne savez pas encore si vous avez envie de dormir ou de sortir découvrir la ville. Le lieu est prêt à vous accueillir et votre propre programme reste à trouver.",
      "Si vous aviez pris vos marques au point de prolonger la visite, [le séjour à l’hôtel](/dreams/staying-in-hotel) permet d’examiner les habitudes qui se formaient.",
      "Cherchez par qui la chambre était réservée et ce que son numéro vous permettait de faire. Cela peut révéler si le rêve accordait plus de poids au plaisir d’être attendu ou à l’impression d’accepter une place choisie par quelqu’un d’autre.",
      "On peut vivre dans un entre-deux agréable tout en cherchant des repères propres. Une chambre momentanée donne une forme à cette recherche, que votre adresse réelle soit en train de changer ou que vos priorités évoluent.",
      "La clé d’hôtel permet d’habiter un espace le temps d’un passage. Le rêve peut s’intéresser à la manière dont vous l’avez rendu familier avec fort peu de choses.",
      "Une sensibilité musulmane peut rapprocher ce voyage de l’attention portée à l’hospitalité. Remarquez le premier service concret que quelqu’un vous rend ou que vous offrez à votre tour.",
      "Une lecture biblique peut suivre le motif du voyageur auquel on laisse une place. L’impression d’être reçu devient plus précise quand vous retrouvez qui a ouvert la porte.",
      "Notez le premier indice que vous aviez reçu une chambre et le premier signe que vous vous y sentiez à votre place.",
    ],
    [
      ["Avoir une clé avant de connaître le nom de la ville", "Vous trouvez un point d’appui local alors même que le reste du voyage demeure vague."],
      ["Laisser la valise fermée toute la nuit", "Garder vos choses prêtes à partir peut exprimer le caractère provisoire du séjour que vous préférez conserver."],
      ["Demander à quelqu’un de venir vous rejoindre au bar", "Le lieu de passage peut vous plaire comme occasion de créer vos propres rendez-vous."],
    ],
    [
      ["Rêver d’hôtel veut-il dire que je dois voyager ?", "Vous pouvez examiner la place que le séjour offrait dans la scène. Les conditions du repos ou la liberté d’en repartir éclairent souvent mieux le rêve qu’une destination supposée."],
    ],
  ),

  "staying-in-hotel": frenchArticle(
    "Rêver d’un séjour prolongé à l’hôtel",
    "Vous retrouvez la même chambre plusieurs jours de suite. Repérez les petites routines que vous installez dans ce logement provisoire.",
    "Séjourner à l’hôtel peut donner une forme à un provisoire qui dure et dans lequel vous commencez à prendre des habitudes.",
    [
      "Au troisième matin, vous reconnaissez le bruit du chariot dans le couloir et vous préparez le café avant qu’il passe. Vous avez déjà donné un ordre à vos journées dans un endroit que vous pensiez quitter rapidement.",
      "Pour une scène qui s’arrête avant le seuil de la chambre, [l’arrivée à la réception](/dreams/hotel-check-in) parcourt ce premier contrat de séjour.",
      "Observez ce que vous déplacez ou laissez exactement comme à votre arrivée. Le choix de défaire votre valise ou de la refermer chaque soir change la portée de la durée ressentie.",
      "Quand une transition s’étire, les petits réglages quotidiens peuvent apporter davantage d’assurance que l’espoir d’une date précise de fin. Le rêve peut rendre sensible ce que vous faites déjà pour vous donner des appuis.",
      "Un objet à vous posé sur la table peut rendre l’espace provisoirement habitable. Regardez quelle partie du lieu devient la vôtre par la répétition d’un geste.",
      "Dans une sensibilité musulmane, la durée du séjour peut susciter une réflexion sur les habitudes que l’on emporte dans un voyage. Voyez celles que vous gardiez avec plaisir.",
      "Un lecteur de la Bible peut penser à l’hospitalité offerte au voyageur de passage. Demandez-vous quel détail de cette chambre vous a permis de vous reposer avant de reprendre la route.",
      "Écrivez une routine qui se formait chaque jour dans l’hôtel et une chose qui vous rappelait que vous étiez de passage.",
    ],
    [
      ["Prolonger la réservation à chaque lever", "L’organisation se fait au jour le jour, et le rêve peut montrer le réconfort ou le coût de ce mode d’attente."],
      ["Connaître les prénoms du personnel", "Le passage répété transforme des échanges pratiques en petits repères relationnels."],
      ["Commencer à recevoir vos amis dans la chambre", "Vous donnez au lieu une place dans votre vie malgré le fait qu’il garde un caractère temporaire."],
    ],
    [
      ["Pourquoi je me sentais chez moi dans cet hôtel ?", "Des habitudes concrètes peuvent suffire à créer cette impression. Relevez le geste que vous y faisiez avec le plus de facilité."],
    ],
  ),

  "luxury-hotel": frenchArticle(
    "Rêver d’un hôtel de luxe et oser profiter du confort",
    "Une suite impeccable, un service empressé ou des codes inconnus. Le rêve peut vous interroger sur la manière de recevoir le confort.",
    "Un hôtel luxueux peut mêler le plaisir d’être accueilli avec soin et la question de la place que vous vous autorisez à prendre.",
    [
      "Vous entrez dans une chambre où quelqu’un a déjà posé votre livre préféré sur la table. Au lieu de l’ouvrir, vous lissez la couverture du lit de peur d’y laisser un pli. La tentation de profiter du calme rencontre la vigilance de quelqu’un qui se sent encore invité.",
      "Si l’apparence du lieu vous trompait sur l’état de la chambre, [l’hôtel mal entretenu](/dreams/dirty-hotel-room) aborde ce décalage depuis un autre point de vue.",
      "Repérez le confort qui vous touchait vraiment. Le décor peut vous impressionner, alors qu’un détail très simple comme le silence derrière la porte vous donne enfin le sentiment d’avoir de l’espace.",
      "Recevoir beaucoup d’attention peut réveiller l’idée qu’il faudra s’en montrer digne ou rendre une faveur. La scène laisse voir comment cette inquiétude se glisse jusque dans le temps libre.",
      "L’hôtel de luxe peut réunir autour de vous tout ce qui brille et laisser malgré tout un espace vide pour l’expérience que vous désirez. Le rêve s’éclaire parfois par ce que vous décidez finalement d’utiliser.",
      "Dans une lecture musulmane, vous pouvez distinguer la gratitude pour ce qu’on vous offre et la responsabilité liée à l’abondance. Remarquez ce qui vous donnait envie de faire place à d’autres.",
      "Une perspective biblique peut mettre l’accent sur le partage du confort ou sur la simplicité d’un accueil digne. Regardez la place occupée par les personnes qui servent ou préparent la chambre.",
      "Indiquez l’objet le plus cher de la scène et ce qui, indépendamment de sa valeur, vous a permis de vous détendre.",
    ],
    [
      ["S’excuser d’utiliser les serviettes impeccables", "Le rêve peut rendre visible la gêne de recevoir un soin dont vous n’avez pas l’habitude."],
      ["Inviter un proche à profiter de la vue", "Le décor prend de l’intérêt à partir du moment où une relation peut y trouver sa place."],
      ["Passer directement de la suite au petit salon", "Vous pouvez être attiré par l’endroit où il y a moins de choses à surveiller."],
    ],
    [
      ["Un hôtel de luxe annonce-t-il une réussite ?", "Le rêve ne renseigne pas sur un résultat à venir. Il peut montrer votre manière d’accueillir une attention qui vous paraissait inhabituelle."],
    ],
  ),

  "dirty-hotel-room": frenchArticle(
    "Rêver d’une chambre d’hôtel sale après l’arrivée",
    "Une serviette humide, des draps froissés ou des miettes sous le lit. Suivez la réaction qui vous vient au moment de la découverte.",
    "Une chambre d’hôtel sale peut faire sentir le moment où une promesse d’accueil ne correspond plus à ce qui vous est donné.",
    [
      "Vous posez la valise au pied du lit et trouvez, sur le rebord de la table, un gobelet laissé par quelqu’un. Rien ne permet de savoir si cette personne vient de sortir. Le détail peut transformer une chambre réservée pour vous en espace que vous ne savez plus comment occuper.",
      "Pour une pièce propre qui vous surprend par son agencement ou ses règles, l’article sur [la chambre d’hôtel étrange](/dreams/strange-hotel-room) se concentre sur cette découverte.",
      "Regardez le premier geste que vous avez fait. Nettoyer, appeler la réception ou rester immobile racontent trois manières de décider à qui revient la situation.",
      "Dans un lieu payé ou choisi, on attend souvent de pouvoir se reposer avant d’avoir à négocier. Le rêve peut rendre sensible la fatigue d’avoir encore une fois à dire ce qui vous semble raisonnable d’attendre.",
      "La trace laissée par un occupant absent peut déranger à cause de sa matière et de sa proximité. Ainsi un manteau sur une patère raconte autre chose que des draps dans lesquels vous deviez dormir.",
      "Une sensibilité musulmane peut attirer l’attention sur le respect matériel d’un lieu confié à quelqu’un d’autre. Regardez comment l’hôte et le voyageur se partagent ce soin dans votre rêve.",
      "Une lecture biblique peut interroger la qualité concrète de l’hospitalité. Une place annoncée comme prête gagne à être regardée depuis le confort de celui qui y entre.",
      "Écrivez la demande que vous auriez faite au personnel, puis ce que vous auriez choisi si personne n’avait répondu.",
    ],
    [
      ["Appeler la réception et être écouté", "Le rêve vous offre une scène où exprimer une attente ouvre une possibilité de réparation."],
      ["Nettoyer vous-même pour pouvoir vous coucher", "Le repos devient possible en assumant une tâche que vous pensiez déjà réglée."],
    ],
    [
      ["Les saletés signifient-elles que le lieu est dangereux ?", "Le rêve ne permet pas de conclure à un danger réel. Le détail qui rendait la chambre inutilisable ou gênante explique souvent la réaction ressentie."],
    ],
  ),

  "getting-lost-in-hotel": frenchArticle(
    "Rêver de se perdre dans les couloirs d’un hôtel",
    "Des portes identiques, des numéros qui se répètent. Regardez comment vous cherchez un repère et comment les autres vous guident.",
    "Se perdre dans un hôtel peut évoquer l’effort de s’orienter au milieu de repères qui se ressemblent.",
    [
      "Vous reconnaissez le tapis du couloir mais vous ne retrouvez le numéro de votre chambre sur aucune porte. À l’étage du dessous, le même tapis vous donne une seconde d’espoir avant que le doute revienne. Le rêve répète ce mouvement entre une reconnaissance et l’opération qui permet de la vérifier.",
      "Si c’est la cabine qui vous emmène à un étage inattendu, comparez avec [l’ascenseur de l’hôtel](/dreams/hotel-elevator) et son jeu sur les niveaux.",
      "Souvenez-vous de ce dont vous étiez sûr. Le nom de l’hôtel, la position de votre valise ou une conversation au bar peuvent vous orienter davantage qu’un long couloir uniforme.",
      "Des options qui se ressemblent beaucoup demandent plus d’énergie à distinguer. Le rêve peut exprimer la lassitude de recommencer une vérification et le soulagement de trouver enfin quelqu’un qui connaît les lieux.",
      "L’hôtel est balisé, mais vos repères peuvent être ailleurs que sur les panneaux. Un bruit derrière une porte ou une fenêtre ouverte peut devenir un point de départ plus personnel.",
      "Une lecture musulmane peut s’intéresser à votre manière de demander un chemin quand vos propres repères se brouillent. La réponse ou la patience de l’autre prend une part concrète au trajet.",
      "Dans une perspective biblique, le détour peut rendre sensible le besoin d’un point d’orientation fiable. La personne qui vous accompagne jusqu’à la porte offre parfois ce repère plus clairement qu’une explication.",
      "Tracez le carrefour où vous avez pensé reconnaître votre chemin et indiquez la première chose qui a confirmé ou démenti cette impression.",
    ],
    [
      ["Retrouver plusieurs fois la même machine à glace", "Un objet familier devient la mesure du détour et peut vous donner un point fixe."],
      ["Demander votre chemin à un voyageur lui-même perdu", "La rencontre peut faire ressortir l’intérêt de partager le doute, même sans obtenir d’indication."],
    ],
    [
      ["Pourquoi ma chambre changeait-elle de numéro ?", "Le rêve peut varier des détails pendant la recherche. Regardez les repères qui demeurent alors que les chiffres cessent de vous aider."],
    ],
  ),

  "hotel-elevator": frenchArticle(
    "Rêver de prendre l’ascenseur dans un hôtel",
    "Vous pressez un bouton, la cabine s’arrête ailleurs. Le trajet et les personnes qui le partagent orientent le sens du rêve.",
    "L’ascenseur d’hôtel peut faire sentir un passage rapide entre plusieurs espaces alors que vous souhaitez garder la maîtrise de votre destination.",
    [
      "Vous appuyez sur le bouton du sixième et la cabine monte sans afficher de chiffre. Quand la porte s’ouvre, une conférence se tient dans le couloir. Le trajet avait pris quelques secondes, assez pour vous laisser le sentiment d’être arrivé quelque part avant d’avoir eu le temps de vous préparer.",
      "Pour un rêve qui se prolonge dans des corridors tous semblables, voyez [se perdre à l’hôtel](/dreams/getting-lost-in-hotel) et la place donnée à la recherche.",
      "Cherchez qui a demandé l’arrêt. Une montée commandée par d’autres voyageurs peut vous mettre dans la position d’accueillir un détour. Une descente que vous choisissez après avoir lu le panneau raconte un degré différent d’autonomie.",
      "Quand les choses avancent très vite, on peut perdre de vue l’intervalle entre une décision et son résultat. Le rêve donne à ces quelques secondes un espace à part, parfois partagé avec des inconnus.",
      "Chaque porte ouverte montre un morceau de monde avant de se refermer. La scène peut vous laisser la liberté inhabituelle de jeter un regard sans entrer dans tous les lieux qui se proposent.",
      "Une lecture musulmane peut porter sur la mesure de vos choix lorsque vous dépendez d’un trajet ou de personnes extérieures. Le bouton que vous décidez de presser donne une forme simple à cette intention.",
      "Une perspective biblique peut être attentive au voyage partagé. Le mouvement pendant lequel vous retenez la porte pour quelqu’un est parfois un détail plus parlant que l’étage atteint.",
      "Relevez le bouton choisi, le premier arrêt réel et la personne que vous auriez voulu voir descendre avec vous.",
    ],
    [
      ["Prendre l’ascenseur avec des voyageurs équipés pour une autre destination", "Vous pouvez éprouver la coexistence de trajets dissemblables dans un espace très court."],
      ["Descendre et trouver le hall transformé", "L’arrivée change votre perception du lieu pourtant familier au départ."],
      ["Laisser passer une première cabine trop pleine", "Vous choisissez les conditions du passage et la proximité qui vous convient avant de repartir."],
    ],
    [
      ["Le nombre d’étages a-t-il un sens précis ?", "Il en a surtout un si vous l’associiez à quelque chose dans la scène. Le trajet, votre attente et la porte devant laquelle vous êtes sorti sont des repères plus sûrs."],
    ],
  ),

  "empty-hotel": frenchArticle(
    "Rêver d’un hôtel vide et découvrir un calme inhabituel",
    "Un hall sans clients, une réception déserte ou un petit déjeuner dressé pour personne. Votre réaction à ce silence éclaire le rêve.",
    "Un hôtel vide peut marquer l’écart entre la tranquillité que vous cherchiez et l’absence de quelqu’un à qui vous adresser.",
    [
      "La clochette de la réception résonne très loin. Le plateau du petit déjeuner est prêt, les rideaux ouverts et les chaises bien alignées. Vous vous demandez si vous avez trouvé un endroit où rester seul ou si tous les autres sont partis sans vous.",
      "Si vous cherchez surtout le bon guichet pour savoir où dormir, le rêve de [l’arrivée à l’hôtel](/dreams/hotel-check-in) aide à reprendre les étapes de l’accueil.",
      "Faites l’inventaire des choses encore disponibles. Une chambre chaude et une table dressée peuvent laisser l’impression que quelqu’un a pris soin de vous avant de partir. Une porte fermée fait apparaître une autre sorte de distance.",
      "Le silence peut ouvrir un espace de repos chez une personne qui manque de temps seul. Lorsqu’il n’y a personne à qui poser une question, ce calme a aussi un coût concret.",
      "Un lieu conçu pour accueillir beaucoup de monde garde certaines dispositions quand il est vide. La rangée de chaises peut ainsi rendre palpable ce que le rêve laisse vacant.",
      "Une perspective musulmane peut inviter à distinguer un retrait choisi et le besoin de retrouver un lien. Le rêve vous laisse entendre ce que vous avez fait de la première minute de silence.",
      "Une lecture biblique peut voir dans la table prête un signe d’attention malgré l’absence. Vous pouvez aussi regarder le moment où il vous importe davantage de trouver une personne que de trouver un repas.",
      "Décrivez le premier espace que vous avez attribué à quelqu’un d’absent, puis ce que vous avez choisi de faire de votre propre présence.",
    ],
    [
      ["S’asseoir seul dans le hall avec un livre", "L’absence de passages vous donne une parenthèse que vous n’aviez peut-être pas demandée ouvertement."],
      ["Appeler quelqu’un alors que le service semble prêt", "Vous avez reçu les moyens matériels de rester et vous cherchez encore un contact ou une réponse."],
    ],
    [
      ["Que change le fait que j’aimais être seul dans cet hôtel ?", "Le rêve prend alors aussi la forme d’un retrait agréable. Le calme, la liberté de mouvement et la disponibilité du lieu peuvent être ce qui vous attirait."],
    ],
  ),

  "hotel-check-in": frenchArticle(
    "Rêver de son arrivée à la réception d’un hôtel",
    "Votre réservation est retrouvée, modifiée ou introuvable. Le passage à la réception éclaire votre manière d’attendre une place.",
    "Le guichet de l’hôtel matérialise le moment où votre présence doit être reconnue pour que le séjour commence.",
    [
      "L’employé fait défiler les noms et vous rassemblez les détails de votre réservation en essayant de ne pas parler trop vite. Vous n’aviez jamais douté d’avoir une chambre avant de voir quelqu’un la chercher.",
      "Quand c’est le hall sans personnel qui vous frappe, la page de [l’hôtel vide](/dreams/empty-hotel) peut éclairer ce temps pendant lequel personne ne répond.",
      "Regardez ce que vous aviez apporté et ce qu’on vous demandait. Des papiers tout prêts peuvent rendre l’attente presque agréable. Un nom mal écrit suffit à transformer le geste banal en épreuve de reconnaissance.",
      "Un début peut dépendre d’une validation qui paraît minime à ceux qui la donnent. Le rêve peut faire sentir la tension du côté de la personne qui attend que la dernière formalité reconnaisse son arrivée.",
      "Poser la valise sur le sol ou garder la poignée jusqu’au bout peut marquer le moment où vous décidez que vous avez réellement le droit de vous installer.",
      "Une lecture musulmane peut regarder la loyauté dans l’accueil et la civilité même lorsqu’une erreur se produit. La manière de vous parler au guichet devient un détail important.",
      "Le récit biblique accorde de la place à l’accueil de l’étranger. Ici, remarquez comment la personne à la réception vous parle au moment où vous ne pouvez plus prouver facilement votre réservation.",
      "Notez le terme exact sous lequel on vous a retrouvé, ou l’autre preuve que vous avez donnée pour pouvoir entrer.",
    ],
    [
      ["Faire corriger une lettre dans votre nom", "Le détail peut porter le souhait que l’on vous identifie à votre manière avant de poursuivre."],
      ["Recevoir la clé avant toute question", "La fluidité de l’accueil peut être rassurante si vous attendiez une épreuve plus longue."],
      ["Voir passer votre compagnon au guichet voisin", "Le contraste de rythme rend visible votre propre attente, même quand l’issue semble proche."],
    ],
    [
      ["Pourquoi le rêve s’arrête-t-il avant que je voie la chambre ?", "Le moment de faire reconnaître votre arrivée peut suffire à donner un sens complet à la scène. Il laisse ouverte la façon dont vous auriez ensuite occupé la place."],
    ],
  ),

  "strange-hotel-room": frenchArticle(
    "Rêver d’une chambre d’hôtel étrange",
    "Une porte sur une autre chambre, du mobilier déplacé ou une fenêtre inattendue. Examinez ce qui surprend votre façon d’habiter.",
    "Une chambre d’hôtel étrange peut faire ressortir une règle de la vie quotidienne que vous teniez pour évidente jusqu’ici.",
    [
      "Vous ouvrez la porte en pensant trouver un lit et vous découvrez une longue table avec des assiettes déjà dressées. Les draps sont rangés sur une chaise. La disposition vous oblige à vous demander ce qu’on est censé faire dans cette pièce.",
      "Lorsque vous doutiez surtout du soin avec lequel la chambre avait été préparée, [le rêve d’une chambre sale](/dreams/dirty-hotel-room) permet de suivre ce décalage.",
      "Vous pouvez avoir apprécié la surprise et chercher à inventer une autre façon de passer la nuit. Si le lieu vous inquiétait, l’origine de l’étrangeté compte. Un accès ouvert sur les voisins met en jeu d’autres choses qu’un plafond trop haut.",
      "Une règle familière devient plus facile à repérer lorsqu’un lieu la déplace. Le rêve peut vous donner l’occasion d’examiner les conditions dont vous pensiez avoir besoin pour vous sentir tranquille.",
      "Une pièce qui mélange les fonctions pose la question des frontières entre vos activités. Regardez où vous auriez placé le lit si personne ne vous avait imposé le décor.",
      "Dans une lecture musulmane, l’inconnu du lieu peut faire attacher de l’importance à la réserve, à la sécurité et au respect de l’intimité. Les gestes modestes pour retrouver de l’ordre donnent des pistes.",
      "Une sensibilité biblique à l’hospitalité peut attirer l’attention sur le voyageur dont les habitudes diffèrent de celles de l’hôte. La manière dont vous négociez la chambre fait partie de la rencontre.",
      "Choisissez l’objet à partir duquel la pièce a cessé de sembler ordinaire. Écrivez ce que vous avez essayé de faire avec lui.",
    ],
    [
      ["Découvrir une porte qui débouche chez d’autres voyageurs", "L’étrangeté peut se concentrer sur votre difficulté à définir où commence votre espace."],
      ["Transformer la table en bureau pour le soir", "Vous inventez un usage qui vous convient à l’intérieur d’un décor que vous n’aviez pas choisi."],
    ],
    [
      ["Que lire si la chambre me plaisait malgré son étrangeté ?", "Le plaisir a sa place dans la scène. Vous pouvez regarder quelle règle déplacée vous a donné une liberté que vous n’attendiez pas."],
    ],
  ),

  airport: frenchArticle(
    "Rêver d’un aéroport et préparer un départ",
    "Des panneaux, des voyageurs en sens inverse ou une porte à trouver. Suivez votre rôle parmi les départs et les arrivées.",
    "Un aéroport peut réunir l’impatience du départ, le poids des préparatifs et la liberté de choisir où l’on se dirige.",
    [
      "Vous traversez le terminal avec quelqu’un qui connaît le chemin des arrivées et vous savez que votre place est de l’autre côté. Quelques mètres de trajet commun subsistent avant la séparation. Ces mètres peuvent être le vrai lieu du rêve.",
      "Si vous aviez terminé vos préparatifs et que rien ne partait encore, [l’attente à l’aéroport](/dreams/waiting-at-airport) donne une autre place à ces moments d’entre-deux.",
      "Déterminez votre rôle dans le bâtiment. Vous pouviez partir, accompagner, chercher un arrivant ou simplement traverser le hall. La direction que vous suiviez a plus de poids que la seule présence des avions.",
      "Lorsque des projets autour de vous avancent à plusieurs vitesses, le rêve peut transformer ce contraste en flux de voyageurs. La personne dont vous essayiez de garder le pas indique peut-être le changement qui vous importait.",
      "Au milieu de ces couloirs, une porte distingue votre trajet de tous les autres. La chercher peut vous faire éprouver la façon dont une possibilité devient une décision.",
      "Dans une lecture musulmane personnelle, un départ donne une place à l’intention du voyage et aux personnes qui vous accompagnent. L’attention peut rester sur le projet auquel vous donnez un sens.",
      "Une perspective biblique peut entrer dans l’image de la route que l’on prend avec d’autres tant qu’elle est commune. Puis le geste d’adieu devient le point fort.",
      "Écrivez ce que vous veniez faire dans le terminal et le nom ou le visage de la dernière personne à marcher avec vous.",
    ],
    [
      ["Accompagner quelqu’un jusqu’au départ", "Votre trajet s’arrête à une frontière précise et le rêve se concentre sur ce que vous lui laissez pour continuer."],
      ["Attendre une arrivée sans voir le prénom sur les écrans", "La disponibilité pour quelqu’un et l’incertitude sur le moment où vous le retrouverez peuvent prendre le même espace."],
      ["Traverser l’aéroport en connaissant tous les raccourcis", "La familiarité du lieu peut faire sentir la liberté de vous orienter parmi plusieurs directions possibles."],
    ],
    [
      ["Et si le rêve ne contenait aucun avion ?", "Le terminal a déjà une histoire si vous y cherchiez quelqu’un, si vous alliez vers une porte ou si vous hésitiez entre plusieurs sorties."],
    ],
  ),

  "missing-flight": frenchArticle(
    "Rêver de rater son avion au dernier moment",
    "Vous voyez la porte fermée ou arrivez alors que l’appareil part. Le premier geste après avoir raté le vol éclaire le rêve.",
    "Rater un avion peut faire sentir qu’une occasion avait sa propre heure, et que vous devez maintenant décider quoi faire du temps qui reste.",
    [
      "L’écran porte encore votre destination, mais le personnel retire le cordon devant la porte. Une seconde plus tôt, vous couriez. Votre arrêt net est peut-être le souvenir qui organise toute la scène.",
      "Si la compagnie avait annulé le départ pour tout le monde, le rêve de [vol annulé](/dreams/cancelled-flight) explore l’effet d’une décision venue de l’extérieur.",
      "Relevez la raison du retard si le rêve vous en donne une. Il est plus difficile d’admettre la fin du trajet lorsqu’on en cherchait encore la cause qu’au moment où l’on découvre tout simplement une porte fermée.",
      "Vous avez pu imaginer une occasion comme unique, même lorsqu’une autre date ou une autre destination restait envisageable. Le rêve peut vous montrer au travail après la déception, en train de chercher le prochain mouvement.",
      "Un billet devenu inutilisable laisse une trace concrète du projet que vous aviez suivi jusque-là. Le ranger ou le garder à la main raconte deux réactions possibles.",
      "Une lecture musulmane peut faire place à l’effort réellement accompli et à l’acceptation du fait que certains dénouements vous échappent. Regardez le premier choix qui vous reste après le départ.",
      "Dans une perspective biblique, une route interrompue peut inviter à reconnaître l’aide qui se présente de manière imprévue. Une personne qui reste au guichet peut modifier toute la suite de ce rêve.",
      "Écrivez ce que vous pensiez perdre en ratant l’avion et la première chose que vous avez encore pu décider par vous-même.",
    ],
    [
      ["Rater le dernier départ de la journée", "La scène peut donner un poids particulier à l’idée que la porte s’est refermée pour un moment."],
      ["Découvrir qu’un autre trajet vous est proposé", "Le temps du regret laisse une place à la possibilité de changer de chemin."],
      ["Éprouver un soulagement une fois la porte fermée", "Le projet pouvait aussi vous mettre sous pression, et l’arrêt fait entendre cette réaction inattendue."],
    ],
    [
      ["Pourquoi ai-je rêvé de rater le vol alors que j’étais à l’heure ?", "Le rêve peut mettre en scène un décalage entre votre effort et ce qu’il permettait. Revenez à l’instant où vous avez compris que l’accès vous était fermé."],
    ],
  ),

  "waiting-at-airport": frenchArticle(
    "Rêver d’attendre longtemps dans un aéroport",
    "Sur le même siège depuis des heures, vous guettez une annonce ou cessez enfin de regarder les écrans. La manière d’attendre éclaire la scène.",
    "Les longues minutes à l’aéroport peuvent donner une forme à un engagement déjà pris dont la suite dépend encore d’autres personnes.",
    [
      "Vous avez parcouru la même page plusieurs fois sans la lire. L’annonce que vous guettez se fait attendre, tandis qu’une personne en face de vous s’est endormie très facilement. Le rêve peut mettre votre manière de rester disponible au premier plan.",
      "Lorsque le silence vient surtout du bâtiment lui-même et de l’absence de voyageurs, reprenez le rêve de [l’aéroport vide](/dreams/empty-airport).",
      "Souvenez-vous de ce que vous aviez déjà accompli avant de vous asseoir. Vos papiers sont prêts, votre siège est attribué, votre valise est enregistrée. Ce qui reste à faire est parfois simplement de trouver comment occuper la marge.",
      "Se tenir prêt longtemps demande un effort différent de celui du trajet. Le rêve peut éclairer l’attention que vous continuez à donner après avoir accompli votre part.",
      "La rangée de sièges rend l’attente partageable. Une conversation imprévue ou une solitude choisie peuvent changer le sens d’une durée que vous ne contrôliez pas.",
      "Dans une lecture musulmane, la patience peut s’incarner dans un geste concret, celui de rester disponible sans vérifier sans cesse la même chose. Observez ce qui vous a aidé à tenir ce moment.",
      "Une perspective biblique peut s’attarder sur l’attention donnée pendant une veille ordinaire. La personne à laquelle vous laissez un siège peut devenir le détail que le rêve met en lumière.",
      "Repérez le moment où l’attente cesse d’avoir pour seul objet l’annonce et où vous remarquez autre chose dans la salle.",
    ],
    [
      ["Vous éloigner du panneau pour prendre l’air", "Vous reprenez un choix sur la façon de passer le temps sans connaître l’heure du départ."],
      ["Avoir peur de manquer l’annonce en fermant les yeux", "La disponibilité permanente peut vous coûter davantage que la durée réelle de l’attente."],
    ],
    [
      ["Pourquoi j’attendais alors que le rêve ne parlait d’aucun retard ?", "Ce qui compte peut être la préparation déjà faite et le fait que la suite n’a pas encore pris de forme. Retrouvez ce qui vous gardait près de la porte."],
    ],
  ),

  "running-through-airport": frenchArticle(
    "Rêver de courir dans l’aéroport pour arriver à temps",
    "Des tapis roulants, des couloirs et des portes éloignées. Regardez qui donne le rythme et ce que vous lâchez pour continuer la course.",
    "Courir dans un aéroport peut traduire le décalage entre votre propre rythme et celui qu’une organisation vous impose.",
    [
      "Le tapis roulant avance et vous continuez pourtant de courir dessus. Par moments vous dépassez quelqu’un et vous perdez de vue la porte que vous cherchez. Le rêve fait alterner l’impression de gagner quelques secondes et le souci de conserver une direction.",
      "Si la scène continue après la fermeture de la porte, [le vol raté](/dreams/missing-flight) donne plus de place à votre réaction une fois la course terminée.",
      "Repérez qui courait avec vous. Partager une urgence peut faire naître de l’entraide ou vous obliger à vous adapter à quelqu’un qui se déplace autrement. Seul, vous pouviez décider à quel moment il devenait plus utile de vous arrêter.",
      "Quand tout vous paraît urgent, la vitesse peut servir de preuve que vous faites ce qu’il faut. Le rêve peut faire sentir le prix de cette habitude si elle vous fait passer devant les bonnes indications.",
      "Un tapis roulant combine une vitesse déjà donnée et votre effort personnel. Le détail peut vous faire relire la scène à partir de ce qui vous portait déjà.",
      "Dans une sensibilité musulmane, le soin de l’intention peut inviter à retrouver la raison du départ au milieu de la précipitation. Regardez ce qui justifiait vraiment la course dans le rêve.",
      "Une perspective biblique peut se pencher sur le compagnon qui ralentit pour vous parler. Sa présence introduit un rythme auquel les panneaux ne donnent pas de place.",
      "Donnez un nom à la chose que vous essayiez de gagner en courant. Ajoutez la chose que vous risquiez de laisser derrière vous.",
    ],
    [
      ["Courir plus vite qu’un proche qui vous accompagne", "Le rêve peut faire sentir que votre idée d’arriver prend le dessus sur le souhait de voyager ensemble."],
      ["Vous arrêter pour relire le panneau des portes", "La vérification vous permet de remettre la direction au premier plan, même en situation d’urgence."],
      ["Lâcher un objet pour retrouver les mains libres", "Le geste peut montrer ce que vous choisissez d’alléger sous la pression d’une échéance."],
    ],
    [
      ["Si j’arrive finalement à l’heure, la course compte-t-elle encore ?", "Oui, vous pouvez regarder ce qu’elle vous a demandé, et la différence entre votre vitesse pendant le trajet et le calme que vous aviez ou non en arrivant."],
    ],
  ),

  "empty-airport": frenchArticle(
    "Rêver d’un aéroport vide et chercher une voix",
    "Le tableau affiche des départs et personne ne passe au-dessous. Observez ce que vous faites dans ce terminal sans voyageurs.",
    "Un aéroport vide peut faire exister un projet sur les panneaux alors que peu de signes autour de vous indiquent qu’il va commencer.",
    [
      "Les écrans s’actualisent et les tapis roulants fonctionnent. Pourtant, vous entendez seulement le bruit de vos chaussures. Ce contraste peut vous donner l’impression d’avoir l’aéroport pour vous, ou celle que personne ne sait que vous êtes arrivé.",
      "L’absence de personnel peut aussi changer l’accueil dans [un hôtel vide](/dreams/empty-hotel), avec des indices plus proches de ce que l’on attend d’une chambre.",
      "L’espace vide permet parfois de voir enfin les distances et de choisir autrement son chemin. Dans un rêve plus inquiet, chaque guichet sans personne prolonge la recherche d’une voix capable de confirmer que vous êtes au bon endroit.",
      "Quand vous commencez une démarche avant les autres, vous pouvez vous sentir à la fois libre et un peu en avance sur le soutien dont vous aurez besoin. Le rêve peut donner une forme à cette avance.",
      "Un terminal désert peut laisser visibles les infrastructures d’un départ sans les signes humains qui le rendent habituel. Regardez lequel de ces signes vous manquait le plus.",
      "Une perspective musulmane peut reconnaître dans le silence un espace d’attention ou de retrait. La question de savoir si vous aviez choisi cette solitude aide à situer la scène.",
      "Dans une lecture biblique, la voix cherchée dans un grand espace peut attirer l’attention sur le besoin d’une présence vérifiable. Retenir l’identité de la personne appelée donne plus de précision à l’image.",
      "Notez quels appareils continuaient à fonctionner et quelle présence humaine vous auriez cherchée en premier.",
    ],
    [
      ["Traverser sans obstacle un couloir habituellement bondé", "Le vide peut créer une liberté concrète de marcher à votre propre rythme."],
      ["Entendre une annonce qui ne s’adresse à personne", "L’écart entre les signes d’activité et l’absence de voyageurs peut porter l’impression d’un départ préparé sans vous."],
    ],
    [
      ["Un aéroport vide signifie-t-il que le départ est impossible ?", "Le rêve vous laisse surtout observer quelles conditions étaient réunies et quel appui vous manquait pour vous sentir engagé sur le trajet."],
    ],
  ),

  "airport-security": frenchArticle(
    "Rêver du contrôle de sécurité à l’aéroport",
    "Vider son sac, attendre derrière la ligne ou se voir demander un objet. Ce que vous devez expliquer éclaire le rêve.",
    "Le contrôle de sécurité peut mettre en scène le passage par un regard extérieur avant que votre trajet puisse continuer.",
    [
      "Vous posez vos affaires dans le bac et l’agent s’intéresse au seul objet que vous n’aviez pas remarqué en faisant la valise. Vous hésitez entre expliquer à quoi il vous sert et vous taire pour ne pas ralentir la file.",
      "Dans [la perte d’un bagage à l’aéroport](/dreams/lost-luggage-at-airport), l’accent se déplace vers ce que vous devez continuer à faire lorsque l’objet vous échappe complètement.",
      "Relevez la qualité de l’échange. Une question posée calmement peut vous laisser le temps de choisir ce que vous voulez expliquer. L’agitation de la file peut au contraire rendre ce choix très pressant.",
      "Faire voir ce que vous portez peut réactiver l’inquiétude d’être jugé à partir de quelques éléments sortis de leur contexte. Le rêve peut aussi vous faire découvrir des habitudes dont vous ne pesiez plus le poids.",
      "Le passage par le bac crée un bref intervalle entre vous et vos affaires. Regarder ce qui revient, et sous quelle forme, peut être plus parlant que l’obstacle lui-même.",
      "Une lecture musulmane peut s’intéresser à la loyauté de l’échange et au fait de protéger l’intimité de chacun. Vous pouvez regarder le ton avec lequel la demande vous est adressée.",
      "Dans une perspective biblique, l’examen de vos affaires peut conduire à une réflexion sur ce que vous souhaitez emporter et le jugement que vous recevez d’autrui. Votre marge de parole fait partie de cette lecture.",
      "Notez ce que vous vous attendiez à devoir justifier et ce que l’autre personne a effectivement demandé.",
    ],
    [
      ["Se séparer un instant d’un objet auquel vous tenez", "La prise de distance momentanée peut suffire à rendre son rôle plus perceptible."],
      ["Recevoir une explication attentive de la personne qui contrôle", "L’obligation de s’arrêter peut devenir vivable quand votre situation est entendue."],
      ["Devoir recommencer après avoir franchi la ligne", "Le rêve peut insister sur la fatigue de répéter une démarche que vous pensiez terminée."],
    ],
    [
      ["Faut-il interpréter le contrôle comme une accusation ?", "Le détail de la demande, votre liberté de parole et la réaction de la personne au guichet aident à situer ce que vous avez vécu dans la scène."],
    ],
  ),

  "lost-luggage-at-airport": frenchArticle(
    "Rêver de perdre ses bagages à l’aéroport",
    "Un tapis vide, une valise qui ressemble à la vôtre ou une étiquette conservée. Cherchez ce qui importe une fois le bagage introuvable.",
    "Perdre ses bagages en rêve peut soulever la question des choses dont vous avez besoin pour continuer un trajet déjà engagé.",
    [
      "Vous restez après que toutes les valises ont été prises. L’écran affiche encore votre vol, mais vous n’avez plus que le bout de papier que l’on vous a remis au départ. Chaque objet dont vous vous souvenez à l’intérieur peut donner une idée de ce que la perte vous enlève.",
      "Dans [le rêve du contrôle de sécurité](/dreams/airport-security), vous pouvez encore voir vos affaires sortir et revenir du bac. Comparez ces deux façons d’en perdre momentanément la maîtrise.",
      "La chose qui vous préoccupe d’abord peut être très simple. Un vêtement pour demain, un carnet que vous gardez depuis longtemps et un cadeau attendu à l’arrivée vous reliaient chacun à une partie différente du séjour.",
      "Une perte vous oblige parfois à faire très vite la différence entre le plan préparé et les moyens dont vous disposez encore. Le rêve peut donner une forme à cette réorganisation.",
      "Le reçu du bagage est le seul lien qui vous reste avec la valise. Vérifier le numéro ou garder le papier à portée de main vous donne quelque chose de précis à faire pendant l’attente.",
      "Dans une lecture musulmane, le rêve peut inviter à peser la valeur des choses confiées, l’effort que vous faites pour les retrouver et ce qu’une personne peut partager avec vous pendant l’attente.",
      "Une perspective biblique peut s’attarder sur le voyage qui continue avec ce que vous avez en main. Ce trajet peut aussi faire apparaître les attentions qui vous permettent de traverser le manque.",
      "Indiquez le premier objet que vous auriez voulu récupérer et une chose que vous auriez choisie pour pouvoir vous passer de la valise une nuit.",
    ],
    [
      ["Voir une valise presque identique passer devant vous", "Vous reconnaissez la forme générale, et un détail personnel reste décisif à vos yeux."],
      ["Demander à un proche de vous prêter de quoi passer la nuit", "La scène peut rendre très concret le mouvement par lequel vous acceptez de vous appuyer sur quelqu’un."],
    ],
    [
      ["Que change le fait que je retrouve la valise à la fin ?", "Les gestes accomplis pendant l’absence conservent leur intérêt. Repérez si les retrouvailles soulagent une inquiétude précise ou vous ramènent à votre plan de départ."],
    ],
  ),

  "boarding-a-plane": frenchArticle(
    "Rêver d’embarquer dans un avion : le seuil du départ",
    "La porte s’ouvre, la passerelle rapproche de l’appareil. Reprenez le mouvement où le départ devient enfin une action.",
    "Embarquer peut faire sentir le moment où vous cessez de préparer un trajet et où vous entrez réellement dans les conditions du départ.",
    [
      "Vous posez le pied sur la passerelle et le brouhaha du terminal cesse derrière vous. Vous pouvez toujours voir l’aire de stationnement à travers la vitre, mais vous avancez déjà au rythme de la file. Ce changement de côté donne souvent au rêve sa force.",
      "Si la scène vous laisse courir jusqu’au seuil avec encore des indications à lire, la [course dans l’aéroport](/dreams/running-through-airport) éclaire ce qui se joue juste avant.",
      "Embarquer peut susciter une détente et augmenter la tension quelques mètres plus tard. Souvenez-vous du premier geste qui rend votre présence dans l’appareil réelle. Trouver la place ou faire un signe à quelqu’un n’ont pas la même teneur.",
      "Il arrive qu’une décision très préparée change de consistance quand vous faites le mouvement que tout le monde peut voir. Le rêve peut revivre ce passage du côté du corps, de l’allure et de la respiration.",
      "Une passerelle relie des lieux tout en fermant peu à peu le champ des possibles. Vérifiez si votre rêve faisait de cette limite une sécurité ou un resserrement.",
      "Dans une lecture musulmane, l’intention du voyage peut redevenir sensible au moment où vous agissez. Accueillez la question de ce que vous souhaitiez réellement faire de ce départ.",
      "Dans une perspective biblique, le pas pris vers l’inconnu peut donner une forme concrète à la confiance, même lorsque vous gardez le regard tourné vers ceux que vous quittez.",
      "Inscrivez la dernière chose que vous avez vue en restant au sol et la première qui vous a fait dire intérieurement que le trajet avait commencé.",
    ],
    [
      ["Embarquer avec un proche et découvrir des sièges séparés", "La scène montre un départ partagé dont chaque personne va tout de même vivre certaines étapes à sa place."],
      ["Être le premier à monter dans l’appareil", "Le calme de l’avion presque vide peut vous laisser un moment pour vous rendre compte de ce que vous venez de décider."],
      ["Prendre votre place et aider quelqu’un à trouver la sienne", "Votre propre engagement devient un espace où vous pouvez déjà faire une place à un autre trajet."],
    ],
    [
      ["Si l’avion ne décolle pas, faut-il parler d’un départ bloqué ?", "Le rêve s’intéresse peut-être précisément au moment où vous montez à bord. Reprenez ce qui a changé dans vos gestes avant même qu’un décollage devienne nécessaire."],
    ],
  ),
};
