import type { Locale } from "@/lib/i18n/config";
import { MAJOR_ARCANA, type MajorArcanaId } from "./deck";

type GuideCopy = {
  hubTitle: string; hubDescription: string; guideTitle: string; guideIntro: string;
  stepImage: string; stepMeaning: string; stepQuestion: string; browseTitle: string;
  cardTitle: (name: string) => string; symbolism: string; contexts: string;
  relationships: string; work: string; resources: string; innerLife: string;
  reflection: string; back: string; next: string; previous: string;
  draw: string; explore: string; generalMeaning: string;
};

export const tarotGuideCopy: Record<Locale, GuideCopy> = {
  ja: {
    hubTitle: "タロット大アルカナ22枚の意味", hubDescription: "大アルカナ22枚の意味と、絵に描かれたモチーフを読み解きます。",
    guideTitle: "大アルカナ入門", guideIntro: "大アルカナは、新しい一歩を踏み出す「愚者」から、一つの旅を締めくくる「世界」までの22枚です。ここでは各カードの一般的な意味を紹介します。今日の占いは「今日のカードを引く」から読めます。",
    stepImage: "絵の中で気になるものや、対照的なものを探す。", stepMeaning: "カードの意味を、自分を振り返るための視点として読む。", stepQuestion: "その視点から、いま選べる小さな行動を考える。",
    browseTitle: "22枚のカードを見る", cardTitle: name => `${name}の意味｜タロット大アルカナ`, symbolism: "カードに描かれた象徴", contexts: "場面別の読み解き",
    relationships: "人間関係", work: "仕事とこれから", resources: "お金と手持ちの資源", innerLife: "心の動き", reflection: "心に留めたい問い",
    back: "大アルカナ一覧", next: "次のカード", previous: "前のカード", draw: "今日のカードを引く", explore: "このカードを詳しく見る", generalMeaning: "カードの基本の意味",
  },
  en: {
    hubTitle: "Major Arcana tarot card meanings", hubDescription: "Explore all 22 Major Arcana cards, their symbols, and what each can bring to a reflective reading.",
    guideTitle: "A guide to the Major Arcana", guideIntro: "The Major Arcana follows a journey from the Fool's first step to the World's sense of completion. These pages explain each card's general meaning. Draw today's card for a separate daily reading.",
    stepImage: "Notice the image and its central tension.", stepMeaning: "Read the meaning as an invitation, not an outcome.", stepQuestion: "Ask what one practical choice the card brings into focus.", browseTitle: "Explore the 22 cards",
    cardTitle: name => `${name} tarot card meaning`, symbolism: "The card's symbolism", contexts: "What this card may bring into focus",
    relationships: "Relationships", work: "Work and direction", resources: "Resources and choices", innerLife: "Inner life", reflection: "A question to carry",
    back: "All Major Arcana cards", next: "Next card", previous: "Previous card", draw: "Draw today's card", explore: "Explore this card", generalMeaning: "General card meaning",
  },
  es: {
    hubTitle: "Significado de los Arcanos Mayores del tarot", hubDescription: "Conoce las 22 cartas de los Arcanos Mayores, sus símbolos y las preguntas que pueden abrir en una lectura reflexiva.",
    guideTitle: "Guía de los Arcanos Mayores", guideIntro: "Los Arcanos Mayores recorren un camino que va del primer paso del Loco a la plenitud del Mundo. Estas páginas explican el significado general de cada carta. Descubre la carta de hoy para leer una interpretación diaria diferente.",
    stepImage: "Observa la imagen y la tensión que contiene.", stepMeaning: "Lee el significado como una invitación, no como un destino.", stepQuestion: "Pregúntate qué decisión concreta ilumina la carta.", browseTitle: "Explora las 22 cartas",
    cardTitle: name => `Significado de ${name} en el tarot`, symbolism: "El simbolismo de la carta", contexts: "Qué puede ayudarte a mirar",
    relationships: "Relaciones", work: "Trabajo y rumbo", resources: "Recursos y decisiones", innerLife: "Mundo interior", reflection: "Una pregunta para llevar contigo",
    back: "Todos los Arcanos Mayores", next: "Carta siguiente", previous: "Carta anterior", draw: "Descubre la carta de hoy", explore: "Explora esta carta", generalMeaning: "Significado general de la carta",
  },
  ar: {
    hubTitle: "معاني بطاقات الأركانا الكبرى في التاروت", hubDescription: "تعرّف على البطاقات الاثنتين والعشرين من الأركانا الكبرى، ورموزها وما قد تفتحه من أسئلة للتأمل.",
    guideTitle: "دليل الأركانا الكبرى", guideIntro: "تروي الأركانا الكبرى رحلة تبدأ بخطوة الأحمق وتنتهي باكتمال العالم. تقدم هذه الصفحات شرحًا عامًا لمعنى كل بطاقة. اكشف بطاقة اليوم لقراءة يومية مختلفة.",
    stepImage: "تأمل الصورة وما فيها من توتر أو توازن.", stepMeaning: "اقرأ المعنى بوصفه دعوة، لا نتيجة محتومة.", stepQuestion: "اسأل نفسك أي خطوة عملية تسلط البطاقة عليها الضوء.", browseTitle: "استكشف البطاقات الاثنتين والعشرين",
    cardTitle: name => `معنى بطاقة ${name} في التاروت`, symbolism: "رموز البطاقة", contexts: "ما الذي تدعوك البطاقة إلى ملاحظته؟",
    relationships: "العلاقات", work: "العمل والاتجاه", resources: "الموارد والقرارات", innerLife: "العالم الداخلي", reflection: "سؤال للتأمل",
    back: "جميع بطاقات الأركانا الكبرى", next: "البطاقة التالية", previous: "البطاقة السابقة", draw: "اكشف بطاقة اليوم", explore: "استكشف هذه البطاقة", generalMeaning: "المعنى العام للبطاقة",
  },
  pt: {
    hubTitle: "Significados das cartas dos Arcanos Maiores", hubDescription: "Conheça as 22 cartas dos Arcanos Maiores, seus símbolos e as reflexões que cada uma pode despertar.",
    guideTitle: "Guia dos Arcanos Maiores", guideIntro: "Os Arcanos Maiores acompanham uma jornada que vai do primeiro passo do Louco à conclusão do Mundo. Estas páginas explicam o significado geral de cada carta. Revele a carta de hoje para uma leitura diária diferente.",
    stepImage: "Observe a imagem e a tensão que ela apresenta.", stepMeaning: "Leia o significado como um convite, não como um destino.", stepQuestion: "Pergunte qual escolha prática a carta ajuda a enxergar.", browseTitle: "Explore as 22 cartas",
    cardTitle: name => `Significado de ${name} no tarô`, symbolism: "Os símbolos da carta", contexts: "O que esta carta pode iluminar",
    relationships: "Relacionamentos", work: "Trabalho e direção", resources: "Recursos e escolhas", innerLife: "Vida interior", reflection: "Uma pergunta para levar com você",
    back: "Todos os Arcanos Maiores", next: "Próxima carta", previous: "Carta anterior", draw: "Revele a carta de hoje", explore: "Explore esta carta", generalMeaning: "Significado geral da carta",
  },
  de: {
    hubTitle: "Bedeutung der 22 Großen Arkana", hubDescription: "Entdecke die 22 Karten der Großen Arkana, ihre Symbole und die Fragen, die sie für eine achtsame Deutung öffnen.",
    guideTitle: "Ein Wegweiser durch die Großen Arkana", guideIntro: "Die Großen Arkana erzählen einen Weg vom ersten Schritt des Narren bis zum Abschluss der Welt. Diese Seiten erklären die allgemeine Bedeutung jeder Karte. Zieh deine Tageskarte für eine gesonderte Deutung des Tages.",
    stepImage: "Betrachte das Bild und seine innere Spannung.", stepMeaning: "Lies die Deutung als Anregung, nicht als festes Ergebnis.", stepQuestion: "Frage dich, welche konkrete Entscheidung die Karte beleuchtet.", browseTitle: "Entdecke alle 22 Karten",
    cardTitle: name => `${name}: Bedeutung der Tarotkarte`, symbolism: "Die Symbolik der Karte", contexts: "Was diese Karte sichtbar machen kann",
    relationships: "Beziehungen", work: "Arbeit und Richtung", resources: "Mittel und Entscheidungen", innerLife: "Innenleben", reflection: "Eine Frage zum Mitnehmen",
    back: "Alle Großen Arkana", next: "Nächste Karte", previous: "Vorherige Karte", draw: "Zieh deine Tageskarte", explore: "Karte entdecken", generalMeaning: "Allgemeine Kartenbedeutung",
  },
  ru: {
    hubTitle: "Значения 22 карт Старших Арканов", hubDescription: "Познакомьтесь со всеми 22 картами Старших Арканов, их символами и вопросами, которые они помогают обдумать.",
    guideTitle: "Путеводитель по Старшим Арканам", guideIntro: "Старшие Арканы ведут от первого шага Шута до завершённости Мира. Здесь объясняется общее значение каждой карты. Откройте карту дня, чтобы прочитать отдельное толкование на сегодня.",
    stepImage: "Заметьте образ и заложенное в нём противоречие.", stepMeaning: "Читайте значение как приглашение задуматься, а не как итог.", stepQuestion: "Спросите себя, какое конкретное решение карта помогает увидеть.", browseTitle: "Все 22 карты",
    cardTitle: name => `${name}: значение карты Таро`, symbolism: "Символика карты", contexts: "На что предлагает взглянуть карта",
    relationships: "Отношения", work: "Работа и направление", resources: "Ресурсы и выбор", innerLife: "Внутренний мир", reflection: "Вопрос для размышления",
    back: "Все Старшие Арканы", next: "Следующая карта", previous: "Предыдущая карта", draw: "Открыть карту дня", explore: "Узнать о карте", generalMeaning: "Общее значение карты",
  },
  fr: {
    hubTitle: "Signification des 22 Arcanes majeurs du tarot", hubDescription: "Explorez les 22 cartes des Arcanes majeurs, leurs symboles et les pistes de réflexion qu’elles ouvrent.",
    guideTitle: "Guide des Arcanes majeurs", guideIntro: "Les Arcanes majeurs tracent un parcours du premier pas du Mat jusqu’à l’accomplissement du Monde. Ces pages présentent le sens général de chaque carte. Tirez la carte du jour pour une lecture quotidienne distincte.",
    stepImage: "Observez l’image et la tension centrale qu’elle met en scène.", stepMeaning: "Lisez le sens comme une invitation, non comme un verdict.", stepQuestion: "Demandez-vous quel choix concret la carte met en lumière.", browseTitle: "Explorer les 22 cartes",
    cardTitle: name => `${name} : signification de la carte de tarot`, symbolism: "Symbolique de la carte", contexts: "Ce que cette carte peut éclairer",
    relationships: "Relations", work: "Travail et direction", resources: "Ressources et choix", innerLife: "Vie intérieure", reflection: "Une question à garder en tête",
    back: "Tous les Arcanes majeurs", next: "Carte suivante", previous: "Carte précédente", draw: "Tirer la carte du jour", explore: "Découvrir cette carte", generalMeaning: "Signification générale de la carte",
  },
};

const cues: Record<Locale, readonly string[]> = {
  ja: [
    "開けた道には可能性が広がります。次の一歩には注意も必要です。", "テーブルの道具が、考えていたことを行動に移す力を示します。", "見える世界と言葉にならない感覚の間に、静かな境目があります。",
    "庭の実りは、日々の手入れと待つ時間があってこそ育ちます。", "頑丈な椅子は、人を守る秩序や、暮らしを支える枠組みを思わせます。", "教える人の姿は、知恵を受け継ぐことと、問い直す自由を示します。",
    "向き合う二人の姿から、人とのつながりの中で選ぶことを考えます。", "異なる方向を向く力がまとまったとき、戦車は前に進みます。", "獅子に添えられたやさしい手が、相手を押さえつけずに向き合う勇気を示します。",
    "ランタンは遠くまで照らしませんが、次の一歩を考えるには十分です。", "回り続ける輪は、どんな立場も状況も、永遠には続かないことを思わせます。", "天秤は、事実と選択の結果を公平に見直すよう促します。",
    "逆さまの視界から、同じ試みを続けるだけでは見えないものが見えてきます。", "何かの終わりが、変化のための場所を空けます。文字どおりの死を表すものではありません。", "器から器へ流れる水は、少しずつ調整することで生まれる釣り合いを示します。",
    "鎖の絵は、名前をつけないうちに力を増した習慣を思わせます。", "崩れる塔は、安定していると思っていた土台を見直すきっかけになります。", "暗い空に残る小さな光は、手入れを続けたい希望を示します。",
    "月明かりの道では輪郭がぼやけ、目にしたものの意味が一つに定まりません。", "太陽の下では、育ってきたものや、分かち合いたい喜びが見えやすくなります。", "呼びかけに目を覚ます姿は、過去の経験を見直し、新たに応えることを促します。", "一つの輪が閉じると、別々だった経験がつながり、次に向かう準備が整います。",
  ],
  en: [
    "The open road suggests possibility; the step ahead still asks for attention.", "The tools on the table turn potential into deliberate action.", "A quiet threshold stands between what is visible and what is sensed.", "The garden suggests growth that depends on patient care.", "A firm seat evokes order that can protect without becoming rigid.", "The teacher points toward shared wisdom and the freedom to question it.", "Two figures bring the question of choice into the language of connection.", "The vehicle moves when opposing forces are given one direction.", "A gentle hand shows courage that does not need to overpower.", "The lantern gives enough light for one thoughtful step at a time.", "The turning circle reminds us that no position is permanent.", "The scales invite an honest look at evidence and consequence.", "An inverted view makes room for an answer that effort alone missed.", "An ending clears space; the card speaks of change, not literal death.", "Water passed between vessels suggests a measured, creative balance.", "The chains ask which habits still hold power only because they go unnamed.", "A broken structure exposes a truth that could not stay hidden.", "A small light after darkness makes renewal feel possible again.", "A winding path through shadow asks us to separate feeling from fact.", "Daylight makes it easier to see what can be celebrated and shared.", "The call to rise invites honest review rather than endless self-judgment.", "A complete circle honors the work already done before the next journey.",
  ],
  es: [
    "El camino abierto sugiere posibilidades; el paso siguiente aún pide atención.", "Las herramientas sobre la mesa convierten el potencial en acción consciente.", "Un umbral silencioso separa lo visible de aquello que se intuye.", "El jardín habla de un crecimiento que necesita cuidados constantes.", "Un asiento firme evoca un orden que protege sin volverse rígido.", "La figura del maestro recuerda la sabiduría compartida y el derecho a cuestionarla.", "Dos figuras sitúan la elección en el terreno de los vínculos.", "El vehículo avanza cuando fuerzas opuestas encuentran un rumbo común.", "Una mano amable muestra un valor que no necesita imponerse.", "La linterna alumbra lo suficiente para dar un paso meditado.", "La rueda recuerda que ninguna posición permanece para siempre.", "La balanza invita a mirar de frente los hechos y sus consecuencias.", "Ver el mundo al revés abre una respuesta que la insistencia no encontraba.", "Un final deja sitio a lo nuevo; la carta habla de cambio, no de muerte literal.", "El agua que pasa entre recipientes sugiere una medida creativa.", "Las cadenas preguntan qué hábito conserva poder porque aún no lo nombras.", "Una estructura rota deja al descubierto lo que ya no podía ocultarse.", "Una luz después de la oscuridad devuelve espacio a la esperanza.", "Un sendero entre sombras invita a distinguir lo que sientes de lo que sabes.", "La luz del día permite reconocer lo que merece celebrarse.", "La llamada a despertar propone revisar el pasado sin condenarte eternamente.", "Un círculo completo honra lo logrado antes de empezar otra etapa.",
  ],
  ar: [
    "يوحي الطريق المفتوح بالإمكانات، لكن الخطوة التالية تحتاج إلى انتباه.", "تُظهر الأدوات كيف تتحول القدرة إلى فعل مقصود.", "تقف عتبة هادئة بين ما تراه وما تشعر به في الداخل.", "تذكّر الحديقة بأن النمو يحتاج إلى رعاية وصبر.", "يوحي المقعد الثابت بنظام يحمي دون أن يتحول إلى قيد.", "تفتح صورة المعلم باب الحكمة المشتركة وحق التساؤل عنها.", "تضع صورتان معنى الاختيار داخل علاقة مع الآخرين.", "تتحرك العربة حين تتجه القوى المتعارضة نحو غاية واحدة.", "تُظهر اليد اللطيفة شجاعة لا تحتاج إلى قهر.", "يضيء المصباح ما يكفي لخطوة متأنية واحدة.", "تذكّر الدائرة الدوّارة بأن الأحوال لا تثبت على حال.", "يدعو الميزان إلى النظر بصدق في الوقائع والعواقب.", "تفتح النظرة المقلوبة احتمالًا لم تكشفه المحاولة المتكررة.", "تفسح النهاية مجالًا للتغيير؛ ولا تعني البطاقة موتًا حرفيًا.", "يوحي انتقال الماء بين إناءين بتوازن تصنعه العناية والتجربة.", "تسأل القيود عن العادات التي تبقى قوية لأننا لا نسميها.", "يكشف البناء المتصدع حقيقة لم يعد ممكنًا إخفاؤها.", "يعيد ضوء صغير بعد العتمة الإحساس بإمكان التجدد.", "يدعوك الطريق عبر الظلال إلى التفريق بين الشعور والحقيقة.", "يكشف ضوء النهار ما يستحق أن يُرى ويُحتفى به.", "يدعو النداء إلى مراجعة الماضي بصدق، لا إلى لوم النفس بلا نهاية.", "تكرّم الدائرة المكتملة ما أنجزته قبل أن تبدأ رحلة أخرى.",
  ],
  pt: [
    "O caminho aberto sugere possibilidades; o próximo passo ainda pede atenção.", "As ferramentas à vista transformam potencial em ação consciente.", "Um limiar silencioso separa o que se vê do que se pressente.", "O jardim fala de um crescimento que depende de cuidado paciente.", "Um assento firme sugere uma estrutura que protege sem endurecer.", "A figura do mestre aponta para a sabedoria partilhada e o direito de questioná-la.", "Duas figuras colocam a escolha no centro do encontro com o outro.", "O veículo avança quando forças diferentes seguem a mesma direção.", "Uma mão gentil mostra coragem sem necessidade de dominar.", "A lanterna ilumina o bastante para um passo refletido de cada vez.", "A roda lembra que nenhuma posição dura para sempre.", "A balança convida a examinar fatos e consequências com honestidade.", "Olhar de cabeça para baixo abre uma resposta que a pressa não encontrou.", "Um fim abre espaço para mudar; a carta não anuncia morte literal.", "A água entre recipientes sugere um equilíbrio construído aos poucos.", "As correntes perguntam que hábito ainda prende você por não ser nomeado.", "Uma estrutura rompida revela o que já não podia ficar escondido.", "Uma pequena luz depois da noite torna a renovação possível.", "O caminho na sombra pede que você distinga sentimento de fato.", "A luz do dia ajuda a reconhecer o que merece ser celebrado.", "O chamado a despertar convida a rever o passado sem condenação eterna.", "Um círculo completo honra o que foi feito antes da próxima jornada.",
  ],
  de: [
    "Der offene Weg steht für Möglichkeiten; der nächste Schritt verlangt trotzdem Aufmerksamkeit.", "Die Werkzeuge zeigen, wie aus Potenzial eine bewusste Handlung wird.", "Eine stille Schwelle liegt zwischen dem Sichtbaren und dem Geahnten.", "Der Garten erinnert an Wachstum, das geduldige Pflege braucht.", "Ein fester Sitz steht für Ordnung, die schützt, ohne starr zu werden.", "Die Lehrfigur verweist auf geteiltes Wissen und die Freiheit, es zu hinterfragen.", "Zwei Gestalten machen aus der Wahl eine Frage der Verbundenheit.", "Der Wagen kommt voran, wenn gegensätzliche Kräfte ein Ziel erhalten.", "Eine sanfte Hand zeigt Mut, der niemanden bezwingen muss.", "Die Laterne erhellt gerade genug für den nächsten bedachten Schritt.", "Das drehende Rad erinnert daran, dass kein Zustand ewig anhält.", "Die Waage lädt dazu ein, Fakten und Folgen ehrlich abzuwägen.", "Der umgekehrte Blick eröffnet, was bloße Anstrengung übersehen hat.", "Ein Ende schafft Raum für Wandel; die Karte kündigt keinen wörtlichen Tod an.", "Wasser zwischen Gefäßen steht für ein behutsam gefundenes Gleichgewicht.", "Die Ketten fragen, welche Gewohnheit Macht behält, weil sie unbenannt bleibt.", "Ein brüchiges Bauwerk legt frei, was sich nicht länger verbergen ließ.", "Ein kleines Licht nach dunkler Zeit lässt Erneuerung wieder denkbar werden.", "Ein Weg durch Schatten fordert dazu auf, Gefühl und Tatsache zu trennen.", "Tageslicht zeigt, was gesehen und gefeiert werden darf.", "Der Ruf zum Aufbruch lädt zu ehrlicher Rückschau ohne endlose Selbstanklage ein.", "Ein geschlossener Kreis würdigt das Erreichte vor der nächsten Reise.",
  ],
  ru: [
    "Открытая дорога обещает возможности, но следующий шаг всё равно требует внимания.", "Инструменты показывают, как намерение превращается в осознанное действие.", "Тихий порог отделяет видимое от того, что пока лишь чувствуется.", "Сад напоминает: росту нужны терпение и постоянная забота.", "Прочное место говорит о порядке, который защищает, но не сковывает.", "Образ учителя напоминает об общем опыте и праве задавать вопросы.", "Две фигуры связывают выбор с близостью и общими ценностями.", "Колесница движется, когда разные силы направлены к одной цели.", "Бережное прикосновение показывает силу без принуждения.", "Фонарь освещает ровно столько, сколько нужно для следующего шага.", "Вращающееся колесо напоминает: ни одно положение не длится вечно.", "Весы предлагают честно рассмотреть факты и последствия.", "Перевёрнутый взгляд помогает увидеть то, чего не давали заметить усилия.", "Конец освобождает место переменам; карта не предвещает буквальную смерть.", "Вода между сосудами говорит о равновесии, которое находят постепенно.", "Цепи задают вопрос: какая привычка держит вас, пока остаётся безымянной?", "Разрушенная постройка открывает правду, которую уже нельзя было скрывать.", "Небольшой свет после темноты возвращает ощущение возможности обновления.", "Тропа в тени просит отличать чувство от установленного факта.", "Дневной свет помогает заметить то, что стоит разделить и отпраздновать.", "Призыв проснуться предлагает честно оглянуться назад без бесконечного самоосуждения.", "Замкнутый круг даёт время признать сделанное прежде, чем идти дальше.",
  ],
  fr: [
    "La route ouverte évoque les possibles ; le pas suivant demande tout de même de l’attention.", "Les outils sur la table transforment le potentiel en action réfléchie.", "Un seuil silencieux se tient entre ce qui est visible et ce qui se pressent.", "Le jardin rappelle une croissance qui dépend d’un soin patient.", "Un siège solide évoque un ordre qui protège sans devenir rigide.", "La figure du maître renvoie à la sagesse partagée et à la liberté de la questionner.", "Deux figures placent la question du choix dans le langage du lien.", "Le véhicule avance lorsque des forces opposées reçoivent une même direction.", "Une main douce montre un courage qui n’a pas besoin de dominer.", "La lanterne éclaire juste assez pour faire un pas réfléchi à la fois.", "La roue qui tourne rappelle qu’aucune position n’est définitive.", "La balance invite à examiner honnêtement les faits et leurs conséquences.", "Un regard inversé laisse apparaître une réponse que l’effort seul a manquée.", "Une fin libère de l’espace ; la carte parle de changement, non de mort littérale.", "L’eau qui passe d’un vase à l’autre suggère un équilibre mesuré et créatif.", "Les chaînes demandent quelles habitudes gardent du pouvoir faute d’être nommées.", "Une structure brisée met au jour une vérité qui ne pouvait rester cachée.", "Une petite lumière après l’obscurité rend le renouveau de nouveau pensable.", "Un sentier sinueux dans l’ombre invite à distinguer le ressenti des faits.", "La lumière du jour aide à voir ce qui mérite d’être célébré et partagé.", "L’appel à se relever invite à un bilan sincère plutôt qu’à un jugement sans fin.", "Un cercle achevé honore le travail accompli avant le prochain voyage.",
  ],
};

export function tarotSymbolCue(locale: Locale, cardId: MajorArcanaId): string {
  return cues[locale][MAJOR_ARCANA.findIndex(card => card.id === cardId)] ?? "";
}

export function tarotGuideCueCount(locale: Locale): number {
  return cues[locale].length;
}

const questions: Record<Locale, readonly string[]> = {
  ja: [
    "すべてが分かる前でも、始められることは何ですか？", "もう持っている力のうち、今日どれを使えそうですか？", "心の中では分かっていても、まだ口にしていないことはありますか？",
    "これからも育つように、何にもう少し手をかけたいですか？", "どこに境界線を引くと、少し安心できそうですか？", "受け継いだ教えのうち、今も役立つものと、問い直したいものは何ですか？",
    "人との関係で、自分の価値観にかなう選択は何でしょうか？", "いくつものことに分かれている力を、どこに向けたいですか？", "反発に穏やかに向き合ったら、何が変わりそうですか？",
    "ひとりで静かに過ごす時間に、何が見えてきそうですか？", "状況が変わる中で、いま自分で選べることは何でしょうか？", "決める前に、どんな影響や結果まで考えておきたいですか？",
    "無理に進めるのをやめると、何が見えてきそうですか？", "何を終わらせると、新しいことに場所を空けられますか？", "違って見える二つの必要を、どうすれば両立できますか？",
    "名前をつけると少し距離を置けそうな習慣はありますか？", "もっと確かな土台をつくるには、何を認める必要がありますか？", "小さくても失いたくない希望を、今日どう育てられそうですか？",
    "感じていることのうち、事実と照らし合わせたいことは何ですか？", "人に伝えて、一緒に喜びたいことは何ですか？", "過去にとどまらずに、そこから持っていける学びは何ですか？", "やり終えたことは何ですか。次はどんな一歩を選びますか？",
  ],
  en: [
    "What could you begin before you know every answer?", "Which skill is ready to become an action?", "What do you know quietly but have not yet said aloud?", "What needs your attention to keep growing?", "Where would a clear boundary help you feel steadier?", "Which teaching serves you, and which deserves a question?", "What choice reflects your values in a relationship?", "Where can you give your energy one clear direction?", "What changes when you respond gently to resistance?", "What can a little solitude help you understand?", "What can you influence while circumstances change?", "What consequence should be part of your decision?", "What becomes visible when you stop forcing progress?", "What are you ready to let end so something can change?", "What two needs could you bring into balance?", "Which habit would lose strength if you named it?", "What truth is asking for a more honest foundation?", "What small sign of hope can you nurture today?", "What feeling needs checking against the facts?", "What joy deserves to be noticed and shared?", "What can you learn from the past without staying there?", "What have you completed, and what comes next?",
  ],
  es: [
    "¿Qué podrías empezar sin tener todas las respuestas?", "¿Qué capacidad está lista para convertirse en acción?", "¿Qué sabes en silencio y aún no has dicho?", "¿Qué necesita tu atención para seguir creciendo?", "¿Dónde te ayudaría un límite más claro?", "¿Qué enseñanza te sirve y cuál merece una pregunta?", "¿Qué elección refleja tus valores en una relación?", "¿Hacia dónde puedes dirigir tu energía con claridad?", "¿Qué cambia si respondes con calma a la resistencia?", "¿Qué puedes comprender mejor en un momento de soledad?", "¿Qué puedes decidir mientras cambian las circunstancias?", "¿Qué consecuencia debe entrar en tu decisión?", "¿Qué aparece cuando dejas de forzar el avance?", "¿Qué estás dispuesto a cerrar para abrir un cambio?", "¿Qué dos necesidades podrías equilibrar?", "¿Qué hábito perdería fuerza si le pusieras nombre?", "¿Qué verdad pide una base más honesta?", "¿Qué pequeña señal de esperanza puedes cuidar hoy?", "¿Qué emoción necesitas contrastar con los hechos?", "¿Qué alegría merece ser vista y compartida?", "¿Qué puedes aprender del pasado sin quedarte allí?", "¿Qué has completado y qué viene después?",
  ],
  ar: [
    "ما الذي يمكنك أن تبدأه قبل أن تعرف كل الإجابات؟", "أي مهارة لديك مستعدة لتتحول إلى فعل؟", "ما الذي تعرفه في داخلك ولم تقله بعد؟", "ما الذي يحتاج إلى رعايتك ليواصل النمو؟", "أين يمنحك وضع حد واضح شعورًا بالثبات؟", "أي تعليم يفيدك وأيهما يحتاج إلى سؤال؟", "أي اختيار يعبّر عن قيمك في علاقتك بالآخرين؟", "إلى أين تستطيع توجيه طاقتك بوضوح؟", "ماذا يتغير إذا واجهت المقاومة بلطف؟", "ماذا يمكن أن تفهم أكثر في لحظة من الخلوة؟", "ما الذي تستطيع اختياره بينما تتغير الظروف؟", "ما العاقبة التي ينبغي أن تدخل في قرارك؟", "ماذا يظهر عندما تتوقف عن فرض التقدم؟", "ما الذي أنت مستعد لإنهائه كي يبدأ التغيير؟", "ما الحاجتان اللتان يمكنك الموازنة بينهما؟", "أي عادة تضعف قوتها إذا سمّيتها بوضوح؟", "أي حقيقة تحتاج إلى أساس أكثر صدقًا؟", "ما علامة الأمل الصغيرة التي يمكنك رعايتها اليوم؟", "أي شعور يحتاج إلى مقارنة بالوقائع؟", "أي فرح يستحق أن تراه وتشاركه؟", "ماذا يمكنك أن تتعلم من الماضي دون البقاء فيه؟", "ما الذي أكملته، وما الخطوة التالية؟",
  ],
  pt: [
    "O que você pode começar antes de ter todas as respostas?", "Qual habilidade está pronta para virar ação?", "O que você sabe em silêncio e ainda não disse?", "O que precisa de cuidado para continuar crescendo?", "Onde um limite claro traria mais firmeza?", "Qual ensinamento ajuda você e qual merece ser questionado?", "Que escolha expressa seus valores em uma relação?", "Para onde você pode direcionar sua energia?", "O que muda quando você responde à resistência com gentileza?", "O que um momento a sós pode ajudar você a entender?", "O que está ao seu alcance enquanto as circunstâncias mudam?", "Que consequência precisa entrar na sua decisão?", "O que aparece quando você para de forçar o avanço?", "O que você está pronto para encerrar e transformar?", "Que duas necessidades você pode equilibrar?", "Que hábito perderia força se você desse nome a ele?", "Que verdade pede uma base mais honesta?", "Que pequeno sinal de esperança você pode cuidar hoje?", "Que sentimento precisa ser comparado com os fatos?", "Que alegria merece ser vista e compartilhada?", "O que o passado ensina sem prender você a ele?", "O que você concluiu, e qual é o próximo passo?",
  ],
  de: [
    "Was könntest du beginnen, bevor du alle Antworten kennst?", "Welche Fähigkeit möchte jetzt in eine Handlung münden?", "Was weißt du im Stillen, ohne es bisher auszusprechen?", "Was braucht deine Pflege, um weiter zu wachsen?", "Wo würde dir eine klare Grenze Halt geben?", "Welche Lehre hilft dir, und welche darfst du hinterfragen?", "Welche Entscheidung entspricht deinen Werten in einer Beziehung?", "Wohin kannst du deine Kraft bewusst lenken?", "Was ändert sich, wenn du Widerstand freundlich begegnest?", "Was hilft dir ein Moment allein zu verstehen?", "Was kannst du entscheiden, während sich die Umstände ändern?", "Welche Folge solltest du in deine Entscheidung einbeziehen?", "Was siehst du, wenn du Fortschritt nicht erzwingst?", "Was darf enden, damit sich etwas wandeln kann?", "Welche zwei Bedürfnisse könntest du ausgleichen?", "Welche Gewohnheit verliert Macht, sobald du sie benennst?", "Welche Wahrheit verlangt nach einem ehrlicheren Fundament?", "Welchen kleinen Hoffnungsschimmer kannst du heute pflegen?", "Welches Gefühl solltest du an den Fakten prüfen?", "Welche Freude darf gesehen und geteilt werden?", "Was kannst du aus der Vergangenheit lernen, ohne dort zu bleiben?", "Was hast du vollendet, und welcher Schritt folgt nun?",
  ],
  ru: [
    "Что можно начать, даже не зная всех ответов?", "Какой навык уже пора применить на деле?", "Что вы знаете в глубине души, но ещё не произнесли?", "Что нуждается в вашей заботе, чтобы расти дальше?", "Где ясная граница поможет обрести опору?", "Какой совет вам полезен, а какой стоит проверить?", "Какой выбор отвечает вашим ценностям в отношениях?", "Куда вы можете направить силы с ясной целью?", "Что изменится, если встретить сопротивление мягко?", "Что поможет понять время, проведённое наедине с собой?", "Что вы можете решить, пока обстоятельства меняются?", "Какие последствия важно учесть в вашем решении?", "Что станет видно, если перестать торопить события?", "Что пора завершить, чтобы освободить место переменам?", "Какие две потребности можно уравновесить?", "Какая привычка ослабнет, если назвать её прямо?", "Какая правда требует более честного основания?", "Какой маленький знак надежды можно поддержать сегодня?", "Какое чувство стоит сверить с фактами?", "Какую радость важно заметить и разделить?", "Чему учит прошлое, если не оставаться в нём?", "Что вы завершили и какой шаг будет следующим?",
  ],
  fr: [
    "Que pourriez-vous commencer avant d’avoir toutes les réponses ?", "Quelle compétence est prête à devenir un acte concret ?", "Que savez-vous en silence sans l’avoir encore dit à voix haute ?", "Qu’est-ce qui a besoin de votre attention pour continuer à grandir ?", "Où une limite claire vous aiderait-elle à vous sentir plus stable ?", "Quel enseignement vous sert encore, et lequel mérite d’être questionné ?", "Quel choix reflète vos valeurs dans une relation ?", "Où pouvez-vous donner à votre énergie une direction claire ?", "Qu’est-ce qui change lorsque vous répondez avec douceur à une résistance ?", "Qu’est-ce qu’un peu de solitude peut vous aider à comprendre ?", "Sur quoi pouvez-vous agir pendant que les circonstances évoluent ?", "Quelle conséquence devrait faire partie de votre décision ?", "Qu’est-ce qui devient visible lorsque vous cessez de forcer les choses ?", "Qu’êtes-vous prêt à laisser s’achever pour qu’un changement advienne ?", "Quels deux besoins pourriez-vous équilibrer ?", "Quelle habitude perdrait de son emprise si vous la nommiez ?", "Quelle vérité demande une base plus sincère ?", "Quel petit signe d’espoir pouvez-vous entretenir aujourd’hui ?", "Quel ressenti mérite d’être confronté aux faits ?", "Quelle joie mérite d’être remarquée et partagée ?", "Que pouvez-vous apprendre du passé sans y rester ?", "Qu’avez-vous accompli, et quelle est la prochaine étape ?",
  ],
};

export function tarotReflectionQuestion(locale: Locale, cardId: MajorArcanaId): string {
  return questions[locale][MAJOR_ARCANA.findIndex(card => card.id === cardId)] ?? "";
}

export function tarotGuideQuestionCount(locale: Locale): number {
  return questions[locale].length;
}
