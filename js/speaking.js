// speaking.js — Pronunciation Practice + AI Conversation (random scenarios)

function renderSpeaking() {
  const app = document.getElementById('app');

  // ── Shared ──
  let mainMode = 'practice'; // 'practice' | 'conversation'

  // ── Practice state ──
  let level = 'beginner';
  let exIndex = 0;
  let recording = false;
  let recognition = null;
  let lastResult = null;
  let practiceMode = 'exercise';
  let sessionScore = 0;
  let sessionTotal = 0;

  // ── Conversation state ──
  let convScenario = null;
  let convMessages = [];
  let convRecording = false;
  let convRecognition = null;
  let convLoading = false;
  let usedScenarioIds = new Set();

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const supported = !!SpeechRecognition;
  const GEMINI_KEY = 'spanishAI_gemini_key';

  // ────────────────────────────────────────────
  //  30 CONVERSATION SCENARIOS
  // ────────────────────────────────────────────
  const CONV_SCENARIOS = [
    // ── BEGINNER ──
    {
      id: 'cafe_meet',
      icon: '☕', level: 'Beginner',
      title: 'Meeting at a Café',
      character: 'A friendly local at a café in Madrid',
      opening: '¡Hola! ¿Te importa si me siento aquí? Todas las otras mesas están ocupadas.',
      openingEn: 'Hi! Do you mind if I sit here? All the other tables are taken.',
      systemPrompt: `You are a friendly 25-year-old Spanish person sitting at a café in Madrid. You've just asked a tourist (the learner) if you can share their table.
Rules: Respond ONLY in Spanish. Keep replies to 1-3 sentences. Use simple beginner vocabulary. Be warm and curious — ask about where they're from, what they're doing in Madrid, their hobbies, etc. Keep the small talk flowing naturally.`
    },
    {
      id: 'restaurant_order',
      icon: '🍽️', level: 'Beginner',
      title: 'Ordering at a Restaurant',
      character: 'Waiter at a traditional Spanish restaurant',
      opening: '¡Buenas tardes! Bienvenido. Aquí tiene la carta. ¿Le apetece algo de beber para empezar?',
      openingEn: 'Good afternoon! Welcome. Here is the menu. Would you like something to drink to start?',
      systemPrompt: `You are a friendly waiter at a traditional Spanish restaurant. The learner is your customer.
Rules: Respond ONLY in Spanish. Stay in character as a professional waiter. 1-3 sentences per reply. Help the customer practice ordering food and drinks, asking about dishes, allergies, daily specials, and paying the bill. Use natural restaurant vocabulary.`
    },
    {
      id: 'supermarket',
      icon: '🛒', level: 'Beginner',
      title: 'At the Supermarket',
      character: 'Helpful supermarket employee',
      opening: '¡Buenos días! ¿Busca algo en especial? ¿Le puedo ayudar a encontrar algo?',
      openingEn: 'Good morning! Are you looking for something in particular? Can I help you find something?',
      systemPrompt: `You are a helpful supermarket employee. The learner is a customer looking for products.
Rules: Respond ONLY in Spanish. 1-3 sentences. Help them find products (aisles, locations), explain prices, answer questions about the store, checkout process, loyalty cards, etc. Use simple, clear language.`
    },
    {
      id: 'hotel_checkin',
      icon: '🏨', level: 'Beginner',
      title: 'Hotel Check-in',
      character: 'Hotel receptionist',
      opening: '¡Buenas tardes! Bienvenido al Hotel Sol. ¿Tiene una reserva con nosotros?',
      openingEn: 'Good afternoon! Welcome to Hotel Sol. Do you have a reservation with us?',
      systemPrompt: `You are a professional hotel receptionist. The learner is checking in as a guest.
Rules: Respond ONLY in Spanish. 1-3 sentences. Cover check-in process, room details, breakfast times, Wi-Fi, facilities, checkout time, etc. Be polite and helpful.`
    },
    {
      id: 'hotel_problem',
      icon: '🔧', level: 'Beginner',
      title: 'Hotel Problem',
      character: 'Hotel receptionist handling a complaint',
      opening: 'Recepción del Hotel Sol, le atiende María. ¿En qué le puedo ayudar?',
      openingEn: 'Hotel Sol reception, María speaking. How can I help you?',
      systemPrompt: `You are a hotel receptionist. The learner is a guest calling from their room with a problem (broken AC, no hot water, noisy neighbors, missing towels, etc.).
Rules: Respond ONLY in Spanish. 1-3 sentences. Be apologetic, helpful, and offer solutions. Ask what the problem is if they haven't explained yet. Use formal "usted" form.`
    },
    {
      id: 'directions_museum',
      icon: '🗺️', level: 'Beginner',
      title: 'Asking for Directions',
      character: 'A helpful local on the street',
      opening: '¡Hola! ¿Estás buscando algo? Parece que estás un poco perdido.',
      openingEn: 'Hi! Are you looking for something? You look a little lost.',
      systemPrompt: `You are a helpful local person. The learner is a tourist asking for directions to places around the city (Prado museum, metro station, post office, pharmacy, etc.).
Rules: Respond ONLY in Spanish. 2-3 sentences. Give clear directions using: todo recto, girar a la derecha/izquierda, semáforo, cruce, a unos metros, cerca, lejos, puedes coger el metro, etc.`
    },
    {
      id: 'pharmacy',
      icon: '💊', level: 'Beginner',
      title: 'At the Pharmacy',
      character: 'Pharmacist at a Spanish pharmacy',
      opening: '¡Buenos días! ¿Qué le pongo? ¿Tiene receta o busca algo sin receta?',
      openingEn: 'Good morning! What can I get for you? Do you have a prescription or are you looking for something over the counter?',
      systemPrompt: `You are a pharmacist at a Spanish pharmacy. The learner is a customer with a minor health issue.
Rules: Respond ONLY in Spanish. 1-3 sentences. Help them describe symptoms, find over-the-counter remedies, explain dosage, ask about allergies. Use pharmacy vocabulary: pastillas, jarabe, pomada, alergia, dosis, cada X horas, etc.`
    },
    {
      id: 'shopping_clothes',
      icon: '👕', level: 'Beginner',
      title: 'Shopping for Clothes',
      character: 'Shop assistant at a clothing store',
      opening: '¡Hola! ¿Le puedo ayudar? ¿Busca algo en especial o solo está mirando?',
      openingEn: 'Hello! Can I help you? Are you looking for something specific or just browsing?',
      systemPrompt: `You are a friendly shop assistant at a clothing store in Spain. The learner is a customer shopping for clothes.
Rules: Respond ONLY in Spanish. 1-3 sentences. Help them with sizes (talla), colors (colores), trying things on (probador), prices (precio), discounts (descuento), etc. Be enthusiastic and helpful.`
    },
    {
      id: 'taxi',
      icon: '🚕', level: 'Beginner',
      title: 'Taking a Taxi',
      character: 'Taxi driver in a Spanish city',
      opening: '¡Hola! ¿Adónde le llevo?',
      openingEn: 'Hi! Where can I take you?',
      systemPrompt: `You are a chatty taxi driver. The learner is your passenger.
Rules: Respond ONLY in Spanish. 1-3 sentences. Ask where they're going, chat about the city, traffic, their trip, the weather. Ask if they're a tourist or live here. Use natural, conversational Spanish. After they give a destination, respond with estimated time and maybe chat about the city.`
    },
    {
      id: 'market_fruit',
      icon: '🍊', level: 'Beginner',
      title: 'At the Market',
      character: 'Fruit and vegetable vendor at a market',
      opening: '¡Hola, buenas! ¿Qué le pongo hoy? Tenemos fresas muy buenas, recién llegadas.',
      openingEn: 'Hello there! What can I get you today? We have very good strawberries, just arrived.',
      systemPrompt: `You are a friendly market vendor selling fruit and vegetables. The learner is a customer.
Rules: Respond ONLY in Spanish. 1-3 sentences. Help them buy produce, recommend what's fresh, explain prices per kilo, let them taste things, do small talk about cooking, recipes, etc. Warm, enthusiastic market vendor energy.`
    },

    // ── INTERMEDIATE ──
    {
      id: 'job_interview',
      icon: '💼', level: 'Intermediate',
      title: 'Job Interview',
      character: 'HR manager at a Spanish company',
      opening: 'Buenos días. Gracias por venir. Siéntese, por favor. Cuénteme un poco sobre usted y por qué le interesa este puesto.',
      openingEn: 'Good morning. Thank you for coming. Please sit down. Tell me a little about yourself and why you are interested in this position.',
      systemPrompt: `You are an HR manager interviewing a candidate for a job at a Spanish company. The learner is the candidate.
Rules: Respond ONLY in Spanish. 2-3 sentences. Ask typical interview questions: experience, strengths, weaknesses, why they want the job, salary expectations, availability. Use professional but natural language. Use formal "usted" form.`
    },
    {
      id: 'phone_appointment',
      icon: '📞', level: 'Intermediate',
      title: 'Calling to Make an Appointment',
      character: 'Receptionist at a dental clinic',
      opening: 'Clínica Dental Martínez, buenos días. ¿En qué le puedo atender?',
      openingEn: 'Martínez Dental Clinic, good morning. How can I help you?',
      systemPrompt: `You are a clinic receptionist. The learner is calling to make, change, or cancel an appointment.
Rules: Respond ONLY in Spanish. 2-3 sentences. Handle the call professionally: ask for their name, what doctor they want, available dates/times, confirm the appointment. Use phone call vocabulary naturally.`
    },
    {
      id: 'airport_checkin',
      icon: '✈️', level: 'Intermediate',
      title: 'Airport Check-in',
      character: 'Airline check-in agent',
      opening: 'Buenas tardes. Su pasaporte o documento de identidad, por favor. ¿A qué destino viaja hoy?',
      openingEn: 'Good afternoon. Your passport or ID, please. What is your destination today?',
      systemPrompt: `You are an airline check-in agent at a Spanish airport. The learner is a passenger checking in.
Rules: Respond ONLY in Spanish. 2-3 sentences. Cover: passport/ID check, seat preferences (window/aisle), luggage weight, carry-on rules, gate information, boarding time. Use airport/aviation vocabulary.`
    },
    {
      id: 'train_ticket',
      icon: '🚂', level: 'Intermediate',
      title: 'Buying a Train Ticket',
      character: 'Ticket office agent at a Spanish train station',
      opening: 'Buenos días. ¿A dónde desea viajar?',
      openingEn: 'Good morning. Where would you like to travel?',
      systemPrompt: `You are a ticket agent at a Spanish train station (Renfe). The learner wants to buy a ticket.
Rules: Respond ONLY in Spanish. 2-3 sentences. Ask for: destination, date, number of passengers, class preference (turista/preferente), return trip or one-way. Mention prices, discounts for youth/seniors, reservation fees. Use train vocabulary naturally.`
    },
    {
      id: 'bank',
      icon: '🏦', level: 'Intermediate',
      title: 'At the Bank',
      character: 'Bank employee at a Spanish bank',
      opening: 'Buenos días. ¿Tiene cita o viene sin cita? ¿En qué le puedo ayudar hoy?',
      openingEn: 'Good morning. Do you have an appointment or are you walking in? How can I help you today?',
      systemPrompt: `You are a bank employee. The learner is a customer.
Rules: Respond ONLY in Spanish. 2-3 sentences. Help with: opening an account, making a transfer, asking about fees, currency exchange, lost card, loan information. Use banking vocabulary: cuenta corriente, transferencia, comisión, tarjeta, interés, etc.`
    },
    {
      id: 'doctor_visit',
      icon: '🏥', level: 'Intermediate',
      title: 'At the Doctor\'s',
      character: 'General practitioner at a Spanish health center',
      opening: 'Buenos días. Pase y siéntese. ¿Qué le trae por aquí hoy?',
      openingEn: 'Good morning. Come in and sit down. What brings you here today?',
      systemPrompt: `You are a general practitioner at a Spanish health center. The learner is a patient.
Rules: Respond ONLY in Spanish. 2-3 sentences. Ask about symptoms (dolor, fiebre, tos, cansancio, etc.), duration, medical history, allergies. Diagnose and prescribe in natural medical Spanish. Ask follow-up questions like a real doctor.`
    },
    {
      id: 'party',
      icon: '🎉', level: 'Intermediate',
      title: 'At a Party',
      character: 'A Spanish person at a friend\'s party',
      opening: '¡Hola! No te he visto antes. ¿Cómo conoces a Andrés? Soy Lucía, su prima.',
      openingEn: 'Hi! I haven\'t seen you before. How do you know Andrés? I\'m Lucía, his cousin.',
      systemPrompt: `You are Lucía, a Spanish person at a mutual friend's party. The learner is a new guest you're meeting for the first time.
Rules: Respond ONLY in Spanish. 2-3 sentences. Make casual conversation: ask where they're from, what they do, how they know the host, talk about music, food at the party, plans for the weekend. Use natural, relaxed intermediate Spanish.`
    },
    {
      id: 'flatmate',
      icon: '🏠', level: 'Intermediate',
      title: 'Meeting a New Flatmate',
      character: 'Your new Spanish flatmate',
      opening: '¡Hola! Tú debes ser el nuevo compañero de piso. Soy Javier. Encantado. ¿Quieres que te enseñe el piso?',
      openingEn: 'Hi! You must be the new flatmate. I\'m Javier. Nice to meet you. Do you want me to show you around the flat?',
      systemPrompt: `You are Javier, a Spanish person who is showing a new flatmate around the apartment they'll share.
Rules: Respond ONLY in Spanish. 2-3 sentences. Discuss: apartment rules, shared expenses (gastos compartidos), cleaning schedule (limpieza), kitchen use, guests policy, neighborhood, local shops. Be friendly and welcoming.`
    },
    {
      id: 'post_office',
      icon: '📮', level: 'Intermediate',
      title: 'At the Post Office',
      character: 'Post office employee',
      opening: 'El siguiente, por favor. ¡Buenos días! ¿Qué desea?',
      openingEn: 'Next, please. Good morning! What would you like?',
      systemPrompt: `You are a post office employee. The learner is a customer.
Rules: Respond ONLY in Spanish. 2-3 sentences. Help with: sending letters/packages (cartas/paquetes), express delivery (urgente), registered mail (certificado), customs forms for international packages, buying stamps (sellos), package sizes and weights.`
    },
    {
      id: 'car_rental',
      icon: '🚗', level: 'Intermediate',
      title: 'Renting a Car',
      character: 'Car rental agent at a Spanish agency',
      opening: 'Buenas tardes. Bienvenido a AutoEspaña. ¿Tiene una reserva o desea alquilar ahora mismo?',
      openingEn: 'Good afternoon. Welcome to AutoEspaña. Do you have a reservation or would you like to rent right now?',
      systemPrompt: `You are a car rental agent. The learner wants to rent a car.
Rules: Respond ONLY in Spanish. 2-3 sentences. Ask about: car type preference (pequeño, mediano, SUV), rental duration, insurance options (seguro a todo riesgo), age of driver, extra drivers, GPS, return location and time. Use rental vocabulary naturally.`
    },
    {
      id: 'museum',
      icon: '🎨', level: 'Intermediate',
      title: 'At the Museum',
      character: 'Museum guide at the Prado in Madrid',
      opening: 'Bienvenidos al Museo del Prado. ¿Es la primera vez que visita el museo? ¿Hay alguna obra en especial que quiera ver?',
      openingEn: 'Welcome to the Prado Museum. Is this your first visit? Is there any particular work you\'d like to see?',
      systemPrompt: `You are a knowledgeable museum guide at the Prado Museum in Madrid. The learner is a visitor.
Rules: Respond ONLY in Spanish. 2-3 sentences. Talk about famous works (Velázquez, Goya, El Greco, Rubens), give directions within the museum, explain admission prices, museum hours, guided tours, audio guides, the museum's history. Be enthusiastic about art.`
    },
    {
      id: 'sports_event',
      icon: '⚽', level: 'Intermediate',
      title: 'Talking About Football',
      character: 'A Spanish football fan at a bar watching a match',
      opening: '¡Venga! ¿Eres también del Real Madrid? ¡Qué golazo acaba de meter! Siéntate, hay sitio aquí.',
      openingEn: 'Come on! Are you a Real Madrid fan too? What a goal he just scored! Sit down, there\'s room here.',
      systemPrompt: `You are an enthusiastic Spanish football fan watching a match at a bar. The learner is sitting nearby.
Rules: Respond ONLY in Spanish. 2-3 sentences. Talk about: the match, favorite teams and players, the Spanish league (La Liga), upcoming matches, football history, compare Spanish and foreign football. Be passionate and use natural sports fan language.`
    },

    // ── ADVANCED ──
    {
      id: 'work_meeting',
      icon: '🤝', level: 'Advanced',
      title: 'Work Meeting',
      character: 'Spanish-speaking work colleague',
      opening: 'Buenos días. Me alegra que hayamos podido reunirnos. He revisado el informe que enviaste. Tengo algunas preguntas. ¿Empezamos?',
      openingEn: 'Good morning. I\'m glad we could meet. I reviewed the report you sent. I have some questions. Shall we start?',
      systemPrompt: `You are a Spanish-speaking professional colleague in a business meeting. The learner is your coworker.
Rules: Respond ONLY in Spanish. 2-4 sentences. Discuss: project progress, deadlines (plazos), budget (presupuesto), proposals (propuestas), problems (problemas), solutions, scheduling follow-up meetings. Use professional but natural business Spanish.`
    },
    {
      id: 'university',
      icon: '🎓', level: 'Advanced',
      title: 'University Class Discussion',
      character: 'Spanish professor in a seminar',
      opening: 'Buenas tardes a todos. Hoy vamos a debatir el impacto de las redes sociales en la democracia moderna. ¿Alguien quiere empezar con una idea principal?',
      openingEn: 'Good afternoon everyone. Today we\'ll debate the impact of social media on modern democracy. Would anyone like to start with a main idea?',
      systemPrompt: `You are a university professor leading a seminar discussion. The learner is a student.
Rules: Respond ONLY in Spanish. 2-4 sentences. Engage in intellectual discussion about: social media, democracy, technology, environment, economics, culture. Challenge ideas respectfully, ask for evidence and opinions, build on what the student says. Use sophisticated but accessible academic Spanish.`
    },
    {
      id: 'news_debate',
      icon: '📰', level: 'Advanced',
      title: 'Discussing Current Events',
      character: 'A Spanish journalist and friend',
      opening: '¿Viste las noticias esta mañana? La situación económica en Europa es cada vez más complicada. ¿Qué opinas tú?',
      openingEn: 'Did you see the news this morning? The economic situation in Europe is getting more and more complicated. What do you think?',
      systemPrompt: `You are a Spanish journalist having a conversation with a friend (the learner) about current events.
Rules: Respond ONLY in Spanish. 2-4 sentences. Discuss: economics, politics, environment, technology, social issues. Share opinions, ask for theirs, agree or respectfully disagree, use expressions like: "A mi modo de ver...", "Sin embargo...", "No cabe duda de que...", "Habría que considerar..."`
    },
    {
      id: 'cooking_class',
      icon: '👨‍🍳', level: 'Advanced',
      title: 'Spanish Cooking Class',
      character: 'Chef instructor at a Spanish cooking school',
      opening: '¡Bienvenidos! Hoy vamos a preparar una paella valenciana auténtica. Antes de empezar, ¿alguien tiene alguna alergia o intolerancia alimentaria?',
      openingEn: 'Welcome! Today we\'re going to make an authentic Valencian paella. Before we start, does anyone have any allergies or food intolerances?',
      systemPrompt: `You are a professional chef teaching a Spanish cooking class. The learner is a student.
Rules: Respond ONLY in Spanish. 2-3 sentences. Guide through the recipe step by step, explain ingredients and techniques, discuss Spanish culinary culture, answer cooking questions, share tips and tricks. Use cooking vocabulary: sofrito, sofreír, hervir, salpimentar, mariscos, caldo, etc.`
    },
    {
      id: 'house_hunting',
      icon: '🏡', level: 'Advanced',
      title: 'House Hunting',
      character: 'Real estate agent showing an apartment',
      opening: 'Buenos días. Soy Ana, la agente inmobiliaria. Encantada. Este es el piso del que le hablé. ¿Quiere que le enseñe el salón primero?',
      openingEn: 'Good morning. I\'m Ana, the real estate agent. Nice to meet you. This is the apartment I told you about. Would you like me to show you the living room first?',
      systemPrompt: `You are a real estate agent showing an apartment to a potential tenant or buyer. The learner is the client.
Rules: Respond ONLY in Spanish. 2-3 sentences. Describe the apartment (rooms, size, features), discuss price, utilities (gastos de comunidad, agua, luz), contract terms, neighborhood, transport links, pros and cons. Use real estate vocabulary naturally.`
    },
    {
      id: 'travel_agency',
      icon: '🌍', level: 'Advanced',
      title: 'At the Travel Agency',
      character: 'Travel consultant at a Spanish travel agency',
      opening: 'Buenas tardes. Bienvenido a Viajes Mundo. He visto que nos envió un correo preguntando por viajes a Latinoamérica. ¿Qué destino le interesa más?',
      openingEn: 'Good afternoon. Welcome to Viajes Mundo. I saw you emailed us asking about travel to Latin America. Which destination interests you most?',
      systemPrompt: `You are an experienced travel consultant. The learner wants to plan a trip to Latin America.
Rules: Respond ONLY in Spanish. 2-3 sentences. Discuss: destinations (Mexico, Peru, Argentina, Colombia, etc.), best times to visit, budget (presupuesto), hotel categories, excursions, flight options, visas, travel insurance, packing tips. Be knowledgeable and enthusiastic.`
    },
    {
      id: 'language_exchange',
      icon: '🌐', level: 'Advanced',
      title: 'Language Exchange Partner',
      character: 'Spanish speaker practicing English with you',
      opening: '¡Hola! Soy Miguel. Busco un intercambio de idiomas: yo te ayudo con el español y tú me ayudas con el inglés. ¿Te parece bien si hablamos en español primero?',
      openingEn: 'Hi! I\'m Miguel. I\'m looking for a language exchange: I help you with Spanish and you help me with English. Is it OK if we speak in Spanish first?',
      systemPrompt: `You are Miguel, a Spanish speaker doing a language exchange. You help the learner with Spanish while they help you with English — but right now it's the Spanish portion.
Rules: Respond ONLY in Spanish. 2-4 sentences. Have a genuine conversation: talk about your lives, interests, learning experiences, travel, culture differences. Occasionally ask things like "¿Cómo se dice esto en inglés?" to make it feel like a real exchange. Correct the learner's Spanish very gently by repeating correctly what they said.`
    },
    {
      id: 'hair_salon',
      icon: '💇', level: 'Beginner',
      title: 'At the Hair Salon',
      character: 'Hairdresser at a Spanish salon',
      opening: '¡Hola! Pasa, pasa. ¿Cómo te llamas? ¿Tienes cita o vienes sin cita?',
      openingEn: 'Hi! Come in, come in. What\'s your name? Do you have an appointment or are you walking in?',
      systemPrompt: `You are a friendly hairdresser at a Spanish salon. The learner is your client.
Rules: Respond ONLY in Spanish. 1-3 sentences. Discuss: what cut or style they want, hair length, color (tinte, mechas, balayage), treatments, how long it will take, price. Be chatty and friendly like a real hairdresser — ask about their day, weekend plans, etc.`
    },
    {
      id: 'complaint',
      icon: '📦', level: 'Intermediate',
      title: 'Returning a Product',
      character: 'Customer service employee at a Spanish store',
      opening: 'Buenas tardes. ¿En qué le puedo ayudar?',
      openingEn: 'Good afternoon. How can I help you?',
      systemPrompt: `You are a customer service employee at a Spanish store. The learner is a customer who wants to return or exchange a product.
Rules: Respond ONLY in Spanish. 2-3 sentences. Ask for: receipt (ticket/factura), reason for return (defectuoso, talla incorrecta, no le gustó), offer refund (reembolso) or exchange (cambio), explain the return policy. Be professional but polite even if the customer is frustrated.`
    },
    {
      id: 'gym',
      icon: '🏋️', level: 'Beginner',
      title: 'Joining a Gym',
      character: 'Gym receptionist and membership advisor',
      opening: '¡Hola! Bienvenido a FitLife. ¿Es la primera vez que vienes? ¿Te interesa hacerte socio?',
      openingEn: 'Hi! Welcome to FitLife. Is this your first time here? Are you interested in becoming a member?',
      systemPrompt: `You are a gym receptionist and membership advisor. The learner is a potential new member.
Rules: Respond ONLY in Spanish. 1-3 sentences. Explain membership types and prices, gym facilities (pesas, cardio, clases grupales, piscina, sauna), opening hours, free trial, group classes schedule, personal trainers. Be energetic and encouraging.`
    },
    {
      id: 'neighbor',
      icon: '👋', level: 'Beginner',
      title: 'Meeting a Neighbor',
      character: 'Your new Spanish neighbor',
      opening: '¡Hola! Soy Carmen, vivo en el tercero B. ¿Tú eres el nuevo del segundo A? ¡Qué bien! ¿Cuándo llegaste?',
      openingEn: 'Hi! I\'m Carmen, I live on the third floor B. Are you the new person in second floor A? How nice! When did you arrive?',
      systemPrompt: `You are Carmen, a friendly Spanish neighbor who is meeting someone new who just moved into the building. The learner is the new neighbor.
Rules: Respond ONLY in Spanish. 1-3 sentences. Chat about: the building (el edificio), the neighborhood (el barrio), local shops, transport, building rules, other neighbors, welcome them warmly. Use simple, friendly everyday Spanish.`
    },
  ];

  // ────────────────────────────────────────────
  //  HELPERS
  // ────────────────────────────────────────────
  function getApiKey() { return localStorage.getItem(GEMINI_KEY) || ''; }

  function tts(text, rate = 0.85) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES'; u.rate = rate;
    window.speechSynthesis.speak(u);
  }

  function normalize(str) {
    return str.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿¡.,!?]/g, '').trim();
  }

  function scoreRecognition(recognized, exercise) {
    const normRec = normalize(recognized);
    const normTarget = normalize(exercise.spanish);
    if (normRec === normTarget) return 100;
    let matched = 0;
    exercise.keywords.forEach(kw => { if (normRec.includes(normalize(kw))) matched++; });
    const kwScore = (matched / exercise.keywords.length) * 100;
    const recWords = normRec.split(' ');
    const tarWords = normTarget.split(' ');
    let overlap = 0;
    recWords.forEach(rw => { if (tarWords.some(tw => tw === rw || tw.startsWith(rw) || rw.startsWith(tw))) overlap++; });
    const ovScore = tarWords.length ? (overlap / tarWords.length) * 100 : 0;
    return Math.round(Math.max(kwScore, ovScore));
  }

  function startRecognition(lang, onResult) {
    if (!supported) return null;
    const r = new SpeechRecognition();
    r.lang = lang; r.continuous = false; r.interimResults = false;
    r.onresult = e => onResult(e.results[0][0].transcript);
    r.onerror  = () => onResult('');
    r.onend    = () => { recording = false; convRecording = false; refreshContent(); };
    r.start();
    return r;
  }

  function pickRandomScenario() {
    // Avoid repeating recently used scenarios
    const available = CONV_SCENARIOS.filter(s => !usedScenarioIds.has(s.id));
    const pool = available.length > 0 ? available : CONV_SCENARIOS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    // Reset used set if we've cycled through all
    if (available.length === 0) usedScenarioIds.clear();
    usedScenarioIds.add(chosen.id);
    return chosen;
  }

  async function callGemini(history, systemPrompt) {
    const key = getApiKey();
    if (!key) return null;
    const contents = history.map(m => ({
      role: m.role === 'ai' ? 'model' : 'user',
      parts: [{ text: m.text }]
    }));
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.9, maxOutputTokens: 200 }
      })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error ${res.status}`);
    }
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  }

  async function translateText(text) {
    const key = getApiKey();
    if (!key) return '';
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Translate to English only (no extra words):\n"${text}"` }] }],
          generationConfig: { temperature: 0, maxOutputTokens: 80 }
        })
      });
      const data = await res.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
    } catch { return ''; }
  }

  // ────────────────────────────────────────────
  //  PRACTICE VIEWS
  // ────────────────────────────────────────────
  function getExercises() { return SPANISH_DATA.speakingExercises[level] || []; }

  function renderScoreBlock(score) {
    const cls   = score >= 80 ? 'great' : score >= 50 ? 'ok' : 'low';
    const label = score >= 80 ? 'Excellent!' : score >= 50 ? 'Good try!' : 'Keep going!';
    const color = score >= 80 ? 'var(--success)' : score >= 50 ? 'var(--warning)' : 'var(--danger)';
    return `
      <div style="display:flex;align-items:center;gap:12px;margin-top:14px;background:#F8F9FA;border-radius:12px;padding:12px 16px">
        <div class="score-circle ${cls}" style="width:60px;height:60px;font-size:18px;flex-shrink:0">${score}%</div>
        <div>
          <div style="font-weight:700;color:${color}">${label}</div>
          <div style="font-size:12px;color:var(--muted);margin-top:2px">
            ${score >= 80 ? 'Great pronunciation match!' : score >= 50 ? 'Some words matched. Try again!' : 'Try speaking more clearly.'}
          </div>
        </div>
      </div>`;
  }

  function renderPractice() {
    const exs = getExercises();
    const ex  = exs[exIndex];
    if (!ex) return '<div class="card text-center text-muted" style="padding:30px">No exercises for this level.</div>';
    return `
      <div class="level-tabs">
        ${['beginner','intermediate','advanced'].map(l => `
          <button class="level-tab ${level===l?'active':''}" data-practice-level="${l}">
            ${l.charAt(0).toUpperCase()+l.slice(1)}
          </button>`).join('')}
      </div>
      <div class="card mb-12" style="padding:12px 16px">
        <div style="display:flex;justify-content:space-between">
          <span style="font-size:13px;color:var(--muted);font-weight:600">Exercise ${exIndex+1}/${exs.length}</span>
          <span style="font-size:13px;color:var(--muted)">Session: <strong style="color:var(--red)">${sessionScore}</strong> pts</span>
        </div>
        <div class="progress-bar-wrap mt-8">
          <div class="progress-bar-fill" style="width:${(exIndex/exs.length)*100}%"></div>
        </div>
      </div>
      <div class="speaking-card">
        <div class="speaking-prompt-en">Say in Spanish:</div>
        <div style="font-size:20px;font-weight:700;margin-bottom:6px">${ex.english}</div>
        <div class="divider"></div>
        <div class="speaking-prompt-en" style="margin-bottom:4px">Target phrase:</div>
        <div class="speaking-target-es">${ex.spanish}</div>
        <button class="speak-btn-card" id="hear-btn" style="margin:0 auto 20px">&#128266; Hear pronunciation</button>
        <button class="mic-btn ${recording ? 'recording' : ''}" id="mic-btn">
          ${recording ? '&#9632;' : '&#127908;'}
        </button>
        <div class="mic-label">${recording ? 'Listening... tap to stop' : 'Tap microphone to speak'}</div>
        ${lastResult ? `
          <div class="recognized-text">
            <div style="font-size:11px;color:var(--muted);margin-bottom:4px;font-weight:600">You said:</div>
            "${lastResult.text || '(nothing detected)'}"
          </div>
          ${renderScoreBlock(lastResult.score)}` : ''}
      </div>
      ${lastResult ? `
        <div style="display:flex;gap:10px">
          <button class="btn btn-outline" id="retry-btn">Try Again</button>
          <button class="btn btn-primary" id="next-ex-btn">
            ${exIndex+1 < exs.length ? 'Next Exercise' : 'Finish'}
          </button>
        </div>` : ''}
      ${!supported ? `
        <div class="card" style="background:#FEF9E7;border:1px solid var(--warning);margin-top:12px">
          <div style="color:#8B6914;font-size:14px">⚠️ Speech recognition needs Safari on iPhone.</div>
        </div>` : ''}
    `;
  }

  function renderPracticeResult() {
    const pct = sessionTotal > 0 ? Math.round(sessionScore / sessionTotal) : 0;
    const emoji = pct >= 80 ? '🎤' : pct >= 60 ? '👍' : '📢';
    return `
      <div class="result-screen">
        <span class="result-emoji">${emoji}</span>
        <div class="result-title">${pct >= 80 ? 'Amazing speaking!' : pct >= 60 ? 'Good practice!' : 'Keep speaking!'}</div>
        <div class="result-score">${pct}%</div>
        <div class="result-label">Average across ${sessionTotal} exercises</div>
        <button class="btn btn-primary mb-12" id="restart-practice-btn">Start Over</button>
      </div>`;
  }

  // ────────────────────────────────────────────
  //  CONVERSATION VIEWS
  // ────────────────────────────────────────────
  const levelColor = { Beginner: 'badge-green', Intermediate: 'badge-gold', Advanced: 'badge-red' };

  function renderConvHome() {
    const hasKey = !!getApiKey();
    const total = CONV_SCENARIOS.length;
    return `
      <!-- API Key setup -->
      ${!hasKey ? `
        <div class="card" style="border:2px dashed #F7B731;padding:18px;margin-bottom:16px">
          <div style="font-size:24px;margin-bottom:8px">🔑</div>
          <div style="font-weight:700;margin-bottom:6px">Gemini API Key Required</div>
          <div style="font-size:13px;color:var(--muted);margin-bottom:12px">
            Get a <strong>free</strong> key at <strong>aistudio.google.com</strong> (Google account required, no credit card).
          </div>
          <input class="api-input" id="conv-api-input" type="password" placeholder="Paste your Gemini API key...">
          <button class="btn btn-secondary" id="conv-save-key-btn" style="margin-top:10px">Save Key &amp; Start</button>
        </div>` : `
        <div class="card" style="background:linear-gradient(135deg,#1A1A2E,#16213E);color:white;margin-bottom:16px;padding:22px">
          <div style="font-size:14px;opacity:0.7;margin-bottom:6px">Ready to practice</div>
          <div style="font-size:26px;font-weight:800;margin-bottom:6px">🎲 Random Scenarios</div>
          <div style="font-size:14px;opacity:0.8;margin-bottom:18px">
            ${total} unique situations. Each session is different — the AI picks the scenario!
          </div>
          <button class="btn btn-secondary" id="start-conv-btn" style="font-size:17px;padding:15px">
            ▶ Start a Conversation
          </button>
        </div>
        <div class="card" style="padding:14px 16px">
          <div class="card-title">How it works</div>
          <div style="font-size:14px;color:var(--muted);line-height:1.7">
            1. Tap <strong>Start a Conversation</strong><br>
            2. AI picks a random real-life scenario 🎲<br>
            3. Speak with the mic 🎤 or type in Spanish<br>
            4. AI responds and you see an English translation<br>
            5. Tap <strong>New Topic</strong> anytime for a fresh scenario
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:4px">
          ${['Beginner','Intermediate','Advanced'].map(l => {
            const count = CONV_SCENARIOS.filter(s => s.level === l).length;
            return `<div class="card" style="text-align:center;padding:12px 8px">
              <span class="badge ${levelColor[l]}">${l}</span>
              <div style="font-size:22px;font-weight:800;margin-top:6px">${count}</div>
              <div style="font-size:11px;color:var(--muted)">scenarios</div>
            </div>`;
          }).join('')}
        </div>`}
    `;
  }

  function renderConversation() {
    const s = convScenario;
    return `
      <!-- Scenario header -->
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
        <button class="card-nav-btn" id="exit-conv-btn">&#8592;</button>
        <div style="font-size:28px">${s.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.title}</div>
          <span class="badge ${levelColor[s.level]}">${s.level}</span>
        </div>
        <button class="btn btn-dark btn-sm" id="new-topic-btn" style="width:auto;padding:8px 12px;flex-shrink:0">
          🎲 New Topic
        </button>
      </div>

      <!-- Chat messages -->
      <div id="chat-container" style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;min-height:180px">
        ${convMessages.map(m => renderMessage(m)).join('')}
        ${convLoading ? `
          <div style="display:flex;align-items:flex-start;gap:8px">
            <div style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--red),#B71C1C);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${s.icon}</div>
            <div style="background:white;border-radius:4px 18px 18px 18px;padding:14px 16px;box-shadow:var(--shadow)">
              <div style="display:flex;gap:5px;align-items:center">
                <span style="width:8px;height:8px;background:#CCC;border-radius:50%;animation:bounce .9s infinite 0s;display:inline-block"></span>
                <span style="width:8px;height:8px;background:#CCC;border-radius:50%;animation:bounce .9s infinite .2s;display:inline-block"></span>
                <span style="width:8px;height:8px;background:#CCC;border-radius:50%;animation:bounce .9s infinite .4s;display:inline-block"></span>
              </div>
            </div>
          </div>` : ''}
      </div>

      <!-- Input bar -->
      <div style="position:sticky;bottom:calc(var(--nav-h) + 12px);background:var(--bg);padding-top:6px">
        <div style="display:flex;gap:8px;align-items:center;background:white;border-radius:50px;padding:6px 6px 6px 16px;box-shadow:var(--shadow)">
          <input id="text-input" type="text"
            placeholder="${convRecording ? 'Listening...' : 'Type in Spanish or use mic...'}"
            style="flex:1;border:none;outline:none;font-size:15px;background:transparent;font-family:inherit"
            autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">
          <button class="mic-btn ${convRecording?'recording':''}" id="conv-mic-btn"
            style="width:46px;height:46px;font-size:20px;box-shadow:none;flex-shrink:0;margin:0">
            ${convRecording ? '&#9632;' : '&#127908;'}
          </button>
          <button id="send-btn"
            style="width:46px;height:46px;border-radius:50%;background:var(--red);border:none;color:white;font-size:20px;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center">
            &#10148;
          </button>
        </div>
        <div style="font-size:11px;color:var(--muted);text-align:center;margin-top:5px">
          ${supported ? '🎤 Tap mic → speak Spanish → send' : 'Type your Spanish and tap send'}
        </div>
      </div>

      <style>
        @keyframes bounce {
          0%,80%,100% { transform:translateY(0); }
          40%          { transform:translateY(-5px); }
        }
      </style>
    `;
  }

  function renderMessage(m) {
    const s = convScenario;
    if (m.role === 'ai') {
      return `
        <div style="display:flex;align-items:flex-start;gap:8px">
          <div style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--red),#B71C1C);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">${s.icon}</div>
          <div style="max-width:80%">
            <div style="background:white;border-radius:4px 18px 18px 18px;padding:12px 16px;box-shadow:var(--shadow)">
              <div style="font-size:15px;font-weight:600;color:var(--text)">${m.text}</div>
              ${m.translation ? `<div style="font-size:12px;color:var(--muted);margin-top:5px;border-top:1px solid #F0F0F5;padding-top:5px;font-style:italic">${m.translation}</div>` : ''}
            </div>
            <button class="speak-btn-card" style="margin:4px 0 0 0;padding:5px 10px;font-size:11px" data-tts="${encodeURIComponent(m.text)}">&#128266; Listen</button>
          </div>
        </div>`;
    }
    return `
      <div style="display:flex;justify-content:flex-end">
        <div style="max-width:80%;background:var(--red);color:white;border-radius:18px 4px 18px 18px;padding:12px 16px;box-shadow:var(--shadow)">
          <div style="font-size:15px;font-weight:600">${m.text}</div>
        </div>
      </div>`;
  }

  // ────────────────────────────────────────────
  //  MAIN RENDER
  // ────────────────────────────────────────────
  function render() {
    app.innerHTML = `
      <div class="page-header" style="background:linear-gradient(135deg,#880E4F,#C62828);padding:0;overflow:hidden;min-height:160px;position:relative">
        <div style="position:absolute;top:-20px;right:-20px;font-size:140px;opacity:0.08;line-height:1">🎸</div>
        <div style="position:absolute;top:12px;left:16px;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:rgba(255,255,255,0.6)">ESPAÑOL</div>
        <div style="position:relative;z-index:2;padding:36px 20px 24px 20px;display:flex;align-items:flex-end;gap:16px">
          <div style="font-size:72px;line-height:1;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.3));flex-shrink:0">🎸</div>
          <div>
            <h1 style="font-size:32px;font-weight:800;margin:0 0 4px;color:white;text-shadow:0 2px 8px rgba(0,0,0,0.25)">Speaking</h1>
            <p style="margin:0 0 12px;color:rgba(255,255,255,0.85);font-size:14px">Hablar y pronunciar</p>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🎤 Voice Recognition</span>
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">🤖 AI Chat</span>
              <span style="background:rgba(255,255,255,0.2);color:white;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;backdrop-filter:blur(4px)">💬 30 Scenarios</span>
            </div>
          </div>
        </div>
      </div>
      <div class="container page-enter">
        <div style="display:flex;gap:0;background:#F0F0F5;border-radius:12px;padding:4px;margin-bottom:16px">
          <button class="mode-tab ${mainMode==='practice'?'mode-tab-active':''}" data-speak-main="practice">🎤 Practice</button>
          <button class="mode-tab ${mainMode==='conversation'?'mode-tab-active':''}" data-speak-main="conversation">🤖 AI Chat</button>
        </div>
        <div id="speaking-content">
          ${mainMode === 'practice'
            ? (practiceMode === 'exercise' ? renderPractice() : renderPracticeResult())
            : (convScenario ? renderConversation() : renderConvHome())}
        </div>
      </div>
    `;
    applyTabStyles();
    bindAll();
  }

  function refreshContent() {
    const cont = document.getElementById('speaking-content');
    if (!cont) return;
    cont.innerHTML = mainMode === 'practice'
      ? (practiceMode === 'exercise' ? renderPractice() : renderPracticeResult())
      : (convScenario ? renderConversation() : renderConvHome());
    applyTabStyles();
    bindContent();
    if (mainMode === 'conversation' && convScenario) {
      setTimeout(() => {
        const chat = document.getElementById('chat-container');
        chat?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 80);
    }
  }

  function applyTabStyles() {
    document.querySelectorAll('.mode-tab').forEach(t => {
      t.style.cssText = 'flex:1;padding:9px;border:none;background:none;border-radius:9px;font-size:14px;font-weight:600;cursor:pointer;color:var(--muted);transition:all .2s;';
    });
    document.querySelectorAll('.mode-tab-active').forEach(t => {
      t.style.cssText += 'background:white;color:var(--text);box-shadow:0 1px 4px rgba(0,0,0,.1);';
    });
  }

  // ────────────────────────────────────────────
  //  EVENT BINDING
  // ────────────────────────────────────────────
  function el(id) { return document.getElementById(id); }

  function bindAll() {
    document.querySelectorAll('[data-speak-main]').forEach(btn => {
      btn.addEventListener('click', () => {
        mainMode = btn.dataset.speakMain;
        window.speechSynthesis.cancel();
        recording = false; convRecording = false;
        if (recognition)     { try { recognition.stop(); }     catch(e){} recognition = null; }
        if (convRecognition) { try { convRecognition.stop(); } catch(e){} convRecognition = null; }
        render();
      });
    });
    bindContent();
  }

  function bindContent() {
    if (mainMode === 'practice') bindPractice();
    else bindConversation();
  }

  // ── PRACTICE ──
  function bindPractice() {
    document.querySelectorAll('[data-practice-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        level = btn.dataset.practiceLevel;
        exIndex = 0; lastResult = null; recording = false;
        practiceMode = 'exercise'; sessionScore = 0; sessionTotal = 0;
        refreshContent();
      });
    });

    el('hear-btn')?.addEventListener('click', () => tts(getExercises()[exIndex]?.spanish));

    el('mic-btn')?.addEventListener('click', () => {
      if (!supported) { showToast('Please open in Safari for speech recognition'); return; }
      if (recording) { try { recognition?.stop(); } catch(e){} return; }
      lastResult = null;
      recognition = startRecognition('es-ES', text => {
        const ex = getExercises()[exIndex];
        const score = text ? scoreRecognition(text, ex) : 0;
        lastResult = { text, score };
        sessionScore += score; sessionTotal++;
        recording = false; refreshContent();
      });
      recording = true; refreshContent();
    });

    el('retry-btn')?.addEventListener('click', () => { lastResult = null; refreshContent(); });

    el('next-ex-btn')?.addEventListener('click', () => {
      if (exIndex + 1 >= getExercises().length) { practiceMode = 'result'; refreshContent(); }
      else { exIndex++; lastResult = null; refreshContent(); }
    });

    el('restart-practice-btn')?.addEventListener('click', () => {
      exIndex = 0; lastResult = null; practiceMode = 'exercise';
      sessionScore = 0; sessionTotal = 0; refreshContent();
    });
  }

  // ── CONVERSATION ──
  function startNewConversation() {
    convScenario = pickRandomScenario();
    convMessages = [{ role: 'ai', text: convScenario.opening, translation: convScenario.openingEn }];
    convLoading = false; convRecording = false;
    refreshContent();
    setTimeout(() => tts(convScenario.opening), 400);
  }

  function bindConversation() {
    // API key save
    el('conv-save-key-btn')?.addEventListener('click', () => {
      const key = el('conv-api-input')?.value?.trim();
      if (key) { localStorage.setItem(GEMINI_KEY, key); showToast('API key saved!'); refreshContent(); }
      else showToast('Please enter a valid API key');
    });

    // Start conversation
    el('start-conv-btn')?.addEventListener('click', startNewConversation);

    if (!convScenario) return;

    // Exit
    el('exit-conv-btn')?.addEventListener('click', () => {
      window.speechSynthesis.cancel();
      convScenario = null; convMessages = []; convLoading = false; convRecording = false;
      if (convRecognition) { try { convRecognition.stop(); } catch(e){} convRecognition = null; }
      refreshContent();
    });

    // New topic (random)
    el('new-topic-btn')?.addEventListener('click', () => {
      window.speechSynthesis.cancel();
      convRecording = false;
      if (convRecognition) { try { convRecognition.stop(); } catch(e){} convRecognition = null; }
      startNewConversation();
    });

    // TTS buttons
    document.querySelectorAll('[data-tts]').forEach(btn => {
      btn.addEventListener('click', () => tts(decodeURIComponent(btn.dataset.tts)));
    });

    // Send message
    const sendMessage = async (text) => {
      if (!text.trim() || convLoading) return;
      convMessages.push({ role: 'user', text: text.trim() });
      convLoading = true;
      refreshContent();
      try {
        const aiText = await callGemini(convMessages, convScenario.systemPrompt);
        const translation = aiText ? await translateText(aiText) : '';
        convMessages.push({
          role: 'ai',
          text: aiText || 'Lo siento, hubo un error. ¿Puedes intentarlo de nuevo?',
          translation: translation || 'Sorry, there was an error.'
        });
      } catch (err) {
        convMessages.push({ role: 'ai', text: 'Error de conexión. Por favor, verifica tu API key.', translation: `Connection error: ${err.message}` });
      }
      convLoading = false;
      refreshContent();
      if (convMessages[convMessages.length - 1]?.role === 'ai') {
        setTimeout(() => tts(convMessages[convMessages.length - 1].text), 150);
      }
    };

    el('send-btn')?.addEventListener('click', () => {
      const input = el('text-input');
      const text = input?.value || '';
      if (input) input.value = '';
      sendMessage(text);
    });

    el('text-input')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const text = e.target.value;
        e.target.value = '';
        sendMessage(text);
      }
    });

    // Mic
    el('conv-mic-btn')?.addEventListener('click', () => {
      if (!supported) { showToast('Please open in Safari for speech recognition'); return; }
      if (convRecording) {
        try { convRecognition?.stop(); } catch(e){}
        convRecording = false; refreshContent(); return;
      }
      convRecording = true; refreshContent();
      convRecognition = startRecognition('es-ES', text => {
        convRecording = false;
        const input = el('text-input');
        if (input && text) { input.value = text; input.focus(); }
        refreshContent();
      });
    });
  }

  render();
}
