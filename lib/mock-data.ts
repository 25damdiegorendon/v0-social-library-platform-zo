export type Excerpt = {
  id: string
  title: string
  author: string
  year: number
  genre: "poesia" | "narrativa" | "ensayo" | "teatro"
  text: string
  submittedBy: string
  submittedAt: string
  featured: boolean
  communityScore: number
  curatorScore: number
  interpretationsCount: number
  commentsCount: number
  tags: string[]
}

export type Interpretation = {
  id: string
  excerptId: string
  historicalContext: string
  thematicAnalysis: string
  authorProfile: string
  styleAnalysis: string
  generatedAt: string
  aiModel: string
  communityScore: number
  curatorScore: number
  featured: boolean
}

export type Comment = {
  id: string
  excerptId: string
  author: string
  avatar: string
  text: string
  createdAt: string
  likes: number
  replies: Comment[]
}

export type User = {
  id: string
  name: string
  avatar: string
  role: "lector" | "contribuidor" | "gestor"
  excerptCount: number
  commentCount: number
  joinedAt: string
}

export type Curiosity = {
  fact: string
  source: string
}

export const excerptCuriosities: Record<string, Curiosity[]> = {
  "1": [
    {
      fact: "Garcia Marquez reescribio la primera frase de Cien anos de soledad mas de 40 veces antes de quedar satisfecho. Originalmente comenzaba en presente, pero el cambio al pluscuamperfecto ('habia de recordar') fue lo que le dio su magia temporal unica.",
      source: "Entrevista con Plinio Apuleyo Mendoza, El olor de la guayaba (1982)",
    },
    {
      fact: "El hielo que el coronel Buendia descubre de nino esta inspirado en la primera vez que Garcia Marquez, siendo nino en Aracataca, toco un bloque de hielo en la tienda de la United Fruit Company.",
      source: "Vivir para contarla, autobiografia de Garcia Marquez (2002)",
    },
    {
      fact: "Macondo toma su nombre de una finca bananera que Garcia Marquez vio de nino desde el tren. La palabra proviene de un arbol tropical llamado 'macondo' (Cavanillesia platanifolia).",
      source: "Gerald Martin, Gabriel Garcia Marquez: A Life (2009)",
    },
  ],
  "2": [
    {
      fact: "Las Rimas de Becquer no se publicaron hasta despues de su muerte en 1870. Sus amigos recopilaron los poemas de un manuscrito que el propio Becquer habia titulado 'El libro de los gorriones'.",
      source: "Rafael Montesinos, Becquer: biografia e imagen (1977)",
    },
    {
      fact: "Becquer sufria de tuberculosis y escribio muchas de sus rimas en periodos de convalecencia. La brevedad e intensidad de este poema refleja la economia expresiva que perfecciono durante su enfermedad.",
      source: "Robert Pageard, Becquer: leyenda y realidad (1990)",
    },
  ],
  "3": [
    {
      fact: "Lorca termino de escribir La casa de Bernarda Alba en junio de 1936, apenas dos meses antes de ser asesinado. La obra no se estreno hasta 1945 en Buenos Aires, casi 10 anos despues de su muerte.",
      source: "Ian Gibson, Federico Garcia Lorca: A Life (1989)",
    },
    {
      fact: "El personaje de Bernarda esta inspirado en una vecina real de Valderrubio (Granada) llamada Frasquita Alba, una mujer autoritaria que ejercia un control tirano sobre sus hijas.",
      source: "Francisco Garcia Lorca, Federico y su mundo (1980)",
    },
  ],
  "4": [
    {
      fact: "Octavio Paz escribio El laberinto de la soledad durante su estancia como diplomatico en Paris. La distancia de Mexico le permitio reflexionar con mayor claridad sobre la identidad mexicana.",
      source: "Enrico Mario Santi, El acto de las palabras (1997)",
    },
    {
      fact: "El ensayo fue una respuesta directa a los 'pachucos' (jovenes mexico-americanos) que Paz observo en Los Angeles en los anos 40, cuya identidad hibrida le fascino y le hizo cuestionar que significa ser mexicano.",
      source: "Octavio Paz, Itinerario (1993)",
    },
  ],
  "5": [
    {
      fact: "Garcilaso de la Vega murio a los 33 anos en combate, escalando una fortaleza en Provenza. Fue herido por una piedra lanzada desde lo alto y fallecio pocos dias despues, dejando una obra poetica breve pero revolucionaria.",
      source: "Antonio Prieto, Garcilaso de la Vega (1975)",
    },
    {
      fact: "Este soneto introduce el 'carpe diem' renacentista en la poesia espanola. Garcilaso adapto el modelo del italiano Petrarca pero lo enriquecio con una musicalidad y sensorialidad propias del paisaje castellano.",
      source: "Elias Rivers, Garcilaso de la Vega: Poems (1966)",
    },
  ],
  "6": [
    {
      fact: "Cortazar escribio el capitulo 7 de Rayuela como un ejercicio de escritura continua sin levantar la pluma. Queria que el texto fluyera como una caricia ininterrumpida, imitando con las palabras el acto que describe.",
      source: "Evelyn Picon Garfield, Cortazar por Cortazar (1978)",
    },
    {
      fact: "Rayuela puede leerse de al menos dos maneras: en orden lineal (capitulos 1-56) o siguiendo el 'tablero de direccion' que Cortazar propone (73-1-2-116-3...), creando una experiencia de lectura completamente distinta.",
      source: "Julio Cortazar, Rayuela, Nota preliminar (1963)",
    },
  ],
}

export const mockExcerpts: Excerpt[] = [
  {
    id: "1",
    title: "Cien anos de soledad - Apertura",
    author: "Gabriel Garcia Marquez",
    year: 1967,
    genre: "narrativa",
    text: "Muchos anos despues, frente al peloton de fusilamiento, el coronel Aureliano Buendia habia de recordar aquella tarde remota en que su padre lo llevo a conocer el hielo. Macondo era entonces una aldea de veinte casas de barro y canabrava construidas a la orilla de un rio de aguas diafanas que se precipitaban por un lecho de piedras pulidas, blancas y enormes como huevos prehistoricos.",
    submittedBy: "Maria Elena",
    submittedAt: "2026-01-15",
    featured: true,
    communityScore: 4.8,
    curatorScore: 5.0,
    interpretationsCount: 3,
    commentsCount: 24,
    tags: ["realismo magico", "latinoamerica", "siglo XX", "apertura memorable"],
  },
  {
    id: "2",
    title: "Rima XXI",
    author: "Gustavo Adolfo Becquer",
    year: 1871,
    genre: "poesia",
    text: "Que es poesia?, dices mientras clavas\nen mi pupila tu pupila azul.\nQue es poesia? Y tu me lo preguntas?\nPoesia... eres tu.",
    submittedBy: "Diego Rendon",
    submittedAt: "2026-01-20",
    featured: true,
    communityScore: 4.6,
    curatorScore: 4.8,
    interpretationsCount: 2,
    commentsCount: 18,
    tags: ["romanticismo", "poesia lirica", "siglo XIX", "amor"],
  },
  {
    id: "3",
    title: "La casa de Bernarda Alba - Acto I",
    author: "Federico Garcia Lorca",
    year: 1936,
    genre: "teatro",
    text: "Silencio. Nadie diga nada. Silencio he dicho. En ocho anos que dure el luto no ha de entrar en esta casa el viento de la calle. Hacemos cuenta que hemos tapiado con ladrillos puertas y ventanas. Asi paso en casa de mi padre y en casa de mi abuelo.",
    submittedBy: "Ana Gutierrez",
    submittedAt: "2026-02-01",
    featured: false,
    communityScore: 4.5,
    curatorScore: 4.7,
    interpretationsCount: 2,
    commentsCount: 12,
    tags: ["teatro espanol", "opresion", "generacion del 27", "tragedia"],
  },
  {
    id: "4",
    title: "El laberinto de la soledad - Cap. 1",
    author: "Octavio Paz",
    year: 1950,
    genre: "ensayo",
    text: "A todos, en algun momento, se nos ha revelado nuestra existencia como algo particular, intransferible y precioso. Casi siempre esta revelacion se situa en la adolescencia. El descubrimiento de nosotros mismos se manifiesta como un sabernos solos; entre el mundo y nosotros se abre una impalpable, transparente muralla: la de nuestra conciencia.",
    submittedBy: "Roberto Fernandez",
    submittedAt: "2026-02-05",
    featured: true,
    communityScore: 4.7,
    curatorScore: 4.9,
    interpretationsCount: 4,
    commentsCount: 31,
    tags: ["identidad mexicana", "ensayo filosofico", "soledad", "siglo XX"],
  },
  {
    id: "5",
    title: "Soneto XXIII",
    author: "Garcilaso de la Vega",
    year: 1543,
    genre: "poesia",
    text: "En tanto que de rosa y de azucena\nse muestra la color en vuestro gesto,\ny que vuestro mirar ardiente, honesto,\nenciende al corazon y lo refrena;\n\nen tanto que el cabello, que en la vena\ndel oro se escogio, con vuelo presto,\npor el hermoso cuello blanco, enhiesto,\nel viento mueve, esparce y desordena:",
    submittedBy: "Isabel Torres",
    submittedAt: "2026-01-28",
    featured: false,
    communityScore: 4.3,
    curatorScore: 4.6,
    interpretationsCount: 1,
    commentsCount: 8,
    tags: ["renacimiento", "carpe diem", "soneto", "siglo XVI"],
  },
  {
    id: "6",
    title: "Rayuela - Cap. 7",
    author: "Julio Cortazar",
    year: 1963,
    genre: "narrativa",
    text: "Toco tu boca, con un dedo toco el borde de tu boca, voy dibujandola como si saliera de mi mano, como si por primera vez tu boca se entreabriera, y me basta cerrar los ojos para deshacerlo todo y recomenzar, hago nacer cada vez la boca que deseo, la boca que mi mano elige y te dibuja en la cara.",
    submittedBy: "Pablo Mendez",
    submittedAt: "2026-02-08",
    featured: false,
    communityScore: 4.9,
    curatorScore: 4.5,
    interpretationsCount: 2,
    commentsCount: 15,
    tags: ["boom latinoamericano", "experimental", "amor", "siglo XX"],
  },
]

export const mockInterpretation: Interpretation = {
  id: "interp-1",
  excerptId: "1",
  historicalContext:
    "Publicada en 1967, esta obra se situa en pleno auge del Boom latinoamericano, un movimiento literario que transformo la narrativa en espanol. Colombia vivia entonces entre la violencia politica y la modernizacion acelerada. Garcia Marquez canalizo decadas de historia colombiana y continental en una saga familiar que abarca cien anos de soledad, guerras civiles, y el choque entre tradicion y progreso en un pueblo ficticio llamado Macondo.",
  thematicAnalysis:
    "La apertura condensa los temas centrales de la novela: la circularidad del tiempo (el futuro mirando al pasado), la memoria como motor narrativo, y la tension entre civilizacion y naturaleza. El hielo funciona como simbolo de lo desconocido y lo maravilloso dentro de lo cotidiano, marca del realismo magico. La soledad del coronel frente al peloton anticipa el destino tragico de los Buendia, atrapados en ciclos de repeticion.",
  authorProfile:
    "Gabriel Garcia Marquez (1927-2014), periodista y escritor colombiano, es considerado uno de los mas grandes narradores del siglo XX. Premio Nobel de Literatura en 1982, su obra fusiona la tradicion oral caribena con tecnicas narrativas modernas. Su estilo se caracteriza por frases largas y envolventes, el uso del tiempo no lineal y la inclusion natural de lo sobrenatural en lo cotidiano.",
  styleAnalysis:
    "La primera frase es una obra maestra de ingenieria narrativa: en una sola oracion se entrelazan tres planos temporales (el fusilamiento futuro, el recuerdo, y la infancia). El ritmo pausado y descriptivo de la segunda frase contrasta con la tension de la primera, creando un efecto de expansion temporal. El uso de comparaciones con elementos naturales ('piedras pulidas, blancas y enormes como huevos prehistoricos') establece el tono mitico que definira toda la novela.",
  generatedAt: "2026-02-10",
  aiModel: "Analisis Literario IA v2",
  communityScore: 4.8,
  curatorScore: 5.0,
  featured: true,
}

export const mockComments: Comment[] = [
  {
    id: "c1",
    excerptId: "1",
    author: "Lucia Vega",
    avatar: "LV",
    text: "La interpretacion del hielo como simbolo de lo desconocido es brillante. Siempre lo habia visto como un simple elemento narrativo, pero el analisis historico le da una dimension completamente nueva.",
    createdAt: "2026-02-10",
    likes: 12,
    replies: [
      {
        id: "c1-r1",
        excerptId: "1",
        author: "Diego Ramirez",
        avatar: "DR",
        text: "Coincido. Ademas, el hielo conecta con la idea de que para los habitantes de Macondo, la ciencia y la magia eran indistinguibles. Es la esencia del realismo magico.",
        createdAt: "2026-02-10",
        likes: 7,
        replies: [],
      },
    ],
  },
  {
    id: "c2",
    excerptId: "1",
    author: "Sofia Morales",
    avatar: "SM",
    text: "Me encanta como el analisis de estilo desglosa la estructura temporal de la primera frase. Es algo que he intentado explicar en clase y nunca logro articular tan bien.",
    createdAt: "2026-02-11",
    likes: 9,
    replies: [],
  },
  {
    id: "c3",
    excerptId: "1",
    author: "Martin Rios",
    avatar: "MR",
    text: "Quisiera anadir que la mencion de 'piedras pulidas como huevos prehistoricos' tambien puede leerse como una referencia al Genesis. Macondo nace como un mundo primigenio.",
    createdAt: "2026-02-11",
    likes: 15,
    replies: [
      {
        id: "c3-r1",
        excerptId: "1",
        author: "Ana Gutierrez",
        avatar: "AG",
        text: "Excelente observacion, Martin. La lectura biblica refuerza la idea de fundacion mitica que Garcia Marquez construye en todo el primer capitulo.",
        createdAt: "2026-02-12",
        likes: 6,
        replies: [],
      },
    ],
  },
]

export const mockUsers: User[] = [
  { id: "u1", name: "Maria Elena", avatar: "ME", role: "contribuidor", excerptCount: 12, commentCount: 45, joinedAt: "2025-06-10" },
  { id: "u2", name: "Diego Rendon", avatar: "DR", role: "gestor", excerptCount: 28, commentCount: 134, joinedAt: "2025-03-15" },
  { id: "u3", name: "Ana Gutierrez", avatar: "AG", role: "contribuidor", excerptCount: 8, commentCount: 67, joinedAt: "2025-08-20" },
  { id: "u4", name: "Roberto Fernandez", avatar: "RF", role: "lector", excerptCount: 3, commentCount: 22, joinedAt: "2025-11-01" },
]

export const genreLabels: Record<Excerpt["genre"], string> = {
  poesia: "Poesia",
  narrativa: "Narrativa",
  ensayo: "Ensayo",
  teatro: "Teatro",
}

export const genreColors: Record<Excerpt["genre"], string> = {
  poesia: "bg-primary/10 text-primary",
  narrativa: "bg-accent/10 text-accent",
  ensayo: "bg-muted text-muted-foreground",
  teatro: "bg-destructive/10 text-destructive",
}
