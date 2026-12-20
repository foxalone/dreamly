import type { DictionaryLocale, Locale } from "./config";

export type FaithSlug = "biblical" | "islamic" | "spiritual";

export type FaithCopy = {
  heading: string;
  perspectiveLabel: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
};

const FAITH: Record<DictionaryLocale, Record<FaithSlug, FaithCopy>> = {
  en: {
    biblical: {
      heading: "Biblical Dream Meanings",
      perspectiveLabel: "Biblical meaning",
      seoTitle: "Biblical Dream Meanings: Scripture, Wisdom & Hope",
      seoDescription:
        "Dreams about snakes, water, death, fire, and weddings through scripture — wisdom and hope rather than a fixed code for every image.",
      intro: [
        "Scripture treats some dreams as significant — Joseph's sheaves, Pharaoh's cattle, the warnings given to the Magi — while never suggesting that every dream is a message. A biblical approach to a modern dream is therefore careful: it weighs the symbol against scriptural themes, the dreamer's circumstances, prayer, and wise counsel rather than reading it as a private prophecy.",
        "Each symbol below links to a full biblical reflection alongside its psychological, spiritual, and Islamic readings, so the same dream can be considered from several angles before any conclusion is drawn.",
      ],
    },
    islamic: {
      heading: "Islamic Dream Meanings",
      perspectiveLabel: "Islamic meaning",
      seoTitle: "Islamic Dream Meanings: Symbols, Scenarios & Readings",
      seoDescription:
        "Dreams about snakes, water, teeth, fire, and marriage in Islamic interpretation — without treating the image as a verdict.",
      intro: [
        "The Islamic tradition distinguishes between three kinds of dreams: truthful dreams regarded as glad tidings, dreams that arise from the self and its daily concerns, and distressing dreams. Interpretation is approached with humility — a dream is never treated as certain knowledge of the unseen, is not evidence against another person, and should be shared only with someone trustworthy.",
        "Each symbol below links to a full Islamic reflection presented alongside psychological, spiritual, and biblical readings, so interpretation stays grounded rather than fearful.",
      ],
    },
    spiritual: {
      heading: "Spiritual Dream Meanings",
      perspectiveLabel: "Spiritual meaning",
      seoTitle: "Spiritual Dream Meanings: Growth & Attention",
      seoDescription:
        "Dreams about snakes, water, angels, fire, and death as spiritual invitations to reflection — not predictions of what will happen next.",
      intro: [
        "A spiritual reading of a dream asks a different question than prediction: not \"what will happen?\" but \"what quality is this season of life asking me to practice?\" Patience, courage, release, protection, gratitude, discernment — a vivid symbol often marks the place where one of these is needed.",
        "Each symbol below links to a full spiritual reflection alongside its psychological, Islamic, and biblical readings, so the interpretation deepens awareness instead of creating fear.",
      ],
    },
  },
  es: {
    biblical: {
      heading: "Significados bíblicos de los sueños",
      perspectiveLabel: "Lectura bíblica",
      seoTitle: "Significado bíblico de los sueños: escritura y esperanza",
      seoDescription:
        "Soñar con serpientes, agua, muerte, fuego o bodas a la luz de la escritura: sabiduría y esperanza, no un código fijo.",
      intro: [
        "La escritura trata algunos sueños como significativos — las gavillas de José, el ganado de Faraón, las advertencias a los magos — y nunca dice que todo sueño sea un mensaje. Una lectura bíblica de un sueño de hoy es por eso cuidadosa: sopesa el símbolo junto a los temas de la escritura, las circunstancias de quien sueña, la oración y el consejo sabio, en vez de leerlo como profecía privada.",
        "Cada símbolo enlaza con una reflexión bíblica completa junto a las lecturas psicológica, espiritual e islámica, para mirar el mismo sueño desde varios ángulos antes de concluir.",
      ],
    },
    islamic: {
      heading: "Significados islámicos de los sueños",
      perspectiveLabel: "Lectura islámica",
      seoTitle: "Significado islámico de los sueños: símbolos y lecturas",
      seoDescription:
        "Soñar con serpientes, agua, dientes, fuego o matrimonio en la tradición islámica, sin tratar la imagen como veredicto.",
      intro: [
        "La tradición islámica distingue tres clases de sueños: los veraces como buena nueva, los que nacen del yo y de las preocupaciones del día, y los que angustian. Se interpreta con humildad: un sueño no es saber cierto de lo oculto, no es prueba contra otra persona y solo se comparte con alguien de confianza.",
        "Cada símbolo enlaza con una reflexión islámica completa junto a las lecturas psicológica, espiritual y bíblica, para que la interpretación se mantenga serena y no temerosa.",
      ],
    },
    spiritual: {
      heading: "Significados espirituales de los sueños",
      perspectiveLabel: "Lectura espiritual",
      seoTitle: "Significado espiritual de los sueños: crecimiento y atención",
      seoDescription:
        "Soñar con serpientes, agua, ángeles, fuego o muerte como invitación a reflexionar, no como predicción.",
      intro: [
        "Una lectura espiritual no pregunta «qué va a pasar», sino «qué cualidad me pide practicar esta estación de la vida». Paciencia, valor, soltar, amparo, gratitud, discernimiento: un símbolo vivo suele marcar el lugar donde hace falta una de estas.",
        "Cada símbolo enlaza con una reflexión espiritual completa junto a las lecturas psicológica, islámica y bíblica, para profundizar la atención en vez de crear miedo.",
      ],
    },
  },
  pt: {
    biblical: {
      heading: "Significados bíblicos dos sonhos",
      perspectiveLabel: "Leitura bíblica",
      seoTitle: "Significado bíblico dos sonhos: escritura e esperança",
      seoDescription:
        "Sonhar com cobras, água, morte, fogo ou casamento à luz da escritura: sabedoria e esperança, não um código fixo.",
      intro: [
        "A escritura trata alguns sonhos como significativos — os feixes de José, o gado do Faraó, os avisos aos magos — e nunca diz que todo sonho é uma mensagem. Uma leitura bíblica de um sonho de hoje é por isso cuidadosa: pesa o símbolo junto aos temas da escritura, às circunstâncias de quem sonha, à oração e ao conselho sábio, em vez de lê-lo como profecia privada.",
        "Cada símbolo liga a uma reflexão bíblica completa ao lado das leituras psicológica, espiritual e islâmica, para olhar o mesmo sonho de vários ângulos antes de concluir.",
      ],
    },
    islamic: {
      heading: "Significados islâmicos dos sonhos",
      perspectiveLabel: "Leitura islâmica",
      seoTitle: "Significado islâmico dos sonhos: símbolos e leituras",
      seoDescription:
        "Sonhar com cobras, água, dentes, fogo ou casamento na tradição islâmica, sem tratar a imagem como veredito.",
      intro: [
        "A tradição islâmica distingue três tipos de sonho: os verdadeiros como boa-nova, os que nascem do eu e das preocupações do dia, e os que angustiam. Interpreta-se com humildade: um sonho não é saber certo do invisível, não é prova contra outra pessoa e só se compartilha com alguém de confiança.",
        "Cada símbolo liga a uma reflexão islâmica completa ao lado das leituras psicológica, espiritual e bíblica, para que a interpretação permaneça serena, não temerosa.",
      ],
    },
    spiritual: {
      heading: "Significados espirituais dos sonhos",
      perspectiveLabel: "Leitura espiritual",
      seoTitle: "Significado espiritual dos sonhos: crescimento e atenção",
      seoDescription:
        "Sonhar com cobras, água, anjos, fogo ou morte como convite à reflexão, não como previsão.",
      intro: [
        "Uma leitura espiritual não pergunta «o que vai acontecer», e sim «que qualidade esta estação da vida me pede praticar». Paciência, coragem, soltar, amparo, gratidão, discernimento: um símbolo vivo costuma marcar o lugar onde falta uma dessas.",
        "Cada símbolo liga a uma reflexão espiritual completa ao lado das leituras psicológica, islâmica e bíblica, para aprofundar a atenção em vez de criar medo.",
      ],
    },
  },
  de: {
    biblical: {
      heading: "Biblische Traumbedeutungen",
      perspectiveLabel: "Biblische Lesart",
      seoTitle: "Biblische Traumdeutung: Schrift, Weisheit und Hoffnung",
      seoDescription:
        "Träume von Schlangen, Wasser, Tod, Feuer und Hochzeit im Licht der Schrift — Weisheit und Hoffnung, kein festes Codebuch.",
      intro: [
        "Die Schrift behandelt manche Träume als bedeutsam — Josefs Garben, die Kühe des Pharao, die Warnungen an die Magier — und behauptet nie, jeder Traum sei eine Botschaft. Eine biblische Lesart eines heutigen Traums ist deshalb behutsam: sie prüft das Bild an Schriftmotiven, an der Lage des Träumenden, am Gebet und am klugen Rat, statt es als private Weissagung zu lesen.",
        "Jedes Symbol führt zu einer vollständigen biblischen Reflexion neben psychologischer, spiritueller und islamischer Lesart, damit derselbe Traum von mehreren Seiten betrachtet wird, bevor ein Schluss gezogen wird.",
      ],
    },
    islamic: {
      heading: "Islamische Traumbedeutungen",
      perspectiveLabel: "Islamische Lesart",
      seoTitle: "Islamische Traumdeutung: Symbole und Lesarten",
      seoDescription:
        "Träume von Schlangen, Wasser, Zähnen, Feuer und Ehe in der islamischen Tradition — ohne das Bild als Urteil zu nehmen.",
      intro: [
        "Die islamische Überlieferung unterscheidet drei Arten von Träumen: wahrhaftige als frohe Botschaft, solche, die aus dem Selbst und den Sorgen des Tages kommen, und bedrängende. Man deutet mit Demut: ein Traum ist kein sicheres Wissen über das Verborgene, kein Beweis gegen einen anderen Menschen und wird nur einem Vertrauten anvertraut.",
        "Jedes Symbol führt zu einer vollständigen islamischen Reflexion neben psychologischer, spiritueller und biblischer Lesart, damit die Deutung geerdet bleibt und nicht ängstlich wird.",
      ],
    },
    spiritual: {
      heading: "Spirituelle Traumbedeutungen",
      perspectiveLabel: "Spirituelle Lesart",
      seoTitle: "Spirituelle Traumdeutung: Wachstum und Aufmerksamkeit",
      seoDescription:
        "Träume von Schlangen, Wasser, Engeln, Feuer und Tod als Einladung zur Reflexion — nicht als Vorhersage.",
      intro: [
        "Eine spirituelle Lesart fragt nicht «was wird geschehen?», sondern «welche Haltung verlangt diese Lebenszeit von mir?» Geduld, Mut, Loslassen, Schutz, Dank, Unterscheidung — ein lebendiges Bild markiert oft den Ort, an dem eines davon fehlt.",
        "Jedes Symbol führt zu einer vollständigen spirituellen Reflexion neben psychologischer, islamischer und biblischer Lesart, damit die Deutung Aufmerksamkeit vertieft statt Furcht zu nähren.",
      ],
    },
  },
  ru: {
    biblical: {
      heading: "Библейские значения снов",
      perspectiveLabel: "Библейское толкование",
      seoTitle: "Библейское толкование снов: Писание и надежда",
      seoDescription:
        "Сны о змее, воде, смерти, огне и свадьбе в свете Писания: мудрость и надежда, а не готовый ключ к каждому образу.",
      intro: [
        "В Писании некоторые сны значимы — снопы Иосифа, коровы фараона, предупреждение волхвам, — но нигде не сказано, что всякий сон есть весть свыше. Поэтому библейский взгляд на сегодняшний сон осторожен: образ сверяют с темами Писания, с обстоятельствами жизни, с молитвой и мудрым советом, а не принимают за личное пророчество.",
        "У каждого символа есть полное библейское размышление рядом с психологическим, духовным и исламским толкованием, чтобы один и тот же сон можно было рассмотреть с нескольких сторон, прежде чем делать выводы.",
      ],
    },
    islamic: {
      heading: "Исламские значения снов",
      perspectiveLabel: "Исламское толкование",
      seoTitle: "Исламское толкование снов: символы и значения",
      seoDescription:
        "Сны о змее, воде, зубах, огне и браке в исламской традиции — спокойно и без превращения образа в приговор.",
      intro: [
        "Исламская традиция различает три рода снов: благие видения, сны, рождённые из собственных мыслей и дневных забот, и тягостные сны. Толкуют их со смирением: сон не даёт достоверного знания о сокрытом, не служит уликой против другого человека, и делятся им только с тем, кому доверяют.",
        "У каждого символа есть полное исламское размышление рядом с психологическим, духовным и библейским толкованием, чтобы разбор сна успокаивал, а не пугал.",
      ],
    },
    spiritual: {
      heading: "Духовные значения снов",
      perspectiveLabel: "Духовное толкование",
      seoTitle: "Духовное толкование снов: рост и внимание",
      seoDescription:
        "Сны о змее, воде, ангелах, огне и смерти как приглашение к размышлению, а не предсказание того, что случится.",
      intro: [
        "Духовное толкование спрашивает не «что будет», а «какое качество сейчас просит воспитать в себе этот период жизни». Терпение, смелость, умение отпускать, защита своих границ, благодарность, рассудительность — яркий образ часто указывает на то, чего из этого не хватает.",
        "У каждого символа есть полное духовное размышление рядом с психологическим, исламским и библейским толкованием, чтобы разбор сна углублял внимание к себе, а не множил страх.",
      ],
    },
  },
  ar: {
    biblical: {
      heading: "المعاني الكتابية للأحلام",
      perspectiveLabel: "القراءة الكتابية",
      seoTitle: "التفسير الكتابي للأحلام: الكتاب والرجاء",
      seoDescription:
        "أحلام الثعبان والماء والموت والنار والزفاف في ضوء الكتاب: حكمة ورجاء لا شيفرة ثابتة لكل صورة.",
      intro: [
        "يعامل الكتاب بعض الأحلام بوصفها ذات شأن — حزم يوسف وبقر فرعون وتحذير المجوس — ولا يقول إن كل حلم رسالة. القراءة الكتابية لحلم اليوم لذلك متأنية: تزن الرمز بموضوعات الكتاب وظروف الرائي والصلاة والمشورة الحكيمة، لا تقرأه كنبوءة خاصة.",
        "كل رمز يصل إلى تأمل كتابي كامل إلى جانب القراءات النفسية والروحية والإسلامية، حتى يُنظر إلى الحلم ذاته من زوايا عدة قبل أي خلاصة.",
      ],
    },
    islamic: {
      heading: "المعاني الإسلامية للأحلام",
      perspectiveLabel: "القراءة الإسلامية",
      seoTitle: "التفسير الإسلامي للأحلام: رموز وقراءات",
      seoDescription:
        "أحلام الثعبان والماء والأسنان والنار والزواج في التقليد الإسلامي، دون اتخاذ الصورة حكمًا.",
      intro: [
        "يميّز التقليد الإسلامي ثلاثة أصناف: الرؤيا الصادقة بشرى، وأضغاثًا من النفس وهموم اليوم، وأحلامًا تُحزن. يُفسَّر بتواضع: الحلم ليس علمًا يقينيًا بالغيب، ولا بيّنة على أحد، ولا يُقصّ إلا على من يُوثق به.",
        "كل رمز يصل إلى تأمل إسلامي كامل إلى جانب القراءات النفسية والروحية والكتابية، ليبقى التفسير رصينًا لا مفزعًا.",
      ],
    },
    spiritual: {
      heading: "المعاني الروحية للأحلام",
      perspectiveLabel: "القراءة الروحية",
      seoTitle: "التفسير الروحي للأحلام: نمو وانتباه",
      seoDescription:
        "أحلام الثعبان والماء والملائكة والنار والموت بوصفها دعوة إلى التأمل، لا تنبؤًا بما سيحدث.",
      intro: [
        "القراءة الروحية لا تسأل «ماذا سيحدث؟» بل «أيّ خُلق يطلب مني هذا الموسم أن أمارسه؟» الصبر والشجاعة والإطلاق والحماية والشكر والتمييز: كثيرًا ما يعلّم رمز حيّ موضع الحاجة إلى واحد منها.",
        "كل رمز يصل إلى تأمل روحي كامل إلى جانب القراءات النفسية والإسلامية والكتابية، ليعمّق الانتباه بدل أن يزرع الخوف.",
      ],
    },
  },
  ja: {
    biblical: {
      heading: "聖書的な夢の意味",
      perspectiveLabel: "聖書的な視点",
      seoTitle: "聖書的な夢の意味：聖書・知恵・希望から読む夢占い",
      seoDescription:
        "蛇・水・死・火・結婚の夢を聖書のテーマから丁寧に読み解きます。固定の予言ではなく、知恵と希望の視点で整理します。",
      intro: [
        "聖書ではヨセフの麦束やファラオの牛、博士たちへの警告など、重要な意味を持つ夢が描かれる一方で、すべての夢が特別な啓示だとは語られていません。現代の夢を聖書的な視点で読むときも、個人的な予言と決めつけず、聖書のテーマや置かれた状況、祈りや信頼できる助言と照らし合わせて慎重に受け止めることが大切です。",
        "下の各シンボルからは、聖書的な考察に加えて、心理学・スピリチュアル・イスラム教の視点もあわせて確認できます。ひとつの結論に急がず、多角的に夢を見つめ直す手がかりとしてご活用ください。",
      ],
    },
    islamic: {
      heading: "イスラム教における夢の意味",
      perspectiveLabel: "イスラム教の視点",
      seoTitle: "イスラム教の夢占い：シンボル・状況・解釈の考え方",
      seoDescription:
        "蛇・水・歯・火・結婚の夢をイスラムの伝統的な夢解釈の視点から整理。恐れをあおらず落ち着いて読み解きます。",
      intro: [
        "イスラムの伝統では、夢は大きく三つに分けられます。良い知らせとなる真実の夢、日々の思いや気がかりから生じる夢、そして心を乱す夢です。解釈には謙虚さが重んじられ、夢を未来の確かな知識や誰かを疑う根拠にはせず、信頼できる人にだけ話すのがよいとされています。",
        "下の各シンボルからは、イスラム教の視点に加えて、心理学・スピリチュアル・聖書的な読み解きもあわせて確認でき、不安に偏らず落ち着いて夢を整理できます。",
      ],
    },
    spiritual: {
      heading: "スピリチュアルな夢の意味",
      perspectiveLabel: "スピリチュアルな視点",
      seoTitle: "スピリチュアルな夢の意味：気づきと成長のサイン",
      seoDescription:
        "蛇・水・天使・火・死の夢を未来の予言ではなく、今の自分に必要な気づきや内省のきっかけとして読み解きます。",
      intro: [
        "スピリチュアルな夢の読み解きが問いかけるのは、「これから何が起きるか」ではなく「今の時期、どんな姿勢を大切にしたいか」ということです。忍耐、勇気、手放し、境界線、感謝、見極め――印象的なシンボルは、いま意識を向けたいテーマを映し出すことがあります。",
        "下の各シンボルからは、スピリチュアルな視点に加えて、心理学・イスラム教・聖書的な解釈もあわせて読めるため、恐れではなく深い気づきへとつなげられます。",
      ],
    },
  },
  fr: {
    biblical: {
      heading: "Significations bibliques des rêves",
      perspectiveLabel: "Lecture biblique",
      seoTitle: "Signification biblique des rêves : Écriture, sagesse et espérance",
      seoDescription:
        "Rêver de serpent, d’eau, de mort, de feu ou de mariage à la lumière des Écritures — sagesse et espérance plutôt qu’un code figé.",
      intro: [
        "Les Écritures accordent de l’importance à certains rêves — les gerbes de Joseph, les vaches de Pharaon, les avertissements donnés aux mages — sans jamais affirmer que tout rêve est un message. Une lecture biblique d’un rêve d’aujourd’hui reste donc prudente : elle pèse le symbole à la lumière des thèmes bibliques, de la situation du rêveur, de la prière et du conseil avisé, plutôt que de le lire comme une prophétie personnelle.",
        "Chaque symbole ci-dessous renvoie vers une réflexion biblique complète aux côtés des lectures psychologique, spirituelle et islamique, afin d’examiner un même rêve sous plusieurs angles avant de conclure.",
      ],
    },
    islamic: {
      heading: "Significations islamiques des rêves",
      perspectiveLabel: "Lecture islamique",
      seoTitle: "Signification islamique des rêves : symboles et lectures",
      seoDescription:
        "Rêver de serpent, d’eau, de dents, de feu ou de mariage dans la tradition islamique — sans prendre l’image pour un verdict.",
      intro: [
        "La tradition islamique distingue trois sortes de rêves : les rêves véridiques perçus comme une bonne nouvelle, ceux qui naissent de soi et des préoccupations quotidiennes, et les rêves troublants. L’interprétation s’aborde avec humilité : un rêve ne constitue jamais un savoir certain sur l’invisible, ne sert pas de preuve contre autrui et ne se confie qu’à une personne digne de confiance.",
        "Chaque symbole ci-dessous renvoie vers une réflexion islamique complète présentée aux côtés des lectures psychologique, spirituelle et biblique, pour que l’interprétation reste posée plutôt qu’anxiogène.",
      ],
    },
    spiritual: {
      heading: "Significations spirituelles des rêves",
      perspectiveLabel: "Lecture spirituelle",
      seoTitle: "Signification spirituelle des rêves : croissance et attention",
      seoDescription:
        "Rêver de serpent, d’eau, d’anges, de feu ou de mort comme une invitation à réfléchir — et non comme une prédiction.",
      intro: [
        "Une lecture spirituelle pose une autre question que la prédiction : non pas « que va-t-il arriver ? », mais « quelle qualité cette période de ma vie m’invite-t-elle à cultiver ? » Patience, courage, lâcher-prise, protection, gratitude, discernement — un symbole marquant indique souvent l’endroit où l’une d’elles est nécessaire.",
        "Chaque symbole ci-dessous renvoie vers une réflexion spirituelle complète aux côtés des lectures psychologique, islamique et biblique, afin d’approfondir la conscience plutôt que d’alimenter la peur.",
      ],
    },
  },
  it: {
    biblical: {
      heading: "Significati biblici dei sogni",
      perspectiveLabel: "Lettura biblica",
      seoTitle: "Significato biblico dei sogni: Scrittura, saggezza e speranza",
      seoDescription:
        "Sognare serpenti, acqua, morte, fuoco o matrimonio alla luce della Scrittura: saggezza e speranza, non un codice fisso.",
      intro: [
        "La Scrittura considera significativi alcuni sogni — i covoni di Giuseppe, le vacche del Faraone, gli avvertimenti ai Magi — senza mai affermare che ogni sogno sia un messaggio. Una lettura biblica di un sogno di oggi resta quindi prudente: pesa il simbolo rispetto ai temi biblici, alla situazione di chi sogna, alla preghiera e al consiglio saggio, anziché leggerlo come una profezia privata.",
        "Ogni simbolo qui sotto rimanda a una riflessione biblica completa accanto alle letture psicologica, spirituale e islamica, così da esaminare lo stesso sogno da più angolazioni prima di trarre conclusioni.",
      ],
    },
    islamic: {
      heading: "Significati islamici dei sogni",
      perspectiveLabel: "Lettura islamica",
      seoTitle: "Significato islamico dei sogni: simboli, scenari e letture",
      seoDescription:
        "Sognare serpenti, acqua, denti, fuoco o matrimonio nella tradizione islamica, senza trasformare l’immagine in una sentenza.",
      intro: [
        "La tradizione islamica distingue tre tipi di sogni: i sogni veritieri vissuti come buona notizia, quelli che nascono dall’animo e dalle preoccupazioni quotidiane, e i sogni che turbano. L’interpretazione si affronta con umiltà: un sogno non è conoscenza certa dell’invisibile, non è una prova contro un’altra persona e va confidato solo a qualcuno di fidato.",
        "Ogni simbolo qui sotto rimanda a una riflessione islamica completa affiancata alle letture psicologica, spirituale e biblica, perché l’interpretazione resti equilibrata e non alimenti la paura.",
      ],
    },
    spiritual: {
      heading: "Significati spirituali dei sogni",
      perspectiveLabel: "Lettura spirituale",
      seoTitle: "Significato spirituale dei sogni: crescita e ascolto",
      seoDescription:
        "Sognare serpenti, acqua, angeli, fuoco o morte come invito alla riflessione — non come previsione di ciò che accadrà.",
      intro: [
        "Una lettura spirituale fa una domanda diversa dalla previsione: non «che cosa succederà?», ma «quale qualità mi invita a coltivare questa fase della vita?». Pazienza, coraggio, lasciare andare, protezione, gratitudine, discernimento: un simbolo vivido segnala spesso il punto in cui una di queste qualità diventa necessaria.",
        "Ogni simbolo qui sotto rimanda a una riflessione spirituale completa accanto alle letture psicologica, islamica e biblica, per approfondire la consapevolezza invece di creare timore.",
      ],
    },
  },
};

export function getFaithCopy(locale: Locale, slug: FaithSlug): FaithCopy {
  return FAITH[locale][slug];
}
