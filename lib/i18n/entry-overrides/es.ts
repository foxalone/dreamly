import { ES_READINGS_05 } from "./es-readings-05";
import { ES_READINGS_04 } from "./es-readings-04";
import { ES_READINGS_03 } from "./es-readings-03";
import { ES_READINGS_02 } from "./es-readings-02";
import { ES_READINGS_01 } from "./es-readings-01";
import { REVIEWED_ES } from "../../dreams/reviewed-content/es";
import { MUSIC_CONTENT } from "../../dreams/music-content";
import { MUD_CONTENT } from "../../dreams/mud-content";
import { HURRICANE_CONTENT } from "../../dreams/hurricane-content";
import type { EntryL10nOverride } from "./types";

/**
 * Hand-written, native es copy for selected dictionary entries. Sections that are
 * omitted fall back to the generated templates. Link rules: see docs/i18n.md.
 */

export const ENTRY_OVERRIDES_ES: Record<string, EntryL10nOverride> = {
  ...REVIEWED_ES,
  music: MUSIC_CONTENT.es,
  ...MUD_CONTENT.es,
  hurricane: HURRICANE_CONTENT.es,
  "golden-swan": {
    seoTitle: "Soñar con un cisne dorado: la gracia revelada como tesoro",
    seoDescription:
      "¿Un cisne dorado deslizándose por tu sueño? Qué dice esta imagen rara del valor, la devoción y los talentos que salen a la luz: lectura psicológica, islámica y bíblica.",
    sections: {
      introduction: [
        "El cisne ya llega al sueño con su propia dote: gracia, amor fiel, transformación silenciosa. El oro añade una palabra más: valor. Un cisne dorado es el sueño insistiendo en que algo lleno de gracia en tu vida es además precioso: una relación que nunca levantó la voz, un talento que trabaja sin aplausos, una persona sobre la que la casa entera se sostiene en silencio. La imagen suele llegar en momentos de reconocimiento, cuando lo que pasaba inadvertido se ve de pronto por lo que vale.",
        "La cultura llevaba tiempo preparando esta imagen: el cuento del patito feo termina justamente en un valor reconocido tarde; la gallina de los huevos de oro murió por la impaciencia de sus dueños; y en los cuentos el ave dorada vive en el jardín del rey como premio que no se puede comprar. Tu sueño injerta esa vieja ave-tesoro en la gracia del [cisne](/dreams/swan). Antes de seguir, recuerda cómo se comportaba el [oro](/dreams/gold): plumas vivas y brillantes hablan de valor genuino; un ave rígida y metálica puede advertir que algo vivo empieza a tratarse como un activo.",
      ],
      general: [
        "La lectura central une los significados del cisne — gracia, devoción, belleza con esfuerzo escondido bajo la superficie — con los del oro: valor duradero, aspiración y lo precioso que exige discernimiento. El cisne dorado suele marcar una temporada en que el valor se hace visible, tuyo o de otro: una contribución callada por fin tasada como merece, un talento tardío que atrapa la luz, un amor sereno entendido — a veces con sobresalto — como lo más valioso de la casa.",
        "La escena afina el mensaje. Un cisne dorado que nada hacia ti es valor que llega a su propio ritmo; uno que se aleja, la oportunidad de reconocer lo que vale antes de que pase. El [agua](/dreams/water) en calma bajo el ave apunta a un valor asentado sobre un sentir resuelto; el agua oscura o agitada pone tesoro y emoción en tensión. Y nota la diferencia con su primo sombrío: el [cisne negro](/dreams/black-swan) anuncia el suceso raro; el dorado, el valor raro.",
      ],
      psychological: [
        "Psicológicamente, el oro sobre una criatura viva casi siempre es reconocimiento o idealización, y el sueño pregunta cuál de los dos. El reconocimiento suena así: «lo estaba tasando de menos» — mi oficio, la paciencia de mi pareja, una amistad que nunca exige atención. La idealización suena así: «lo doré» — envolví a una persona o un plan en tanto brillo que ya no se ve su metal humano corriente. Un cisne dorado sereno acompaña más bien lo primero; uno intocable, iluminado como pieza de museo, lo segundo.",
        "La gallina de los huevos de oro añade la advertencia práctica: no mates la gracia por extraerle rendimiento. Si lo valioso de tu vida es una persona o una práctica, produce su oro a su propio paso, y exprimirlo — monetizar cada hora, exigir pruebas constantes — corta el caudal. Preguntas útiles despierto: ¿qué estoy subestimando, qué estoy puliendo de más, y dónde empecé a tratar una fuente viva de bien como caja fuerte por abrir?",
      ],
      spiritual: [
        "El cisne dorado tiene un antepasado ilustre: en la tradición hindú el hamsa, cisne celeste, es el ave del discernimiento — se dice que de una mezcla de leche y agua bebe solo la leche — y «paramahamsa», cisne supremo, es el título del alma que distingue lo eterno de lo pasajero. En esta clave, el cisne dorado no es riqueza sino sabiduría: la capacidad de deslizarse por circunstancias mezcladas y quedarse solo con lo verdadero.",
        "Leído así, el sueño invita al discernimiento más que a la adquisición. Algo en tu vida pide ser separado — la leche del agua, lo de veras precioso de lo meramente brillante — y el sueño presenta la facultad capaz de hacerlo como ya tuya, ya a flote. Un tesoro de esta clase se contempla, no se gasta; la respuesta que pide es atención, gratitud y un ojo más sereno para lo que de verdad [reluce](/dreams/gold).",
      ],
      islamic: [
        "En la interpretación islámica clásica las aves acuáticas son una familia favorable de símbolos: Ibn Sirin y los intérpretes posteriores las leen hacia personas de rango y provisión, pues un ave así está en casa en el agua, en la tierra y en el aire. El oro, en cambio, se maneja con cuidado en esa misma literatura: para el hombre suele ser desaconsejado — insinúa multas, deuda o pena vestida de ganancia —, mientras que como adorno femenino puede ser simple ornamento. Un cisne dorado se lee, pues, como figura honorable o provisión cuyo brillo hay que pesar: rango y belleza en un platillo, un lustre costoso en el otro.",
        "Rigen los modales de siempre. Un sueño hermoso es albricia que se recibe con gratitud, no escritura sobre el tesoro ajeno; y un sueño extraño no es conocimiento de lo oculto. Si te alegró, agradece a Alá y sigue en el esfuerzo honesto; si su oro se sintió pesado o falso, que sea un aviso privado para revisar qué reluce en tus asuntos despiertos, y decide lo real con evidencia y buen consejo.",
      ],
      biblical: [
        "A la Escritura pertenece uno de los versos más bellos sobre un ave dorada: «alas de paloma cubiertas de plata, y sus plumas con amarillez de oro» (Salmo 68:13) — belleza otorgada tras la fatiga a quienes antes yacían entre los tiestos. El cisne dorado se sienta con naturalidad junto a esa promesa: gracia que pasó por la cocina y el barro y ahora se muestra en su acabado verdadero. La pregunta del sueño, en esta clave, es si sabes ver el dorado que Dios ya puso sobre las cosas corrientes y fieles de tu vida.",
        "El oro bíblico es además oro probado: se afina en el crisol (Proverbios 17:3), y la fe es más preciosa que el oro probado por fuego (1 Pedro 1:7). Si tu [ave](/dreams/bird) dorada apareció en una temporada dura, la imagen se inclina a que el valor no se otorga sino que se refina: lo sereno y lleno de gracia en ti se muestra precioso justamente porque resistió. La respuesta que corresponde es mayordomía: guarda lo fiel y precioso, y no lo cambies por brillo.",
      ],
      commonScenarios: [
        { title: "Un cisne dorado en un lago tranquilo", meaning: "Valor en reposo: algo precioso de tu vida está a salvo, asentado y por fin visible tal como es." },
        { title: "Un cisne dorado nada hacia ti", meaning: "Valor que llega a su propio ritmo: un reconocimiento, una oferta o una persona cuyo precio estás por ver." },
        { title: "Un cisne dorado se aleja volando", meaning: "La ocasión de honrar lo precioso mientras está aquí; el valor no reconocido tiende a marcharse." },
        { title: "El cisne se vuelve de oro ante tus ojos", meaning: "Reconocimiento en tiempo real — o aviso de que algo vivo se endurece en activo." },
        { title: "Sostener o atrapar al cisne dorado", meaning: "Responsabilidad por lo precioso: mantenerlo vivo y lleno de gracia, no encerrarlo en la caja fuerte." },
        { title: "Una pareja de cisnes dorados", meaning: "Un vínculo devoto revelado como el verdadero tesoro: la fidelidad callada es la riqueza." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un cisne dorado?", answer: "Une la gracia, la devoción y el esfuerzo oculto del cisne con el valor duradero del oro. Algo lleno de gracia en tu vida — un amor, un talento, una persona — se revela precioso, o se te pide reconocerlo." },
        { question: "¿Es buena señal?", answer: "Por lo general sí: es una imagen de reconocimiento. La cautela aparece solo si el ave se siente rígida o metálica, lo que puede advertir que algo vivo se trata como activo o se idealiza de más." },
        { question: "¿Por qué dorado y no blanco?", answer: "El cisne blanco habla de pureza y amor nuevo; el oro añade precio. El sueño no describe inocencia sino valor: algo o alguien cuya verdadera valía acaba de asomar." },
        { question: "¿Qué significa en el islam?", answer: "Las aves acuáticas se leen hacia personas de rango y provisión, y el oro se pesa con cuidado: a veces adorno, a veces lustre costoso. Los temas se toman juntos, y lo real no se decide por un sueño." },
        { question: "Atrapé al cisne dorado, ¿y ahora?", answer: "Sostenerlo suele significar responsabilidad, no posesión: te confiaron algo precioso y vivo. El sueño prefiere que lo mantengas con gracia, alimentado y libre, antes que bajo llave." },
      ],
    },
  },
  "flying-cow": {
    seoTitle: "Soñar con una vaca voladora: cuando lo imposible despega",
    seoDescription:
      "¿Una vaca cruzando el cielo de tu sueño? Qué dice esta imagen surrealista del sustento, el deber y las esperanzas imposibles: lectura psicológica, islámica y bíblica.",
    sections: {
      introduction: [
        "El español ya lo dijo antes que tu sueño: «cuando las vacas vuelen» es nuestra manera de decir nunca. Por eso una vaca voladora es de esos sueños que te despiertan con una sonrisa, y la sonrisa es parte del mensaje. La vaca es de los animales más pesados y terrestres que la mente puede convocar: lenta, paciente, atada al potrero, la que alimenta a otros antes que a sí misma. Verla subir al cielo es ver la estabilidad misma volverse ingrávida — justo cuando algo archivado como «permanente» (un ingreso, un cuidado, un papel en la familia) muestra en silencio que puede moverse.",
        "La imagen tiene buena genealogía: Marc Chagall pintó durante décadas vacas flotando serenas sobre los tejados de su aldea, como imagen de amor y memoria y no de disparate. Tu sueño trabaja la misma veta: toma lo más terrestre que encuentra y le concede la libertad de [volar](/dreams/flying). Antes de descartarlo, recuerda qué hacía la [vaca](/dreams/cow) allá arriba y qué sentiste al mirarla: el deleite apunta a una liberación bienvenida; la alarma, a que algo confiable se soltó sin tu permiso.",
      ],
      general: [
        "La lectura central une el significado de la vaca — provisión, paciencia, alimento — con el del vuelo: libertad, ambición, salida de los límites. La vaca voladora suele aparecer cuando la parte confiable de la vida y la parte soñadora dejan de ser opuestas, o cuando deseas que dejen de serlo: a lo estable (un trabajo, un matrimonio, el cuidado de alguien) se le pide volverse más ligero y móvil, y una esperanza que llamas «poco realista» se niega a quedarse en el suelo.",
        "Los detalles orientan. Una vaca que planea tranquila promete soltura: el sustento viaja contigo, y un cambio de lugar o de ritmo no te quitará lo que alimenta. Una vaca que aletea con alitas absurdas señala el esfuerzo de hacer que lo pesado actúe como ligero. Una vaca arrebatada por el viento pertenece a la familia del [tornado](/dreams/tornado): estabilidad arrancada por fuerzas ajenas a tu elección. Y una manada entera en el aire suele hablar de un sistema — familia, equipo, trabajo — que se movió todo a la vez.",
      ],
      psychological: [
        "Psicológicamente, la yuxtaposición absurda es la mente aflojando una categoría que había sellado. También en español hay «vacas sagradas»: aquello que nadie puede tocar. Cuando la vaca sagrada aparece de pronto en el aire, alguna suposición intocable — sobre lo que debes, lo que es realista, lo que «nunca cambiará» — se desabrochó y flota donde por fin puedes mirarla. Este sueño llega en medio de decisiones que todos llaman imposibles: dejar el empleo estable, mudar una casa asentada, pedirle algo nuevo a la persona confiable.",
        "Dentro de la imagen hay además un deseo sencillo: que lo pesado se cargue solo un rato. Quienes alimentan y sostienen — padres, proveedores, el hermano responsable — sueñan su carga en forma de vaca, y el vuelo es la fantasía de la ligereza. Pregúntate a qué deber le desearías alas. El movimiento útil despierto rara vez es soltarlo todo; más bien dejar que alguien sostenga una esquina, simplificar, renegociar o admitir en voz alta que la carga creció.",
      ],
      spiritual: [
        "En lo espiritual, la vaca es una de las imágenes más antiguas de la provisión generosa: en algunas tradiciones es sagrada precisamente porque da — leche, trabajo, abundancia — sin ser consumida. Elevar esa figura al cielo se lee como exaltación del principio mismo del cuidado: atender a otros no solo pesa hacia la tierra; puede ser honrado. Un sueño así llega cuando el servicio ordinario — cocinar, proveer, cuidar — pide en silencio ser celebrado y no solo cumplido.",
        "El vuelo también plantea una pregunta sobre la confianza. La provisión que flota no se puede cercar, ordeñar a horario ni contar; solo se recibe como viene. Si tu seguridad descansaba por completo en lo que controlas, la vaca aérea puede invitarte a aflojar la mano: gratitud por lo que te alimenta en vez de nudillos blancos alrededor — la misma lección de los mejores sueños de [volar](/dreams/flying).",
      ],
      islamic: [
        "En la interpretación islámica clásica la vaca es un símbolo de peso y bien atestiguado: las siete vacas gordas y flacas de la sura Yusuf (12:43–49) representan años de abundancia y de hambre, por lo que intérpretes como Ibn Sirin leen la vaca hacia la provisión, el año por venir y la abundancia fecunda. El vuelo, en esa misma literatura, suele vincularse con el viaje o con la elevación de rango y circunstancia. La vaca voladora no tiene entrada clásica propia, así que se pesa por esos temas juntos: sustento en movimiento, provisión ligada a un camino, o un nivel de vida que está cambiando.",
        "Rigen los modales de siempre. Un sueño extraño o cómico no es conocimiento de lo oculto y no debe decidir por sí solo un asunto real de trabajo, dinero o familia. Si el sueño fue grato, que anime la gratitud por el rizq y el esfuerzo honesto; si inquietó, se busca refugio en Alá, se guarda en privado y lo despierto se juzga con evidencia y buen consejo, no con una sola imagen surrealista.",
      ],
      biblical: [
        "A las vacas les pertenece uno de los pasajes oníricos más célebres de la Biblia: las siete vacas hermosas devoradas por siete flacas (Génesis 41), un sueño sobre la provisión en el tiempo que se respondió sin pánico, con mayordomía: almacenar en la abundancia para los años flacos. Sobre ese fondo, una vaca que deja el suelo esconde bajo la comedia una pregunta seria: ¿qué tan firme es el sustento con el que cuento para la próxima temporada, y administro con sabiduría la abundancia mientras dura?",
        "La Escritura también conoce al buey con alas. Entre los cuatro seres vivientes de la visión de Ezequiel, uno tiene rostro de buey (Ezequiel 1:10), y la tradición entregó ese buey alado al evangelista Lucas como emblema del servicio y el sacrificio elevados en adoración. A esa luz, la vaca voladora no es solo provisión en duda sino servicio exaltado: el trabajo humilde y cotidiano de alimentar, visto por un instante del lado del cielo, más cerca de un [ángel](/dreams/angel) que de un mal agüero.",
      ],
      commonScenarios: [
        { title: "Una vaca vuela sobre tu casa", meaning: "La provisión cercana al hogar está en movimiento: un ingreso, un cuidado o una rutina de la casa cambia de altura." },
        { title: "Una vaca con alas", meaning: "A una responsabilidad pesada le dieron medios para moverse — o te esfuerzas por hacer que lo asentado actúe como ligero." },
        { title: "Una manada entera en el cielo", meaning: "Un sistema de apoyo — familia, equipo, trabajo — se movió todo a la vez y no pieza por pieza." },
        { title: "El viento se lleva a la vaca", meaning: "Estabilidad arrancada por fuerzas externas, no por elección; la pregunta es qué asegurar, no a quién culpar." },
        { title: "Montar una vaca voladora", meaning: "Lo imposible te lleva: el plan «poco realista» funciona, con el deber y la aventura sobre el mismo lomo." },
        { title: "La vaca aterriza sana y salva", meaning: "Consuelo: lo que subió y asustó sabe volver a tierra; lo confiable encuentra de nuevo el suelo." },
      ],
      faq: [
        { question: "¿Qué significa soñar con una vaca voladora?", answer: "Une el significado de la vaca — provisión, paciencia, deber — con el del vuelo: libertad y salida de los límites. Algo confiable de tu vida está en movimiento, o una esperanza imposible se niega a quedarse en el suelo." },
        { question: "¿Es un mal presagio?", answer: "No. Lo absurdo no es ominoso. Decide lo que sentiste al mirarla: deleite apunta a liberación bienvenida; alarma, a que algo confiable se soltó sin tu consentimiento." },
        { question: "¿Por qué una vaca y no un pájaro?", answer: "Al pájaro le corresponde volar; no sorprende. El sueño eligió a propósito al animal más pesado y más obligado para mostrar en movimiento la parte menos móvil de tu vida." },
        { question: "¿Qué significa en el islam?", answer: "No tiene entrada clásica propia. La vaca apunta a la provisión y los años por venir, como en la sura Yusuf, y el vuelo al viaje o la elevación; los temas se pesan juntos, con la cautela de no decidir asuntos reales por un sueño." },
        { question: "Me reí en el sueño, ¿importa?", answer: "Sí, y es buena señal. La risa dentro del sueño suele marcar un alivio: la carga vista un momento como ligera, la regla como opcional. Aparece cuando una temporada tensa empieza a ceder." },
      ],
    },
  },
  "lion-and-tiger": {
    seoTitle: "Soñar con león y tigre: poder, rivalidad y valentía",
    seoDescription:
      "Qué significa soñar con un león y un tigre juntos, peleando o persiguiéndote: autoridad frente a pasión, y lecturas psicológica, islámica y bíblica.",
    sections: {
      introduction: [
        "El león y el tigre son los dos grandes felinos que más aparecen en los sueños, y cuando llegan juntos casi nunca pasan desapercibidos. El león suele encarnar el poder que se ve: liderazgo, orgullo, protección de la manada. El tigre, en cambio, es fuerza solitaria: concentración, deseo, enojo que se mueve en silencio. Soñar con ambos plantea una pregunta de fondo sobre cómo te llevas con la fuerza, la tuya o la de quienes te rodean.",
        "Lo que hacen los animales define el mensaje. Si caminan tranquilos, la seguridad y el instinto parecen ir en la misma dirección. Si pelean, el sueño escenifica una rivalidad: dos jefes, dos familiares o tu papel público contra un impulso privado. Si te persiguen los dos, la presión viene de más de un frente; la página sobre [ser perseguido](/dreams/being-chased) explica cómo funcionan esos sueños.",
      ],
      general: [
        "Empieza por la emoción. La admiración apunta a una fuerza que estás aprendiendo a asumir; el miedo, a una autoridad que te sobrepasa o a una rabia que no encuentra cauce. Fíjate también en a quién miraban: si te ignoraban, el conflicto puede ser ajeno; si te miraban, la pregunta es tuya.",
        "El lugar afina la lectura. Un zoológico o una jaula sugieren poder contenido; la selva o la sabana, instinto suelto. Para escenas con un solo animal —ataques, cachorros, colores— revisa las páginas del [león](/dreams/lion) y del [tigre](/dreams/tiger).",
      ],
      psychological: [
        "Desde la psicología, esta pareja suele reflejar dos caras de la asertividad. El león es la fuerza socialmente aceptada: dirigir, defender, dar la cara. El tigre es el impulso crudo: ambición, deseo o enojo que no pide permiso. Verlos juntos puede indicar una etapa en la que estás negociando cuánta fuerza usar y qué tan visible hacerla.",
        "Si uno domina al otro, pregúntate qué parte tuya está ganando. Hay quien sueña que el tigre vence al león justo cuando la frustración privada empieza a pesar más que el rol que sostiene ante los demás. Lo contrario puede indicar que la responsabilidad está frenando una emoción intensa. Ninguna versión es una sentencia: es una foto de un equilibrio que se puede ajustar.",
      ],
      spiritual: [
        "En muchas tradiciones el león y el tigre son guardianes: símbolos de coraje, dignidad y protección feroz. Soñar con los dos puede sentirse como un permiso para sostener tu lugar, siempre que la fuerza sirva para cuidar y no para imponerse.",
        "Un encuentro pacífico entre ambos se lee como integración: valentía y pasión al servicio de lo mismo. Un encuentro violento invita a revisar el orgullo. La pregunta útil es dónde te falta audacia y dónde la audacia ya se volvió control sobre otros.",
      ],
      islamic: [
        "En la literatura onírica islámica el león suele asociarse con una persona poderosa, a menudo una autoridad cuya fuerza puede proteger u oprimir según la escena. Los grandes depredadores se leen con prudencia, como figuras de fuerza y no como presagios buenos o malos por sí mismos.",
        "Escapar de ambos animales suele interpretarse como alivio ante una dificultad o un adversario fuerte, y ser herido, como temor a una injusticia. Los intérpretes clásicos recuerdan que estos sueños no son conocimiento seguro de lo oculto: ante un sueño que asusta se busca refugio en Allah, no se difunde, y las decisiones se toman con consejo y hechos.",
      ],
      biblical: [
        "La Biblia usa al león para hablar de fuerza y de peligro a la vez: el justo está confiado como un león (Proverbios 28:1), Cristo es llamado el León de la tribu de Judá (Apocalipsis 5:5) y el adversario anda como león rugiente buscando a quién devorar (1 Pedro 5:8). El tigre no aparece en las Escrituras, así que se lee por su conducta en el sueño.",
        "Una reflexión bíblica puede preguntar si el poder que te rodea se usa con justicia. Daniel en el foso de los leones (Daniel 6) acompaña a quienes se sienten rodeados de fuerzas hostiles y aun así protegidos. La página de [león y serpiente](/dreams/lion-and-snake) explora una imagen cercana del Salmo 91.",
      ],
      commonScenarios: [
        { title: "León y tigre peleando", meaning: "Una rivalidad entre dos fuerzas —personas, roles o tu imagen pública contra un deseo íntimo— que llegó a su punto máximo." },
        { title: "León y tigre caminando juntos", meaning: "Valentía y pasión cooperando; una etapa en la que fuerzas distintas pueden ir hacia la misma meta." },
        { title: "Te persiguen un león y un tigre", meaning: "Presión desde varios frentes, a menudo autoridad y emoción a la vez; conviene enfrentar una cosa por vez." },
        { title: "Acariciar o domar a los dos", meaning: "Más comodidad con tu propio poder, o confianza en que las personas fuertes a tu alrededor no son una amenaza." },
        { title: "Un león y un tigre que te protegen", meaning: "Sensación de respaldo: apoyo de otros, determinación interna o una protección inesperada." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un león y un tigre juntos?", answer: "Suele reflejar dos tipos de poder que se encuentran: autoridad y orgullo visibles junto a intensidad e instinto privados. La conducta de los animales muestra si cooperan o chocan." },
        { question: "¿Y si el león y el tigre se pelean?", answer: "La pelea suele reflejar una rivalidad entre personas, entre roles o entre un deber público y un impulso íntimo. Señala una tensión que pide una decisión clara." },
        { question: "¿Es un mal presagio?", answer: "No por sí mismo. Los grandes felinos simbolizan tanto protección y coraje como peligro. Pesa más la emoción del sueño que los animales." },
        { question: "¿Qué significa que me persigan los dos?", answer: "Indica presión desde varios lados a la vez. Nombrar cada fuente de estrés por separado suele hacer la situación más manejable." },
        { question: "¿Qué significa un león y un tigre mansos?", answer: "Hablan de integración: confianza y pasión que puedes manejar, o personas fuertes que están de tu lado." },
      ],
    },
  },
  "cat-and-rat": {
    seoTitle: "Soñar con gato y rata (o ratón): el juego de la persecución",
    seoDescription:
      "Soñar con un gato y una rata o un ratón: un problema que se escapa, el juego del gato y el ratón y qué significa atraparlo, perderlo o que se invierta la caza.",
    sections: {
      introduction: [
        "Jugar al gato y al ratón es una expresión que todos entendemos, y en los sueños funciona casi igual. La rata o el ratón suele representar una preocupación que roe, algo sucio o deshonesto, pequeñas pérdidas; el gato, la atención y el instinto de ocuparse de ello. El sueño describe una caza: tú, u otra persona, intentando atrapar un problema que siempre se escurre.",
        "El final es la clave. Un gato que atrapa a la rata suele indicar que un asunto molesto por fin se está resolviendo. Si la rata se escapa o engaña al gato, aparece la frustración de un problema que crece mientras lo persigues. Una rata que persigue al gato invierte el orden y suele surgir cuando algo pequeño se volvió enorme. Para muchas ratas en casa, mira [ratas en la casa](/dreams/rats-in-the-house).",
      ],
      general: [
        "Piensa qué en tu vida se parece a ese juego: una deuda, un rumor, el desorden, un hábito, un compañero que evita responsabilidades o tu propia costumbre de postergar. El sueño comprime esa persecución en una sola escena.",
        "Fíjate si eras el gato, la rata o un espectador. Ser la rata puede reflejar sentirte vigilado o acosado por expectativas. Mirar desde afuera sugiere un juego de poder entre otros. La página de la [rata](/dreams/rat) detalla mordidas, ratas muertas y ratas blancas.",
      ],
      psychological: [
        "En clave psicológica, esta pareja muestra cómo manejas el estrés persistente. El gato es vigilancia y competencia; la rata, pensamientos intrusivos o ansiedades pequeñas que vuelven por las rendijas. Soñar una y otra vez con una caza sin final puede reflejar rumiación.",
        "También puede hablar de relaciones con poder desigual: provocar, poner a prueba, dar y quitar atención. Si la persecución te pareció juguetona, la tensión es manejable. Si se sintió cruel, el sueño señala un patrón que merece una conversación directa o un límite más firme.",
      ],
      spiritual: [
        "Espiritualmente, el gato cuida la casa y la rata simboliza lo que desgasta en silencio los recursos o la paz. Juntos sugieren un tiempo de limpieza, práctica y emocional, para atender las pequeñas fugas antes de que crezcan.",
        "Un gato tranquilo junto a una rata es una imagen rara y llamativa: puede hablar de hacer las paces con una imperfección o de reconocer que no toda molestia pide pelea.",
      ],
      islamic: [
        "En los hadices el ratón figura entre los animales dañinos que pueden matarse incluso en el recinto sagrado, y los intérpretes de sueños suelen asociarlo con una persona deshonesta o dañina, a veces un ladrón cerca de la casa. El gato, en cambio, es tratado con afecto en los hadices y puede representar a alguien atento del hogar.",
        "Por eso un gato que atrapa una rata suele leerse como protección de la casa y de su sustento, y muchas ratas que escapan, como temor a pérdidas o chismes. Como con todo sueño, no se señala a culpables por una imagen nocturna: se cuida la casa y la confianza con prudencia y se hace du'a.",
      ],
      biblical: [
        "El ratón aparece en la Biblia entre los animales impuros (Levítico 11:29) y en la historia de los filisteos, que enviaron figuras de ratones de oro cuando fueron castigados con una plaga (1 Samuel 6). Queda asociado con provisiones arruinadas y aflicción.",
        "Una lectura bíblica podría preguntar qué está consumiendo en silencio tu tiempo, tu dinero o tu paz, y si respondes con diligencia serena o con ansiedad. Proverbios elogia una y otra vez la casa vigilante. Compara con [gato y pájaro](/dreams/cat-and-bird), donde la persecución habla de esperanzas.",
      ],
      commonScenarios: [
        { title: "Un gato atrapando una rata", meaning: "Un problema que por fin se resuelve, o confianza en que puedes con una amenaza pequeña pero insistente." },
        { title: "La rata se le escapa al gato", meaning: "Frustración con algo que siempre se escurre; señal de cambiar de estrategia, no de correr más." },
        { title: "Una rata persiguiendo a un gato", meaning: "Una preocupación pequeña que se agrandó, o un cambio de poder en una relación." },
        { title: "Gato y rata comiendo juntos", meaning: "Una tregua incómoda con un problema o una persona; tolerancia que puede o no ser sana." },
        { title: "Muchas ratas y un solo gato", meaning: "Sentirte superado por tareas, cuentas o preocupaciones pequeñas con poca energía para todas." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un gato y una rata?", answer: "Suele describir una persecución: tu intento de resolver un problema molesto o una dinámica de gato y ratón con alguien." },
        { question: "¿Y si el gato atrapa a la rata?", answer: "Suele indicar que un asunto se está resolviendo o que tu instinto maneja bien una amenaza pequeña." },
        { question: "¿Es lo mismo soñar con gato y ratón?", answer: "Se lee de forma parecida: preocupaciones pequeñas, pérdidas o evasivas, con el gato como vigilancia y control." },
        { question: "¿Qué significa una rata más grande que el gato?", answer: "Un asunto pequeño puede haber crecido en tu mente o en la realidad. Dividirlo en pasos suele ayudar." },
        { question: "¿Anuncia un robo?", answer: "Algunas tradiciones vinculan a la rata con la deshonestidad, pero un sueño no es prueba. Úsalo para revisar cuidados prácticos." },
      ],
    },
  },
  "cat-and-bird": {
    seoTitle: "Soñar con gato y pájaro: instinto, libertad y esperanza frágil",
    seoDescription:
      "Qué significa soñar con un gato y un pájaro: una esperanza al alcance del peligro. Gato que caza, persigue o se hace amigo de un ave, con lecturas de fe.",
    sections: {
      introduction: [
        "Un gato y un pájaro en el mismo sueño ponen frente a frente al cazador que pisa tierra y a la criatura que puede irse volando. El pájaro suele representar libertad, esperanza, noticias o un sentimiento liviano y frágil; el gato, el instinto, la paciencia y a veces esa parte de la vida que baja las ilusiones al suelo.",
        "Tu emoción decide el sentido. Si querías que el pájaro escapara, el sueño puede estar protegiendo una ilusión o un plan vulnerable. Si te identificaste con el gato, quizá refleja una ambición concentrada en algo que siempre se te escapa, y el viejo refrán «más vale pájaro en mano que cien volando» se vuelve una pregunta: ¿qué estás dispuesto a soltar por lo que todavía vuela? Verlos en paz es menos común y suele hablar de reconciliación entre prudencia y optimismo. Mira [gato](/dreams/cat) y [pájaro](/dreams/bird) por separado.",
      ],
      general: [
        "Observa quién corría peligro. Un pájaro atrapado puede reflejar el temor a que algo delicado —una relación, una idea, la inocencia de un hijo— quede expuesto. Un pájaro que se salva en el último segundo suele traer alivio.",
        "Los detalles suman. Un pájaro en jaula con un gato dando vueltas habla de una seguridad que encierra. Un ave que canta sobre un gato distraído puede señalar una alegría que no compartes por miedo a la envidia. Relacionado: [pájaro que canta](/dreams/singing-bird) y [bandada de pájaros](/dreams/flock-of-birds).",
      ],
      psychological: [
        "Psicológicamente, la pareja puede representar dos voces internas: la práctica, a veces depredadora, que calcula riesgos, y la esperanzada que quiere despegar. Los sueños que las enfrentan aparecen mucho cuando hay que decidir un cambio y el entusiasmo y la cautela hablan igual de fuerte.",
        "También pueden reflejar vínculos donde alguien se siente vigilado y otro inquieto. Si la escena se repite, pregúntate si proteges tus sueños escondiéndolos o si últimamente has descartado demasiado rápido los sueños de otra persona.",
      ],
      spiritual: [
        "En lo espiritual, las aves se ven como mensajeras y como imagen de la libertad del alma, y el gato como guardián del umbral entre lo visible y lo invisible. Un pájaro que escapa puede sentirse como un mensaje que llega pese a los obstáculos.",
        "Un pájaro herido por un gato invita a la ternura con lo que recién empieza. La práctica sugerida es cuidar lo nuevo hasta que sea lo bastante fuerte para mostrarlo.",
      ],
      islamic: [
        "El Corán menciona que a Sulaymán se le enseñó el lenguaje de las aves (27:16), y las aves aparecen como signos del cuidado de Allah. En la interpretación de sueños, los pájaros suelen vincularse con noticias, viajes o personas de rango, y atrapar un ave puede leerse como ganancia o pérdida según quién la atrape.",
        "Un gato que caza un pájaro puede entenderse, entonces, como alguien que se hace con una oportunidad o una noticia; y si quien sueña se identifica con el ave, como miedo a quedar atrapado. Los intérpretes recuerdan que son lecturas inciertas: gratitud ante los buenos sueños y refugio en Allah ante los inquietantes.",
      ],
      biblical: [
        "Jesús señaló a las aves como prueba del cuidado de Dios: ni un pajarillo cae sin que el Padre lo sepa (Mateo 10:29), y los cuervos son alimentados aunque no siembran ni siegan (Lucas 12:24). Un ave amenazada invita a pensar en la confianza bajo presión.",
        "El Salmo 124 habla de escapar «como ave del lazo de los cazadores», una imagen que encaja cuando el pájaro logra volar. Una reflexión bíblica pregunta dónde te angustia algo frágil y cómo actuar con sabiduría descansando en la providencia. Compara con [gato y rata](/dreams/cat-and-rat).",
      ],
      commonScenarios: [
        { title: "Un gato atrapando un pájaro", meaning: "Una esperanza o un plan frágil expuesto, o una ambición que se lanza sobre una oportunidad; tu simpatía en el sueño dice cuál." },
        { title: "El pájaro se escapa del gato", meaning: "Un susto que pasó, alivio, o una esperanza que sobrevive a la presión." },
        { title: "Un gato mirando un pájaro en su jaula", meaning: "Una seguridad que encierra, o un deseo guardado con ansiedad." },
        { title: "Gato y pájaro amigos", meaning: "Prudencia y optimismo reconciliados; una relación entre temperamentos muy distintos que funciona." },
        { title: "Un gato que trae un pájaro muerto", meaning: "Duelo por una oportunidad perdida, o el instinto mostrándote una verdad difícil." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un gato y un pájaro?", answer: "Suele mostrar la tensión entre el instinto que pisa tierra y la libertad o la esperanza: algo delicado al alcance del peligro." },
        { question: "¿Y si el gato atrapa al pájaro?", answer: "Puede reflejar miedo por un plan o vínculo vulnerable o, si te identificas con el gato, decisión para aprovechar una oportunidad." },
        { question: "¿Qué significa que el pájaro se escape?", answer: "Suele hablar de alivio, resiliencia y esperanzas que llegan pese a los obstáculos." },
        { question: "¿Es de mal agüero?", answer: "No. Describe una tensión que conviene atender, no un destino fijo." },
        { question: "¿Qué significa un gato y un pájaro en paz?", answer: "Que la prudencia y el optimismo, o dos personas muy distintas, pueden convivir sin hacerse daño." },
      ],
    },
  },
  "snake-and-crocodile": {
    seoTitle: "Soñar con serpiente y cocodrilo: peligro por dos lados",
    seoDescription:
      "Soñar con una serpiente y un cocodrilo, a menudo en el agua: engaño oculto junto a una fuerza aplastante. Lecturas psicológica, islámica y bíblica (Leviatán).",
    sections: {
      introduction: [
        "Serpientes y cocodrilos son reptiles antiguos que esperan, atacan y suelen esconderse en el agua. Cuando aparecen juntos, el sueño describe una situación con dos clases de riesgo: el venenoso y silencioso de la serpiente, y el pesado y aplastante del cocodrilo. En muchos pueblos de América Latina, junto a ríos y esteros donde conviven caimanes y culebras, esta imagen no es fantasía sino memoria; en el sueño, sin embargo, suele hablar de conflictos donde las palabras de alguien resultan resbalosas y su poder, abrumador.",
        "El agua suele estar presente y cuenta mucho. Reptiles en agua turbia hablan de emociones o vínculos difíciles de leer; en agua clara, de un peligro que ya estás viendo. Si nadabas, el sueño pregunta qué tan expuesto te sientes. Mira [serpiente y agua](/dreams/snake-and-water) y [cocodrilo en el agua](/dreams/crocodile-in-water).",
      ],
      general: [
        "Separa las dos amenazas. ¿Qué en tu vida se siente como veneno: un chisme, una manipulación, un secreto? ¿Qué se siente como mandíbulas: una autoridad, una deuda, una institución que podría tragarte? Puede que el sueño te muestre que enfrentas ambas y que cada una pide una respuesta distinta.",
        "Huir, quedarte inmóvil o pelear no significan lo mismo. Mirar desde un bote o un puente sugiere que aún puedes tomar distancia. Las escenas con un solo reptil están en [cocodrilo](/dreams/crocodile), [caimán](/dreams/alligator) y [serpiente](/dreams/snake).",
      ],
      psychological: [
        "Psicológicamente, los reptiles se relacionan con las respuestas más básicas de supervivencia: congelarse, pelear, huir. Dos depredadores pueden reflejar un sistema nervioso en alerta máxima, sobre todo tras un estrés prolongado. Cuanto más amenazante la escena, más probable que refleje la sensación de estar acorralado y no un hecho concreto.",
        "La serpiente también puede ser tu propia agudeza defensiva, y el cocodrilo tu resistencia terca. Si los domas o los observas con calma, el sueño muestra que puedes usar esos instintos sin que te gobiernen.",
      ],
      spiritual: [
        "En lo espiritual, el cocodrilo habla de poder primitivo y paciencia, y la serpiente de transformación y sabiduría oculta. Juntos piden discernimiento cuando el peligro no es evidente: avanzar despacio, mirar el agua y no dejarse engañar por las apariencias.",
        "Salir con vida de la escena puede marcar el paso por una etapa de prueba. La tarea espiritual es sostener la integridad frente a fuerzas más grandes o más astutas que tú.",
      ],
      islamic: [
        "En la tradición islámica de interpretación, la serpiente suele verse como enemigo, y las criaturas peligrosas del agua como adversarios poderosos o personas injustas de las que cuesta escapar. Un sueño que los combina puede reflejar temor a la hostilidad o la opresión desde más de un lado.",
        "Escapar de ambos, o verlos morir, se entiende en general como liberación; ser atrapado expresa miedo más que un destino. Se recomienda recitar los versículos de protección, buscar refugio en Allah y pedir ayuda práctica, sin sacar conclusiones sobre personas concretas.",
      ],
      biblical: [
        "El Leviatán de la Biblia une serpiente y monstruo marino: Isaías 27:1 habla de castigar al Leviatán, «serpiente veloz», y al dragón que está en el mar, y Job 41 describe una criatura que ningún humano puede domar. Muchos lectores ven en el cocodrilo esa imagen del caos que solo Dios somete.",
        "Una reflexión bíblica pregunta dónde te sientes superado y si intentas pelear contra el caos con tus propias fuerzas. El Salmo 91 promete protección sobre el león y la víbora; lo vemos en [león y serpiente](/dreams/lion-and-snake). Mira también [tiburón y cocodrilo](/dreams/shark-and-crocodile).",
      ],
      commonScenarios: [
        { title: "Serpiente y cocodrilo en el agua", meaning: "Un peligro escondido dentro de una situación emocional, con partes sutiles y partes brutales." },
        { title: "Un cocodrilo comiéndose una serpiente", meaning: "Un poder mayor tragándose una amenaza menor; un alivio que trae sus propios riesgos." },
        { title: "Te persiguen los dos", meaning: "Presión desde varias direcciones; conviene atender cada amenaza por separado." },
        { title: "Escapar a tierra firme", meaning: "Recuperar seguridad y perspectiva tras un periodo tenso." },
        { title: "Matar a ambos reptiles", meaning: "Decisión de enfrentar de lleno la manipulación y la presión." },
      ],
      faq: [
        { question: "¿Qué significa soñar con una serpiente y un cocodrilo?", answer: "Suele indicar dos tipos de amenaza a la vez: engaño o riesgo oculto, y una fuerza pesada y abrumadora." },
        { question: "¿Y si están en el agua?", answer: "El agua sitúa el peligro en las emociones o los vínculos. Si está turbia, cuesta leerlo; si está clara, ya lo estás viendo." },
        { question: "¿Es un aviso de enemigos?", answer: "Puede reflejar desconfianza o presión que ya sientes, pero no demuestra que alguien quiera dañarte." },
        { question: "¿Qué significa escapar?", answer: "Escapar habla de resiliencia y de la capacidad de tomar distancia de lo que te estresa." },
        { question: "¿Qué significa en la Biblia?", answer: "Muchos lo relacionan con el Leviatán, la criatura marina con forma de serpiente que simboliza el caos que solo Dios domina." },
      ],
    },
  },
  "snake-and-frog": {
    seoTitle: "Soñar con serpiente y rana: cambio y vulnerabilidad",
    seoDescription:
      "Soñar con una serpiente y una rana —la culebra que la caza o la persigue—: una transformación que amenaza algo sensible, con lecturas del Éxodo y del islam.",
    sections: {
      introduction: [
        "La rana y la serpiente son dos grandes símbolos de transformación. La rana pasa de renacuajo a adulta y vive entre el agua y la tierra; la serpiente muda de piel. En la naturaleza la culebra caza a la rana, así que el sueño suele mostrar un cambio que amenaza a otro, o una parte tuya sensible y adaptable frente a una fuerza más filosa.",
        "Si la serpiente atrapa a la rana, muchas personas sienten pena por el animal pequeño, lo que puede reflejar preocupación por algo frágil: un hábito nuevo, una relación que empieza, un hijo, un plan esperanzado. Si la rana escapa, el sueño celebra la capacidad de adaptarse. Mira [rana](/dreams/frog) y [rana que se transforma](/dreams/frog-turning-into-something).",
      ],
      general: [
        "Pregúntate qué está cambiando en tu vida. La rana puede ser tu lado flexible y con voz —las ranas croan fuerte—; la serpiente, la presión, las críticas o alguien que parece esperar a que falles.",
        "El entorno afina la lectura: un estanque habla de vida emocional; un jardín, de hogar y crecimiento; un camino, de transición. Una serpiente con una rana en la boca es una imagen clarísima de quedar atrapado a mitad de un cambio. Relacionado: [serpiente y agua](/dreams/snake-and-water).",
      ],
      psychological: [
        "Psicológicamente, la rana representa sensibilidad y adaptación, y la serpiente una respuesta de amenaza o una voz interna crítica. Soñar que la serpiente se traga a la rana a veces coincide con épocas en que la autocrítica aplasta una manera nueva y más amable de estar en el mundo.",
        "También puede reflejar un vínculo donde alguien se siente pequeño y expuesto. Si se repite, piensa qué ayudaría a la «rana» a sentirse segura —límites, apoyo, tiempo— en vez de intentar convertirte tú en serpiente.",
      ],
      spiritual: [
        "Espiritualmente, la rana se asocia con la lluvia, la limpieza y la renovación, y la serpiente con el renacer y la sabiduría escondida. Juntas anuncian una etapa profunda de cambio en la que lo viejo se consume para que nazca lo nuevo.",
        "Una rana que escapa se lee como gracia en medio de la transición: lo tierno sobrevive. La práctica sugerida es paciencia con el cambio y delicadeza con lo que todavía se está formando.",
      ],
      islamic: [
        "En la tradición islámica la rana tiene un estatus protegido: un hadiz relata que el Profeta prohibió matarlas, y el Corán las menciona entre los signos enviados al pueblo del Faraón (7:133). La serpiente, en cambio, suele leerse en los sueños como un enemigo.",
        "Por eso una serpiente que ataca a una rana puede entenderse como un daño que amenaza a alguien inocente o piadoso, y una rana que escapa, como protección del inocente. Son lecturas prudentes que dependen de la vida de quien sueña; se responde con gratitud por la protección y buscando refugio ante el mal.",
      ],
      biblical: [
        "Ambos animales aparecen en el relato del Éxodo: la vara de Aarón se convierte en serpiente ante el Faraón (Éxodo 7) y las ranas cubren la tierra en la segunda plaga (Éxodo 8). Más tarde, Apocalipsis 16:13 habla de espíritus inmundos «a manera de ranas». La pareja queda ligada a confrontación y discernimiento.",
        "Una lectura bíblica puede preguntar si estás en una pulseada de poder, como ante el Faraón, y si te sostienes en la verdad y no en trucos. Compara con [serpiente y rata](/dreams/snake-and-rat) y [serpiente y pez](/dreams/snake-and-fish).",
      ],
      commonScenarios: [
        { title: "Una serpiente comiéndose una rana", meaning: "Un cambio o una presión que se traga algo sensible; preocupación por un comienzo frágil." },
        { title: "La rana escapa de la serpiente", meaning: "Flexibilidad y rapidez mental que te protegen en un momento tenso." },
        { title: "Serpiente y rana en un estanque", meaning: "Transformación emocional con peligro y renovación a la vez." },
        { title: "Una rana que se convierte en serpiente", meaning: "Inocencia que se vuelve defensiva, o alguien que muestra un lado más filoso." },
        { title: "Salvar a una rana de una serpiente", meaning: "Instinto protector hacia alguien vulnerable o hacia una parte nueva de ti." },
      ],
      faq: [
        { question: "¿Qué significa soñar con una serpiente y una rana?", answer: "Suele mostrar la transformación frente a la vulnerabilidad: algo sensible y adaptable bajo presión o peligro." },
        { question: "¿Y si la serpiente se come a la rana?", answer: "Puede reflejar temor a que algo frágil quede aplastado. Piensa qué necesita más protección o más tiempo." },
        { question: "¿Qué significa que la rana escape?", answer: "Suele hablar de resiliencia y flexibilidad frente a la presión." },
        { question: "¿Qué significan la rana y la serpiente en la Biblia?", answer: "Aparecen en el Éxodo —la vara convertida en serpiente y la plaga de ranas— y se asocian con confrontación y discernimiento." },
        { question: "¿Es malo matar una rana en sueños según el islam?", answer: "Los hadices prohíben matar ranas, por eso los intérpretes ven el daño a una rana como daño a algo inocente. El sueño es un reflejo, no un pecado." },
      ],
    },
  },
  "snake-and-tiger": {
    seoTitle: "Soñar con serpiente y tigre: astucia contra fuerza",
    seoDescription:
      "Soñar con una serpiente y un tigre —peleando, mordiéndose o persiguiéndote—: astucia escondida contra fuerza abierta, y qué revela quién gana la pelea.",
    sections: {
      introduction: [
        "Un tigre y una serpiente en el mismo sueño enfrentan dos maneras de tener poder. El tigre es fuerza visible: coraje, pasión, enojo, capacidad de actuar sin rodeos. La serpiente es poder escondido: paciencia, estrategia, secreto, cambio repentino. Juntos aparecen cuando lidias con personas o situaciones que mezclan agresión abierta con maniobras ocultas, o cuando tu pasión y tu prudencia no se ponen de acuerdo.",
        "La escena más frecuente es la pelea, y quien gana dice qué tipo de poder domina hoy. Si gana el tigre, quizá toque ser directo; si gana la serpiente, la sutileza o la resistencia pueden valer más que la fuerza. Para una pareja cercana, mira [león y serpiente](/dreams/lion-and-snake), y para rivalidad entre felinos, [león y tigre](/dreams/lion-and-tiger).",
      ],
      general: [
        "Fíjate cuál de los dos te amenazaba. Un tigre que te persigue apunta a una presión ruidosa y evidente: plazos, enojo, confrontación. Una serpiente cerca, a inquietudes más difíciles de nombrar. Los dos a la vez, a sentirte acorralado.",
        "Si mirabas con calma, el sueño muestra que entiendes el conflicto lo suficiente para elegir tu estrategia. Las lecturas por separado están en [tigre](/dreams/tiger), [un tigre que te persigue](/dreams/tiger-chasing-you) y [serpiente](/dreams/snake).",
      ],
      psychological: [
        "Psicológicamente, el tigre representa emociones que piden salir ya —enojo, deseo—, y la serpiente las estrategias con que las manejamos o escondemos. Su lucha refleja un debate interno: ¿hablo ahora o espero y planeo?",
        "La pareja también puede corresponder a dos personas: una dominante a la vista y otra influyente en silencio. Estos sueños ayudan a ensayar cómo responder a cada estilo sin volverte ni prepotente ni manipulador.",
      ],
      spiritual: [
        "En lo espiritual, el tigre es coraje y vitalidad, y la serpiente sabiduría y renovación. Su encuentro pide equilibrar audacia y discernimiento, sobre todo antes de una decisión grande.",
        "Si conviven en paz, el sueño muestra una integración madura: fuerza que sabe esperar y sabiduría que sabe cuándo actuar.",
      ],
      islamic: [
        "Los intérpretes musulmanes suelen leer a los grandes depredadores como personas poderosas y a la serpiente como un enemigo. Un tigre y una serpiente juntos pueden entenderse como rivalidad entre adversarios fuertes, o como hostilidad abierta y oculta a la vez contra quien sueña.",
        "Escapar o verlos vencidos se interpreta como alivio de esa presión. Se insiste en no actuar solo por un sueño: buscar refugio en Allah y pedir consejo sensato son las respuestas recomendadas.",
      ],
      biblical: [
        "El tigre no aparece en la Biblia, pero las Escrituras contrastan dos clases de peligro: el león que ronda y la serpiente sutil describen al adversario (1 Pedro 5:8; Génesis 3). Ese contraste ayuda a preguntar si lo que enfrentas es intimidación abierta o tentación silenciosa.",
        "Para ambos casos la Biblia aconseja lo mismo: ser sobrios, velar y resistir firmes en la fe. El Salmo 91:13 promete pisar al león y a la víbora; lo desarrollamos en [león y serpiente](/dreams/lion-and-snake).",
      ],
      commonScenarios: [
        { title: "Tigre peleando con una serpiente", meaning: "Fuerza abierta contra astucia; el ganador muestra qué enfoque predomina en tu situación." },
        { title: "Serpiente mordiendo a un tigre", meaning: "Una debilidad oculta o un opositor callado afectando a alguien poderoso, quizá a ti." },
        { title: "Tigre matando a la serpiente", meaning: "Franqueza y coraje venciendo una amenaza escondida." },
        { title: "Te persiguen los dos", meaning: "Presión de exigencias evidentes y de inquietudes no dichas al mismo tiempo." },
        { title: "Tigre y serpiente descansando juntos", meaning: "Equilibrio entre audacia y paciencia." },
      ],
      faq: [
        { question: "¿Qué significa soñar con una serpiente y un tigre?", answer: "Suele enfrentar astucia y fuerza bruta: amenazas ocultas junto a otras evidentes, o prudencia contra pasión." },
        { question: "¿Y si pelean?", answer: "La pelea refleja un choque de estilos; el vencedor indica si en tu vida domina la franqueza o la sutileza." },
        { question: "¿Qué significa que la serpiente muerda al tigre?", answer: "Puede señalar una vulnerabilidad escondida en alguien fuerte, o una influencia callada que socava a otra abierta." },
        { question: "¿Es una advertencia?", answer: "Señala presiones que compiten, no un desenlace seguro. Piensa cómo responder a cada desafío por separado." },
        { question: "¿Y si no me prestan atención?", answer: "El conflicto puede ser de personas a tu alrededor, y tú estar observando más que participando." },
      ],
    },
  },
  "lion-and-snake": {
    seoTitle: "Soñar con león y serpiente: coraje ante el engaño",
    seoDescription:
      "Soñar con un león y una serpiente: valentía abierta contra engaño escondido. Qué significa que el león la mate o que ella lo muerda, con el Salmo 91:13.",
    sections: {
      introduction: [
        "En este sueño la valentía que ruge se cruza con el peligro que se arrastra. El león es liderazgo, orgullo, protección y una fuerza que da la cara; la serpiente, engaño, miedo, tentación o un cambio que avanza sin ruido. Suele aparecer cuando alguien seguro de sí se topa con un problema que no se resuelve a golpes: un rumor, una deslealtad, un diagnóstico.",
        "Si el león vence, el sueño refleja confianza que vuelve o una autoridad que pone límites. Si la serpiente lo muerde, expresa el temor de que el orgullo, la reputación o una posición firme sean vulnerables a algo pequeño y venenoso. Hay un dicho popular, «no hay enemigo pequeño», que resume bien esa segunda versión. Mira [león](/dreams/lion) y [mordedura de serpiente](/dreams/snake-bite).",
      ],
      general: [
        "Pregúntate dónde se está poniendo a prueba tu valor y qué tipo de amenaza hay en juego. Un compañero manipulador o una preocupación de salud pueden sentirse como serpiente; tu cargo, tu dignidad o tu determinación, como león.",
        "Tu ubicación en la escena importa: detrás del león, te sientes protegido; entre los dos, atrapado en un conflicto ajeno. Otra pareja de depredadores está en [serpiente y tigre](/dreams/snake-and-tiger).",
      ],
      psychological: [
        "Psicológicamente, el león puede representar un yo sano —respeto propio, asertividad, competencia visible— y la serpiente las ansiedades o tentaciones que lo erosionan. La pelea entre ambos puede ser la mente ensayando cómo sostener la confianza ante una amenaza difícil de ver.",
        "Cuando gana la serpiente, conviene preguntarse qué dudas chiquitas y repetidas vienen gastando tu seguridad. Cuando gana el león, el sueño confirma que puedes plantarte sin volverte agresivo.",
      ],
      spiritual: [
        "En lo espiritual, el león se asocia con el coraje y la protección divina, y la serpiente con el peligro y la transformación. Su encuentro puede simbolizar el triunfo del valor sobre el miedo, o un llamado a sumar sabiduría a la valentía.",
        "La versión más elocuente quizá sea la de un león tranquilo que observa a la serpiente: una fuerza que no necesita atacar, segura de sí, atenta pero sin pánico.",
      ],
      islamic: [
        "En la literatura islámica de sueños, el león suele representar a una persona poderosa o a un gobernante, y la serpiente a un enemigo. Un sueño que los une puede reflejar el choque entre alguien con autoridad y un adversario oculto, o la necesidad de fortaleza frente a la hostilidad.",
        "Ver al león vencer a la serpiente se interpreta con frecuencia como victoria con ayuda de alguien fuerte. Los intérpretes piden prudencia: la respuesta recomendada es confiar en Allah, recitar el dhikr de protección y actuar con sensatez.",
      ],
      biblical: [
        "El Salmo 91:13 junta a estos animales en una promesa: «Sobre el león y el áspid pisarás; hollarás al cachorro del león y al dragón». Llega después de asegurar que los ángeles guardan a quien hace de Dios su refugio.",
        "Por eso la lectura bíblica suele ser de ánimo: tanto la intimidación abierta como el peligro escondido están bajo la autoridad de Dios. El león también remite al León de Judá (Apocalipsis 5:5). Mira [león y tigre](/dreams/lion-and-tiger) y [serpiente y cocodrilo](/dreams/snake-and-crocodile).",
      ],
      commonScenarios: [
        { title: "Un león matando una serpiente", meaning: "Coraje o autoridad venciendo el engaño o el miedo." },
        { title: "Una serpiente mordiendo a un león", meaning: "Un problema pequeño pero venenoso que amenaza una posición fuerte o una reputación." },
        { title: "Un león que te defiende de una serpiente", meaning: "Respaldo de alguien fuerte, o tu propia seguridad protegiéndote." },
        { title: "León y serpiente tranquilos juntos", meaning: "Fuerza y sabiduría conviviendo; confianza que no necesita atacar." },
        { title: "Te persiguen un león y una serpiente", meaning: "Presión de exigencias abiertas y de preocupaciones escondidas a la vez." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un león y una serpiente?", answer: "En general, el coraje frente a un peligro escondido: fuerza y autoridad enfrentadas al engaño, el miedo o la tentación." },
        { question: "¿Y si el león mata a la serpiente?", answer: "Suele reflejar confianza recuperada y un límite puesto frente a algo dañino." },
        { question: "¿Qué significa en la Biblia?", answer: "El Salmo 91:13 promete pisar al león y al áspid, por eso se lee como protección ante amenazas abiertas y ocultas." },
        { question: "¿Y si la serpiente muerde al león?", answer: "Puede señalar una vulnerabilidad en algo fuerte —reputación, salud o seguridad— que merece atención." },
        { question: "¿Qué significa en el islam?", answer: "Suele verse al león como persona poderosa y a la serpiente como enemigo: un conflicto entre autoridad y hostilidad oculta." },
      ],
    },
  },
  "shark-and-dolphin": {
    seoTitle: "Soñar con tiburón y delfín: peligro y rescate",
    seoDescription:
      "Soñar con tiburones y delfines: amenaza y bondad en las mismas aguas. Qué significa que un delfín te proteja de un tiburón, con lecturas de fe.",
    sections: {
      introduction: [
        "Tiburones y delfines comparten el mar, pero en la imaginación cumplen papeles opuestos. El tiburón es peligro, agresión, competencia sin piedad o un miedo que acecha bajo la superficie. El delfín es inteligencia, juego, amistad y rescate. Un sueño con ambos suele describir un ambiente —emocional o social— donde la amenaza y el apoyo conviven.",
        "Circulan muchas historias de delfines que alejan tiburones de un nadador, y mucha gente sueña exactamente eso. Suele reflejar una ayuda que llega —un amigo, una intuición, un momento de claridad— justo cuando te sientes expuesto. Si los delfines no alcanzan a protegerte, el sueño expresa el temor de que el apoyo no sea suficiente. Mira [nadar con delfines](/dreams/swimming-with-dolphins) y [nadar con tiburones](/dreams/swimming-with-sharks).",
      ],
      general: [
        "Piensa en tus «aguas»: el trabajo, la familia, los amigos, las redes. ¿Quién da vueltas como tiburón buscando ventaja? ¿Quién juega y cuida como un delfín? El sueño puede estar pidiéndote que te quedes cerca de estos últimos.",
        "También puede hablar de ti: una parte competitiva y en guardia, otra generosa y liviana. El equilibrio entre ambas decide qué tan seguros se sienten los demás contigo. Relacionado: [ataque de tiburón](/dreams/shark-attack) y [delfín saltando](/dreams/dolphin-jumping).",
      ],
      psychological: [
        "Psicológicamente, el mar representa el inconsciente y la emoción profunda. Los tiburones encarnan ansiedades que emergen de golpe; los delfines, la resiliencia, el humor y el vínculo social que regulan el miedo. El sueño muestra cómo te las arreglas: sube la ansiedad y algo te sostiene.",
        "Si dominan los tiburones, quizá el estrés pide más que fuerza de voluntad: descanso, conversación o ayuda profesional. Si dominan los delfines, el sueño confirma que tu red de apoyo funciona.",
      ],
      spiritual: [
        "En lo espiritual, el delfín se ve como guía y símbolo de armonía, y el tiburón como instinto de supervivencia y peligro de lo profundo. Juntos sugieren protección durante una travesía arriesgada.",
        "La práctica que proponen es agradecer a quienes te ayudan y animarte a seguir nadando, en lugar de quedarte congelado en la orilla por miedo.",
      ],
      islamic: [
        "El Corán presenta el mar como signo del poder y la provisión de Allah, del que se obtiene alimento fresco y adornos (16:14), y recuerda a Yunus rescatado del vientre del gran pez. Los intérpretes suelen leer a las criaturas marinas peligrosas como personas dañinas o poderosas, y a las mansas como ayudantes.",
        "Un delfín que protege a quien sueña de un tiburón puede entenderse como ayuda y amparo frente al daño; ser mordido, como temor a un opresor. Son lecturas tentativas; se responde con gratitud, du'a y buscando apoyo práctico.",
      ],
      biblical: [
        "El mar bíblico es lugar de peligro y de salvación: Dios creó los grandes monstruos marinos (Génesis 1:21), preparó un gran pez para Jonás (Jonás 1:17) y calmó la tormenta ante discípulos asustados (Marcos 4:39). Todo lo que vive en el mar está bajo su autoridad.",
        "Una reflexión bíblica pregunta dónde te sientes rodeado de amenazas y a quién puso Dios a tu lado. El Salmo 107 habla de los que «descienden al mar en naves» y son guiados al puerto que desean. Mira [tiburón y cocodrilo](/dreams/shark-and-crocodile) y [pez y agua](/dreams/fish-and-water).",
      ],
      commonScenarios: [
        { title: "Delfines que te protegen de un tiburón", meaning: "Ayuda que llega cuando te sientes expuesto; amigos o tu propia resiliencia." },
        { title: "Un tiburón atacando a un delfín", meaning: "Temor a que la agresión dañe a alguien bondadoso o a tu lado más liviano." },
        { title: "Nadar entre tiburones y delfines", meaning: "Un ambiente con riesgo y amistad; conviene estar atento sin entrar en pánico." },
        { title: "Un delfín que se convierte en tiburón", meaning: "Una situación o persona amable que muestra un lado competitivo u hostil." },
        { title: "Mirarlos desde un barco", meaning: "Perspectiva y seguridad mientras observas una situación emocional compleja." },
      ],
      faq: [
        { question: "¿Qué significa soñar con tiburones y delfines?", answer: "Suele mostrar amenaza y apoyo en el mismo espacio: peligro y bondad conviviendo en tu mundo emocional o social." },
        { question: "¿Y si un delfín me salva de un tiburón?", answer: "Refleja ayuda oportuna, de otras personas o de tus propios recursos internos." },
        { question: "¿Qué significa que un tiburón ataque a un delfín?", answer: "Puede expresar la preocupación de que la agresión esté dañando a alguien amable, o que tu parte alegre esté bajo presión." },
        { question: "¿Es un sueño bueno o malo?", answer: "Es mixto: reconoce el peligro, pero también muestra protección y resiliencia." },
        { question: "¿Qué representa el mar?", answer: "Suele representar la emoción profunda o el inconsciente, donde viven tanto los miedos como los ayudantes." },
      ],
    },
  },
  "shark-and-crocodile": {
    seoTitle: "Soñar con tiburón y cocodrilo: peligro en aguas hondas",
    seoDescription:
      "Soñar con un tiburón y un cocodrilo: amenaza por todos los lados del agua. Qué significan ataques, peleas y huidas, con lecturas del Leviatán y del islam.",
    sections: {
      introduction: [
        "El tiburón manda en mar abierto y el cocodrilo en ríos y pantanos. Soñar con los dos duplica la sensación de peligro: amenaza súbita e incansable en lo profundo, y fuerza paciente y aplastante cerca de la orilla. Es como la expresión «entre la espada y la pared», pero en el agua: no parece haber un lugar seguro donde nadar.",
        "Este sueño suele llegar en momentos de estrés intenso: conflictos en el trabajo y en la casa, presión económica sumada a preocupaciones de salud, o una relación que se siente hostil por varios frentes. Si los depredadores pelean entre sí, puede tratarse de rivales cuyo conflicto te salpica. Mira [ataque de tiburón](/dreams/shark-attack) y [ataque de cocodrilo](/dreams/crocodile-attack).",
      ],
      general: [
        "Pregúntate qué es «el agua»: tus emociones, tu empleo, tus finanzas, tu familia. Luego si el peligro se siente repentino (tiburón) o al acecho (cocodrilo). Nombrar cada uno facilita planear la respuesta.",
        "Llegar a tierra, a un bote o a un puente es significativo: indica que puedes ganar distancia y perspectiva. Quedarte paralizado en el agua refleja saturación. Relacionado: [serpiente y cocodrilo](/dreams/snake-and-crocodile) y [tiburón y delfín](/dreams/shark-and-dolphin).",
      ],
      psychological: [
        "Psicológicamente, los depredadores acuáticos encarnan miedos que suben desde debajo de la conciencia. Dos a la vez pueden reflejar una ansiedad generalizada: la sensación de que el golpe puede venir de cualquier lado, frecuente tras un estrés largo o un susto fuerte.",
        "No es una predicción sino una señal de activación. Dormir, bajar el ritmo y compartir la carga con alguien de confianza reduce estos sueños más que analizarlos. Si se repiten con terror, revisa [cómo dejar de tener pesadillas](/dreams/how-to-stop-nightmares).",
      ],
      spiritual: [
        "Espiritualmente, ambos animales son símbolos antiguos de fuerza primitiva. Enfrentarlos puede marcar una prueba de fe o de valor: atravesar el caos sin soltar lo que te sostiene.",
        "Sobrevivir, o ver que los depredadores se alejan, se lee como protección y como señal de que eres más fuerte que el caos que te rodea.",
      ],
      islamic: [
        "Los intérpretes musulmanes suelen ver a las criaturas acuáticas peligrosas como personas poderosas u opresoras, y al mar como lugar de pruebas y también de sustento. Un tiburón y un cocodrilo juntos pueden reflejar temor a un daño de adversarios fuertes o a una situación que escapa al control.",
        "Escapar de ellos se entiende como liberación, en el recuerdo de cómo Allah salvó a Yunus de las profundidades. Se recomienda buscar refugio, repetir la súplica de Yunus y dar pasos concretos hacia la seguridad.",
      ],
      biblical: [
        "La Escritura habla del Leviatán, monstruo de las aguas que ningún humano puede someter (Job 41), y de la victoria de Dios sobre el caos del mar (Salmo 74:13–14). Muchos lectores ven así a los cocodrilos y a las grandes criaturas marinas: fuerzas fuera de control humano, pero no del de Dios.",
        "Isaías 43:2 ofrece una promesa para este sueño: «Cuando pases por las aguas, yo estaré contigo». Puede ser una invitación a llevar las circunstancias abrumadoras a la oración y al consejo, en lugar de enfrentarlas solo. Mira también [terremoto y tsunami](/dreams/earthquake-and-tsunami).",
      ],
      commonScenarios: [
        { title: "Un tiburón y un cocodrilo te atacan", meaning: "Saturación desde varios frentes; buscar un paso seguro a la vez." },
        { title: "Tiburón y cocodrilo peleando", meaning: "Rivales en conflicto que te afectan, o dos miedos compitiendo por tu atención." },
        { title: "Escapar a tierra firme", meaning: "Recuperar perspectiva y seguridad tras un estrés intenso." },
        { title: "Mirarlos desde una lancha", meaning: "Conciencia del peligro sin dejar de estar protegido." },
        { title: "Ambos se alejan nadando", meaning: "Alivio; una etapa amenazante que termina." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un tiburón y un cocodrilo?", answer: "Suele reflejar peligro por más de un lado —amenazas súbitas y otras al acecho—, a menudo dentro de una situación emocional." },
        { question: "¿Y si pelean entre ellos?", answer: "Puede señalar rivales cuyo conflicto te salpica, o dos preocupaciones que compiten por tu energía." },
        { question: "¿Es un mal presagio?", answer: "Refleja estrés y miedo, no predice un daño. Es una señal para bajar la presión y buscar apoyo." },
        { question: "¿Qué significa escapar?", answer: "Habla de resiliencia y de la capacidad de alejarte de lo que te amenaza." },
        { question: "¿Qué significado espiritual tiene?", answer: "Muchas tradiciones ven a estos depredadores como caos o prueba, y la huida como protección y fortaleza." },
      ],
    },
  },
  "earthquake-and-tsunami": {
    seoTitle: "Soñar con terremoto y tsunami: el sacudón y la ola",
    seoDescription:
      "Soñar con un terremoto seguido de un tsunami: un golpe a tus cimientos y la ola emocional que viene después. Sobrevivir, huir y lecturas de fe.",
    sections: {
      introduction: [
        "Quien vivió un sismo fuerte en México, Chile, Perú o Ecuador sabe que el miedo no termina cuando deja de temblar: después llega la pregunta por el mar. En Chile, en 2010, el terremoto fue seguido por un tsunami. Por eso este sueño resuena tanto en nuestra región. Simbólicamente, el terremoto sacude los cimientos —seguridad, identidad, hogar, planes— y el tsunami trae el agua que desborda: emociones y consecuencias que llegan más rápido de lo que se puede correr.",
        "La pareja aparece muchas veces después de un golpe real —una ruptura, un despido, un diagnóstico, una pelea familiar—, cuando el primer impacto pasó pero la ola emocional todavía viene. Si viste noticias de desastres recientes, el sueño puede ser más digestión que mensaje. Mira [terremoto](/dreams/earthquake) y [tsunami](/dreams/tsunami).",
      ],
      general: [
        "Fíjate en el orden. Sobrevivir al temblor pero ver venir la ola sugiere que aguantaste el primer golpe y aún no procesaste sus efectos. Ver el mar desde un lugar alto habla de conciencia y preparación; ser arrastrado, de desborde.",
        "La familia suele aparecer: intentar salvar a los tuyos refleja responsabilidad; perderlos, miedo. Mira [tsunami y familia](/dreams/tsunami-and-family), [huir de un tsunami](/dreams/running-from-tsunami) y [edificio que se derrumba](/dreams/building-collapsing).",
      ],
      psychological: [
        "Psicológicamente, el terremoto representa la ruptura de la seguridad básica y el tsunami el desborde emocional. Juntos pueden reflejar una cascada: cuando la estabilidad se quiebra, lo reprimido entra con fuerza. La ansiedad y las huellas de un trauma producen a menudo estas imágenes.",
        "También puede ser un sueño anticipatorio: una parte tuya intuye que un cambio en marcha traerá emociones fuertes. Prepararse —hablar, descansar, simplificar— es una respuesta razonable. Si el sueño se repite con angustia, ayudan [sueños de ansiedad](/dreams/anxiety-dreams) y [cómo dejar de tener pesadillas](/dreams/how-to-stop-nightmares).",
      ],
      spiritual: [
        "En lo espiritual, las grandes sacudidas se leen como finales que abren espacio para lo nuevo. El temblor y la ola pueden indicar que una estructura vieja se está yendo, con dolor pero no en vano.",
        "Sobrevivir o encontrar calma después de la ola se lee como promesa de resiliencia. La tarea es aferrarse a lo verdaderamente esencial y soltar lo que el agua se lleva.",
      ],
      islamic: [
        "El Corán describe el gran temblor de la tierra en la sura Az-Zalzala y narra el diluvio en tiempos de Nuh. En la interpretación de sueños, el terremoto suele leerse como prueba, conmoción o temor que afecta a un lugar o comunidad, y la inundación como calamidad o suceso abrumador, aunque una crecida que no daña a nadie se lee con más ligereza.",
        "Sobrevivir a ambos se entiende como salvación y recordatorio para volver a Allah. Los intérpretes advierten que no deben tomarse como predicción de desastres concretos: se busca refugio, se da caridad y se pone el foco en la preparación y las buenas obras.",
      ],
      biblical: [
        "En 1 Reyes 19 Elías vive un viento fuerte, un terremoto y un fuego, pero Dios le habla después en «un silbo apacible y delicado». El diluvio de Noé (Génesis 6–9) y la parábola de la casa sobre la roca que resistió las crecidas (Mateo 7:24–27) completan la imagen.",
        "Una reflexión bíblica pregunta sobre qué cimiento estás parado y si escuchas la voz serena de Dios en medio del ruido. Mira [tormenta y árbol](/dreams/storm-and-tree), otra imagen de prueba y raíces.",
      ],
      commonScenarios: [
        { title: "Sobrevivir al terremoto y ver la ola", meaning: "Resististe el primer golpe, pero sus consecuencias emocionales aún están por llegar." },
        { title: "Huir de un tsunami tras el sismo", meaning: "Intentar ganarle a emociones o consecuencias; hace falta descanso y procesamiento." },
        { title: "Mirar desde lo alto", meaning: "Perspectiva y preparación: ves venir el cambio." },
        { title: "Salvar a la familia de ambos", meaning: "Fuerte responsabilidad por los tuyos en una etapa turbulenta." },
        { title: "Calma después del desastre", meaning: "Recuperación y renovación tras la sacudida." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un terremoto y un tsunami?", answer: "Suele reflejar un golpe repentino a tu estabilidad seguido de una ola emocional: una crisis que dispara otra." },
        { question: "¿Predice un desastre real?", answer: "No. Refleja estrés, miedo o noticias que absorbiste; no es un pronóstico." },
        { question: "¿Y si sobrevivo a los dos?", answer: "Sobrevivir habla de resiliencia y de capacidad de recuperarte tras un cambio grande." },
        { question: "¿Qué significa en el islam?", answer: "Terremotos e inundaciones suelen leerse como pruebas o conmociones, y la supervivencia como salvación y llamado a volver a Allah." },
        { question: "¿Por qué lo sueño después de ver las noticias?", answer: "La mente procesa imágenes fuertes y miedos colectivos mientras dormimos, a menudo poniéndote dentro de la escena." },
      ],
    },
  },
  "fish-and-water": {
    seoTitle: "Soñar con peces en el agua: fluir, abundancia y claridad",
    seoDescription:
      "Soñar con peces y agua —en agua clara o turbia, pescar, un pez fuera del agua—: abundancia y emoción, con lecturas islámica y bíblica.",
    sections: {
      introduction: [
        "Decimos que alguien está «como pez en el agua» cuando se siente en su elemento, y el sueño de peces nadando suele traer justamente esa sensación. El agua habla de emociones, intuición y del estado de tu mundo interior; los peces, de lo que vive y se mueve en él: ideas, oportunidades, abundancia, fertilidad, intuiciones que suben a la superficie.",
        "El estado de ambos cuenta la historia. Peces sanos en agua clara suelen sentirse como fluir y bienestar. Agua turbia o baja cambia el cuadro: peces que sufren en agua sucia pueden reflejar creatividad o vínculos afectados por un ambiente confuso, y el pez fuera del agua, sentirse fuera de lugar. Mira [agua clara](/dreams/clear-water) y [agua sucia](/dreams/dirty-water).",
      ],
      general: [
        "Pregúntate qué está «nadando» en tu vida: un proyecto, un embarazo o el deseo de un hijo, un negocio, una amistad. Luego mira el agua: ¿tu ambiente emocional lo sostiene? Muchos peces sugieren abundancia u opciones; uno grande, una oportunidad importante.",
        "Lo que haces cuenta: pescar es tomar una oportunidad; soltar, generosidad o desapego; peces muertos, desilusión. Relacionado: [pescar](/dreams/catching-fish), [peces en agua clara](/dreams/fish-in-clear-water) y [pez muerto](/dreams/dead-fish).",
      ],
      psychological: [
        "El agua es una imagen clásica del inconsciente y los peces, de sus contenidos: impulsos, recuerdos e ideas vivas que todavía no terminan de ser conscientes. Mirar peces en agua transparente puede reflejar un autoconocimiento que crece.",
        "Un pez que salta fuera del agua suele marcar una intuición que irrumpe. Cuando el agua está oscura y los peces no se ven, la mente puede estar avisando que hay algo importante que aún no está disponible. Un diario es una buena manera de invitarlo a salir.",
      ],
      spiritual: [
        "En lo espiritual, el pez es uno de los símbolos más antiguos de fe, abundancia y sustento, y el agua, de limpieza y renovación. Juntos suelen anunciar bendición y fluidez: esfuerzo y gracia trabajando a la par.",
        "Si el agua está revuelta, la invitación es a despejar lo que enturbia la vida interior —rencor, exceso de trabajo, distracción— para que lo bueno pueda crecer.",
      ],
      islamic: [
        "El Corán dice que de agua hizo Allah a todo ser vivo (21:30) y que del mar se obtiene alimento fresco (16:14). En los sueños, los peces suelen asociarse con el sustento lícito y la riqueza, y el agua clara con pureza y facilidad; pescar en agua clara se lee a menudo como bendición.",
        "Peces en agua turbia o muertos pueden interpretarse como sustento mezclado con dificultad. Los intérpretes recuerdan que las circunstancias de quien sueña dan la clave; se responde con gratitud, ganancia honesta y caridad.",
      ],
      biblical: [
        "Peces y agua recorren los Evangelios: Jesús llama a pescadores para hacerlos «pescadores de hombres» (Marcos 1:17), multiplica panes y peces y le dice a Pedro dónde echar la red para una gran pesca (Juan 21:6). El agua viva es además imagen central del Espíritu (Juan 7:38).",
        "Una lectura bíblica conecta este sueño con provisión, vocación y trabajo fecundo. Si el agua está clara y los peces abundan, puede recibirse como aliento. En [serpiente y pez](/dreams/snake-and-fish) se explora Lucas 11:11, donde el pez se contrapone a la serpiente.",
      ],
      commonScenarios: [
        { title: "Peces nadando en agua clara", meaning: "Claridad emocional y crecimiento sano; oportunidades en un ambiente que acompaña." },
        { title: "Peces en agua sucia", meaning: "Buenas ideas o vínculos afectados por confusión, estrés o intenciones mezcladas." },
        { title: "Un pez fuera del agua", meaning: "Sentirte fuera de lugar, o una oportunidad que necesita otras condiciones." },
        { title: "Pescar muchos peces", meaning: "Abundancia, éxito o una etapa productiva." },
        { title: "Peces saltando del agua", meaning: "Una intuición o una alegría que irrumpe en la conciencia." },
      ],
      faq: [
        { question: "¿Qué significa soñar con peces en el agua?", answer: "Suele reflejar vida y oportunidades moviéndose en tu mundo emocional. Agua clara y peces sanos hablan de fluidez y bienestar." },
        { question: "¿Qué significa soñar con peces en agua clara?", answer: "Habitualmente, claridad, buena fortuna y crecimiento en un entorno favorable." },
        { question: "¿Y si el agua está sucia?", answer: "Puede señalar confusión o estrés afectando algo valioso, como un proyecto o una relación." },
        { question: "¿Qué significa en el islam?", answer: "El pez suele ligarse al sustento lícito y el agua clara a la pureza, por eso a menudo se lee como bendición, según los detalles." },
        { question: "¿Qué significa un pez fuera del agua?", answer: "Suele reflejar sentirse fuera de lugar o una situación a la que le falta lo necesario para prosperar." },
      ],
    },
  },
  "storm-and-tree": {
    seoTitle: "Soñar con tormenta y árboles: raíces bajo presión",
    seoDescription:
      "Soñar con una tormenta y árboles que se doblan, caen o reciben un rayo: estabilidad puesta a prueba, con el Salmo 1 y la sura 14 del Corán.",
    sections: {
      introduction: [
        "Un temporal que dobla o arranca árboles es una imagen muy clara de presión contra estabilidad. La tormenta representa conflicto, turbulencia emocional o un cambio repentino; el árbol, raíces, familia, salud y todo lo que tardó años en construirse. El sueño pregunta qué tan firmes están tus cimientos mientras el clima se pone feo.",
        "Lo que le pasa al árbol es el centro de la lectura. Si se dobla y sigue en pie, habla de resiliencia; como dice el refrán, «el árbol que no se dobla se quiebra». Si se arranca o se parte, suele reflejar miedo a perder algo establecido: una relación, un empleo, una estructura familiar. Un rayo que lo parte habla de un golpe repentino. Mira [árbol que cae](/dreams/falling-tree) y [truenos y relámpagos](/dreams/thunder-and-lightning).",
      ],
      general: [
        "Pregúntate en qué tormenta estás: una discusión, una carga de trabajo, un susto de salud, un duelo. Y qué árbol está sacudiendo. Si está cerca de tu casa, el asunto es doméstico. Si cae sobre algo —un auto, una casa, un camino—, fíjate en qué, porque muestra lo que temes que el cambio dañe.",
        "Refugiarse bajo un árbol durante la tormenta puede hablar de apoyarse en la familia o la tradición. Ver pasar la tormenta con el árbol en pie suele ser buena señal. Relacionado: [árbol](/dreams/tree), [tormenta](/dreams/storm) y [árbol y casa](/dreams/tree-and-house).",
      ],
      psychological: [
        "Psicológicamente, el árbol simboliza al yo a lo largo del tiempo y la tormenta la intensidad de la emoción presente. Un árbol que resiste refleja fortaleza del yo: sentir con fuerza sin perder el centro.",
        "Un árbol que cae puede señalar una creencia o un apoyo en el que te apoyabas y que ya no sostiene. Duele, pero también abre espacio. Sirve más preguntarse qué nuevo sostén necesitas que intentar apuntalar lo que ya cayó.",
      ],
      spiritual: [
        "En lo espiritual, el árbol es arraigo en lo verdadero y la tormenta, prueba. Muchas tradiciones enseñan que las raíces profundas permiten doblarse sin romperse; el sueño puede invitarte a cuidar las prácticas que te anclan.",
        "Después de la tormenta, las ramas caídas dejan lugar a brotes nuevos. Si el sueño termina en calma, se lee como renovación tras una etapa difícil.",
      ],
      islamic: [
        "El Corán compara la palabra buena con un árbol bueno de raíces firmes y ramas en el cielo, y la palabra mala con un árbol arrancado de la tierra sin estabilidad (14:24–26); en un hadiz, el árbol que se parece al creyente es la palmera. También presenta el viento como portador de misericordia y, a veces, de castigo. En los sueños, los árboles suelen leerse como personas o familias.",
        "Un árbol firme en la tormenta suele entenderse como fe constante o una familia que se mantiene unida en la prueba; uno arrancado, como temor a una pérdida. Estos sueños invitan a confiar en Allah, a la paciencia y a fortalecer las buenas obras.",
      ],
      biblical: [
        "El Salmo 1 describe al justo como un árbol plantado junto a corrientes de agua cuya hoja no cae, y Jesús habla de la casa sobre la roca que la tormenta no derribó (Mateo 7:24–27). La Biblia une una y otra vez la firmeza en la tormenta con raíces hondas en la Palabra.",
        "Una reflexión bíblica pregunta de dónde están bebiendo tus raíces. Jesús calmando la tempestad (Marcos 4:35–41) recuerda que ninguna tormenta está fuera de la autoridad de Dios. Mira también [terremoto y tsunami](/dreams/earthquake-and-tsunami) y [serpiente en un árbol](/dreams/snake-and-tree).",
      ],
      commonScenarios: [
        { title: "Un árbol que se dobla y no se quiebra", meaning: "Resiliencia bajo presión; flexibilidad que protege lo esencial." },
        { title: "Un árbol arrancado por el viento", meaning: "Miedo a perder algo establecido, o un apoyo que ya no sostiene." },
        { title: "Un árbol que cae sobre tu casa", meaning: "Temor a que la turbulencia externa dañe a tu familia o tu vida privada." },
        { title: "Un rayo que parte un árbol", meaning: "Un golpe o una revelación repentina que afecta algo estable." },
        { title: "Refugiarte bajo un árbol en la tormenta", meaning: "Buscar protección en la familia, la tradición o la fe en tiempos duros." },
      ],
      faq: [
        { question: "¿Qué significa soñar con tormenta y árboles cayendo?", answer: "Suele reflejar presión sobre tus cimientos —vínculos, trabajo, salud o familia— y miedo a perder algo establecido." },
        { question: "¿Y si el árbol resiste la tormenta?", answer: "Un árbol en pie suele hablar de resiliencia y raíces profundas capaces de soportar el cambio." },
        { question: "¿Qué significa un árbol que cae sobre la casa?", answer: "Puede mostrar preocupación por que el estrés externo afecte tu hogar o tu vida privada." },
        { question: "¿Qué significa en el islam?", answer: "El Corán contrasta el árbol bueno de raíces firmes con el arrancado; resistir la tormenta se lee a menudo como fe sólida." },
        { question: "¿Es mala señal?", answer: "Señala estrés y necesidad de arraigo, no una pérdida segura." },
      ],
    },
  },
  "teeth-and-hair": {
    seoTitle: "Soñar que se caen los dientes y el cabello: perder el control",
    seoDescription:
      "Soñar que se te caen los dientes y el pelo a la vez: miedo a perder fuerza, imagen y control. Qué significan el espejo, esconderlo y que vuelvan a crecer.",
    sections: {
      introduction: [
        "Soñar que se te caen los dientes y el pelo al mismo tiempo es de los sueños corporales que más angustian y de los que más se buscan. Los dientes se asocian con la seguridad, la forma de hablar y la capacidad de «hincarle el diente» a la vida; el cabello, con vitalidad, identidad y atractivo. Perder ambos suele reflejar un miedo amplio a quedarse sin fuerza, sin control o sin juventud.",
        "Aparecen con frecuencia en transiciones —un cumpleaños redondo, una separación, un trabajo nuevo, una época de cansancio o enfermedad— y en momentos de mucha exposición. Rara vez hablan de la salud dental o capilar, aunque es sensato descartar problemas reales. Mira [se caen los dientes](/dreams/teeth-falling-out) y [se cae el pelo](/dreams/hair-falling-out).",
      ],
      general: [
        "Fíjate qué hacías. Mirarte al espejo pone la imagen propia en el centro. Intentar esconderlo apunta al miedo al juicio ajeno. Juntar los dientes o el pelo con calma sugiere aceptación del cambio. El dolor o la sangre subrayan el costo.",
        "Piensa en el público. Perderlos delante de otros suele reflejar miedo a hacer el ridículo en el trabajo o entre pares; a solas, habla más de cómo te ves tú. La página del [espejo](/dreams/mirror) cubre escenas que suelen acompañar este sueño, y [dientes y sangre](/dreams/teeth-and-blood) trata el sangrado.",
      ],
      psychological: [
        "Psicológicamente, la combinación es una imagen fuerte de vulnerabilidad. Los sueños de dientes suelen relacionarse con estrés y ansiedad por cómo te presentas; los de cabello, con identidad y atractivo. Juntos hablan de un momento en que sientes que tus defensas y tus señales de capacidad están fallando.",
        "También pueden seguir la pista del envejecimiento, sobre todo en fechas clave. En lugar de reprimirlo, ayuda nombrar el cambio que temes y el apoyo que necesitas. Si se repite, [sueños de ansiedad](/dreams/anxiety-dreams) y [sueños recurrentes](/dreams/recurring-dreams) explican por qué.",
      ],
      spiritual: [
        "En lo espiritual, perder dientes y pelo puede simbolizar un despojo: soltar una fuerza, un orgullo o una identidad antiguos para que nazca algo distinto. Es humillante, pero la humildad suele ser la puerta del crecimiento.",
        "El sueño también invita a la ternura con el cuerpo y a aceptar sus estaciones. Lo que se va puede estar dejando lugar a otra clase de fortaleza.",
      ],
      islamic: [
        "En la interpretación islámica clásica, los dientes suelen asociarse con los miembros de la familia —los de arriba y los de abajo con distintos parientes— y el cabello con bienes, rango o duración de la vida, según los detalles. Perderlos se lee a veces como preocupación por la familia o los recursos, y a veces como alivio de deudas o penas.",
        "Como las lecturas varían mucho, los intérpretes piden no alarmarse. Ante un sueño angustiante se busca refugio en Allah y no se cuenta a cualquiera; una interpretación favorable se recibe con gratitud. Las decisiones se basan en la realidad.",
      ],
      biblical: [
        "El cabello tiene peso en la Escritura: la fuerza de Sansón estaba ligada a su pelo sin cortar (Jueces 16), y Jesús aseguró que hasta los cabellos de nuestra cabeza están contados (Mateo 10:30). Los dientes aparecen en imágenes de fuerza y de angustia, como el «crujir de dientes».",
        "Una reflexión bíblica pregunta dónde sientes que te quitaron la fuerza y si puedes confiar en el cuidado de Dios en esa fragilidad. El pelo de Sansón volvió a crecer (Jueces 16:22), una imagen discreta de restauración. Mira también [cabello](/dreams/hair) y [dientes](/dreams/teeth).",
      ],
      commonScenarios: [
        { title: "Se caen dientes y pelo a la vez", meaning: "Miedo amplio a perder seguridad, atractivo o control en medio de un cambio." },
        { title: "Verlo en el espejo", meaning: "Preocupación por tu imagen y por cómo te perciben." },
        { title: "Esconder los dientes y el pelo caídos", meaning: "Miedo al juicio o a la vergüenza ante otros." },
        { title: "Dientes y pelo que vuelven a crecer", meaning: "Recuperación, confianza renovada y restauración tras una etapa difícil." },
        { title: "Otra persona pierde dientes y pelo", meaning: "Preocupación por la salud, la edad o el bienestar de alguien querido." },
      ],
      faq: [
        { question: "¿Qué significa soñar que se caen los dientes y el pelo?", answer: "Suele reflejar miedo a perder fuerza, seguridad o juventud durante un cambio estresante o una etapa de mucha exposición." },
        { question: "¿Tiene que ver con mi salud?", answer: "Normalmente es simbólico, pero si tienes síntomas reales, consúltalos con un profesional en lugar de guiarte por el sueño." },
        { question: "¿Qué significa en el islam?", answer: "Los dientes suelen ligarse a la familia y el cabello a bienes o rango, así que el sentido depende mucho de los detalles y de tu situación." },
        { question: "¿Por qué se repite este sueño?", answer: "Los sueños recurrentes de pérdida suelen seguir un estrés constante, una inseguridad o una transición no procesada." },
        { question: "¿Y si vuelven a crecer?", answer: "Que crezcan de nuevo suele hablar de recuperación y confianza renovada." },
      ],
    },
  },
  "mother-and-father": {
    seoTitle: "Soñar con mamá y papá juntos: significado",
    seoDescription:
      "Soñar con tu mamá y tu papá —felices, peleando o ya fallecidos—: patrones familiares, cuidado y autoridad, con el Corán 17:23 y Éxodo 20:12.",
    sections: {
      introduction: [
        "Soñar con tus papás juntos pone tus orígenes en un solo cuadro. Los padres representan cuidado y autoridad, seguridad y reglas, y el primer modelo de cómo se relacionan dos personas. Verlos lado a lado aparece mucho cuando hay decisiones familiares, cuando formas tu propia pareja, cuando te conviertes en madre o padre, o cuando revisas de dónde vienes.",
        "El clima de la escena marca el sentido. Padres juntos y en paz pueden reflejar deseo de estabilidad o gratitud por lo recibido. Padres peleando suelen repetir tensiones que absorbiste de chico o reflejar conflictos de tus relaciones actuales. Si ya fallecieron y aparecen juntos, el sueño puede ser un consuelo profundo ligado al duelo; mira [sueños de visita](/dreams/visitation-dreams).",
      ],
      general: [
        "Pregúntate qué necesitabas de ellos en el sueño: protección, aprobación, permiso o reconciliación. La respuesta suele apuntar a una necesidad actual. Si no te veían, quizá te sientas invisible en alguna situación presente.",
        "Sus acciones importan: que se vayan, estén en peligro o se separen puede reflejar miedo a cambios en tu red de apoyo; mira [padres divorciándose](/dreams/parents-divorcing). Las escenas con cada uno están en [madre](/dreams/mother) y [padre](/dreams/father).",
      ],
      psychological: [
        "Psicológicamente, los padres en sueños representan voces interiorizadas: la que cuida y la que guía o critica. Cuando aparecen juntos, el sueño muestra cómo conviven esas voces dentro tuyo: en apoyo, en conflicto o en silencio.",
        "Mucha gente sueña con sus padres justo cuando empieza a parecerse a ellos —en la pareja, en la crianza, en cómo reacciona bajo estrés—. Es una oportunidad para elegir qué patrones conservar. La guía de [arquetipos en los sueños](/dreams/dream-archetypes) trata a la madre y al padre como figuras arquetípicas.",
      ],
      spiritual: [
        "En lo espiritual, los padres representan el linaje y la bendición. Soñar con ambos invita a honrar lo recibido y a soltar lo que no quieres seguir cargando.",
        "Los sueños de reconciliación entre ellos, o entre ellos y tú, suelen sentirse sanadores. Aunque la relación real sea complicada, el sueño puede señalar una paz interior posible sin negar el pasado.",
      ],
      islamic: [
        "El islam da enorme importancia al buen trato a los padres: el Corán ordena la excelencia con ellos, especialmente en la vejez, y enseña a pedir a Allah misericordia para ellos como ellos la tuvieron al criarnos de pequeños (17:23–24). Ver a los padres en sueños suele leerse como recordatorio de ese deber, y un padre o una madre complacidos, como buena señal.",
        "Ver a los padres fallecidos puede motivar du'a y caridad en su nombre. Si aparecen disgustados, se invita a revisar la propia conducta o las obligaciones hacia ellos. Los intérpretes aconsejan responder con oración y buenas obras, no con angustia.",
      ],
      biblical: [
        "«Honra a tu padre y a tu madre» (Éxodo 20:12) se repite en el Nuevo Testamento como el primer mandamiento con promesa (Efesios 6:2). La Escritura describe además el cuidado de Dios con imágenes maternas y paternas (Isaías 66:13; Salmo 103:13).",
        "Una reflexión bíblica pregunta dónde hacen falta honra, perdón o límites en tu historia familiar. El Salmo 27:10 consuela a quien se siente desamparado: «Aunque mi padre y mi madre me dejaran, con todo, el Señor me recogerá». Mira también [soñar con alguien](/dreams/dreaming-about-someone).",
      ],
      commonScenarios: [
        { title: "Papá y mamá juntos y felices", meaning: "Deseo de estabilidad, gratitud o paz con tus orígenes." },
        { title: "Tus padres peleando", meaning: "Tensiones familiares antiguas que resurgen, o conflictos en tus relaciones de hoy." },
        { title: "Padres fallecidos juntos", meaning: "Duelo, consuelo y el vínculo que continúa con quienes partieron." },
        { title: "Tus padres te ignoran", meaning: "Sentirte invisible o sin apoyo en una situación actual." },
        { title: "Proteger a tus padres", meaning: "Más responsabilidad por ellos, o inversión de roles a medida que envejecen." },
      ],
      faq: [
        { question: "¿Qué significa soñar con mi mamá y mi papá juntos?", answer: "Suele reflejar tus orígenes, los patrones familiares y el cuidado y la autoridad que llevas dentro, sobre todo en cambios familiares o de pareja." },
        { question: "¿Y si mis padres se pelean en el sueño?", answer: "Puede repetir tensiones que absorbiste de chico o reflejar conflictos de tus relaciones actuales." },
        { question: "¿Qué significa soñar con mis padres fallecidos juntos?", answer: "Suele formar parte del duelo y puede traer consuelo. Muchas tradiciones animan a orar o hacer caridad por ellos." },
        { question: "¿Qué significa en el islam?", answer: "Se lee a menudo como recordatorio del buen trato y los deberes con los padres; verlos complacidos es buena señal." },
        { question: "¿Por qué sueño con mis padres cuando estoy estresado?", answer: "Porque representan seguridad y guía, y la mente vuelve a ellos cuando necesitas apoyo." },
      ],
    },
  },
  "being-chased-and-flying": {
    seoTitle: "Soñar que te persiguen y sales volando: significado",
    seoDescription:
      "Soñar que te persiguen y escapas volando: huida, nueva perspectiva o evasión. Qué significa no poder elevarte, con el Salmo 55:6 y lecturas islámicas.",
    sections: {
      introduction: [
        "Pocas secuencias oníricas se recuerdan tanto como esta: alguien te persigue, corres, y de pronto tus pies despegan del suelo. La persecución representa presión, miedo o algo que vienes evitando; el vuelo, escape, libertad y la posibilidad de mirar la situación desde arriba. Mucha gente despierta aliviada, y algunas personas con la sensación de haber descubierto un poder nuevo.",
        "La calidad del vuelo dice mucho. Volar alto y estable sugiere confianza y un cambio real de perspectiva. Costar mantenerse en el aire, o seguir perseguido incluso en el cielo, indica que evitar no está resolviendo el problema. Algunas personas se vuelven lúcidas justo en ese instante; mira [sueños lúcidos](/dreams/lucid-dreams).",
      ],
      general: [
        "Pregúntate quién o qué te perseguía. Alguien conocido apunta a un vínculo concreto; una figura sin rostro o un animal, a un estrés más general. Luego, qué sería volar en tu vida despierta: una solución creativa, un límite, un viaje o simplemente distraerte.",
        "Si quien te persigue te agarra justo cuando despegas, el sueño muestra un asunto que no se esquiva sin enfrentarlo. Mira [ser perseguido](/dreams/being-chased), [volar](/dreams/flying) y [volar sin alas](/dreams/flying-without-wings).",
      ],
      psychological: [
        "Psicológicamente, los sueños de persecución están entre los más comunes de la ansiedad, y volar es una de las formas más frecuentes de resolverlos. La combinación puede mostrar una habilidad sana —cambiar de perspectiva— o un patrón de evasión.",
        "Un ejercicio útil es reescribir el sueño despierto: date vuelta en el aire y mira a quien te sigue. Este tipo de ensayo en imágenes se usa para pesadillas recurrentes, como explica [cómo dejar de tener pesadillas](/dreams/how-to-stop-nightmares).",
      ],
      spiritual: [
        "En lo espiritual, volar simboliza trascender: elevarse por encima del miedo mediante la fe, la comprensión o la entrega. La persecución representa lo que te ata al miedo.",
        "Volar sereno sobre el perseguidor se lee como liberación; seguir huyendo sin parar invita a encarar con valor y oración lo que te sigue.",
      ],
      islamic: [
        "La interpretación islámica suele asociar el vuelo con viajes, ascenso de rango o el logro de una meta, según la dirección y la facilidad, y la persecución con el temor a un enemigo o a las consecuencias. Escapar volando puede leerse, entonces, como alivio y superación de una dificultad.",
        "Los intérpretes también señalan que los sueños de persecución que asustan pueden venir de Shaytán y no deben contarse a cualquiera. Se busca refugio en Allah, se cambia de costado y se sigue adelante con confianza.",
      ],
      biblical: [
        "El salmista, acosado por enemigos, exclama: «¡Quién me diese alas como de paloma! Volaría yo, y descansaría» (Salmo 55:6). Isaías promete que los que esperan en el Señor «levantarán alas como las águilas» (Isaías 40:31).",
        "Una reflexión bíblica puede sostener ambos versos: el deseo de escapar y la fuerza que nace de esperar en Dios. El sueño invita a orar con honestidad sobre lo que te persigue. Mira también [sueños de ansiedad](/dreams/anxiety-dreams).",
      ],
      commonScenarios: [
        { title: "Escapar volando de quien te persigue", meaning: "Salir de la presión con una perspectiva o una solución nueva." },
        { title: "No poder volar lo bastante alto", meaning: "Una evasión que no alcanza; el problema pide atención directa." },
        { title: "El perseguidor también vuela", meaning: "Un asunto que te sigue a donde vayas." },
        { title: "Mirar desde arriba a quien te perseguía", meaning: "Ganar perspectiva y poder sobre un miedo." },
        { title: "Aterrizar y enfrentarlo", meaning: "Disposición a encarar lo que venías evitando." },
      ],
      faq: [
        { question: "¿Qué significa soñar que me persiguen y salgo volando?", answer: "Suele reflejar escapar de la presión elevándote por encima: ganar perspectiva o, a veces, evitar un problema." },
        { question: "¿Es buena señal escapar volando?", answer: "Suele mostrar resiliencia y creatividad, aunque si se repite mucho, el asunto de fondo sigue pidiendo atención." },
        { question: "¿Y si no puedo volar alto?", answer: "Puede indicar que la evasión ya no funciona y conviene un enfoque más directo." },
        { question: "¿Qué dice la Biblia?", answer: "El Salmo 55:6 expresa el deseo de volar lejos de los enemigos, e Isaías 40:31 promete fuerzas renovadas como de águila." },
        { question: "¿Puedo controlar este sueño?", answer: "Algunas personas se vuelven lúcidas al empezar a volar y pueden darse vuelta para enfrentar al perseguidor." },
      ],
    },
  },
  "ghost-and-demon": {
    seoTitle: "Soñar con fantasmas y demonios: miedo, culpa y protección",
    seoDescription:
      "Soñar con fantasmas y demonios: recuerdos sin resolver y un miedo intenso. Qué significa, su relación con la parálisis del sueño y la protección en la fe.",
    sections: {
      introduction: [
        "En México muchos lo llaman «se me subió el muerto»: despertar sin poder moverse, con una presencia en el cuarto. En toda América Latina abundan los relatos de espantos, almas en pena y la Llorona. Cuando fantasmas y demonios aparecen juntos en un sueño, la pesadilla toca esa memoria colectiva. El fantasma suele representar el pasado —recuerdos, duelo, culpa, algo sin cerrar—; el demonio, una amenaza más activa: miedo intenso, tentación, vergüenza o sensación de ataque espiritual.",
        "Conviene saber que estas experiencias son comunes y suelen estar ligadas a cómo funciona el sueño. Muchas «presencias» ocurren en el borde del dormir, durante la [parálisis del sueño](/dreams/sleep-paralysis) o las [alucinaciones hipnagógicas](/dreams/hypnagogic-hallucinations). Reconocerlo baja el miedo sin quitarle sentido a lo vivido.",
      ],
      general: [
        "Pregúntate qué podría ser el fantasma: alguien que perdiste, una relación pasada, un error que repasas. Y qué podría ser el demonio: una adicción, el enojo, el miedo, una situación que se siente oscura. El sueño puede mostrar cómo el pasado y los miedos de hoy se alimentan entre sí.",
        "Tu respuesta importa: rezar, pedir ayuda o encender la luz en el sueño refleja recursos internos; no poder moverte apunta a la parálisis del sueño. Mira [fantasma](/dreams/ghost), [demonio](/dreams/demon) y [ángel y demonio juntos](/dreams/angel-and-demon-together).",
      ],
      psychological: [
        "Psicológicamente, el fantasma representa recuerdos sin procesar y el demonio emociones intensas que no reconocemos como propias. Juntos pueden reflejar culpa y miedo que se refuerzan, por ejemplo tras una pérdida o una decisión de la que te arrepientes.",
        "Estas pesadillas responden bien a pasos concretos: horarios regulares, menos estímulos de noche y reescribir el sueño despierto. Si son frecuentes o vienen de un trauma, conviene hablar con un profesional. Las guías [cómo dejar de tener pesadillas](/dreams/how-to-stop-nightmares) y [terrores nocturnos](/dreams/night-terrors) explican las diferencias.",
      ],
      spiritual: [
        "En lo espiritual, estos sueños suelen leerse como un llamado a la protección, la limpieza y el valor. Muchas tradiciones recomiendan oración, bendecir la casa y alejarse de lo que alimenta el miedo.",
        "Al mismo tiempo, no toda imagen aterradora es un ataque espiritual. Discernir es tomarse en serio lo que sientes y, a la vez, cuidar el descanso, el estrés y los vínculos.",
      ],
      islamic: [
        "En el islam los sueños perturbadores se atribuyen comúnmente a Shaytán, y la etiqueta enseñada es buscar refugio en Allah, soplar levemente tres veces hacia la izquierda, cambiar de costado y no contar el sueño. La existencia de los yinn forma parte de la enseñanza islámica, y recitar el Ayat al-Kursi y las tres últimas suras antes de dormir es una protección muy practicada.",
        "Por eso un sueño con fantasmas y demonios se toma como motivo para reforzar el recuerdo de Allah y la oración, no como un mensaje a descifrar. El miedo persistente, sobre todo con parálisis del sueño, también merece conversarse con un sabio de confianza y con un profesional de la salud.",
      ],
      biblical: [
        "Los Evangelios cuentan que los discípulos gritaron de miedo creyendo ver un fantasma, y Jesús respondió: «¡Tened ánimo; yo soy, no temáis!» (Mateo 14:26–27). Pablo escribe que la lucha no es contra carne y sangre sino contra fuerzas espirituales (Efesios 6:12), y que Dios no nos ha dado espíritu de cobardía (2 Timoteo 1:7).",
        "Una reflexión bíblica pone el acento en la protección y la paz: orar antes de dormir, meditar el Salmo 4:8 y buscar acompañamiento pastoral si el miedo persiste. Mira también la colección de [pesadillas](/dreams/nightmares).",
      ],
      commonScenarios: [
        { title: "Un fantasma y un demonio en tu cuarto", meaning: "El miedo entrando en tu espacio más íntimo; a menudo ligado a la parálisis del sueño o al estrés." },
        { title: "Un demonio que posee a un fantasma", meaning: "Un recuerdo o un duelo que se vuelve algo más oscuro, como culpa o desesperanza." },
        { title: "Luchar contra ambos", meaning: "Fuerza interior y decisión frente al miedo." },
        { title: "Rezar y verlos desaparecer", meaning: "La fe y la calma venciendo a la ansiedad." },
        { title: "No poder moverte mientras están ahí", meaning: "Señal típica de parálisis del sueño más que de una visita literal." },
      ],
      faq: [
        { question: "¿Qué significa soñar con fantasmas y demonios?", answer: "Suele reflejar recuerdos sin resolver combinados con un miedo o una culpa intensos, sobre todo en épocas de estrés o mal descanso." },
        { question: "¿Son ataques espirituales?", answer: "Algunas tradiciones los interpretan así, pero muchos se relacionan con la fisiología del sueño. Es sabio atender tanto la protección como el descanso." },
        { question: "¿Qué hacer después de un sueño así según el islam?", answer: "Buscar refugio en Allah, soplar levemente a la izquierda, cambiar de costado y no contar el sueño." },
        { question: "¿Por qué no puedo moverme cuando los veo?", answer: "Es típico de la parálisis del sueño: el cuerpo sigue en la atonía del REM mientras la conciencia despierta." },
        { question: "¿Cómo dejo de tener estas pesadillas?", answer: "Horarios regulares, menos estímulos nocturnos, ensayo en imágenes y ayuda profesional si son frecuentes o traumáticas." },
      ],
    },
  },
  garden: {
    seoTitle: "Soñar con un jardín: crecimiento, cuidado y vida interior",
    seoDescription:
      "¿Un jardín floreciente, descuidado o secreto en tu sueño? Qué dice de lo que cultivas y lo que desatiendes, con lectura psicológica, islámica y bíblica y 7 escenarios.",
    sections: {
      introduction: [
        "Un jardín es naturaleza con firma humana. A diferencia del bosque salvaje, que representa todo lo que escapa a tu control, el jardín es la parte del mundo de la que te hiciste responsable: cercada, plantada, regada, desyerbada — y por eso, un espejo. La gente sueña con jardines en temporadas en que algo de su vida crece o no logra crecer: una relación nueva, un negocio, un embarazo, una recuperación lenta. Y el jardín del sueño informa sobre ese proyecto con la honestidad de una planta: florece, se marchita o desaparece bajo la maleza según el cuidado que de verdad recibió, no el que pensabas darle.",
        "El jardín carga además un equipaje más viejo. Casi todas las tradiciones ponen su imagen de la felicidad original en uno — el Edén, el paraíso, los jardines amurallados de los reyes persas — y muchos de nosotros guardamos uno propio: el patio de la abuela, la huerta de la infancia, las macetas del balcón. Por eso un jardín soñado no es solo una lista de pendientes sino también una nostalgia: de descanso, de inocencia, de un tiempo en que proveer era tarea de otro. ¿Tu sueño era práctico o paradisíaco? Suele verse en un detalle: ¿trabajabas en el jardín o simplemente te dejaban estar en él? Las páginas sobre las [flores](/dreams/flowers) y el [árbol](/dreams/tree) miran a los habitantes del jardín; esta trata del terreno mismo y del jardinero que eres.",
      ],
      general: [
        "Lee primero el estado del jardín, porque es el titular del sueño. Un jardín en plena flor refleja una temporada de florecimiento — esfuerzo que rinde, salud que vuelve, una relación que prospera — y suele llegar justo antes de que notes despierto que las cosas van bien. Un jardín seco señala algo hambriento de atención: pregúntate de inmediato qué dejaste de regar. Un jardín enmalezado es distinto de uno muerto; la vida sigue ahí, solo sin manejo, y el sueño suele hablar de un talento, una amistad o un plan que reviviría rápido si volvieras a él. También importa de quién era: el jardín de tu infancia apunta al terreno familiar; el de un desconocido, a una vida con la que te estás comparando.",
        "Después mira qué hacías. Plantar y sembrar son sueños de comienzos y de fe en una cosecha que todavía no se ve; aparecen alrededor de proyectos nuevos, mudanzas y embarazos tempranos. Regar y desyerbar hablan del mantenimiento, ese medio sin gloria de todo compromiso. Quedarte ante una reja cerrada, o ver un jardín hermoso por encima de un muro que no puedes cruzar, marca exclusión y anhelo: algo florece y te sientes afuera. Y anota si algo hostil apareció entre los canteros: una [serpiente](/dreams/snake) en el jardín es una de las imágenes más viejas de la biblioteca humana — la falla o la tentación dentro de aquello mismo que cultivaste con tanto esmero.",
      ],
      psychological: [
        "En clave psicológica, el jardín es el yo cultivado. Donde el bosque representa el inconsciente tal como viene dado, el jardín es lo que hiciste con tu naturaleza: hábitos guiados como árboles en espaldera, sentimientos podados o dejados florecer, límites mantenidos como cercos. Jung leía el jardín como imagen del trabajo de la psique sobre sí misma: crecimiento, pero dentro de una forma. Por eso el estado del jardín soñado suele coincidir con tu orden interior más que con tus circunstancias. El clásico sueño de angustia de encontrar el jardín enmalezado visita sobre todo a gente capaz y ocupada, y rara vez significa que la vida fracasa: significa que algún terreno interno — la creatividad, los amigos, el descanso — quedó para las malas hierbas mientras lo visible era administrado.",
        "Hay además un mecanismo más simple, casi una ley de la atención: lo que riegas, crece. Los sueños usan el jardín para mostrarte tus prioridades reales, no las declaradas. Un cantero exuberante de algo que no recuerdas haber plantado puede ser un hábito o un rencor alimentado en silencio durante años. Una parcela vacía, ya cavada y lista, suele aparecer cuando una decisión está madura: la tierra está preparada y el sueño pregunta qué piensas poner en ella. Para quien está de duelo, cuidar un jardín puede ser la manera que encuentra la psique de seguir cuidando a alguien que ya no necesita nada — un sueño amable, y frecuente. El refrán lo sabía antes que nadie: quien siembra, recoge.",
      ],
      spiritual: [
        "Espiritualmente, el jardín es la imagen más antigua del alma en orden: regada, protegida, fecunda y paseada. Místicos de todas las tradiciones describen la vida interior como un jardín que lo divino visita — un lugar preparado con actos de cuidado pequeños y repetidos, no con un único esfuerzo heroico. Soñar que estás en paz en un jardín, sobre todo en uno que no plantaste, suele vivirse como gracia: provisión que no ganaste, descanso que no organizaste. Muchos lo describen entre los sueños más reconfortantes de su vida, y ese consuelo merece confianza.",
        "El jardín también enseña la lógica espiritual de las estaciones. La poda parece pérdida y es preparación; el invierno parece muerte y es descanso; nada florece todo el año, y el jardinero no entra en pánico en julio ni en enero. Soñar un jardín pelado o recién podado en una mala racha puede ser menos un diagnóstico que un reencuadre: esto es una estación, no una sentencia. Y si el sueño te dejó ante la puerta de un jardín al que no podías entrar, la pregunta que hace es espiritual y no de jardinería: ¿de qué crees estar excluido, y quién te dijo que la puerta estaba cerrada?",
      ],
      islamic: [
        "En la interpretación islámica de los sueños, el jardín está entre los símbolos más favorables que existen, porque la propia palabra del Corán para el paraíso, yanna, significa jardín, y el paraíso se describe una y otra vez como jardines bajo los cuales corren ríos. Intérpretes clásicos como Ibn Sirin leen un jardín verde y floreciente como la religión del soñador en buen estado — una fe regada por las obras — y también como bendición en la casa: el jardín puede representar a la esposa o al esposo, a los hijos o a una riqueza honesta que crece. Entrar en un jardín hermoso y desconocido, sobre todo con agua corriente, se recibe como buena nueva.",
        "La tradición es igual de directa con los jardines que se pierden. El Corán cuenta la historia del dueño de los dos huertos que se atribuyó el mérito a sí mismo en lugar de a su Señor y los vio arruinados (sura al-Kahf 18:32-44), y la de los dueños del jardín que planearon cosechar al alba para excluir a los pobres y lo encontraron arrasado (sura al-Qalam 68:17-33). Un jardín marchito, quemado o confiscado en un sueño puede tomarse entonces como advertencia sobre la soberbia en la provisión o el olvido de la gratitud y la caridad. Los sueños tejidos con impresiones del día — regaste las plantas antes de dormir — no traen mensaje alguno. Como siempre: el sueño inquietante no se cuenta por ahí; el bueno se agradece.",
      ],
      biblical: [
        "La Biblia empieza y termina en un jardín, y planta sus momentos decisivos en ellos. El Edén es la imagen inicial de lo humano — provisión, compañía, un trabajo que todavía no es fatiga (Génesis 2:8-15) — y la pérdida del Edén es la explicación bíblica de por qué todo jardín posterior tiene maleza. Un sueño con un jardín paradisíaco suele traer exactamente esa nota del Génesis: nostalgia de una plenitud que no terminas de recordar, y la sospecha de que el mundo ordinario no era el arreglo original. La serpiente pertenece a esa escena; un sueño de tentación ambientado en un jardín está bebiendo de Génesis 3, lo haya leído el soñador o no.",
        "La Escritura vuelve después a la imagen con ternura. La amada es «huerto cerrado... fuente sellada» (Cantares 4:12); el alma restaurada es «como huerto de riego» (Isaías 58:11); Jesús reza su oración más difícil en el huerto de Getsemaní y es sepultado y resucitado en un jardín, donde María lo confunde con el jardinero (Juan 20:15) — un error que muchos lectores toman como el chiste silencioso de la Biblia con fondo verdadero: lo es. Y Pablo deja la descripción del puesto: «yo planté, Apolos regó; pero el crecimiento lo ha dado Dios» (1 Corintios 3:6). Una lectura bíblica del sueño pregunta entonces tres cosas: qué plantaste, qué estás regando y si puedes dejarle el crecimiento a Dios.",
      ],
      commonScenarios: [
        { title: "Un jardín hermoso en flor", meaning: "Una temporada de florecimiento que el sueño suele notar antes que tú: esfuerzo que rinde, salud que vuelve, una relación que prospera. Si el jardín era de otro, revisa el sentimiento — la admiración señala un modelo; la envidia, un anhelo que vale tomar en serio." },
        { title: "Un huerto o una cosecha", meaning: "Provisión y paciencia: trabajo que se mide en cosechas y no en aplausos. Estos sueños acompañan a quien construye algo lento — un ahorro, un título, una familia — y aseguran que los surcos sin gloria se están llenando." },
        { title: "Un jardín enmalezado o descuidado", meaning: "Vida sin manejo, no vida perdida. Un talento, una amistad o un plan sigue vivo bajo la maleza y reviviría con atención. Común en gente capaz y ocupada cuyo terreno interior paga el precio del orden exterior." },
        { title: "Plantar semillas o un jardín nuevo", meaning: "Un comienzo que tomará tiempo: un proyecto, una casa, un hijo, un cambio de carácter. El sueño aprueba la inversión y advierte sobre el plazo — nada de lo que plantaste anoche debe florecer por la mañana." },
        { title: "Regar el jardín", meaning: "La etapa de mantenimiento del amor y del trabajo. Cargar agua, sobre todo hacia un jardín poco espectacular, honra el cuidado callado que mantiene vivas las cosas. Si el agua no salía, pregúntate qué recurso tuyo se secó de verdad." },
        { title: "Un jardín secreto o amurallado", meaning: "Una vida interior privada: una alegría, una fe o una parte de ti guardada tras un muro. Encontrar la puerta suele ser una invitación a dejar entrar a alguien; quedarte afuera es la sensación de estar excluido de un florecimiento que sospechas que existe." },
        { title: "Una serpiente en el jardín", meaning: "La escena más vieja de la biblioteca: una falla, una tentación o una mala fe instalada dentro de lo que cultivaste con esmero. Rara vez pide abandonar el jardín — pide nombrar lo que se mudó entre los canteros." },
      ],
      faq: [
        { question: "¿Qué significa soñar con un jardín?", answer: "El jardín suele representar la parte de tu vida que te toca hacer crecer — una relación, un proyecto, tu propio carácter — y su estado informa del cuidado que de verdad recibió. La flor apunta a florecimiento; la maleza, a un descuido todavía reversible; la reja cerrada, a algo de lo que te sientes excluido." },
        { question: "¿Soñar con un jardín es buena señal?", answer: "La mayoría de los sueños de jardín se inclina a lo bueno: crecimiento, provisión y descanso son el territorio natural del símbolo, y tradiciones desde el islam hasta la Biblia ven en el jardín una imagen del paraíso. Los sueños de advertencia — canteros secos, cosechas arruinadas — hablan de descuido o soberbia, y ambos tienen arreglo." },
        { question: "¿Qué significa un jardín descuidado o enmalezado?", answer: "Potencial desatendido, no fracaso. Algo vivo — un talento, una amistad, un plan — quedó sin cuidado y sigue ahí bajo la maleza. Es un sueño de gente ocupada y se lee mejor como invitación que como acusación." },
        { question: "¿Qué significa soñar que planto o riego?", answer: "Plantar es un comienzo con espera incorporada: fe en una estación que aún no ves. Regar es el medio del camino — cuidado constante y repetido. Los dos sueños suelen aprobar lo que haces mientras te recuerdan el plazo real al que corre." },
        { question: "¿Qué significa el jardín en el islam?", answer: "Está entre los mejores símbolos: la palabra coránica para el paraíso significa jardín. Los intérpretes leen un jardín verde y regado como fe y bendición — a veces cónyuge, hijos o riqueza honesta — mientras que un jardín arruinado recuerda las advertencias del Corán sobre la soberbia y la falta de gratitud." },
        { question: "¿Cuál es el significado bíblico de soñar con un jardín?", answer: "La Biblia comienza en el Edén y pone tentación, agonía y resurrección en jardines. El sueño puede cargar la nostalgia del Edén, el huerto cerrado de la intimidad, el huerto de riego de la restauración o el reparto de Pablo: tú plantas y riegas, Dios da el crecimiento." },
        { question: "¿Por qué soñé con el jardín del Edén?", answer: "Los sueños del Edén llegan en temporadas de nostalgia o de elección moral: añoranza de un tiempo en que todo estaba dado, o una decisión delante con una voz que la defiende. El sueño trata menos del lugar que de la inocencia — lo que se perdió y lo que se está pesando." },
      ],
    },
  },
  ...ES_READINGS_01,
  ...ES_READINGS_02,
  ...ES_READINGS_03,
  ...ES_READINGS_04,
  ...ES_READINGS_05,
};
