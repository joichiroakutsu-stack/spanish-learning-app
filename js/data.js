// data.js — All Spanish learning content

const SPANISH_DATA = {

  vocabulary: {
    beginner: [
      // Greetings
      { spanish: "hola", english: "hello", topic: "Greetings", pronunciation: "OH-lah" },
      { spanish: "adiós", english: "goodbye", topic: "Greetings", pronunciation: "ah-DYOHS" },
      { spanish: "gracias", english: "thank you", topic: "Greetings", pronunciation: "GRAH-syahs" },
      { spanish: "por favor", english: "please", topic: "Greetings", pronunciation: "por fah-VOR" },
      { spanish: "de nada", english: "you're welcome", topic: "Greetings", pronunciation: "deh NAH-dah" },
      { spanish: "buenos días", english: "good morning", topic: "Greetings", pronunciation: "BWEH-nos DEE-as" },
      { spanish: "buenas tardes", english: "good afternoon", topic: "Greetings", pronunciation: "BWEH-nas TAR-des" },
      { spanish: "buenas noches", english: "good night", topic: "Greetings", pronunciation: "BWEH-nas NOH-ches" },
      { spanish: "perdón", english: "excuse me / sorry", topic: "Greetings", pronunciation: "per-DON" },
      { spanish: "sí", english: "yes", topic: "Basics", pronunciation: "see" },
      { spanish: "no", english: "no", topic: "Basics", pronunciation: "noh" },
      // Numbers
      { spanish: "uno", english: "one", topic: "Numbers", pronunciation: "OO-noh" },
      { spanish: "dos", english: "two", topic: "Numbers", pronunciation: "dohs" },
      { spanish: "tres", english: "three", topic: "Numbers", pronunciation: "trehs" },
      { spanish: "cuatro", english: "four", topic: "Numbers", pronunciation: "KWAH-troh" },
      { spanish: "cinco", english: "five", topic: "Numbers", pronunciation: "SEEN-koh" },
      { spanish: "seis", english: "six", topic: "Numbers", pronunciation: "sehs" },
      { spanish: "siete", english: "seven", topic: "Numbers", pronunciation: "SYEH-teh" },
      { spanish: "ocho", english: "eight", topic: "Numbers", pronunciation: "OH-choh" },
      { spanish: "nueve", english: "nine", topic: "Numbers", pronunciation: "NWEH-beh" },
      { spanish: "diez", english: "ten", topic: "Numbers", pronunciation: "dyehs" },
      // Colors
      { spanish: "rojo", english: "red", topic: "Colors", pronunciation: "ROH-hoh" },
      { spanish: "azul", english: "blue", topic: "Colors", pronunciation: "ah-SOOL" },
      { spanish: "verde", english: "green", topic: "Colors", pronunciation: "BER-deh" },
      { spanish: "amarillo", english: "yellow", topic: "Colors", pronunciation: "ah-mah-REE-yoh" },
      { spanish: "blanco", english: "white", topic: "Colors", pronunciation: "BLAHN-koh" },
      { spanish: "negro", english: "black", topic: "Colors", pronunciation: "NEH-groh" },
      { spanish: "naranja", english: "orange", topic: "Colors", pronunciation: "nah-RAHN-hah" },
      { spanish: "morado", english: "purple", topic: "Colors", pronunciation: "moh-RAH-doh" },
      // Family
      { spanish: "madre", english: "mother", topic: "Family", pronunciation: "MAH-dreh" },
      { spanish: "padre", english: "father", topic: "Family", pronunciation: "PAH-dreh" },
      { spanish: "hermano", english: "brother", topic: "Family", pronunciation: "er-MAH-noh" },
      { spanish: "hermana", english: "sister", topic: "Family", pronunciation: "er-MAH-nah" },
      { spanish: "hijo", english: "son", topic: "Family", pronunciation: "EE-hoh" },
      { spanish: "hija", english: "daughter", topic: "Family", pronunciation: "EE-hah" },
      { spanish: "abuelo", english: "grandfather", topic: "Family", pronunciation: "ah-BWEH-loh" },
      { spanish: "abuela", english: "grandmother", topic: "Family", pronunciation: "ah-BWEH-lah" },
      // Food
      { spanish: "agua", english: "water", topic: "Food", pronunciation: "AH-gwah" },
      { spanish: "pan", english: "bread", topic: "Food", pronunciation: "pahn" },
      { spanish: "leche", english: "milk", topic: "Food", pronunciation: "LEH-cheh" },
      { spanish: "arroz", english: "rice", topic: "Food", pronunciation: "ah-RROS" },
      { spanish: "carne", english: "meat", topic: "Food", pronunciation: "KAR-neh" },
      { spanish: "pollo", english: "chicken", topic: "Food", pronunciation: "POH-yoh" },
      { spanish: "manzana", english: "apple", topic: "Food", pronunciation: "man-SAH-nah" },
      { spanish: "huevo", english: "egg", topic: "Food", pronunciation: "WEH-boh" },
    ],
    intermediate: [
      { spanish: "sin embargo", english: "however / nevertheless", topic: "Connectors", pronunciation: "sin em-BAR-goh" },
      { spanish: "además", english: "furthermore / also", topic: "Connectors", pronunciation: "ah-deh-MAS" },
      { spanish: "aunque", english: "although / even though", topic: "Connectors", pronunciation: "ah-OON-keh" },
      { spanish: "mientras", english: "while / meanwhile", topic: "Connectors", pronunciation: "MYEHN-tras" },
      { spanish: "quizás", english: "maybe / perhaps", topic: "Expressions", pronunciation: "kee-SAS" },
      { spanish: "a veces", english: "sometimes", topic: "Expressions", pronunciation: "ah BEH-ses" },
      { spanish: "de repente", english: "suddenly", topic: "Expressions", pronunciation: "deh reh-PEN-teh" },
      { spanish: "acostumbrarse", english: "to get used to", topic: "Verbs", pronunciation: "ah-kos-toom-BRAR-seh" },
      { spanish: "aprovechar", english: "to make the most of", topic: "Verbs", pronunciation: "ah-pro-beh-CHAR" },
      { spanish: "darse cuenta", english: "to realize", topic: "Verbs", pronunciation: "DAR-seh KWEHN-tah" },
      { spanish: "llevar a cabo", english: "to carry out / accomplish", topic: "Verbs", pronunciation: "yeh-BAR ah KAH-boh" },
      { spanish: "en cuanto a", english: "as for / regarding", topic: "Connectors", pronunciation: "en KWAHN-toh ah" },
      { spanish: "a pesar de", english: "despite / in spite of", topic: "Connectors", pronunciation: "ah peh-SAR deh" },
      { spanish: "sin duda", english: "without a doubt", topic: "Expressions", pronunciation: "sin DOO-dah" },
      { spanish: "de hecho", english: "in fact / actually", topic: "Expressions", pronunciation: "deh EH-choh" },
    ],
    advanced: [
      { spanish: "índole", english: "nature / type / kind", topic: "Nouns", pronunciation: "EEN-doh-leh" },
      { spanish: "efímero", english: "ephemeral / fleeting", topic: "Adjectives", pronunciation: "eh-FEE-meh-roh" },
      { spanish: "ineludible", english: "unavoidable / inescapable", topic: "Adjectives", pronunciation: "ee-neh-loo-DEE-bleh" },
      { spanish: "contundente", english: "forceful / compelling", topic: "Adjectives", pronunciation: "kon-toon-DEN-teh" },
      { spanish: "matizar", english: "to nuance / to qualify a statement", topic: "Verbs", pronunciation: "mah-tee-SAR" },
      { spanish: "soslayar", english: "to sidestep / to evade", topic: "Verbs", pronunciation: "sos-lah-YAR" },
      { spanish: "pervivir", english: "to survive / to live on", topic: "Verbs", pronunciation: "per-bee-BEER" },
      { spanish: "arraigado", english: "deeply rooted / ingrained", topic: "Adjectives", pronunciation: "ah-rrah-ee-GAH-doh" },
      { spanish: "suscitar", english: "to provoke / to arouse / to give rise to", topic: "Verbs", pronunciation: "soos-see-TAR" },
      { spanish: "coyuntura", english: "juncture / conjuncture / situation", topic: "Nouns", pronunciation: "koh-yoon-TOO-rah" },
    ]
  },

  readingTexts: [
    {
      id: "r1",
      level: "beginner",
      title: "My Family",
      spanish: `Hola. Me llamo Carlos. Tengo veintidós años y soy de México. Mi familia es pequeña pero muy unida.

Mi padre se llama Roberto. Él es médico. Mi madre se llama María. Ella es profesora. Tengo una hermana. Se llama Sofía y tiene dieciséis años. Sofía es estudiante.

Nosotros vivimos en la Ciudad de México. Nos gusta mucho la ciudad. Los fines de semana, mi familia y yo vamos al parque. También nos gusta comer en restaurantes.

Yo estudio inglés en la universidad. Quiero viajar a los Estados Unidos en el futuro.`,
      english: `Hello. My name is Carlos. I am twenty-two years old and I am from Mexico. My family is small but very close-knit.

My father's name is Roberto. He is a doctor. My mother's name is María. She is a teacher. I have one sister. Her name is Sofía and she is sixteen years old. Sofía is a student.

We live in Mexico City. We really like the city. On weekends, my family and I go to the park. We also like to eat at restaurants.

I study English at the university. I want to travel to the United States in the future.`,
      questions: [
        { question: "How old is Carlos?", options: ["16", "20", "22", "25"], answer: "22" },
        { question: "What does Carlos's father do?", options: ["Teacher", "Doctor", "Engineer", "Chef"], answer: "Doctor" },
        { question: "Where does Carlos's family live?", options: ["Spain", "Argentina", "Mexico City", "Madrid"], answer: "Mexico City" },
        { question: "What does Carlos study?", options: ["Spanish", "French", "English", "History"], answer: "English" },
      ],
      vocabulary: [
        { word: "unida", meaning: "close-knit" },
        { word: "médico", meaning: "doctor" },
        { word: "profesora", meaning: "teacher (f)" },
        { word: "estudiante", meaning: "student" },
        { word: "universidad", meaning: "university" }
      ]
    },
    {
      id: "r2",
      level: "beginner",
      title: "A Day in Madrid",
      spanish: `María se despierta a las siete de la mañana. Primero, ella toma un café y come una tostada. Después, se ducha y se viste.

A las ocho y media, María sale de su apartamento. Ella trabaja en una oficina en el centro de Madrid. Va al trabajo en metro. El viaje dura veinte minutos.

En la oficina, María trabaja con su computadora. A las dos de la tarde, ella come con sus compañeros de trabajo. Les gusta ir a un restaurante cerca de la oficina.

Por la tarde, María regresa a casa a las seis. Luego, ella va al gimnasio tres veces a la semana. Por la noche, cena con su familia y ve la televisión. María se acuesta a las once.`,
      english: `María wakes up at seven in the morning. First, she has a coffee and eats toast. Then she showers and gets dressed.

At eight thirty, María leaves her apartment. She works in an office in the center of Madrid. She goes to work by metro. The trip takes twenty minutes.

At the office, María works on her computer. At two in the afternoon, she eats with her work colleagues. They like to go to a restaurant near the office.

In the afternoon, María returns home at six. Then she goes to the gym three times a week. In the evening, she has dinner with her family and watches television. María goes to bed at eleven.`,
      questions: [
        { question: "What time does María wake up?", options: ["6:00 AM", "7:00 AM", "7:30 AM", "8:00 AM"], answer: "7:00 AM" },
        { question: "How does María get to work?", options: ["By car", "By bus", "By metro", "By bike"], answer: "By metro" },
        { question: "How long is her commute?", options: ["10 minutes", "20 minutes", "30 minutes", "45 minutes"], answer: "20 minutes" },
        { question: "How often does María go to the gym?", options: ["Once a week", "Twice a week", "Three times a week", "Every day"], answer: "Three times a week" },
      ],
      vocabulary: [
        { word: "se despierta", meaning: "wakes up" },
        { word: "tostada", meaning: "toast" },
        { word: "se ducha", meaning: "showers" },
        { word: "compañeros", meaning: "colleagues" },
        { word: "se acuesta", meaning: "goes to bed" }
      ]
    },
    {
      id: "r3",
      level: "intermediate",
      title: "Climate Change in Latin America",
      spanish: `América Latina es una de las regiones más afectadas por el cambio climático, a pesar de que contribuye relativamente poco a las emisiones globales de gases de efecto invernadero.

Los países andinos, como Perú y Bolivia, están viendo cómo sus glaciares desaparecen a un ritmo alarmante. Esto amenaza el suministro de agua para millones de personas que dependen de esas fuentes.

En la Amazonia, la deforestación continua representa una amenaza doble: no solo destruye la biodiversidad, sino que también libera enormes cantidades de carbono a la atmósfera.

Sin embargo, la región también está respondiendo con iniciativas innovadoras. Costa Rica ha logrado reforestar gran parte de su territorio y obtiene casi el ciento por ciento de su electricidad de fuentes renovables.

Los expertos coinciden en que se necesita una acción urgente tanto a nivel local como internacional para proteger estos ecosistemas vitales para el planeta.`,
      english: `Latin America is one of the regions most affected by climate change, despite contributing relatively little to global greenhouse gas emissions.

Andean countries, such as Peru and Bolivia, are seeing their glaciers disappear at an alarming rate. This threatens the water supply for millions of people who depend on those sources.

In the Amazon, ongoing deforestation represents a double threat: it not only destroys biodiversity, but also releases enormous amounts of carbon into the atmosphere.

However, the region is also responding with innovative initiatives. Costa Rica has managed to reforest much of its territory and obtains almost one hundred percent of its electricity from renewable sources.

Experts agree that urgent action is needed at both the local and international level to protect these vital ecosystems for the planet.`,
      questions: [
        { question: "What is happening to glaciers in Andean countries?", options: ["They are growing", "They are disappearing", "They are stable", "They are being protected"], answer: "They are disappearing" },
        { question: "What is the 'double threat' of Amazonian deforestation?", options: ["Fires and floods", "Destroys biodiversity and releases carbon", "Droughts and hurricanes", "Species loss and water shortage"], answer: "Destroys biodiversity and releases carbon" },
        { question: "What percentage of electricity does Costa Rica get from renewables?", options: ["50%", "75%", "90%", "Nearly 100%"], answer: "Nearly 100%" },
        { question: "Despite being heavily affected, what is true about Latin America's emissions?", options: ["Highest globally", "Rising fast", "Contribute relatively little", "Decreased recently"], answer: "Contribute relatively little" },
      ],
      vocabulary: [
        { word: "a pesar de", meaning: "despite" },
        { word: "a un ritmo alarmante", meaning: "at an alarming rate" },
        { word: "suministro", meaning: "supply" },
        { word: "deforestación", meaning: "deforestation" },
        { word: "fuentes renovables", meaning: "renewable sources" }
      ]
    },
    {
      id: "r4",
      level: "advanced",
      title: "The Legacy of Magical Realism",
      spanish: `El realismo mágico, corriente literaria que funde la realidad cotidiana con elementos mágicos o sobrenaturales presentados con total naturalidad, surgió en América Latina durante el siglo XX y transformó para siempre el panorama de la literatura mundial.

Gabriel García Márquez, cuya obra cumbre "Cien años de soledad" (1967) se erigió en el canon universal del realismo mágico, articuló en aquellas páginas una visión de lo latinoamericano que trascendía lo meramente regional para convertirse en un espejo de la condición humana.

Lo que distingue al realismo mágico de la fantasía pura es precisamente la ausencia de asombro: los personajes aceptan los fenómenos extraordinarios como parte inherente del tejido de lo real. Este tratamiento narrativo cuestiona de raíz la dicotomía entre lo racional y lo irracional.

El legado de esta corriente pervive hoy en autores de todo el mundo que, lejos de imitarla, han aprendido de ella que la realidad admite múltiples capas de significación.`,
      english: `Magical realism, a literary movement that merges everyday reality with magical or supernatural elements presented entirely naturally, emerged in Latin America during the 20th century and forever transformed the landscape of world literature.

Gabriel García Márquez, whose magnum opus "One Hundred Years of Solitude" (1967) became enshrined in the universal canon of magical realism, articulated in those pages a vision of the Latin American experience that transcended the merely regional to become a mirror of the human condition.

What distinguishes magical realism from pure fantasy is precisely the absence of astonishment: characters accept extraordinary phenomena as an inherent part of the fabric of reality. This narrative treatment fundamentally challenges the dichotomy between the rational and the irrational.

The legacy of this movement lives on today in authors around the world who, far from imitating it, have learned from it that reality admits multiple layers of meaning.`,
      questions: [
        { question: "What is the key feature of magical realism?", options: ["Characters are surprised by magic", "Magic is treated as normal", "Stories are in fantasy worlds", "Magic has rational explanations"], answer: "Magic is treated as normal" },
        { question: "When was 'One Hundred Years of Solitude' published?", options: ["1957", "1967", "1977", "1987"], answer: "1967" },
        { question: "What does magical realism challenge?", options: ["Literary conventions", "Political systems", "The rational/irrational dichotomy", "Traditional storytelling"], answer: "The rational/irrational dichotomy" },
        { question: "What have modern authors learned from magical realism?", options: ["How to write fantasy", "That reality has multiple layers of meaning", "How to imitate García Márquez", "That Latin America is special"], answer: "That reality has multiple layers of meaning" },
      ],
      vocabulary: [
        { word: "corriente literaria", meaning: "literary movement" },
        { word: "obra cumbre", meaning: "magnum opus / masterpiece" },
        { word: "se erigió en", meaning: "became enshrined in" },
        { word: "tejido", meaning: "fabric / weave" },
        { word: "pervive", meaning: "lives on / survives" }
      ]
    }
  ],

  speakingExercises: {
    beginner: [
      { english: "Hello, how are you?", spanish: "Hola, ¿cómo estás?", keywords: ["hola", "como", "estas"] },
      { english: "My name is...", spanish: "Me llamo...", keywords: ["llamo"] },
      { english: "Good morning!", spanish: "¡Buenos días!", keywords: ["buenos", "dias"] },
      { english: "Thank you very much", spanish: "Muchas gracias", keywords: ["muchas", "gracias"] },
      { english: "Where is the bathroom?", spanish: "¿Dónde está el baño?", keywords: ["donde", "bano", "bano"] },
      { english: "I would like water, please", spanish: "Quiero agua, por favor", keywords: ["quiero", "agua", "favor"] },
      { english: "How much does it cost?", spanish: "¿Cuánto cuesta?", keywords: ["cuanto", "cuesta"] },
      { english: "I don't understand", spanish: "No entiendo", keywords: ["no", "entiendo"] },
      { english: "Can you repeat that, please?", spanish: "¿Puede repetir, por favor?", keywords: ["repetir"] },
      { english: "Goodbye!", spanish: "¡Adiós!", keywords: ["adios"] },
    ],
    intermediate: [
      { english: "I have been living here for two years", spanish: "Llevo dos años viviendo aquí", keywords: ["llevo", "viviendo", "aqui"] },
      { english: "I would like to make a reservation", spanish: "Quisiera hacer una reserva", keywords: ["quisiera", "reserva"] },
      { english: "Could you speak more slowly, please?", spanish: "¿Podría hablar más despacio, por favor?", keywords: ["podria", "hablar", "despacio"] },
      { english: "I am looking for the train station", spanish: "Estoy buscando la estación de tren", keywords: ["buscando", "estacion", "tren"] },
      { english: "What do you recommend from the menu?", spanish: "¿Qué me recomienda del menú?", keywords: ["recomienda", "menu"] },
      { english: "I think that is a great idea", spanish: "Creo que esa es una gran idea", keywords: ["creo", "gran", "idea"] },
      { english: "I have forgotten my passport", spanish: "He olvidado mi pasaporte", keywords: ["olvidado", "pasaporte"] },
      { english: "It depends on the circumstances", spanish: "Depende de las circunstancias", keywords: ["depende", "circunstancias"] },
    ],
    advanced: [
      { english: "In my opinion, we should consider all options before deciding", spanish: "En mi opinión, deberíamos considerar todas las opciones antes de decidir", keywords: ["opinion", "considerar", "opciones", "decidir"] },
      { english: "Although it seems complicated, I think we can find a solution", spanish: "Aunque parece complicado, creo que podemos encontrar una solución", keywords: ["aunque", "complicado", "solucion"] },
      { english: "I would appreciate it if you could send me the information soon", spanish: "Le agradecería que me enviara la información lo antes posible", keywords: ["agradeceria", "enviara", "informacion"] },
      { english: "It is essential that we address this issue immediately", spanish: "Es imprescindible que abordemos este problema de inmediato", keywords: ["imprescindible", "abordemos", "inmediato"] },
    ]
  },

  // ============================================================
  //  SITUATIONS — scenario-based listening dialogues
  // ============================================================
  situations: [
    {
      id: "restaurant",
      title: "At the Restaurant",
      icon: "🍽️",
      description: "Order food, ask for the bill",
      level: "beginner",
      dialogue: [
        { role: "staff",    name: "Waiter",    spanish: "Buenas tardes. ¿Tiene reserva?",                                                english: "Good afternoon. Do you have a reservation?" },
        { role: "customer", name: "Customer",  spanish: "Sí, a nombre de Johnson, para dos personas.",                                   english: "Yes, under Johnson, for two people." },
        { role: "staff",    name: "Waiter",    spanish: "Perfecto. Por aquí, por favor. ¿Le puedo traer algo de beber?",                 english: "Perfect. This way, please. Can I bring you something to drink?" },
        { role: "customer", name: "Customer",  spanish: "Una botella de agua y dos copas de vino tinto, por favor.",                     english: "A bottle of water and two glasses of red wine, please." },
        { role: "staff",    name: "Waiter",    spanish: "Enseguida. ¿Están listos para pedir?",                                          english: "Right away. Are you ready to order?" },
        { role: "customer", name: "Customer",  spanish: "Sí. Yo voy a tomar el chuletón con patatas fritas. Y ella, la ensalada mixta.", english: "Yes. I'll have the ribeye with fries. And she'll have the mixed salad." },
        { role: "staff",    name: "Waiter",    spanish: "¡Muy bien! ¿Quieren pedir algún postre después?",                              english: "Very good! Would you like any dessert afterwards?" },
        { role: "customer", name: "Customer",  spanish: "De momento no, gracias. La cuenta, por favor, cuando pueda.",                   english: "Not for now, thank you. The bill, please, when you can." },
        { role: "staff",    name: "Waiter",    spanish: "En seguida se la traigo. ¡Que aproveche!",                                      english: "I'll bring it right away. Enjoy your meal!" },
      ],
      vocabulary: [
        { word: "reserva",       meaning: "reservation" },
        { word: "pedir",         meaning: "to order" },
        { word: "la cuenta",     meaning: "the bill" },
        { word: "postre",        meaning: "dessert" },
        { word: "¡que aproveche!", meaning: "enjoy your meal!" },
      ],
      questions: [
        { question: "How many people is the reservation for?",       options: ["1", "2", "3", "4"],                                             answer: "2" },
        { question: "What does the customer order to drink?",        options: ["Beer and water", "Water and red wine", "Two coffees", "Juice"], answer: "Water and red wine" },
        { question: "What does the first customer order to eat?",    options: ["Salad", "Pasta", "Ribeye with fries", "Fish"],                  answer: "Ribeye with fries" },
        { question: "What does the customer say about dessert?",     options: ["Orders dessert", "Not for now", "Asks for the menu", "Nothing"], answer: "Not for now" },
      ]
    },
    {
      id: "supermarket",
      title: "At the Supermarket",
      icon: "🛒",
      description: "Find products and pay at the checkout",
      level: "beginner",
      dialogue: [
        { role: "customer", name: "Customer", spanish: "Perdone, ¿sabe dónde están los productos lácteos?",                       english: "Excuse me, do you know where the dairy products are?" },
        { role: "staff",    name: "Staff",    spanish: "Sí, claro. Están en el pasillo tres, al fondo a la derecha.",             english: "Yes, of course. They're in aisle three, at the back on the right." },
        { role: "customer", name: "Customer", spanish: "Muchas gracias. ¿Y el pan también está por allí?",                        english: "Thank you very much. Is the bread also over there?" },
        { role: "staff",    name: "Staff",    spanish: "No, el pan está en el pasillo uno, nada más entrar.",                     english: "No, the bread is in aisle one, right when you come in." },
        { role: "customer", name: "Customer", spanish: "Perfecto. Oiga, ¿tienen leche desnatada?",                                english: "Perfect. Excuse me, do you have skimmed milk?" },
        { role: "staff",    name: "Staff",    spanish: "Sí, tenemos varias marcas. La más barata está en la estantería de abajo.", english: "Yes, several brands. The cheapest is on the bottom shelf." },
        { role: "cashier",  name: "Cashier",  spanish: "¿Tiene tarjeta de fidelidad?",                                            english: "Do you have a loyalty card?" },
        { role: "customer", name: "Customer", spanish: "No, lo siento. ¿Puedo pagar con tarjeta de crédito?",                    english: "No, sorry. Can I pay by credit card?" },
        { role: "cashier",  name: "Cashier",  spanish: "Por supuesto. Son diecisiete euros con cincuenta.",                       english: "Of course. That's seventeen euros fifty." },
      ],
      vocabulary: [
        { word: "pasillo",              meaning: "aisle" },
        { word: "lácteos",              meaning: "dairy products" },
        { word: "estantería",           meaning: "shelf" },
        { word: "desnatada",            meaning: "skimmed (milk)" },
        { word: "tarjeta de fidelidad", meaning: "loyalty card" },
      ],
      questions: [
        { question: "Where are the dairy products?",    options: ["Aisle 1", "Aisle 2", "Aisle 3", "Aisle 4"], answer: "Aisle 3" },
        { question: "Where is the bread?",              options: ["Back of store", "Aisle 1", "Aisle 3", "Near checkout"], answer: "Aisle 1" },
        { question: "Does the customer have a loyalty card?", options: ["Yes", "No", "Not mentioned", "Forgot it"], answer: "No" },
        { question: "How does the customer pay?",       options: ["Cash", "Loyalty points", "Credit card", "Apple Pay"], answer: "Credit card" },
      ]
    },
    {
      id: "hotel",
      title: "Checking into a Hotel",
      icon: "🏨",
      description: "Hotel check-in, rooms and amenities",
      level: "beginner",
      dialogue: [
        { role: "staff",    name: "Receptionist", spanish: "Buenas tardes, bienvenido al Hotel Plaza. ¿En qué le puedo ayudar?",           english: "Good afternoon, welcome to Hotel Plaza. How can I help you?" },
        { role: "customer", name: "Guest",        spanish: "Buenas tardes. Tengo una reserva a nombre de Williams.",                        english: "Good afternoon. I have a reservation under Williams." },
        { role: "staff",    name: "Receptionist", spanish: "Un momento. Sí, una habitación doble para tres noches.",                        english: "One moment. Yes, a double room for three nights." },
        { role: "customer", name: "Guest",        spanish: "Correcto. ¿Está incluido el desayuno?",                                         english: "That's right. Is breakfast included?" },
        { role: "staff",    name: "Receptionist", spanish: "Sí, el desayuno buffet está incluido de siete a diez de la mañana.",            english: "Yes, buffet breakfast is included from seven to ten in the morning." },
        { role: "customer", name: "Guest",        spanish: "Perfecto. ¿Hay wifi en la habitación?",                                         english: "Perfect. Is there Wi-Fi in the room?" },
        { role: "staff",    name: "Receptionist", spanish: "Sí, gratuito. La contraseña está en la tarjeta. Es la habitación 304, tercer piso.", english: "Yes, it's free. The password is on the card. It's room 304, third floor." },
        { role: "customer", name: "Guest",        spanish: "Gracias. ¿A qué hora es el check-out?",                                         english: "Thank you. What time is check-out?" },
        { role: "staff",    name: "Receptionist", spanish: "Hasta las doce del mediodía. ¡Que disfrute su estancia!",                       english: "Until noon. Enjoy your stay!" },
      ],
      vocabulary: [
        { word: "habitación doble",       meaning: "double room" },
        { word: "desayuno buffet",        meaning: "buffet breakfast" },
        { word: "contraseña",             meaning: "password" },
        { word: "tarjeta de la habitación", meaning: "room key card" },
        { word: "estancia",               meaning: "stay" },
      ],
      questions: [
        { question: "How many nights is the reservation?",  options: ["1", "2", "3", "4"],                           answer: "3" },
        { question: "What time does breakfast end?",        options: ["9:00 AM", "9:30 AM", "10:00 AM", "11:00 AM"], answer: "10:00 AM" },
        { question: "What room number is the guest in?",    options: ["203", "304", "403", "340"],                   answer: "304" },
        { question: "What time is check-out?",              options: ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"], answer: "12:00 PM" },
      ]
    },
    {
      id: "directions",
      title: "Asking for Directions",
      icon: "🗺️",
      description: "Finding your way around the city",
      level: "beginner",
      dialogue: [
        { role: "customer", name: "Tourist", spanish: "Perdone, ¿sabe cómo llegar a la estación de metro más cercana?",            english: "Excuse me, do you know how to get to the nearest metro station?" },
        { role: "staff",    name: "Local",   spanish: "Sí, claro. Siga todo recto por esta calle unos doscientos metros.",         english: "Yes, of course. Go straight along this street for about two hundred meters." },
        { role: "customer", name: "Tourist", spanish: "¿Y después?",                                                               english: "And then?" },
        { role: "staff",    name: "Local",   spanish: "Gire a la izquierda en el semáforo. La estación está enfrente del banco, no tiene pérdida.", english: "Turn left at the traffic light. The station is opposite the bank, you can't miss it." },
        { role: "customer", name: "Tourist", spanish: "¿Está lejos? ¿Cuánto tiempo se tarda a pie?",                              english: "Is it far? How long does it take on foot?" },
        { role: "staff",    name: "Local",   spanish: "No, está muy cerca. Unos cinco minutos andando.",                           english: "No, it's very close. About five minutes walking." },
        { role: "customer", name: "Tourist", spanish: "Muchas gracias. ¿Y hay algún supermercado por aquí?",                      english: "Thank you very much. Is there a supermarket around here?" },
        { role: "staff",    name: "Local",   spanish: "Sí, hay uno a mano derecha, justo antes de llegar a la estación.",         english: "Yes, there's one on the right, just before you reach the station." },
      ],
      vocabulary: [
        { word: "siga todo recto",    meaning: "go straight ahead" },
        { word: "gire a la izquierda", meaning: "turn left" },
        { word: "semáforo",           meaning: "traffic light" },
        { word: "enfrente de",        meaning: "opposite / in front of" },
        { word: "a mano derecha",     meaning: "on the right" },
      ],
      questions: [
        { question: "How far before turning?",              options: ["100 m", "200 m", "300 m", "500 m"],            answer: "200 m" },
        { question: "Which direction at the traffic light?", options: ["Right", "Left", "U-turn", "Straight"],       answer: "Left" },
        { question: "How long is the walk?",                options: ["2 min", "5 min", "10 min", "15 min"],          answer: "5 min" },
        { question: "Where is the supermarket?",            options: ["Past the station", "On the left", "On the right before the station", "Behind the bank"], answer: "On the right before the station" },
      ]
    },
    {
      id: "doctor",
      title: "At the Doctor's",
      icon: "🏥",
      description: "Describe symptoms and get a prescription",
      level: "intermediate",
      dialogue: [
        { role: "staff",    name: "Doctor",  spanish: "Buenos días. ¿Qué le ocurre?",                                               english: "Good morning. What seems to be the problem?" },
        { role: "customer", name: "Patient", spanish: "Llevo tres días con mucha fiebre y dolor de garganta.",                      english: "I've had a high fever and sore throat for three days." },
        { role: "staff",    name: "Doctor",  spanish: "¿Tiene también tos o dificultad para respirar?",                             english: "Do you also have a cough or difficulty breathing?" },
        { role: "customer", name: "Patient", spanish: "Sí, tengo tos seca y me duele mucho la cabeza.",                             english: "Yes, I have a dry cough and my head hurts a lot." },
        { role: "staff",    name: "Doctor",  spanish: "Voy a examinarle. Abra la boca, por favor. Tiene la garganta muy inflamada. ¿Es alérgico a algún medicamento?", english: "I'm going to examine you. Open your mouth, please. Your throat is very inflamed. Are you allergic to any medication?" },
        { role: "customer", name: "Patient", spanish: "No, no tengo ninguna alergia conocida.",                                     english: "No, I have no known allergies." },
        { role: "staff",    name: "Doctor",  spanish: "Le voy a recetar un antibiótico y un antiinflamatorio. Tome el antibiótico cada ocho horas durante siete días.", english: "I'll prescribe an antibiotic and an anti-inflammatory. Take the antibiotic every eight hours for seven days." },
        { role: "customer", name: "Patient", spanish: "¿Necesito guardar cama?",                                                    english: "Do I need to rest in bed?" },
        { role: "staff",    name: "Doctor",  spanish: "Le recomiendo descansar dos días y beber mucho líquido.",                    english: "I recommend resting for two days and drinking plenty of fluids." },
      ],
      vocabulary: [
        { word: "fiebre",          meaning: "fever" },
        { word: "dolor de garganta", meaning: "sore throat" },
        { word: "tos seca",        meaning: "dry cough" },
        { word: "inflamada",       meaning: "inflamed" },
        { word: "recetar",         meaning: "to prescribe" },
      ],
      questions: [
        { question: "How long has the patient had symptoms?",        options: ["1 day", "2 days", "3 days", "1 week"],       answer: "3 days" },
        { question: "What type of cough?",                           options: ["Wet", "Dry", "Chronic", "None"],             answer: "Dry" },
        { question: "How often to take the antibiotic?",             options: ["Every 4h", "Every 6h", "Every 8h", "Once a day"], answer: "Every 8h" },
        { question: "How many days should the patient rest?",        options: ["1", "2", "3", "7"],                          answer: "2" },
      ]
    },
    {
      id: "phone",
      title: "Making a Phone Call",
      icon: "📞",
      description: "Book appointments over the phone",
      level: "intermediate",
      dialogue: [
        { role: "staff",    name: "Receptionist", spanish: "Clínica Dental Sonrisa, buenos días. ¿En qué le puedo atender?",           english: "Sonrisa Dental Clinic, good morning. How can I help you?" },
        { role: "customer", name: "Caller",       spanish: "Buenos días. Quisiera pedir cita con el doctor Martínez, por favor.",       english: "Good morning. I'd like to make an appointment with Dr. Martínez, please." },
        { role: "staff",    name: "Receptionist", spanish: "¿Es la primera vez que viene a nuestra clínica?",                          english: "Is this your first time at our clinic?" },
        { role: "customer", name: "Caller",       spanish: "No, ya soy paciente. Me llamo Thomas Harris.",                              english: "No, I'm already a patient. My name is Thomas Harris." },
        { role: "staff",    name: "Receptionist", spanish: "Perfecto, señor Harris. ¿Para qué fecha le viene bien?",                   english: "Perfect, Mr. Harris. What date works for you?" },
        { role: "customer", name: "Caller",       spanish: "Preferiría la semana que viene, si es posible por las tardes.",             english: "I'd prefer next week, if possible in the afternoons." },
        { role: "staff",    name: "Receptionist", spanish: "Tengo el jueves a las cinco o el viernes a las cuatro y media. ¿Cuál le va mejor?", english: "I have Thursday at five or Friday at four thirty. Which works better?" },
        { role: "customer", name: "Caller",       spanish: "El jueves a las cinco me va perfecto.",                                    english: "Thursday at five is perfect for me." },
        { role: "staff",    name: "Receptionist", spanish: "Estupendo. Cita confirmada el jueves a las diecisiete horas. ¡Hasta entonces!", english: "Excellent. Appointment confirmed Thursday at 5 PM. See you then!" },
      ],
      vocabulary: [
        { word: "pedir cita",         meaning: "to make an appointment" },
        { word: "la primera vez",     meaning: "the first time" },
        { word: "la semana que viene", meaning: "next week" },
        { word: "me va bien",         meaning: "works for me" },
        { word: "confirmada",         meaning: "confirmed" },
      ],
      questions: [
        { question: "Who does the caller want to see?",   options: ["Dr. García", "Dr. Martínez", "Dr. Harris", "Dr. Smith"], answer: "Dr. Martínez" },
        { question: "Is this the caller's first visit?",  options: ["Yes", "No", "Not mentioned", "It's unclear"],           answer: "No" },
        { question: "What appointment does the caller choose?", options: ["Thu 4:30", "Thu 5:00", "Fri 4:30", "Fri 5:00"],   answer: "Thu 5:00" },
        { question: "What type of clinic is this?",       options: ["General hospital", "Dental clinic", "Eye clinic", "Pharmacy"], answer: "Dental clinic" },
      ]
    },
    {
      id: "airport",
      title: "At the Airport",
      icon: "✈️",
      description: "Check-in, boarding gates and security",
      level: "intermediate",
      dialogue: [
        { role: "staff",    name: "Check-in",   spanish: "Buenas tardes. Su pasaporte y su tarjeta de embarque, por favor.",        english: "Good afternoon. Your passport and boarding pass, please." },
        { role: "customer", name: "Passenger",  spanish: "Aquí tiene. ¿Tengo que dejar la maleta aquí?",                           english: "Here you go. Do I have to leave my suitcase here?" },
        { role: "staff",    name: "Check-in",   spanish: "Sí. ¿Lleva algo de valor en la maleta facturada?",                       english: "Yes. Do you have any valuables in your checked luggage?" },
        { role: "customer", name: "Passenger",  spanish: "No, solo ropa y artículos de aseo. ¿Cuánto puede pesar?",                english: "No, just clothes and toiletries. How much can it weigh?" },
        { role: "staff",    name: "Check-in",   spanish: "Hasta veintitrés kilos. La suya pesa veinte con tres, así que está bien.", english: "Up to twenty-three kilos. Yours weighs twenty point three, so it's fine." },
        { role: "customer", name: "Passenger",  spanish: "¡Perfecto! ¿A qué puerta tengo que ir?",                                english: "Perfect! Which gate do I go to?" },
        { role: "staff",    name: "Check-in",   spanish: "La puerta B12. El embarque empieza a las dieciséis treinta.",            english: "Gate B12. Boarding starts at 16:30." },
        { role: "customer", name: "Passenger",  spanish: "¿Tengo que pasar por el control de seguridad?",                         english: "Do I have to go through security?" },
        { role: "staff",    name: "Check-in",   spanish: "Sí, está a la derecha, después de la zona de tiendas. ¡Buen viaje!",    english: "Yes, it's on the right, after the shopping area. Have a good trip!" },
      ],
      vocabulary: [
        { word: "tarjeta de embarque",    meaning: "boarding pass" },
        { word: "maleta facturada",       meaning: "checked luggage" },
        { word: "artículos de aseo",      meaning: "toiletries" },
        { word: "puerta de embarque",     meaning: "boarding gate" },
        { word: "control de seguridad",   meaning: "security check" },
      ],
      questions: [
        { question: "Max suitcase weight?",             options: ["20 kg", "21 kg", "23 kg", "25 kg"],                answer: "23 kg" },
        { question: "How much does the suitcase weigh?", options: ["20.0 kg", "20.3 kg", "22.5 kg", "23.0 kg"],      answer: "20.3 kg" },
        { question: "What is the boarding gate?",       options: ["A12", "B12", "B21", "C12"],                       answer: "B12" },
        { question: "When does boarding start?",        options: ["4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM"],       answer: "4:30 PM" },
      ]
    },
  ],

  writingPrompts: {
    beginner: [
      { prompt: "Introduce yourself. Write your name, age, and where you are from.", hint: "Use: Me llamo..., Tengo ... años., Soy de..." },
      { prompt: "Describe your family. Who are they and what do they do?", hint: "Use: Mi padre/madre se llama..., Él/Ella es..." },
      { prompt: "Describe your morning routine.", hint: "Use: Me despierto a las..., Luego..., Después..." },
      { prompt: "Write about 3 foods you like and 1 you dislike.", hint: "Use: Me gusta(n)..., No me gusta(n)..." },
      { prompt: "Describe where you live.", hint: "Use: Vivo en..., Mi casa tiene..., Cerca de mi casa hay..." },
    ],
    intermediate: [
      { prompt: "Describe your ideal vacation and explain why you would choose that destination.", hint: "Use: Me gustaría visitar..., porque..., Además..." },
      { prompt: "Write about a hobby you enjoy and how long you have been doing it.", hint: "Use: Me encanta..., Llevo ... años..., He aprendido..." },
      { prompt: "Describe a memorable meal. Where was it? What did you eat?", hint: "Use: El año pasado..., Pedí..., Estaba delicioso..." },
      { prompt: "Describe your job or studies. What do you do and what do you enjoy?", hint: "Use: Trabajo como..., Estudio..., Me gusta porque..." },
      { prompt: "Describe a challenge you faced recently and how you solved it.", hint: "Use: La semana pasada..., Tuve un problema con..., Lo resolví..." },
    ],
    advanced: [
      { prompt: "Discuss the advantages and disadvantages of social media. Give your opinion.", hint: "Use: Por un lado..., Sin embargo..., En mi opinión..." },
      { prompt: "Write a formal email to a colleague proposing a meeting to discuss a project.", hint: "Use: Estimado/a..., Me dirijo a usted para..., Le agradecería que..." },
      { prompt: "Describe a current social issue and propose a solution.", hint: "Use: En la actualidad..., A mi modo de ver..., Sería necesario..." },
      { prompt: "Should remote work become the standard in all industries? Write a short opinion piece.", hint: "Use: El teletrabajo..., Por un lado..., No obstante..., En conclusión..." },
      { prompt: "Reflect on a book, film, or artwork that has influenced you and explain why.", hint: "Use: La obra/novela/película..., Me ha influido porque..., A través de..." },
    ]
  }
};
