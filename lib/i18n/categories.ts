import type { DreamCategory } from "@/lib/dream-categories";
import type { Locale } from "./config";

export type CategoryCopy = { label: string; description: string };

const EN: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Animal dreams", description: "Instinct, trust, boundaries, protection, and the untamed parts of the self." },
  body: { label: "Body dreams", description: "Confidence, health awareness, expression, identity, and personal control." },
  water: { label: "Water dreams", description: "Emotion, intuition, change, cleansing, and what moves below awareness." },
  "life-events": { label: "Life event dreams", description: "Beginnings, endings, responsibility, relationships, value, and transition." },
  "fear-nightmares": { label: "Fear & nightmare dreams", description: "Pressure, avoidance, insecurity, vulnerability, and the need for safety." },
  places: { label: "Place dreams", description: "Belonging, memory, inner structure, privacy, and emotional foundations." },
  movement: { label: "Movement dreams", description: "Freedom, direction, ambition, control, progress, and changing perspective." },
  objects: { label: "Object & value dreams", description: "Security, opportunity, self-worth, resources, and practical priorities." },
  people: { label: "People & relationship dreams", description: "Love, family, attachment, betrayal, longing, and the bonds that shape identity." },
  nature: { label: "Nature & disaster dreams", description: "Elemental force, upheaval, renewal, and events larger than personal control." },
  spiritual: { label: "Spiritual & supernatural dreams", description: "Faith, the unseen, protection, fear of the beyond, and messages from within." },
};

const ES: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Sueños de animales", description: "Instinto, confianza, límites, protección y lo indómito de uno mismo." },
  body: { label: "Sueños del cuerpo", description: "Confianza, salud, expresión, identidad y control personal." },
  water: { label: "Sueños de agua", description: "Emoción, intuición, cambio, limpieza y lo que se mueve bajo la conciencia." },
  "life-events": { label: "Sueños de la vida", description: "Comienzos, finales, responsabilidad, vínculos, valor y tránsito." },
  "fear-nightmares": { label: "Miedo y pesadillas", description: "Presión, evitación, inseguridad, vulnerabilidad y la necesidad de resguardo." },
  places: { label: "Sueños de lugares", description: "Pertenencia, memoria, estructura interior, intimidad y cimientos emocionales." },
  movement: { label: "Sueños de movimiento", description: "Libertad, rumbo, ambición, control, avance y cambio de perspectiva." },
  objects: { label: "Sueños de objetos y valor", description: "Seguridad, oportunidad, autoestima, recursos y prioridades prácticas." },
  people: { label: "Sueños de personas y vínculos", description: "Amor, familia, apego, traición, anhelo y los lazos que forman la identidad." },
  nature: { label: "Sueños de naturaleza y desastre", description: "Fuerza elemental, trastorno, renovación y lo que supera el control personal." },
  spiritual: { label: "Sueños espirituales y de lo oculto", description: "Fe, lo invisible, protección, temor a lo de más allá y mensajes interiores." },
};

const PT: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Sonhos com animais", description: "Instinto, confiança, limites, proteção e o lado indomado de si." },
  body: { label: "Sonhos com o corpo", description: "Confiança, saúde, expressão, identidade e controle pessoal." },
  water: { label: "Sonhos com água", description: "Emoção, intuição, mudança, limpeza e o que se move abaixo da consciência." },
  "life-events": { label: "Sonhos de acontecimentos", description: "Começos, fins, responsabilidade, vínculos, valor e transição." },
  "fear-nightmares": { label: "Medo e pesadelos", description: "Pressão, evitação, insegurança, vulnerabilidade e a necessidade de abrigo." },
  places: { label: "Sonhos de lugares", description: "Pertença, memória, estrutura interior, intimidade e alicerces emocionais." },
  movement: { label: "Sonhos de movimento", description: "Liberdade, rumo, ambição, controle, avanço e mudança de perspectiva." },
  objects: { label: "Sonhos de objetos e valor", description: "Segurança, oportunidade, autoestima, recursos e prioridades práticas." },
  people: { label: "Sonhos de pessoas e relações", description: "Amor, família, apego, traição, saudade e os laços que formam a identidade." },
  nature: { label: "Sonhos de natureza e desastre", description: "Força elemental, abalo, renovação e o que ultrapassa o controle pessoal." },
  spiritual: { label: "Sonhos espirituais e do invisível", description: "Fé, o oculto, proteção, temor do além e mensagens de dentro." },
};

const DE: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Tierträume", description: "Instinkt, Vertrauen, Grenzen, Schutz und das Ungezähmte im Selbst." },
  body: { label: "Körperträume", description: "Selbstbild, Gesundheit, Ausdruck, Identität und persönliche Kontrolle." },
  water: { label: "Wasserträume", description: "Gefühl, Intuition, Wandel, Reinigung und das, was unterhalb des Bewusstseins fließt." },
  "life-events": { label: "Lebensträume", description: "Anfänge, Enden, Verantwortung, Bindung, Wert und Übergang." },
  "fear-nightmares": { label: "Angst und Albträume", description: "Druck, Vermeidung, Unsicherheit, Verletzlichkeit und das Bedürfnis nach Schutz." },
  places: { label: "Ortsträume", description: "Zugehörigkeit, Erinnerung, innere Struktur, Intimität und emotionale Fundamente." },
  movement: { label: "Bewegungsträume", description: "Freiheit, Richtung, Ehrgeiz, Kontrolle, Fortschritt und Perspektivwechsel." },
  objects: { label: "Objekt- und Wertträume", description: "Sicherheit, Chance, Selbstwert, Ressourcen und praktische Prioritäten." },
  people: { label: "Menschen- und Beziehungsträume", description: "Liebe, Familie, Bindung, Verrat, Sehnsucht und die Bande, die Identität formen." },
  nature: { label: "Natur- und Katastrophenträume", description: "Elementare Kraft, Umbruch, Erneuerung und das, was größer ist als Kontrolle." },
  spiritual: { label: "Spirituelle und übersinnliche Träume", description: "Glaube, das Unsichtbare, Schutz, Furcht vor dem Jenseits und innere Botschaften." },
};

const RU: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Сны о животных", description: "Инстинкт, доверие, границы, защита и та часть нас, что не поддаётся приручению." },
  body: { label: "Сны о теле", description: "Уверенность в себе, здоровье, самовыражение, самоощущение и контроль над собой." },
  water: { label: "Сны о воде", description: "Чувства, интуиция, перемены, очищение и всё, что движется под поверхностью сознания." },
  "life-events": { label: "Сны о событиях жизни", description: "Начала и концы, ответственность, близость, ценности и переходы." },
  "fear-nightmares": { label: "Страх и кошмары", description: "Давление, избегание, неуверенность, уязвимость и потребность в безопасности." },
  places: { label: "Сны о местах", description: "Принадлежность, память, внутренняя опора, личное пространство и эмоциональный фундамент." },
  movement: { label: "Сны о движении", description: "Свобода, направление, амбиции, контроль, движение вперёд и смена точки зрения." },
  objects: { label: "Сны о вещах и ценностях", description: "Безопасность, возможности, самооценка, ресурсы и практические приоритеты." },
  people: { label: "Сны о людях и отношениях", description: "Любовь, семья, привязанность, предательство, тоска и связи, которые формируют наше «я»." },
  nature: { label: "Сны о природе и стихии", description: "Стихия, перелом, обновление и то, что больше нашего контроля." },
  spiritual: { label: "Духовные и сверхъестественные сны", description: "Вера, невидимое, защита, страх перед запредельным и вести изнутри." },
};

const AR: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "أحلام الحيوانات", description: "الغريزة، الثقة، الحدود، الحماية، والجوانب الجامحة من النفس." },
  body: { label: "أحلام الجسد", description: "الثقة، الوعي بالصحة، التعبير، الهوية، والسيطرة الشخصية." },
  water: { label: "أحلام الماء", description: "العاطفة، الحدس، التغيّر، التطهير، وما يتحرك تحت الوعي." },
  "life-events": { label: "أحلام أحداث الحياة", description: "بدايات ونهايات، مسؤولية، علاقات، قيمة، وانتقال." },
  "fear-nightmares": { label: "الخوف والكوابيس", description: "ضغط، تجنّب، انعدام أمان، هشاشة، والحاجة إلى ملاذ." },
  places: { label: "أحلام الأماكن", description: "انتماء، ذاكرة، بنية داخلية، خصوصية، وأسس عاطفية." },
  movement: { label: "أحلام الحركة", description: "حرية، اتجاه، طموح، سيطرة، تقدّم، وتغيّر في المنظور." },
  objects: { label: "أحلام الأشياء والقيمة", description: "أمان، فرصة، تقدير للذات، موارد، وأولويات عملية." },
  people: { label: "أحلام الناس والعلاقات", description: "حب، أسرة، تعلق، خيانة، شوق، والروابط التي تشكّل الهوية." },
  nature: { label: "أحلام الطبيعة والكوارث", description: "قوة عنصرية، اضطراب، تجديد، وما يتجاوز السيطرة الشخصية." },
  spiritual: { label: "أحلام روحية وغيبية", description: "إيمان، الغيب، حماية، خوف مما وراء، ورسائل من الداخل." },
};

const JA: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "動物の夢", description: "動物のしぐさや、近づいたときに感じたことから振り返ります。" },
  body: { label: "体の夢", description: "歯や髪、目など、気になった体の変化から探せます。" },
  water: { label: "水の夢", description: "海や川、水の流れや深さが印象に残る夢を集めました。" },
  "life-events": { label: "暮らしと人生の節目の夢", description: "学校や仕事、結婚など、日々の出来事や人生の節目を扱います。" },
  "fear-nightmares": { label: "怖い夢・悪夢", description: "追われる、閉じ込められるなど、怖さの残る場面から探せます。" },
  places: { label: "場所や建物の夢", description: "家や街、見知らぬ建物など、夢の舞台に注目します。" },
  movement: { label: "移動や乗り物の夢", description: "飛ぶ、落ちる、乗り物に乗るなど、動きのある場面を集めました。" },
  objects: { label: "物やお金の夢", description: "持ち物やお金を手にしたり、なくしたりする夢を扱います。" },
  people: { label: "人や人間関係の夢", description: "家族や友人、知らない人など、夢に現れた相手から探せます。" },
  nature: { label: "自然や災害の夢", description: "天気や地形、自然の変化が心に残る夢を集めました。" },
  spiritual: { label: "神話や不思議な存在の夢", description: "神話の生き物や、ふだんは出会えない存在が現れる夢を扱います。" },
};

const FR: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Rêves d’animaux", description: "Instinct, confiance, limites, protection et part indomptée de soi." },
  body: { label: "Rêves du corps", description: "Confiance en soi, santé, expression, identité et maîtrise personnelle." },
  water: { label: "Rêves d’eau", description: "Émotion, intuition, changement, purification et ce qui bouge sous la surface." },
  "life-events": { label: "Rêves d’événements de vie", description: "Débuts, fins, responsabilité, relations, valeur et transitions." },
  "fear-nightmares": { label: "Peurs et cauchemars", description: "Pression, évitement, insécurité, vulnérabilité et besoin de refuge." },
  places: { label: "Rêves de lieux", description: "Appartenance, mémoire, structure intérieure, intimité et repères affectifs." },
  movement: { label: "Rêves de mouvement", description: "Liberté, direction, ambition, contrôle, avancée et changement de regard." },
  objects: { label: "Rêves d’objets et de valeur", description: "Sécurité, opportunité, estime de soi, ressources et priorités concrètes." },
  people: { label: "Rêves de personnes et de relations", description: "Amour, famille, attachement, trahison, manque et liens qui façonnent l’identité." },
  nature: { label: "Rêves de nature et de catastrophes", description: "Force élémentaire, bouleversement, renouveau et événements qui dépassent notre contrôle." },
  spiritual: { label: "Rêves spirituels et surnaturels", description: "Foi, invisible, protection, peur de l’au-delà et messages intérieurs." },
};

const IT: Record<DreamCategory, CategoryCopy> = {
  animals: { label: "Sogni sugli animali", description: "Istinto, fiducia, confini, protezione e la parte più indomita di sé." },
  body: { label: "Sogni sul corpo", description: "Sicurezza di sé, salute, espressione, identità e controllo personale." },
  water: { label: "Sogni sull’acqua", description: "Emozioni, intuizione, cambiamento, purificazione e ciò che si muove sotto la superficie." },
  "life-events": { label: "Sogni sugli eventi della vita", description: "Inizi, finali, responsabilità, legami, valore e fasi di passaggio." },
  "fear-nightmares": { label: "Paure e incubi", description: "Pressione, evitamento, insicurezza, vulnerabilità e bisogno di riparo." },
  places: { label: "Sogni sui luoghi", description: "Appartenenza, memoria, struttura interiore, intimità e basi emotive." },
  movement: { label: "Sogni sul movimento", description: "Libertà, direzione, ambizione, controllo, slancio e cambio di prospettiva." },
  objects: { label: "Sogni su oggetti e valore", description: "Sicurezza, opportunità, autostima, risorse e priorità concrete." },
  people: { label: "Sogni su persone e relazioni", description: "Amore, famiglia, attaccamento, tradimento, nostalgia e legami che modellano l’identità." },
  nature: { label: "Sogni su natura e catastrofi", description: "Forza elementare, sconvolgimento, rinnovamento ed eventi più grandi del controllo personale." },
  spiritual: { label: "Sogni spirituali e soprannaturali", description: "Fede, invisibile, protezione, timore dell’ignoto e messaggi interiori." },
};

const ALL: Record<Locale, Record<DreamCategory, CategoryCopy>> = {
  ja: JA,
  en: EN,
  es: ES,
  ar: AR,
  pt: PT,
  de: DE,
  ru: RU,
  fr: FR,
  it: IT,
};

export function getCategoryCopy(locale: Locale, category: DreamCategory): CategoryCopy {
  return ALL[locale][category];
}

export function getAllCategoryCopy(locale: Locale): Record<DreamCategory, CategoryCopy> {
  return ALL[locale];
}
