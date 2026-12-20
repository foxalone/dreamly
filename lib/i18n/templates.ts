import type { DreamCategory } from "@/lib/dream-categories";
import type { DreamFaq, DreamScenario, DreamSections } from "@/lib/dream-dictionary";
import type { DictionaryLocale } from "./config";

export type Lens = { psychological: string; spiritual: string; biblical: string };

const LENSES: Record<DictionaryLocale, Record<DreamCategory, Lens>> = {
  en: {} as Record<DreamCategory, Lens>,
  es: {
    animals: { psychological: "el instinto, el apego, la confianza, la alerta ante la amenaza y las reacciones que llegan antes que el razonamiento", spiritual: "el discernimiento, la sabiduría natural, la protección y un trato respetuoso con lo indómito", biblical: "la sabiduría, la mayordomía, el apetito, la protección y el sentido moral que crea la conducta del animal" },
    body: { psychological: "la imagen de sí, la comunicación, la salud, la vulnerabilidad y el deseo de seguir siendo capaz", spiritual: "la encarnación, la integridad, la humildad y el cuidado del cuerpo por el que se expresa el sentido", biblical: "el cuerpo como responsabilidad vivida, el poder de la palabra, la fragilidad humana y la fuerza usada con sabiduría" },
    water: { psychological: "la emoción, la memoria, la regulación, la incertidumbre y sentimientos más fáciles de ver que de explicar", spiritual: "la limpieza, la renovación, la entrega, la profundidad y el paso por una estación que cambia", biblical: "la creación, la limpieza, el agua viva, el caos, la prueba, el refugio y la vida renovada" },
    "life-events": { psychological: "el desarrollo de la identidad, el apego, la responsabilidad, el duelo, la esperanza y la tensión entre un final y un comienzo", spiritual: "el tránsito, la entrega, la renovación, el propósito y el cuidado paciente de lo que nace o se va", biblical: "la promesa, la mortalidad, la responsabilidad fiel, la vida nueva, el duelo y la esperanza con discernimiento" },
    "fear-nightmares": { psychological: "el estrés, la evitación, la pérdida de control, la activación del sistema nervioso y los problemas que crecen si no se miran", spiritual: "el valor, el refugio, los límites, la honestidad y la diferencia entre cautela sabia y acción guiada por el miedo", biblical: "el temor, el refugio, el valor, la prueba, la perseverancia y la confianza unida al juicio práctico" },
    places: { psychological: "la memoria, la pertenencia, la intimidad, los patrones familiares, la identidad y las estructuras internas que dan seguridad", spiritual: "el cimiento, la hospitalidad, el santuario, lo heredado y el espacio interior que se prepara para crecer", biblical: "la casa, el cimiento, el refugio, la mayordomía, la herencia y la calidad de aquello sobre lo que se construye una vida" },
    movement: { psychological: "la agencia, la ambición, el rumbo, la huida, la competencia y la confianza para navegar el cambio", spiritual: "el llamado, la perspectiva, la libertad, el avance con los pies en la tierra y la alineación entre inspiración y acto", biblical: "el camino, la guía, la fuerza renovada, la humildad y la sabiduría de elegir una senda sana" },
    objects: { psychological: "el valor, la seguridad, la oportunidad, la autoestima, la escasez y el sentido que se asigna a los recursos", spiritual: "la mayordomía, la gratitud, el apego, la generosidad y el discernir qué vale de verdad", biblical: "la mayordomía, la provisión, el tesoro, la justicia, el contentamiento y la relación entre recursos y carácter" },
    people: { psychological: "el apego, el anhelo, la historia sin cerrar, la proyección y el modo en que los vínculos forman la imagen de sí", spiritual: "el amor, el perdón, la lealtad, soltar lazos viejos y la atención honesta a cómo se practica la conexión", biblical: "el pacto, la fidelidad, honrar a la familia, la reconciliación y el amor hecho acción comprometida" },
    nature: { psychological: "el desborde, el cambio súbito, fuerzas fuera de control y el clima emocional de una estación de vida", spiritual: "el asombro, la entrega, la purificación, la renovación tras el trastorno y el respeto por lo que no se manda", biblical: "la creación, el juicio y la misericordia, la prueba, el amparo y la confianza en medio de la tormenta" },
    spiritual: { psychological: "la memoria sin procesar, el miedo a lo desconocido, la conciencia, el anhelo de amparo y el conflicto interior hecho imagen", spiritual: "el discernir entre miedo y guía, la protección, la atención espiritual y la búsqueda de sentido más allá de lo material", biblical: "el discernimiento espiritual, la protección, los mensajeros, la tentación y probar cada impresión contra la sabiduría y la escritura" },
  },
  pt: {
    animals: { psychological: "instinto, apego, confiança, alerta à ameaça e reações que chegam antes do raciocínio", spiritual: "discernimento, sabedoria natural, proteção e contacto respeitoso com o indomado", biblical: "sabedoria, mordomia, apetite, proteção e o sentido moral que a conduta do animal cria" },
    body: { psychological: "autoimagem, comunicação, saúde, vulnerabilidade e o desejo de continuar capaz", spiritual: "encarnação, integridade, humildade e cuidado do corpo pelo qual o sentido se expressa", biblical: "o corpo como responsabilidade vivida, o poder da fala, a fragilidade humana e a força usada com sabedoria" },
    water: { psychological: "emoção, memória, regulação, incerteza e sentimentos mais fáceis de ver do que de explicar", spiritual: "limpeza, renovação, entrega, profundidade e passagem por uma estação que muda", biblical: "criação, limpeza, água viva, caos, prova, refúgio e vida renovada" },
    "life-events": { psychological: "identidade, apego, responsabilidade, luto, esperança e a tensão entre um fim e um começo", spiritual: "trânsito, entrega, renovação, propósito e o cuidado paciente do que nasce ou parte", biblical: "promessa, mortalidade, responsabilidade fiel, vida nova, luto e esperança com discernimento" },
    "fear-nightmares": { psychological: "estresse, evitação, perda de controle, alerta do sistema nervoso e problemas que crescem se não forem olhados", spiritual: "coragem, refúgio, limites, honestidade e a diferença entre cautela sábia e ação guiada pelo medo", biblical: "temor, refúgio, coragem, prova, perseverança e confiança ligada ao juízo prático" },
    places: { psychological: "memória, pertença, intimidade, padrões familiares, identidade e as estruturas internas que dão segurança", spiritual: "alicerce, hospitalidade, santuário, o herdado e o espaço interior que se prepara para crescer", biblical: "casa, fundamento, refúgio, mordomia, herança e a qualidade daquilo sobre o qual se constrói uma vida" },
    movement: { psychological: "agência, ambição, rumo, fuga, competência e confiança para navegar a mudança", spiritual: "chamado, perspectiva, liberdade, avanço com os pés no chão e alinhamento entre inspiração e ato", biblical: "jornada, guia, força renovada, humildade e a sabedoria de escolher um caminho são" },
    objects: { psychological: "valor, segurança, oportunidade, autoestima, escassez e o sentido atribuído aos recursos", spiritual: "mordomia, gratidão, apego, generosidade e o discernir o que vale de verdade", biblical: "mordomia, provisão, tesouro, justiça, contentamento e a relação entre recursos e caráter" },
    people: { psychological: "apego, saudade, história em aberto, projeção e o modo como os vínculos formam a autoimagem", spiritual: "amor, perdão, lealdade, soltar laços velhos e atenção honesta a como se pratica a ligação", biblical: "aliança, fidelidade, honrar a família, reconciliação e amor feito ação comprometida" },
    nature: { psychological: "transbordo, mudança súbita, forças fora de controle e o clima emocional de uma estação da vida", spiritual: "espanto, entrega, purificação, renovação após o abalo e respeito pelo que não se comanda", biblical: "criação, juízo e misericórdia, prova, abrigo e confiança no meio da tempestade" },
    spiritual: { psychological: "memória sem processar, medo do desconhecido, consciência, anseio de amparo e conflito interior feito imagem", spiritual: "discernir entre medo e guia, proteção, atenção espiritual e busca de sentido além do material", biblical: "discernimento espiritual, proteção, mensageiros, tentação e provar cada impressão contra a sabedoria e as escrituras" },
  },
  de: {
    animals: { psychological: "Instinkt, Bindung, Vertrauen, Bedrohungswahrnehmung und Reaktionen, die vor dem Nachdenken kommen", spiritual: "Unterscheidung, natürliche Weisheit, Schutz und respektvollen Umgang mit dem Ungezähmten", biblical: "Weisheit, Haushalterschaft, Begierde, Schutz und den sittlichen Sinn, den das Verhalten des Tiers schafft" },
    body: { psychological: "Selbstbild, Kommunikation, Gesundheitsbewusstsein, Verletzlichkeit und den Wunsch, handlungsfähig zu bleiben", spiritual: "Verkörperung, Integrität, Demut und die Sorge um den Leib, durch den Sinn erscheint", biblical: "den Leib als gelebte Verantwortung, die Macht der Rede, menschliche Schwachheit und Kraft, die mit Weisheit gebraucht wird" },
    water: { psychological: "Gefühl, Erinnerung, Regulation, Unsicherheit und Empfindungen, die sich leichter zeigen als erklären", spiritual: "Reinigung, Erneuerung, Hingabe, Tiefe und den Gang durch eine wechselnde Zeit", biblical: "Schöpfung, Reinigung, lebendiges Wasser, Chaos, Prüfung, Zuflucht und erneuertes Leben" },
    "life-events": { psychological: "Identität, Bindung, Verantwortung, Trauer, Hoffnung und die Spannung zwischen Ende und Anfang", spiritual: "Übergang, Hingabe, Erneuerung, Berufung und geduldige Sorge um das, was entsteht oder geht", biblical: "Verheißung, Sterblichkeit, treue Verantwortung, neues Leben, Trauer und Hoffnung mit Unterscheidung" },
    "fear-nightmares": { psychological: "Stress, Vermeidung, Kontrollverlust, Erregung des Nervensystems und Probleme, die wachsen, wenn man sie nicht ansieht", spiritual: "Mut, Zuflucht, Grenzen, Ehrlichkeit und den Unterschied zwischen kluger Vorsicht und angstgelenktem Handeln", biblical: "Furcht, Zuflucht, Mut, Prüfung, Ausdauer und Vertrauen, das mit praktischer Weisheit verbunden bleibt" },
    places: { psychological: "Erinnerung, Zugehörigkeit, Intimität, Familienmuster, Identität und innere Strukturen, die Sicherheit geben", spiritual: "Fundament, Gastfreundschaft, Heiligtum, Ererbtes und den inneren Raum, der auf Wachstum vorbereitet wird", biblical: "Haus, Fundament, Zuflucht, Haushalterschaft, Erbschaft und die Qualität dessen, worauf ein Leben gebaut ist" },
    movement: { psychological: "Handlungsfähigkeit, Ehrgeiz, Richtung, Flucht, Kompetenz und Vertrauen, den Wandel zu steuern", spiritual: "Berufung, Weitblick, Freiheit, geerdeten Fortschritt und die Übereinstimmung von Impuls und Tat", biblical: "Weg, Führung, erneuerte Kraft, Demut und die Weisheit, einen gesunden Pfad zu wählen" },
    objects: { psychological: "Wert, Sicherheit, Chance, Selbstwert, Knappheit und den Sinn, den man praktischen Mitteln gibt", spiritual: "Haushalterschaft, Dank, Bindung, Großzügigkeit und das Unterscheiden, was wirklich zählt", biblical: "Haushalterschaft, Versorgung, Schatz, Gerechtigkeit, Genügsamkeit und das Verhältnis von Mitteln und Charakter" },
    people: { psychological: "Bindung, Sehnsucht, offene Geschichte, Projektion und die Weise, wie Beziehungen das Selbstbild formen", spiritual: "Liebe, Vergebung, Treue, das Lösen alter Bande und ehrliche Aufmerksamkeit darauf, wie Verbindung gelebt wird", biblical: "Bund, Treue, die Ehrung der Familie, Versöhnung und Liebe, die sich in verbindlichem Handeln zeigt" },
    nature: { psychological: "Überwältigung, plötzlichen Wandel, Kräfte jenseits der Kontrolle und das emotionale Wetter einer Lebenszeit", spiritual: "Staunen, Hingabe, Läuterung, Erneuerung nach dem Umbruch und Achtung vor dem, was sich nicht befehlen lässt", biblical: "Schöpfung, Gericht und Barmherzigkeit, Prüfung, Obdach und Vertrauen mitten im Sturm" },
    spiritual: { psychological: "unverarbeitete Erinnerung, Furcht vor dem Unbekannten, Gewissen, das Verlangen nach Schutz und inneren Konflikt, der Gestalt annimmt", spiritual: "Unterscheidung zwischen Furcht und Führung, Schutz, geistliche Aufmerksamkeit und die Suche nach Sinn jenseits des Stofflichen", biblical: "geistliche Unterscheidung, Schutz, Boten, Versuchung und das Prüfen jedes Eindrucks an Weisheit und Schrift" },
  },
  ru: {
    animals: { psychological: "инстинкт, привязанность, доверие, чутьё на угрозу и реакции, которые опережают мысль", spiritual: "рассудительность, природная мудрость, защита и уважение к тому дикому, что есть в жизни", biblical: "мудрость, забота о вверенном, желание, защита и нравственный урок, который несёт поведение животного" },
    body: { psychological: "образ себя, способность высказаться, внимание к здоровью, уязвимость и желание оставаться дееспособным", spiritual: "телесность, цельность, смирение и забота о теле, через которое проявляется смысл", biblical: "тело как ответственность, сила слова, человеческая хрупкость и сила, употреблённая с мудростью" },
    water: { psychological: "чувства, память, умение справляться с эмоциями, неопределённость и переживания, которые легче увидеть, чем объяснить", spiritual: "очищение, обновление, доверие, глубина и переход через полосу перемен", biblical: "творение, очищение, живая вода, хаос, испытание, убежище и обновлённая жизнь" },
    "life-events": { psychological: "становление личности, привязанность, ответственность, горе, надежда и напряжение между концом и началом", spiritual: "переход, доверие к происходящему, обновление, смысл и терпеливая забота о том, что рождается или уходит", biblical: "обетование, смертность, верность в ответственности, новая жизнь, скорбь и надежда, соединённые с рассуждением" },
    "fear-nightmares": { psychological: "стресс, избегание, потеря контроля, перевозбуждение нервной системы и проблемы, которые растут, пока на них не смотрят", spiritual: "мужество, убежище, границы, честность и разница между мудрой осторожностью и поступком из страха", biblical: "страх, прибежище, мужество, испытание, стойкость и доверие Богу, соединённое с практическим разумом" },
    places: { psychological: "память, чувство принадлежности, личное пространство, семейные сценарии, самоощущение и внутренние опоры, которые дают безопасность", spiritual: "основание, гостеприимство, святое место, наследие и внутреннее пространство, которое готовится к росту", biblical: "дом, основание, убежище, ответственность за вверенное, наследие и то, на чём в итоге строится жизнь" },
    movement: { psychological: "самостоятельность, честолюбие, направление, бегство, умелость и уверенность посреди перемен", spiritual: "призвание, широкий взгляд, свобода, движение вперёд с опорой на землю и согласие порыва с делом", biblical: "путь, водительство, обновлённые силы, смирение и мудрость выбрать здравую дорогу" },
    objects: { psychological: "ценность, безопасность, возможности, самооценка, нехватка и смысл, который мы вкладываем в вещи и средства", spiritual: "ответственность за вверенное, благодарность, привязанность, щедрость и умение отличать по-настоящему ценное", biblical: "верное распоряжение, пропитание, сокровище, справедливость, довольство и связь между достатком и характером" },
    people: { psychological: "привязанность, тоска, незавершённая история, проекция и то, как отношения формируют образ себя", spiritual: "любовь, прощение, верность, освобождение от старых уз и честный взгляд на то, как живёт близость", biblical: "завет, верность, почитание семьи, примирение и любовь, которая становится делом" },
    nature: { psychological: "перегрузка, внезапная перемена, силы, которыми не управляешь, и эмоциональная погода целого периода жизни", spiritual: "изумление, смирение перед большим, очищение, обновление после потрясения и уважение к тому, чем нельзя повелевать", biblical: "творение, суд и милость, испытание, кров и доверие посреди бури" },
    spiritual: { psychological: "непрожитая память, страх неизвестного, совесть, потребность в защите и внутренний конфликт, который принял зримую форму", spiritual: "умение отличить страх от водительства, защита, духовная внимательность и поиск смысла за пределами вещественного", biblical: "духовное рассуждение, защита, вестники, искушение и проверка каждого впечатления мудростью и Писанием" },
  },
  ar: {
    animals: { psychological: "الغريزة والتعلق والثقة ورصد التهديد وردودًا تأتي قبل التفكير الواعي", spiritual: "التمييز والحكمة الطبيعية والحماية ومقاربة محترمة لما هو جامح في الحياة", biblical: "الحكمة والرعاية والشهوة والحماية والمعنى الأخلاقي الذي يخلقه سلوك الحيوان" },
    body: { psychological: "صورة الذات والتواصل والوعي بالصحة والهشاشة والرغبة في البقاء قادرًا", spiritual: "التجسّد والنزاهة والتواضع والعناية بالجسد الذي يُعبَّر من خلاله عن المعنى", biblical: "الجسد كمسؤولية معيشة، وقوة الكلام، والضعف البشري، والقوة المستخدمة بحكمة" },
    water: { psychological: "العاطفة والذاكرة والتنظيم وعدم اليقين ومشاعر أسهل أن تُرى من أن تُشرح", spiritual: "التطهير والتجديد والتسليم والعمق والعبور في موسم يتغيّر", biblical: "الخلق والتطهير والماء الحي والفوضى والامتحان والملجأ والحياة المتجددة" },
    "life-events": { psychological: "تشكّل الهوية والتعلق والمسؤولية والحزن والرجاء والتوتر بين نهاية وبداية", spiritual: "الانتقال والتسليم والتجديد والقصد والعناية الصبورة بما يولد أو يمضي", biblical: "الوعد والفناء والمسؤولية الأمينة والحياة الجديدة والحزن والرجاء مع التمييز" },
    "fear-nightmares": { psychological: "التوتر والتجنّب وفقدان السيطرة واستثارة الجهاز العصبي ومشكلات تكبر إن تُركت بلا نظر", spiritual: "الشجاعة والملجأ والحدود والصدق والفرق بين حذر حكيم وفعل يقوده الخوف", biblical: "الخوف والملجأ والشجاعة والامتحان والمثابرة والثقة المتصلة بالحكمة العملية" },
    places: { psychological: "الذاكرة والانتماء والخصوصية وأنماط الأسرة والهوية والبنى الداخلية التي تصنع الأمان", spiritual: "الأساس والضيافة والقدس والموروث والمساحة الداخلية التي تُعدّ للنمو", biblical: "البيت والأساس والملجأ والرعاية والميراث ونوعية ما تُبنى عليه حياة" },
    movement: { psychological: "الفاعلية والطموح والاتجاه والهروب والكفاءة والثقة في عبور التغيّر", spiritual: "الدعوة والمنظور والحرية والتقدّم المتجذّر ومواءمة الإلهام والفعل", biblical: "الطريق والإرشاد والقوة المتجددة والتواضع وحكمة اختيار درب سليم" },
    objects: { psychological: "القيمة والأمان والفرصة وتقدير الذات والندرة والمعنى الممنوح للموارد", spiritual: "الرعاية والشكر والتعلق والكرم وتمييز ما يستحق حقًا", biblical: "الرعاية والرزق والكنز والعدل والقناعة وعلاقة الموارد بالخُلق" },
    people: { psychological: "التعلق والشوق وتاريخًا لم يُغلق والإسقاط وطريقة تشكّل صورة الذات بالروابط", spiritual: "المحبة والغفران والوفاء وإطلاق روابط قديمة وانتباهًا صادقًا لكيف تُعاش الصلة", biblical: "العهد والأمانة وإكرام الأسرة والمصالحة والمحبة التي تصير فعلًا ملتزمًا" },
    nature: { psychological: "الفيضان والتغيّر المفاجئ وقوى خارج السيطرة ومناخًا عاطفيًا لموسم من الحياة", spiritual: "الدهشة والتسليم والتطهير والتجديد بعد الاضطراب واحترام ما لا يُؤمر", biblical: "الخلق والقضاء والرحمة والامتحان والمأوى والثقة وسط العاصفة" },
    spiritual: { psychological: "ذاكرة لم تُعالَج وخوف المجهول والضمير وشوق الحماية وصراعًا داخليًا صار صورة", spiritual: "التمييز بين الخوف والهداية والحماية والانتباه الروحي وطلب معنى وراء المادة", biblical: "التمييز الروحي والحماية والرسل والتجربة واختبار كل انطباع بالحكمة والكتاب" },
  },
  ja: {
    animals: { psychological: "本能、愛着、信頼、危険察知、思考より先に起きる反応", spiritual: "見極め、自然な知恵、守り、制御しきれないものとの誠実な向き合い方", biblical: "知恵、委ねられた務め、欲求、守り、動物の振る舞いが映す倫理的な示唆" },
    body: { psychological: "自己イメージ、伝える力、体調や健康への意識、傷つきやすさ、自分で動ける感覚", spiritual: "心身の調和、誠実さ、謙虚さ、意味を宿す器としての体へのいたわり", biblical: "責任をもって生きる体、言葉の力、人間のもろさ、知恵をもって用いる力" },
    water: { psychological: "感情、記憶、気持ちの調整、不確かさ、言葉より先に映像として現れる思い", spiritual: "浄化、刷新、手放し、深み、移り変わる時期をくぐり抜ける力", biblical: "創造、清め、生ける水、混沌、試練、避難所、新しくされる命" },
    "life-events": { psychological: "自己の節目、愛着、責任、喪失の悲しみ、希望、終わりと始まりのあいだの緊張", spiritual: "移行期、委ねること、再生、歩みの意味、生まれるものと去るものへの丁寧な向き合い方", biblical: "約束、限りある命、誠実な責任、新しい命、悲しみ、見極めを伴う希望" },
    "fear-nightmares": { psychological: "ストレス、回避、コントロール感の低下、神経の高ぶり、目を背けるほど大きくなる課題", spiritual: "勇気、心の避難所、境界線、正直さ、賢明な用心と恐れに支配された行動の違い", biblical: "恐れ、避難所、勇気、試練、忍耐、現実的な知恵と結びついた信頼" },
    places: { psychological: "記憶、居場所、安心感、家族のパターン、自分らしさ、心を支える内面の土台", spiritual: "基盤、もてなし、聖域、受け継いだもの、これからの成長に向けて整える内なる空間", biblical: "家、土台、避難所、忠実な管理、受け継ぐもの、人生を築く基盤の確かさ" },
    movement: { psychological: "主体性、目標、方向性、逃避、手応え、変化の中を進む自信", spiritual: "呼びかけ、視野の広がり、自由、地に足のついた前進、ひらめきと行動の一致", biblical: "歩み、導き、新たになる力、謙虚さ、健やかな道を選ぶ知恵" },
    objects: { psychological: "価値観、安心感、機会、自己評価、不足感、身近な資源に重ねる意味", spiritual: "大切なものを扱う姿勢、感謝、執着、分かち合い、本当に価値あるものの見極め", biblical: "忠実な管理、備え、宝、公正、足るを知ること、資源と人格の関わり" },
    people: { psychological: "愛着、恋しさ、未整理の記憶、投影、人間関係が映し出す自己像", spiritual: "愛、許し、誠実さ、古い結びつきをほどくこと、人との関わり方への率直なまなざし", biblical: "約束、誠実、家族を敬う心、和解、行動となって表れる愛" },
    nature: { psychological: "圧倒される感覚、急な変化、自分の力の及ばない出来事、今の時期を包む心の空気", spiritual: "畏敬、委ねること、浄化、揺さぶりの後の刷新、思い通りにならないものへの敬意", biblical: "創造、裁きとあわれみ、試練、守り、嵐のただ中での信頼" },
    spiritual: { psychological: "未処理の記憶、未知への不安、良心、守られたい願い、形を帯びた内面の葛藤", spiritual: "恐れと導きの見極め、守り、静かな気づき、目に見えるものを超えた意味の探求", biblical: "霊的な見極め、守り、使い、試み、印象を知恵と聖書に照らして確かめる姿勢" },
  },
  fr: {
    animals: { psychological: "l’instinct, l’attachement, la confiance, la vigilance face au danger et les réactions qui précèdent la réflexion", spiritual: "le discernement, la sagesse naturelle, la protection et une relation respectueuse à ce qui reste indompté", biblical: "la sagesse, la responsabilité, le désir, la protection et le sens moral que révèle le comportement de l’animal" },
    body: { psychological: "l’image de soi, la communication, la santé, la vulnérabilité et le désir de rester capable d’agir", spiritual: "l’incarnation, l’intégrité, l’humilité et le soin du corps à travers lequel le sens s’exprime", biblical: "le corps comme responsabilité vécue, le pouvoir de la parole, la fragilité humaine et la force exercée avec sagesse" },
    water: { psychological: "l’émotion, la mémoire, la régulation, l’incertitude et des sentiments plus faciles à voir qu’à expliquer", spiritual: "la purification, le renouveau, le lâcher-prise, la profondeur et la traversée d’une saison qui change", biblical: "la création, la purification, l’eau vive, le chaos, l’épreuve, le refuge et la vie renouvelée" },
    "life-events": { psychological: "la construction de l’identité, l’attachement, la responsabilité, le deuil, l’espérance et la tension entre une fin et un commencement", spiritual: "le passage, l’abandon confiant, le renouveau, le sens et le soin patient de ce qui naît ou s’en va", biblical: "la promesse, la mortalité, la responsabilité fidèle, la vie nouvelle, le deuil et l’espérance avec discernement" },
    "fear-nightmares": { psychological: "le stress, l’évitement, la perte de contrôle, l’alerte du système nerveux et les difficultés qui grandissent quand on ne les regarde pas", spiritual: "le courage, le refuge, les limites, l’honnêteté et la différence entre prudence sage et action dictée par la peur", biblical: "la crainte, le refuge, le courage, l’épreuve, la persévérance et la confiance unie au jugement pratique" },
    places: { psychological: "la mémoire, l’appartenance, l’intimité, les schémas familiaux, l’identité et les structures intérieures qui sécurisent", spiritual: "le fondement, l’hospitalité, le sanctuaire, l’héritage et l’espace intérieur qui se prépare à grandir", biblical: "la maison, le fondement, le refuge, la gestion fidèle, l’héritage et la qualité de ce sur quoi l’on bâtit sa vie" },
    movement: { psychological: "la capacité d’agir, l’ambition, la direction, la fuite, la compétence et la confiance pour traverser le changement", spiritual: "l’appel, la prise de hauteur, la liberté, l’avancée ancrée et l’accord entre inspiration et acte", biblical: "le chemin, la guidance, la force renouvelée, l’humilité et la sagesse de choisir une voie juste" },
    objects: { psychological: "la valeur, la sécurité, l’opportunité, l’estime de soi, le manque et le sens attribué aux ressources", spiritual: "la bonne gestion, la gratitude, l’attachement, la générosité et le discernement de ce qui compte vraiment", biblical: "la gestion fidèle, la provision, le trésor, la justice, le contentement et le lien entre ressources et caractère" },
    people: { psychological: "l’attachement, le manque, une histoire inachevée, la projection et la façon dont les liens façonnent l’image de soi", spiritual: "l’amour, le pardon, la loyauté, le fait de dénouer d’anciens liens et l’attention sincère à notre manière d’être en relation", biblical: "l’alliance, la fidélité, le respect de la famille, la réconciliation et l’amour traduit en actes engagés" },
    nature: { psychological: "le débordement, le changement soudain, des forces hors de contrôle et le climat émotionnel d’une période de vie", spiritual: "l’émerveillement, l’humilité, la purification, le renouveau après le bouleversement et le respect de ce qu’on ne commande pas", biblical: "la création, le jugement et la miséricorde, l’épreuve, l’abri et la confiance au cœur de la tempête" },
    spiritual: { psychological: "un souvenir non digéré, la peur de l’inconnu, la conscience, le besoin de protection et un conflit intérieur mis en image", spiritual: "le discernement entre peur et guidance, la protection, l’attention spirituelle et la quête de sens au-delà du matériel", biblical: "le discernement spirituel, la protection, les messagers, la tentation et l’examen de chaque impression à la lumière de la sagesse et des Écritures" },
  },
  it: {
    animals: { psychological: "l’istinto, l’attaccamento, la fiducia, la vigilanza verso una minaccia e le reazioni che arrivano prima del ragionamento", spiritual: "il discernimento, la saggezza naturale, la protezione e un rapporto rispettoso con ciò che resta indomito", biblical: "la saggezza, la custodia, il desiderio, la protezione e il senso morale che emerge dal comportamento dell’animale" },
    body: { psychological: "l’immagine di sé, la comunicazione, la salute, la vulnerabilità e il desiderio di sentirsi ancora capaci di agire", spiritual: "l’incarnazione, l’integrità, l’umiltà e la cura del corpo attraverso cui il senso prende forma", biblical: "il corpo come responsabilità vissuta, il potere della parola, la fragilità umana e la forza usata con saggezza" },
    water: { psychological: "l’emozione, la memoria, la regolazione emotiva, l’incertezza e sentimenti più facili da vedere che da spiegare", spiritual: "la purificazione, il rinnovamento, il lasciare andare, la profondità e l’attraversamento di una fase che cambia", biblical: "la creazione, la purificazione, l’acqua viva, il caos, la prova, il rifugio e la vita rinnovata" },
    "life-events": { psychological: "la costruzione dell’identità, l’attaccamento, la responsabilità, il lutto, la speranza e la tensione tra una fine e un inizio", spiritual: "il passaggio, l’affidamento, il rinnovamento, il senso e la cura paziente di ciò che nasce o se ne va", biblical: "la promessa, la mortalità, la responsabilità fedele, la vita nuova, il lutto e la speranza con discernimento" },
    "fear-nightmares": { psychological: "lo stress, l’evitamento, la perdita di controllo, l’allerta del sistema nervoso e i problemi che crescono se restano inascoltati", spiritual: "il coraggio, il rifugio, i confini, l’onestà e la differenza tra prudenza saggia e scelta dettata dalla paura", biblical: "il timore, il rifugio, il coraggio, la prova, la perseveranza e la fiducia unita al giudizio pratico" },
    places: { psychological: "la memoria, l’appartenenza, l’intimità, gli schemi familiari, l’identità e le strutture interiori che danno sicurezza", spiritual: "le fondamenta, l’ospitalità, il santuario, l’eredità e lo spazio interiore che si prepara a crescere", biblical: "la casa, le fondamenta, il rifugio, la buona custodia, l’eredità e la qualità di ciò su cui si costruisce una vita" },
    movement: { psychological: "la capacità di agire, l’ambizione, la direzione, la fuga, la competenza e la fiducia nell’affrontare il cambiamento", spiritual: "la chiamata, lo sguardo dall’alto, la libertà, l’avanzamento concreto e l’armonia tra intuizione e azione", biblical: "il cammino, la guida, la forza rinnovata, l’umiltà e la saggezza di scegliere una strada sana" },
    objects: { psychological: "il valore, la sicurezza, l’opportunità, l’autostima, la scarsità e il significato attribuito alle risorse", spiritual: "la custodia, la gratitudine, l’attaccamento, la generosità e il discernere ciò che conta davvero", biblical: "la buona gestione, la provvidenza, il tesoro, la giustizia, la sobrietà e il legame tra risorse e carattere" },
    people: { psychological: "l’attaccamento, la nostalgia, una storia rimasta aperta, la proiezione e il modo in cui i legami modellano l’immagine di sé", spiritual: "l’amore, il perdono, la lealtà, lo sciogliere vecchi legami e l’attenzione sincera al modo in cui si vive la relazione", biblical: "l’alleanza, la fedeltà, il rispetto della famiglia, la riconciliazione e l’amore tradotto in gesti concreti" },
    nature: { psychological: "il sentirsi sopraffatti, il cambiamento improvviso, forze fuori controllo e il clima emotivo di una stagione della vita", spiritual: "lo stupore, l’umiltà, la purificazione, il rinnovamento dopo lo sconvolgimento e il rispetto per ciò che non si comanda", biblical: "la creazione, il giudizio e la misericordia, la prova, il riparo e la fiducia nel cuore della tempesta" },
    spiritual: { psychological: "un ricordo non elaborato, la paura dell’ignoto, la coscienza, il bisogno di protezione e un conflitto interiore reso immagine", spiritual: "il discernimento tra paura e guida, la protezione, l’ascolto spirituale e la ricerca di senso oltre il materiale", biblical: "il discernimento spirituale, la protezione, i messaggeri, la tentazione e il vaglio di ogni impressione alla luce della saggezza e della Scrittura" },
  },
};

export type SectionInput = {
  title: string;
  name: string;
  category: DreamCategory;
  summary: string;
  focus?: string;
  parentName?: string;
  variationSeeds?: { name: string; focus: string }[];
};

// Like /\b\w/ but aware of Latin accents, so "weiße" or "pequeña" never become "WeißE" or "PequeñA".
// Russian titles carry the verb form: "К чему снится лошадь" / "К чему снятся зубы" / "К чему снится, что лошадь гонится за вами".
// Reuse that clause inside sentences ("Когда снятся зубы, …") instead of gluing the bare name to "снится".
function ruDreamPhrase(title: string): string | undefined {
  const match = title.match(/^К чему (сн\S+.*)$/u);
  return match?.[1];
}

function ruIsClause(title: string): boolean {
  return /^К чему снится, что /u.test(title);
}

function capitalizeFirst(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function titleCase(value: string) {
  return value.replace(/(?<![A-Za-z0-9_\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF])[a-z\u00DF-\u00F6\u00F8-\u00FF]/g, (letter) =>
    letter === "ß" ? letter : letter.toUpperCase(),
  );
}

const FRENCH_ASPIRATED_H = new Set([
  "hache", "haie", "haine", "hamster", "hanche", "hangar", "haricot", "harnais", "harpe",
  "hasard", "hâte", "hausse", "haut", "havre", "hérisson", "héron", "héros", "hêtre",
  "heurter", "hibou", "hiérarchie", "hocher", "homard", "honte", "horde", "hors", "hotte",
  "houle", "housse", "hublot", "huche", "huée", "huit", "huppe", "hure", "hurlement",
  "hurler", "hutte", "hyène",
]);

function frenchDreamSubject(name: string): string {
  if (name.startsWith("le ")) return `du ${name.slice(3)}`;
  if (name.startsWith("les ")) return `des ${name.slice(4)}`;
  if (/^[aàâäæeéèêëiîïoôöœuùûüyÿ]/iu.test(name)) return `d’${name}`;
  if (/^h/iu.test(name)) {
    const firstWord = name.split(/[\s’'-]/)[0]?.toLowerCase() ?? "";
    const singular = firstWord.endsWith("s") && firstWord.length > 3 ? firstWord.slice(0, -1) : firstWord;
    if (!FRENCH_ASPIRATED_H.has(firstWord) && !FRENCH_ASPIRATED_H.has(singular)) {
      return `d’${name}`;
    }
  }
  return `de ${name}`;
}

export function localizedTitle(locale: DictionaryLocale, name: string): string {
  switch (locale) {
    case "es":
      return `Significado de soñar con ${name}`;
    case "pt":
      return `Significado de sonhar com ${name}`;
    case "de":
      // German capitalizes nouns only — English-style title case ("Ein Biber Im Haus") reads wrong.
      return `Traumdeutung: ${capitalizeFirst(name)}`;
    case "ru":
      return `К чему снится ${name}`;
    case "ar":
      return `تفسير حلم ${name}`;
    case "ja":
      return `${name}の夢の意味`;
    case "fr":
      return `Rêver ${frenchDreamSubject(name)} : signification`;
    case "it":
      return `Sognare ${name}: significato`;
    default:
      return `${titleCase(name)} Dream Meaning`;
  }
}

export function localizedSeoTitle(locale: DictionaryLocale, name: string, hook: string, titleOverride?: string): string {
  const title = titleOverride ?? localizedTitle(locale, name);
  const parts = hook.split(/[,、]/).map((part) => part.trim()).filter(Boolean);
  const short = parts[0] || hook;
  if (locale === "ru") {
    // Russian: "К чему снится лошадь — сила, влечение" reads better than a colon and a single word.
    const two = parts.slice(0, 2).join(", ");
    const withTwo = `${title} — ${two}`;
    if (parts.length > 1 && withTwo.length <= 70) return withTwo;
    const withOne = `${title} — ${short}`;
    return withOne.length <= 70 ? withOne : title;
  }
  if (locale === "ja") {
    const full = `${title}｜${short}`;
    return full.length <= 70 ? full : title;
  }
  const separator = locale === "fr" ? " — " : ": ";
  const full = `${title}${separator}${short}`;
  return full.length <= 70 ? full : title;
}

function buildLocalizedSeoDescription(locale: DictionaryLocale, name: string, meaning: string, titleOverride?: string): string {
  const clean = meaning.trim();
  const ruTitle = titleOverride ?? localizedTitle("ru", name);
  const map: Record<DictionaryLocale, string> = {
    en: `Dreams about ${name} often point to ${clean} — not a prediction. Psychological, spiritual, Islamic, and biblical readings.`,
    es: `Soñar con ${name} suele apuntar a ${clean} — no es una predicción. Lecturas psicológica, espiritual, islámica y bíblica.`,
    pt: `Sonhar com ${name} costuma apontar para ${clean} — não é previsão. Leituras psicológica, espiritual, islâmica e bíblica.`,
    de: `Träume von ${name} deuten oft auf ${clean} — keine Vorhersage. Psychologische, spirituelle, islamische und biblische Lesarten.`,
    ru: `${ruTitle}: чаще всего это ${clean}. Психологическое, духовное, исламское и библейское толкование — без предсказаний.`,
    ar: `حلم ${name} كثيرًا ما يشير إلى ${clean} — وليس نبوءة. قراءات نفسية وروحية وإسلامية وكتابية.`,
    ja: `${name}の夢は「${clean}」を映すことが多く、未来の予言ではありません。心理学・スピリチュアル・イスラム・聖書の視点で解説します。`,
    fr: `Rêver ${frenchDreamSubject(name)} évoque souvent ${clean} — sans valeur de prédiction. Lectures psychologique, spirituelle, islamique et biblique.`,
    it: `Sognare ${name} richiama spesso ${clean} — non è una previsione. Letture psicologica, spirituale, islamica e biblica.`,
  };
  const text = map[locale];
  return text;
}

export function localizedSeoDescription(locale: DictionaryLocale, name: string, meaning: string, titleOverride?: string): string {
  const MAX = 170;
  const full = meaning.replace(/[.。]+$/, "").trim();
  const text = buildLocalizedSeoDescription(locale, name, full, titleOverride);
  if (text.length <= MAX) return text;
  // Too long: drop trailing themes from the meaning hook (at its own commas)
  // so the description stays a complete sentence instead of being cut mid-word.
  const cuts: number[] = [];
  for (const match of full.matchAll(/[,;،؛、・]/g)) {
    if (match.index !== undefined) cuts.push(match.index);
  }
  for (let i = cuts.length - 1; i >= 0; i -= 1) {
    const shorter = full.slice(0, cuts[i]).replace(/[\s,;،؛、・]+$/u, "").replace(/\s+(and|y|e|und|и|و|et)$/u, "");
    if (!shorter) continue;
    const candidate = buildLocalizedSeoDescription(locale, name, shorter, titleOverride);
    if (candidate.length <= MAX) return candidate;
  }
  // Last resort (hook has no separators): clip at a word boundary, never mid-word.
  const cut = text.slice(0, MAX - 1);
  const at = cut.lastIndexOf(" ");
  return `${(at > MAX / 2 ? cut.slice(0, at) : cut).trimEnd()}…`;
}

export function localizedAliases(locale: DictionaryLocale, name: string, extra: string[] = [], titleOverride?: string): string[] {
  const core: Record<DictionaryLocale, string[]> = {
    en: [name, `dream about ${name}`, `${name} in a dream`, `${name} dream meaning`],
    es: [name, `soñar con ${name}`, `sueño de ${name}`, `significado de soñar con ${name}`],
    pt: [name, `sonhar com ${name}`, `sonho com ${name}`, `significado de sonhar com ${name}`],
    de: [name, `Traum von ${name}`, `${name} Traumdeutung`, `Bedeutung Traum ${name}`],
    ru: [name, (titleOverride ?? localizedTitle("ru", name)).toLowerCase(), `${name} во сне`, `сонник ${name}`, `толкование сна ${name}`],
    ar: [name, `تفسير حلم ${name}`, `حلم ${name}`, `رؤية ${name} في المنام`],
    ja: [name, `${name}の夢`, `${name} 夢占い`, `${name}の夢の意味`],
    fr: [name, `rêver ${frenchDreamSubject(name)}`, `rêve ${frenchDreamSubject(name)}`, localizedTitle("fr", name).toLowerCase()],
    it: [name, `sognare ${name}`, `sogno di ${name}`, `significato di sognare ${name}`],
  };
  return Array.from(new Set([...core[locale], ...extra]));
}

export function localizedShortMeaning(locale: DictionaryLocale, summary: string): string {
  const trimmed = summary.replace(/[.。]+$/, "").trim();
  if (locale === "en") return `${titleCase(trimmed)}.`;
  if (locale === "ja") return `${trimmed}。`;
  return `${trimmed.charAt(0).toUpperCase()}${trimmed.slice(1)}.`;
}

export function makeLocalizedSections(locale: DictionaryLocale, input: SectionInput): DreamSections {
  if (locale === "en") {
    throw new Error("English sections stay in dream-dictionary.ts");
  }
  const lens = LENSES[locale][input.category];
  const subject = input.name;
  const theme = input.focus ?? input.summary;
  const parentContext = input.parentName
    ? parentLine(locale, input.parentName)
    : coreThemes(locale, input.summary);

  const phrase = locale === "ru" ? ruDreamPhrase(input.title) : undefined;
  const introduction = intro(locale, parentContext, phrase);
  const general = generalBlock(locale, input.title, theme, subject);
  const psychological = psychBlock(locale, lens.psychological);
  const spiritual = spiritBlock(locale, lens.spiritual);
  const islamic = islamBlock(locale, theme);
  const biblical = bibleBlock(locale, lens.biblical);

  const commonScenarios: DreamScenario[] = input.variationSeeds?.length
    ? input.variationSeeds.slice(0, 6).map((variation) => ({
        title: capitalizeFirst(variation.name),
        meaning: variationLine(locale, variation.focus),
      }))
    : defaultScenarios(locale);

  const faq: DreamFaq[] = faqBlock(locale, input.title, subject, theme, lens);

  return { introduction, general, psychological, spiritual, islamic, biblical, commonScenarios, faq };
}

function parentLine(locale: DictionaryLocale, parent: string): string {
  switch (locale) {
    case "es":
      return `Este sueño forma parte de un tema más amplio en el diccionario: «${parent}». Los detalles de la escena le dan un matiz propio.`;
    case "pt":
      return `Este sonho faz parte de um tema mais amplo no dicionário: “${parent}”. Os detalhes da cena ajudam a entender o que ela tem de particular.`;
    case "de":
      return `Im Traumlexikon gehört diese Szene zum Thema „${parent}“. Die Einzelheiten zeigen, was sie von anderen Träumen zu diesem Thema unterscheidet.`;
    case "ru":
      return `В соннике эта сцена относится к теме «${parent}». Сравните её с другими снами об этом образе: чем отличались обстоятельства и ваши ощущения?`;
    case "ar":
      return `يندرج هذا المشهد ضمن موضوع «${parent}» في قاموس الأحلام، وتُبرز تفاصيله ما يميّزه عن أحلام أخرى تتناول الموضوع نفسه.`;
    case "ja":
      return `この夢は夢辞典の「${parent}」という大きなテーマに連なる場面です。細かな状況の違いが、この夢ならではのニュアンスを映し出します。`;
    case "fr":
      return `Ce rêve s’inscrit dans un thème plus large du dictionnaire : « ${parent} ». Les détails de la scène lui donnent sa nuance propre.`;
    case "it":
      return `Questo sogno rientra in un tema più ampio del dizionario: «${parent}». I dettagli della scena gli danno una sfumatura tutta sua.`;
    default:
      return parent;
  }
}

function coreThemes(locale: DictionaryLocale, summary: string): string {
  switch (locale) {
    case "es":
      return `Sus temas de fondo incluyen ${summary}.`;
    case "pt":
      return `Seus temas de fundo incluem ${summary}.`;
    case "de":
      return `Zu den Kernthemen gehören ${summary}.`;
    case "ru":
      return `Главные темы здесь — ${summary}.`;
    case "ar":
      return `من موضوعاته الأساسية ${summary}.`;
    case "ja":
      return `背景にある主なテーマは「${summary}」です。`;
    case "fr":
      return `Ses thèmes de fond incluent ${summary}.`;
    case "it":
      return `I temi di fondo includono ${summary}.`;
    default:
      return summary;
  }
}

function intro(locale: DictionaryLocale, parentContext: string, phrase?: string): string[] {
  switch (locale) {
    case "es":
      return [
        `¿Qué momento del sueño recuerdas con más claridad? Piensa en lo que acababa de pasar y en la emoción que te quedó al despertar. ${parentContext}`,
        `La misma imagen puede dar curiosidad en un sueño y miedo en otro. A veces un recuerdo personal explica esa diferencia mejor que el significado habitual del símbolo.`,
      ];
    case "pt":
      return [
        `Qual foi o momento mais marcante do sonho? Tente lembrar o que aconteceu logo antes e como você se sentiu ao acordar. ${parentContext}`,
        `A mesma imagem pode despertar curiosidade em uma noite e medo em outra. Uma lembrança ligada a alguém ou a algum lugar pode explicar por que a cena mexeu com você.`,
      ];
    case "de":
      return [
        `An welchen Augenblick erinnerst du dich am deutlichsten? Überlege, was unmittelbar davor geschah und welches Gefühl nach dem Aufwachen blieb. ${parentContext}`,
        `Dasselbe Bild kann einmal Neugier wecken und ein anderes Mal Angst machen. Eine persönliche Erinnerung an einen Ort oder Menschen kann erklären, warum die Szene gerade so auf dich gewirkt hat.`,
      ];
    case "ru":
      return [
        `${phrase ? `Когда ${phrase}, вспомните` : "Вспомните"} момент, который запомнился особенно ясно. Что произошло перед ним и с каким чувством вы проснулись? ${parentContext}`,
        `Один и тот же образ может вызвать любопытство или испуг. Иногда это объясняет личное воспоминание о человеке или месте. Подумайте, с чем у вас связан самый яркий эпизод сна.`,
      ];
    case "ar":
      return [
        `ما اللحظة التي بقيت في ذاكرتك بعد الاستيقاظ؟ حاول تذكّر ما سبقها مباشرة وما شعرت به حينها. ${parentContext}`,
        `قد تثير الصورة نفسها الفضول في حلم والخوف في حلم آخر. أحيانًا تفسّر ذكرى مرتبطة بشخص أو مكان هذا الاختلاف أكثر مما يفسّره المعنى الشائع للرمز.`,
      ];
    case "ja":
      return [
        `夢の中でいちばん鮮明に残っているのはどの瞬間でしょうか。その直前に何が起きていたか、目が覚めたときどんな感情が残っていたかを思い出してみてください。${parentContext}`,
        `同じイメージでも、好奇心を覚える夜と不安になる夜があります。一般的なシンボルの意味よりも、特定の場所や人との記憶がその違いを説明してくれることも少なくありません。`,
      ];
    case "fr":
      return [
        `Quel moment du rêve vous revient le plus nettement ? Pensez à ce qui venait de se passer et à l’émotion qui vous est restée au réveil. ${parentContext}`,
        `Une même image peut éveiller la curiosité une nuit et la peur une autre. Un souvenir personnel lié à un lieu ou à une personne explique souvent cette différence mieux que le sens habituel du symbole.`,
      ];
    case "it":
      return [
        `Quale momento del sogno ricordi con più chiarezza? Ripensa a ciò che era appena successo e all’emozione che ti è rimasta al risveglio. ${parentContext}`,
        `La stessa immagine può suscitare curiosità una notte e paura un’altra. Un ricordo personale legato a un luogo o a qualcuno spiega spesso questa differenza meglio del significato abituale del simbolo.`,
      ];
    default:
      return [];
  }
}

function generalBlock(locale: DictionaryLocale, title: string, theme: string, subject: string): string[] {
  switch (locale) {
    case "es":
      return [
        `La escena puede evocar temas como estos: ${theme}. Piensa en qué querías hacer en ese momento y si alguien te ayudó o te lo impidió.`,
        `El desenlace añade contexto. Sentir alivio cuando alguien llegó es distinto de sentirlo cuando se fue. Si despertaste antes del final, ¿qué quedó pendiente?`,
      ];
    case "pt":
      return [
        `A cena pode trazer à tona estes temas: ${theme}. Pense no que você queria fazer naquele momento e no que facilitou ou dificultou sua ação.`,
        `O desfecho ajuda a entender a cena. É diferente sentir alívio quando alguém chega e quando essa pessoa vai embora. Se você acordou antes do fim, o que ficou em aberto?`,
      ];
    case "de":
      return [
        `Als mögliche Themen kommen infrage: ${theme}. Überlege, was du in dem Augenblick erreichen wolltest und was dir dabei geholfen hat oder im Weg stand.`,
        `Auch das Ende gibt einen Hinweis. Warst du erleichtert, als jemand kam, oder als die Person ging? Wenn du vorher aufgewacht bist, welche Frage blieb offen?`,
      ];
    case "ru":
      return [
        `Если коротко: главное, о чём говорит ${ruIsClause(title) ? "такая сцена" : `образ «${subject}»`}, — ${theme}. Сон нередко подсвечивает то, что уже происходит наяву, — там, где есть та же неясность, то же притяжение, та же ответственность или спешка.`,
        `Детали уточняют смысл. Обратите внимание, где появился образ, кто был рядом, что изменилось по ходу сна и действовали ли вы сами или только наблюдали. Спокойная развязка чаще говорит о том, что внутри что-то улеглось; оборванный или тревожный финал — о вопросе, который ещё ждёт внимания.`,
      ];
    case "ar":
      return [
        `من الموضوعات التي قد يثيرها المشهد: ${theme}. فكّر فيما أردت فعله في تلك اللحظة وما الذي ساعدك أو منعك.`,
        `لنهاية المشهد أثر في فهمه. هل شعرت بالارتياح عندما وصل أحدهم أم عندما غادر؟ وإن استيقظت قبل النهاية، فما الذي بقي دون جواب؟`,
      ];
    case "ja":
      return [
        `この場面は「${theme}」といったテーマと結びつきやすい夢です。その瞬間、自分は何をしたかったのか、誰かが助けてくれたのか、それとも妨げられたのかを振り返ってみてください。`,
        `夢の結末も大切な手がかりになります。誰かが現れて安心したのか、去ってほっとしたのかで意味合いは変わります。途中で目が覚めたなら、気がかりのまま残ったことは何だったでしょうか。`,
      ];
    case "fr":
      return [
        `La scène peut évoquer des thèmes comme : ${theme}. Demandez-vous ce que vous vouliez faire à cet instant, et ce qui vous a aidé ou freiné.`,
        `La fin du rêve apporte aussi un éclairage. Ressentir un soulagement quand quelqu’un arrive n’a pas le même sens que lorsqu’il s’en va. Si vous vous êtes réveillé avant la fin, qu’est-ce qui est resté en suspens ?`,
      ];
    case "it":
      return [
        `La scena può richiamare temi come: ${theme}. Chiediti che cosa volevi fare in quel momento e che cosa ti ha aiutato o frenato.`,
        `Anche il finale aggiunge contesto. Provare sollievo quando qualcuno arriva ha un senso diverso rispetto a quando se ne va. Se ti sei svegliato prima della fine, che cosa è rimasto in sospeso?`,
      ];
    default:
      return [];
  }
}

function psychBlock(locale: DictionaryLocale, lens: string): string[] {
  switch (locale) {
    case "es":
      return [
        `Desde la psicología se pueden explorar estos temas: ${lens}. Recuerda la emoción más intensa del sueño. ¿En qué momento de los últimos días sentiste algo parecido?`,
        `Si la escena vuelve, observa tu reacción. Un cambio en lo que decides hacer puede ser importante aunque el lugar y las personas sigan siendo los mismos.`,
      ];
    case "pt":
      return [
        `Uma leitura psicológica pode explorar estes temas: ${lens}. Qual emoção foi mais forte no sonho? Tente lembrar de um momento recente em que você se sentiu assim.`,
        `Se a cena voltar, repare na sua reação. Talvez as pessoas e o lugar continuem iguais, mas você descubra que agora consegue fazer algo diferente.`,
      ];
    case "de":
      return [
        `Eine psychologische Deutung kann folgende Themen aufgreifen: ${lens}. Denk an das stärkste Gefühl im Traum. Wann ging es dir im Alltag zuletzt ähnlich?`,
        `Falls die Szene wiederkehrt, achte auf deine Reaktion. Manchmal ändern sich weder Ort noch Personen, aber du entscheidest dich beim nächsten Mal anders.`,
      ];
    case "ru":
      return [
        `С точки зрения психологии за таким сном обычно стоит что-то из этого ряда: ${lens}. Сон умеет свернуть сложное внутреннее состояние в одну запоминающуюся сцену — так психика словно репетирует ответ, не обещая, что сцена случится наяву.`,
        `Чтобы прочитать сон лично для себя, сравните самое сильное чувство из сна с тем, что вы переживали в последние дни. Если такой сон приходит не в первый раз, повтор часто указывает на нерешённый выбор, привычный сценарий в отношениях, затянувшийся стресс или потребность, которой пока не нашлось прямого выражения.`,
      ];
    case "ar":
      return [
        `يمكن أن تتناول القراءة النفسية هذه الموضوعات: ${lens}. ما الشعور الذي كان أقوى من غيره في الحلم، ومتى أحسست بشيء مماثل في حياتك مؤخرًا؟`,
        `إذا تكرر المشهد، فانتبه إلى طريقة تصرّفك. قد يبقى المكان والأشخاص كما هم، لكنك تجد نفسك هذه المرة قادرًا على فعل شيء مختلف.`,
      ];
    case "ja":
      return [
        `心理学的な視点では、${lens}といったテーマが手がかりになります。夢の中でいちばん強かった感情はどれでしょうか。ここ最近、似た気持ちになった出来事はありましたか。`,
        `同じ場面を繰り返し見るときは、自分の反応の変化に注目してみてください。場所や登場人物は同じでも、前とは違う行動を選べるようになっていることがあります。`,
      ];
    case "fr":
      return [
        `Une lecture psychologique peut explorer ces thèmes : ${lens}. Repensez à l’émotion la plus forte du rêve. À quel moment récent avez-vous ressenti quelque chose de semblable ?`,
        `Si la scène revient, observez votre réaction. Le lieu et les personnes peuvent rester les mêmes, mais un changement dans votre manière d’agir compte beaucoup.`,
      ];
    case "it":
      return [
        `Una lettura psicologica può esplorare questi temi: ${lens}. Ripensa all’emozione più intensa del sogno: in quale momento recente hai provato qualcosa di simile?`,
        `Se la scena ritorna, osserva come reagisci. Il luogo e le persone possono restare gli stessi, ma un cambiamento nel tuo modo di agire conta molto.`,
      ];
    default:
      return [];
  }
}

function spiritBlock(locale: DictionaryLocale, lens: string): string[] {
  switch (locale) {
    case "es":
      return [
        `Una lectura espiritual puede partir de estos temas: ${lens}. ¿Hay alguno que te recuerde una convicción propia o una decisión que estés considerando?`,
        `Piensa en el instante que se te quedó grabado al despertar. Quizá te recuerde una cualidad que te gustaría practicar, como la paciencia, la generosidad o el valor.`,
      ];
    case "pt":
      return [
        `Uma leitura espiritual pode partir destes temas: ${lens}. Algum deles se aproxima das suas crenças ou de uma decisão que você está considerando?`,
        `Pense no instante que ficou na memória depois de acordar. Talvez ele traga à mente uma qualidade que você gostaria de cultivar, como paciência ou coragem.`,
      ];
    case "de":
      return [
        `Für eine spirituelle Betrachtung bieten sich folgende Themen an: ${lens}. Welches davon berührt eine Überzeugung, die dir wichtig ist?`,
        `Denk an den Moment, der dich nach dem Aufwachen beschäftigt hat. Vielleicht erinnert er dich an eine Haltung, die du im Alltag bewusster einnehmen möchtest, etwa Geduld oder Mut.`,
      ];
    case "ru":
      return [
        `В духовном прочтении такой сон приглашает присмотреться к тому, что за ним стоит: ${lens}. Образ может отмечать время повышенного внимания или перехода, и его ценность — в честности, которой он требует, а не в уверенности насчёт будущего.`,
        `Трезвый духовный ответ — спросить себя, какое качество сейчас стоит воспитывать: терпение, смелость, умение отпускать, защиту своих границ, благодарность или рассудительность. Полезное толкование прибавляет ответственности, а не страха.`,
      ];
    case "ar":
      return [
        `يمكن أن يبدأ التأمل الروحي من موضوعات مثل ${lens}. هل يذكّرك أحدها بقيمة تؤمن بها أو بقرار تفكّر فيه؟`,
        `توقّف عند اللحظة التي بقيت معك بعد الاستيقاظ. لعلها تذكّرك بصفة تودّ أن تمارسها في يومك، مثل الصبر أو الشجاعة أو الكرم.`,
      ];
    case "ja":
      return [
        `スピリチュアルな視点では、${lens}といったテーマから見つめ直すことができます。今の自分の価値観や、迷っている選択に重なるものはあるでしょうか。`,
        `目覚めたあとも心に残った一瞬を思い出してみてください。忍耐や思いやり、勇気など、日々の暮らしで大切にしたい姿勢を思い出させてくれることがあります。`,
      ];
    case "fr":
      return [
        `Une lecture spirituelle peut partir de ces thèmes : ${lens}. L’un d’eux fait-il écho à une conviction qui compte pour vous ou à une décision à laquelle vous réfléchissez ?`,
        `Revenez sur l’instant qui vous est resté en mémoire au réveil. Peut-être rappelle-t-il une qualité que vous aimeriez cultiver au quotidien, comme la patience, la générosité ou le courage.`,
      ];
    case "it":
      return [
        `Una lettura spirituale può partire da questi temi: ${lens}. Qualcuno di essi richiama una convinzione a cui tieni o una scelta su cui stai riflettendo?`,
        `Torna all’istante che ti è rimasto impresso al risveglio: forse ricorda una qualità che vorresti coltivare nella vita di ogni giorno, come la pazienza, la generosità o il coraggio.`,
      ];
    default:
      return [];
  }
}

function islamBlock(locale: DictionaryLocale, theme: string): string[] {
  switch (locale) {
    case "es":
      return [
        `En la tradición islámica se distinguen los sueños que consuelan, los que inquietan y los que recogen pensamientos cotidianos. Para reflexionar sobre temas como ${theme}, también importa lo que vive la persona que sueña.`,
        `Ante un sueño angustioso, la tradición aconseja buscar refugio en Alá y hacer una súplica. Un sueño reconfortante puede recibirse con gratitud. Un sueño por sí solo no es motivo para acusar a otra persona.`,
      ];
    case "pt":
      return [
        `A tradição islâmica distingue sonhos que trazem conforto, sonhos que perturbam e sonhos ligados aos pensamentos do dia a dia. As circunstâncias de quem sonha também importam ao considerar temas como ${theme}.`,
        `Diante de um sonho perturbador, a tradição orienta a buscar refúgio em Allah e fazer uma súplica. Um sonho reconfortante pode ser recebido com gratidão. Um sonho por si só não justifica uma acusação contra alguém.`,
      ];
    case "de":
      return [
        `Die islamische Überlieferung unterscheidet tröstliche Träume, belastende Träume und Träume, die Gedanken des Alltags aufgreifen. Mögliche Themen sind hier: ${theme}. Was davon Bedeutung hat, hängt auch von der Lebenssituation ab.`,
        `Nach einem bedrückenden Traum kann man bei Allah Zuflucht suchen und ein Bittgebet sprechen. Ein tröstlicher Traum lässt sich mit Dankbarkeit annehmen. Ein Traum allein rechtfertigt keine Anschuldigung gegen einen anderen Menschen.`,
      ];
    case "ru":
      return [
        `В исламской традиции к любому сну подходят с осторожностью и смирением. Толкователи различают благие и значимые видения, обычную работу ума и тягостные сны. Образ можно сопоставить с его обычным значением (${theme}), но нельзя принимать сон за достоверное знание о сокрытом.`,
        `Тревожный сон — не улика против другого человека и не повод предсказывать беду. После дурного сна принято искать защиты у Аллаха, читать дуа и не пересказывать его всем подряд, а делиться только с тем, кому доверяете. Добрый сон принимают с благодарностью, а решения по-прежнему опираются на веру, характер и реальные обстоятельства.`,
      ];
    case "ar":
      return [
        `يميّز التراث الإسلامي بين الرؤيا الطيبة والحلم المزعج وحديث النفس. ومن المعاني التي يمكن تأملها هنا: ${theme}. ويتصل فهمها بحال الرائي وظروفه.`,
        `يُستحب لمن رأى حلمًا يزعجه أن يستعيذ بالله. ويمكن أن يستقبل الرؤيا الطيبة بالشكر. ولا يصح اتهام شخص أو الجزم بوقوع مكروه بناءً على حلم.`,
      ];
    case "ja":
      return [
        `イスラムの伝統では、心を安らげる夢、不安を招く夢、日々の思いから生じる夢を区別して考えます。「${theme}」といったテーマを受け止めるときも、夢を見た本人の置かれた状況が重視されます。`,
        `気がかりな夢を見たときは神に守りを求め、穏やかな夢は感謝して受け止めるのがよいとされています。夢だけを根拠に誰かを疑ったり、悪い出来事を決めつけたりするものではありません。`,
      ];
    case "fr":
      return [
        `La tradition islamique distingue les rêves apaisants, les rêves troublants et ceux qui reflètent les pensées du quotidien. Pour méditer sur des thèmes comme ${theme}, la situation personnelle du rêveur compte également.`,
        `Face à un rêve angoissant, la tradition recommande de chercher refuge auprès d’Allah et de faire une invocation. Un rêve réconfortant peut être accueilli avec gratitude. Un rêve ne saurait à lui seul justifier une accusation contre autrui.`,
      ];
    case "it":
      return [
        `La tradizione islamica distingue i sogni che confortano, quelli che turbano e quelli che riflettono i pensieri quotidiani. Per riflettere su temi come ${theme}, conta anche la situazione concreta di chi sogna.`,
        `Davanti a un sogno angoscioso, la tradizione consiglia di cercare rifugio in Allah e rivolgere una supplica. Un sogno rassicurante si accoglie con gratitudine. Un sogno da solo non giustifica mai un’accusa contro un’altra persona.`,
      ];
    default:
      return [];
  }
}

function bibleBlock(locale: DictionaryLocale, lens: string): string[] {
  switch (locale) {
    case "es":
      return [
        `En una lectura bíblica pueden servir de punto de partida estos temas: ${lens}. La Biblia no asigna un sentido fijo a cada imagen que aparece en los sueños de hoy.`,
        `Fíjate en cómo actuaste en el sueño. Tal vez la escena plantee una pregunta sobre la confianza, el cuidado de otra persona o una decisión que tienes por delante. Puedes explorarla a la luz de tu experiencia y de la oración.`,
      ];
    case "pt":
      return [
        `Uma leitura bíblica pode começar por estes temas: ${lens}. A Bíblia não atribui um significado fixo a cada imagem que aparece nos sonhos de hoje.`,
        `Repare em como você agiu no sonho. A cena pode levantar uma questão sobre confiança, cuidado com alguém ou uma decisão que você precisa tomar. Sua experiência e a oração podem ajudar nessa reflexão.`,
      ];
    case "de":
      return [
        `Bei einer biblischen Betrachtung können diese Themen eine Rolle spielen: ${lens}. Die Bibel gibt nicht jedem Bild, das heute in einem Traum auftaucht, eine feste Bedeutung.`,
        `Achte darauf, wie du dich in der Szene verhalten hast. Vielleicht wirft sie eine Frage zu Vertrauen, Fürsorge oder einer bevorstehenden Entscheidung auf. Nimm dir Zeit, sie im Gebet und mit Blick auf deine tatsächliche Situation zu bedenken.`,
      ];
    case "ru":
      return [
        `Библейское размышление о таком сне можно начать с тем, которые Писание связывает с этим образом: ${lens}. Библия не даёт готового ключа к каждому современному символу, поэтому образ взвешивают вместе с тем, как он вёл себя во сне, с обстоятельствами жизни, молитвой и общим советом Писания.`,
        `Спросите себя, о чём этот сон говорит громче всего — о мудрости, искушении, ответственности, страхе, надежде или о поступке, который пора изменить. Яркий сон может подтолкнуть к честному размышлению, но не стоит автоматически считать его посланием свыше и принимать по нему серьёзные решения без рассуждения.`,
      ];
    case "ar":
      return [
        `من الموضوعات التي يمكن أن تبدأ بها قراءة الحلم في ضوء الكتاب المقدس: ${lens}. لا يحدّد الكتاب المقدس معنى ثابتًا لكل صورة قد يراها الإنسان في حلمه اليوم.`,
        `تأمّل كيف تصرّفت في المشهد. فقد يثير سؤالًا عن الثقة أو رعاية الآخرين أو قرار ينتظرك. ويمكنك أن تفكّر فيه في ضوء الصلاة وما تعرفه عن ظروفك.`,
      ];
    case "ja":
      return [
        `聖書的な視点では、${lens}といったテーマを手がかりに考えることができます。聖書は現代の夢に現れる一つひとつのイメージに固定の意味を割り当てているわけではありません。`,
        `夢の中で自分がどう振る舞ったかに目を向けてみてください。信頼や周囲への思いやり、これから下す判断について問いかけているのかもしれません。祈りや現実の状況と照らし合わせて落ち着いて整理してみてください。`,
      ];
    case "fr":
      return [
        `Une lecture biblique peut prendre pour point de départ ces thèmes : ${lens}. La Bible n’attribue pas un sens fixe à chaque image qui apparaît dans les rêves d’aujourd’hui.`,
        `Observez comment vous avez agi dans le rêve. La scène soulève peut-être une question sur la confiance, le soin porté à autrui ou une décision à venir. Prenez le temps d’y réfléchir à la lumière de la prière et de votre situation réelle.`,
      ];
    case "it":
      return [
        `Una lettura biblica può partire da questi temi: ${lens}. La Bibbia non assegna un significato fisso a ogni immagine che compare nei sogni di oggi.`,
        `Osserva come hai agito nel sogno: la scena può aprire una domanda sulla fiducia, sulla cura verso gli altri o su una decisione che ti attende. Prenditi il tempo di rifletterci alla luce della preghiera e della tua situazione concreta.`,
      ];
    default:
      return [];
  }
}

function variationLine(locale: DictionaryLocale, focus: string): string {
  switch (locale) {
    case "es":
      return `Entre los temas que aparecen en esta escena están ${focus}.`;
    case "pt":
      return `Os temas que podem aparecer nesta cena incluem ${focus}.`;
    case "de":
      return `Mögliche Themen dieser Szene sind: ${focus}.`;
    case "ru":
      return `В этой версии сна главное — ${focus}.`;
    case "ar":
      return `من المعاني المحتملة لهذا المشهد: ${focus}.`;
    case "ja":
      return `この場面で浮かび上がりやすいテーマは「${focus}」です。`;
    case "fr":
      return `Les thèmes qui ressortent de cette scène incluent ${focus}.`;
    case "it":
      return `Tra i temi che emergono in questa scena ci sono ${focus}.`;
    default:
      return focus;
  }
}

function defaultScenarios(locale: DictionaryLocale): DreamScenario[] {
  const rows: Record<Exclude<DictionaryLocale, "en">, DreamScenario[]> = {
    es: [
      { title: "La escena te da tranquilidad", meaning: "¿Qué te ayudó a sentirte a salvo? Pudo ser un lugar conocido, una presencia de confianza o saber que podías marcharte." },
      { title: "Aparece el miedo", meaning: "Vuelve al momento en que empezó la inquietud. ¿Cambió algo en la escena o en tu manera de verla?" },
      { title: "El sueño vuelve", meaning: "Compara dos versiones. Busca un detalle que haya cambiado y una emoción que siga siendo la misma." },
    ],
    pt: [
      { title: "Você sente tranquilidade", meaning: "O que fez você se sentir em segurança? Talvez tenha sido um lugar familiar, a presença de alguém de confiança ou a possibilidade de ir embora." },
      { title: "O medo aparece", meaning: "Lembre o momento em que o medo começou. Alguma coisa mudou na cena ou na forma como você a percebeu?" },
      { title: "O sonho volta", meaning: "Compare duas versões do sonho. Procure um detalhe que mudou e uma sensação que continuou igual." },
    ],
    de: [
      { title: "Du fühlst dich ruhig", meaning: "Was hat dir Sicherheit gegeben? Vielleicht war es ein vertrauter Ort, die Nähe einer Person oder das Wissen, dass du gehen konntest." },
      { title: "Du bekommst Angst", meaning: "Erinnere dich an den Augenblick, in dem die Angst einsetzte. Was hatte sich gerade verändert?" },
      { title: "Der Traum kehrt wieder", meaning: "Vergleiche zwei Versionen des Traums. Welches Detail hat sich verändert, und welches Gefühl ist gleich geblieben?" },
    ],
    ru: [
      { title: `Спокойная сцена`, meaning: `Если сцена спокойная, это может говорить о растущем принятии, о взгляде со стороны или об уверенности в том, что стоит за образом.` },
      { title: `Страх и бегство`, meaning: `Страх во сне усиливает тревогу: об опасности, переменах, чужой оценке, уязвимости или потере контроля.` },
      { title: `Сон повторяется`, meaning: `Повтор значит, что вопрос, который поднимает этот образ, ещё не закрыт — эмоционально или практически.` },
    ],
    ar: [
      { title: "تشعر بالطمأنينة", meaning: "ما الذي جعلك تشعر بالأمان؟ ربما كان مكانًا مألوفًا أو وجود شخص تثق به أو قدرتك على المغادرة." },
      { title: "تشعر بالخوف", meaning: "تذكّر اللحظة التي بدأ فيها الخوف. هل تغيّر شيء في المشهد أم تغيّرت نظرتك إليه؟" },
      { title: "يتكرر الحلم", meaning: "قارن بين مرتين رأيت فيهما الحلم. ما التفصيل الذي تغيّر، وما الشعور الذي بقي كما هو؟" },
    ],
    ja: [
      { title: "落ち着いた気持ちでいる", meaning: "安心できた理由は何だったでしょうか。見慣れた場所、信頼できる人の存在、いつでも離れられる感覚などがヒントになります。" },
      { title: "不安や恐れを覚える", meaning: "不安が始まった瞬間を振り返ってみてください。場面の状況が変わったのか、それとも自分の受け止め方が変わったのかが手がかりになります。" },
      { title: "同じ夢を繰り返し見る", meaning: "二回の夢を比べてみてください。変わった細部と、変わらずに残っている感情の両方に注目すると整理しやすくなります。" },
    ],
    fr: [
      { title: "Vous vous sentez apaisé", meaning: "Qu’est-ce qui vous a mis en sécurité ? Peut-être un lieu familier, une présence de confiance ou la liberté de partir." },
      { title: "La peur apparaît", meaning: "Revenez au moment où l’inquiétude a commencé. Quelque chose a-t-il changé dans la scène ou dans votre regard ?" },
      { title: "Le rêve revient", meaning: "Comparez deux versions du rêve. Repérez un détail qui a changé et une émotion qui est restée la même." },
    ],
    it: [
      { title: "Ti senti tranquillo", meaning: "Che cosa ti ha fatto sentire al sicuro? Forse un luogo familiare, una presenza di fiducia o la libertà di andartene." },
      { title: "Compare la paura", meaning: "Torna al momento in cui è iniziata l’inquietudine. È cambiato qualcosa nella scena o nel tuo modo di guardarla?" },
      { title: "Il sogno ritorna", meaning: "Confronta due versioni del sogno. Cerca un dettaglio che è cambiato e un’emozione che è rimasta la stessa." },
    ],
  };
  return rows[locale as Exclude<DictionaryLocale, "en">] ?? [];
}

function faqBlock(locale: DictionaryLocale, title: string, subject: string, theme: string, lens: Lens): DreamFaq[] {
  switch (locale) {
    case "es":
      return [
        { question: `¿Qué significa soñar con ${subject}?`, answer: `Algunos temas posibles son ${theme}. Recuerda el momento que más te llamó la atención. ¿Has sentido algo parecido últimamente?` },
        { question: "¿Es una mala señal?", answer: "Un sueño que asusta puede dejarte una sensación de alarma al despertar. Esa sensación no predice lo que va a pasar. Fíjate en qué te inquietó y en cómo reaccionaste." },
        { question: "¿Cómo se interpreta desde la psicología?", answer: `Puedes explorar el sueño a partir de estos temas: ${lens.psychological}. ¿Alguno encaja con una experiencia reciente?` },
        { question: "¿Qué lectura espiritual puede tener?", answer: `Esta imagen puede invitarte a reflexionar sobre ${lens.spiritual}. Tus creencias y recuerdos influyen en el sentido que le das.` },
        { question: "¿Por qué se repite este sueño?", answer: "Una preocupación o un recuerdo puede volver mientras duermes. Anota qué cambia de una noche a otra. A veces cambia el escenario, pero se repite la misma emoción." },
      ];
    case "pt":
      return [
        { question: `O que significa sonhar com ${subject}?`, answer: `Alguns temas possíveis são ${theme}. Pense no momento do sonho que mais chamou sua atenção. Você sentiu algo parecido nos últimos dias?` },
        { question: "É um mau sinal?", answer: "Um sonho assustador pode deixar você em alerta depois de acordar. Essa sensação não prevê o futuro. Lembre o que provocou o medo e como você reagiu." },
        { question: "Como interpretar esse sonho pela psicologia?", answer: `Vale explorar estes temas: ${lens.psychological}. Algum deles ajuda a entender o que você sentiu no sonho?` },
        { question: "Qual pode ser o sentido espiritual desse sonho?", answer: `A cena pode levar você a refletir sobre ${lens.spiritual}. Suas crenças e lembranças ajudam a dar um sentido pessoal à experiência.` },
        { question: "Por que esse sonho se repete?", answer: "Uma preocupação ou lembrança pode voltar durante o sono. Anote o que muda a cada vez. Às vezes o cenário é outro, mas a sensação continua a mesma." },
      ];
    case "de":
      return [
        { question: `Was kann das Traummotiv „${subject}“ bedeuten?`, answer: `Mögliche Themen sind: ${theme}. Denk an den Moment, der dir besonders im Gedächtnis geblieben ist. Wann hast du dich zuletzt ähnlich gefühlt?` },
        { question: "Ist dieser Traum ein schlechtes Zeichen?", answer: "Ein beängstigender Traum kann dich nach dem Aufwachen noch beschäftigen. Er sagt kein Unglück voraus. Was genau hat dir Angst gemacht, und wie hast du darauf reagiert?" },
        { question: "Wie lässt sich der Traum psychologisch deuten?", answer: `Für eine psychologische Deutung kommen diese Themen infrage: ${lens.psychological}. Welches davon passt zu dem, was du gerade erlebst?` },
        { question: "Wie könnte eine spirituelle Deutung aussehen?", answer: `Die Szene kann zum Nachdenken über folgende Themen anregen: ${lens.spiritual}. Deine eigenen Überzeugungen und Erinnerungen prägen diese Deutung.` },
        { question: "Warum kehrt dieser Traum immer wieder?", answer: "Eine Sorge oder Erinnerung kann im Schlaf wieder auftauchen. Schreib nach dem Aufwachen auf, was sich verändert hat. Manchmal wechselt der Ort, während das Gefühl gleich bleibt." },
      ];
    case "ru":
      return [
        { question: title.startsWith("К чему ") ? `${title}?` : "Как понять этот сон?", answer: `Возможные темы сна — ${theme}. Вспомните момент, который запомнился лучше всего. Когда наяву вы испытывали похожее чувство?` },
        { question: "Предвещает ли этот сон что-то плохое?", answer: "Даже после пробуждения пугающая сцена может казаться реальной. Это ощущение не предсказывает беду. Вспомните, что именно вас встревожило и как вы отреагировали." },
        { question: "Как понять этот сон с точки зрения психологии?", answer: `Психологическое толкование затрагивает такие темы, как ${lens.psychological}. Какая из них ближе к тому, что вы сейчас переживаете?` },
        { question: "Какой духовный смысл может быть у этого сна?", answer: `Возможные темы для размышления — ${lens.spiritual}. Какие из них близки вам с учётом ваших убеждений и личного опыта?` },
        { question: "Почему этот сон повторяется?", answer: "Во сне может возвращаться знакомое переживание или нерешённый вопрос. После пробуждения запишите, что изменилось с прошлой ночи. Иногда место и люди меняются, а ощущение остаётся прежним." },
      ];
    case "ar":
      return [
        { question: `ماذا يعني حلم ${subject}؟`, answer: `من المعاني المحتملة: ${theme}. تذكّر اللحظة التي بقيت في ذهنك بعد الاستيقاظ. متى شعرت بشيء مماثل في حياتك اليومية؟` },
        { question: "هل هذا الحلم نذير سوء؟", answer: "قد يترك الحلم المزعج أثرًا بعد الاستيقاظ، لكن الخوف الذي شعرت به لا يتنبأ بما سيحدث. حاول تذكّر ما أخافك وكيف تصرّفت في تلك اللحظة." },
        { question: "كيف يمكن فهم الحلم من الناحية النفسية؟", answer: `يمكن النظر إلى الحلم من خلال هذه الموضوعات: ${lens.psychological}. أيّ منها يذكّرك بتجربة عشتها مؤخرًا؟` },
        { question: "ما دلالته الروحية المحتملة؟", answer: `قد يدعوك المشهد إلى التأمل في موضوعات مثل ${lens.spiritual}. لمعتقداتك وذكرياتك دور في المعنى الذي تراه فيه.` },
        { question: "لماذا يتكرر هذا الحلم؟", answer: "قد تعود ذكرى أو مسألة تشغلك أثناء النوم. دوّن ما يتغيّر من ليلة إلى أخرى. أحيانًا يتبدّل المكان ويبقى الشعور نفسه." },
      ];
    case "ja":
      return [
        { question: `${subject}の夢にはどんな意味がありますか？`, answer: `主なテーマとして「${theme}」が挙げられます。夢の中でいちばん印象に残った場面を思い出し、最近の出来事と重なる気持ちがないか振り返ってみてください。` },
        { question: "悪い前兆なのでしょうか？", answer: "怖い夢は目覚めたあとも強い緊張を残すことがありますが、未来の出来事を予言するものではありません。何が不安だったのか、どう反応したのかを落ち着いて見直すことが大切です。" },
        { question: "心理学的にはどう解釈できますか？", answer: `心理学的な視点では、${lens.psychological}といったテーマが手がかりになります。最近の自分の体験に近いものはあるでしょうか。` },
        { question: "スピリチュアルな意味合いはありますか？", answer: `この場面は、${lens.spiritual}といった点を見つめ直すきっかけになることがあります。ご自身の価値観や記憶も意味づけに大きく関わります。` },
        { question: "なぜ同じ夢を繰り返し見るのでしょうか？", answer: "気になっている課題や記憶が、眠っているあいだに繰り返し浮かび上がることがあります。夜ごとに変わった細部と、変わらない感情をメモしておくと整理しやすくなります。" },
      ];
    case "fr":
      return [
        { question: `Que signifie rêver ${frenchDreamSubject(subject)} ?`, answer: `Parmi les thèmes possibles figurent ${theme}. Repensez au moment qui vous a le plus marqué. Avez-vous ressenti quelque chose de semblable récemment ?` },
        { question: "Est-ce un mauvais signe ?", answer: "Un rêve effrayant peut laisser un sentiment d’alerte au réveil. Cette sensation ne prédit pas l’avenir. Observez plutôt ce qui vous a inquiété et la façon dont vous avez réagi." },
        { question: "Comment interpréter ce rêve d’un point de vue psychologique ?", answer: `Une lecture psychologique peut explorer ces thèmes : ${lens.psychological}. L’un d’eux correspond-il à une expérience récente ?` },
        { question: "Quelle peut être la signification spirituelle de ce rêve ?", answer: `Cette scène peut inviter à réfléchir sur ${lens.spiritual}. Vos convictions et vos souvenirs nourrissent le sens que vous lui donnez.` },
        { question: "Pourquoi ce rêve revient-il ?", answer: "Une préoccupation ou un souvenir peut revenir pendant le sommeil. Notez ce qui change d’une nuit à l’autre : le décor change parfois, mais l’émotion reste la même." },
      ];
    case "it":
      return [
        { question: `Cosa significa sognare ${subject}?`, answer: `Tra i temi possibili ci sono ${theme}. Ripensa al momento che ti ha colpito di più: hai provato qualcosa di simile negli ultimi giorni?` },
        { question: "È un cattivo segno?", answer: "Un sogno che spaventa può lasciare un senso di allarme al risveglio, ma quella sensazione non prevede il futuro. Osserva piuttosto che cosa ti ha turbato e come hai reagito." },
        { question: "Come interpretare questo sogno dal punto di vista psicologico?", answer: `Una lettura psicologica può partire da questi temi: ${lens.psychological}. Qualcuno di essi richiama un’esperienza recente?` },
        { question: "Quale può essere il significato spirituale di questo sogno?", answer: `Questa scena può invitarti a riflettere su ${lens.spiritual}. Le tue convinzioni e i tuoi ricordi contribuiscono al senso che le dai.` },
        { question: "Perché questo sogno si ripete?", answer: "Una preoccupazione o un ricordo può tornare durante il sonno. Annota che cosa cambia da una notte all’altra: a volte cambia lo scenario, ma l’emozione resta la stessa." },
      ];
    default:
      return [];
  }
}
