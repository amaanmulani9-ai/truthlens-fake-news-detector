export const interfaceLanguages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
]

export const samples = [
  {
    code: 'en',
    label: 'English',
    text:
      'Government auditors released a detailed report saying the new transport budget will fund fleet repairs, weekend bus routes, and independent expense reviews over the next financial year.',
  },
  {
    code: 'hi',
    label: 'हिन्दी',
    text:
      'सरकारी अधिकारियों ने बताया कि बढ़ती ऊर्जा लागत की समीक्षा के बाद ईंधन आयात पर नई सहायता नीति लागू की जाएगी, जिससे परिवहन खर्च, महंगाई और घरेलू बजट पर असर पड़ सकता है।',
  },
  {
    code: 'es',
    label: 'Español',
    text:
      'Las autoridades municipales anunciaron una ampliacion del presupuesto de transporte despues de varios meses de revision, incluyendo reparaciones de autobuses, mas servicio los fines de semana y auditorias externas del gasto.',
  },
  {
    code: 'fr',
    label: 'Français',
    text:
      "Le gouvernement local a approuve un nouveau plan de financement des transports apres plusieurs mois d'examen, avec des reparations de bus, plus de service le week-end et des audits independants des depenses.",
  },
]

export const content = {
  en: {
    badge: 'Vite + Flask + ML',
    eyebrow: 'Multilingual fake news scanner',
    title: 'TruthLens',
    subtitle: 'Screen claims, headlines, and news paragraphs with calmer context.',
    description:
      'Paste a rumor, article excerpt, or headline. TruthLens detects the language, translates when needed, and shows a readable confidence split instead of a black-box answer.',
    heroPoints: [
      'Language-aware analysis',
      'Translation-assisted scoring',
      'Confidence bars with clear warnings',
    ],
    featureTitle: 'Built for fast, careful checking',
    features: [
      {
        title: 'Headline-friendly',
        body: 'Short inputs are allowed now, but clearly marked as lower confidence so you can treat them more carefully.',
      },
      {
        title: 'Readable results',
        body: 'The app shows fake-vs-real probability, detected language, and translated text in one place.',
      },
      {
        title: 'Cleaner workflow',
        body: 'One input area, sample prompts, and a focused result panel make the detector much easier to use than the old terminal script.',
      },
    ],
    composerKicker: 'Analyze a story',
    composerTitle: 'Paste news content',
    composerPlaceholder:
      'Paste a headline, article paragraph, or social post you want to inspect.',
    composerHint:
      'Full paragraphs are still the best fit for this model, but short headlines are now analyzed with a warning.',
    useSample: 'Use sample',
    clear: 'Clear',
    analyze: 'Analyze now',
    analyzing: 'Analyzing...',
    wordCount: (count, min) => `${count} words · ${min}+ recommended`,
    resultKicker: 'Model readout',
    resultTitle: 'Prediction',
    qualityStandard: 'Article mode',
    qualityShort: 'Headline mode',
    confidenceTitle: 'Confidence',
    detectedLanguage: 'Detected language',
    translatedText: 'Translated to English for analysis',
    translationNotNeeded: 'No translation was needed for this submission.',
    probabilityFake: 'Fake probability',
    probabilityReal: 'Real probability',
    howItWorksTitle: 'How it works',
    howItWorks: [
      'Paste a longer article excerpt or a short headline.',
      'The backend detects the language and translates non-English text when possible.',
      'Review the prediction together with the warning level before deciding what to trust.',
    ],
    limitsTitle: 'Limits to keep in mind',
    limits: [
      'The underlying model was trained on article-style writing.',
      'Short input can still be analyzed, but the result is less reliable.',
      'Translation is best-effort and depends on network availability.',
    ],
    emptyTitle: 'Results appear here',
    emptyBody:
      'Run an analysis to see the prediction, warning level, detected language, and translated text.',
    predictions: {
      REAL: 'Likely real news',
      FAKE: 'Likely fake news',
    },
    bands: {
      high: 'High confidence',
      medium: 'Moderate confidence',
      low: 'Low confidence',
    },
    warnings: {
      SHORT_INPUT:
        'This result comes from a short input, so treat it as lower confidence.',
    },
    errors: {
      empty: 'Paste some news text before running the detector.',
      translation:
        'Translation is unavailable right now. Try again in a moment or submit English text.',
      generic: 'Something went wrong while analyzing the story.',
    },
  },
  hi: {
    badge: 'Vite + Flask + ML',
    eyebrow: 'बहुभाषी फेक न्यूज़ स्कैनर',
    title: 'TruthLens',
    subtitle: 'दावों, हेडलाइन और न्यूज़ पैराग्राफ को अधिक स्पष्ट तरीके से जांचें।',
    description:
      'कोई अफवाह, लेख का हिस्सा या हेडलाइन पेस्ट करें। TruthLens भाषा पहचानता है, ज़रूरत होने पर अनुवाद करता है और साफ कॉन्फिडेंस विभाजन दिखाता है।',
    heroPoints: ['भाषा पहचान', 'अनुवाद आधारित विश्लेषण', 'स्पष्ट चेतावनी और कॉन्फिडेंस'],
    featureTitle: 'तेज़ और सावधानीपूर्ण जांच के लिए बनाया गया',
    features: [
      {
        title: 'हेडलाइन भी चलेगी',
        body: 'अब छोटे इनपुट भी जांचे जाते हैं, लेकिन उन्हें कम विश्वसनीयता की चेतावनी के साथ दिखाया जाता है।',
      },
      {
        title: 'समझने योग्य परिणाम',
        body: 'फेक बनाम रियल संभावना, पहचानी गई भाषा और अनुवादित टेक्स्ट एक ही जगह दिखते हैं।',
      },
      {
        title: 'आसान उपयोग',
        body: 'एक इनपुट बॉक्स, सैंपल टेक्स्ट और साफ रिज़ल्ट पैनल इसे पुराने टर्मिनल स्क्रिप्ट से कहीं आसान बनाते हैं।',
      },
    ],
    composerKicker: 'स्टोरी जांचें',
    composerTitle: 'न्यूज़ कंटेंट पेस्ट करें',
    composerPlaceholder:
      'वह हेडलाइन, पैराग्राफ या सोशल पोस्ट पेस्ट करें जिसे आप जांचना चाहते हैं।',
    composerHint:
      'पूरा पैराग्राफ अभी भी सबसे अच्छा इनपुट है, लेकिन छोटी हेडलाइन अब चेतावनी के साथ जांची जाती है।',
    useSample: 'सैंपल भरें',
    clear: 'साफ करें',
    analyze: 'अभी जांचें',
    analyzing: 'जांच हो रही है...',
    wordCount: (count, min) => `${count} शब्द · ${min}+ बेहतर`,
    resultKicker: 'मॉडल रीडआउट',
    resultTitle: 'पूर्वानुमान',
    qualityStandard: 'आर्टिकल मोड',
    qualityShort: 'हेडलाइन मोड',
    confidenceTitle: 'कॉन्फिडेंस',
    detectedLanguage: 'पहचानी गई भाषा',
    translatedText: 'विश्लेषण के लिए अंग्रेज़ी अनुवाद',
    translationNotNeeded: 'इस इनपुट के लिए अनुवाद की ज़रूरत नहीं थी।',
    probabilityFake: 'फेक संभावना',
    probabilityReal: 'रियल संभावना',
    howItWorksTitle: 'यह कैसे काम करता है',
    howItWorks: [
      'लंबा न्यूज़ पैराग्राफ या छोटी हेडलाइन पेस्ट करें।',
      'बैकएंड भाषा पहचानता है और संभव होने पर गैर-अंग्रेज़ी टेक्स्ट का अनुवाद करता है।',
      'क्या भरोसा करना है, यह तय करने से पहले प्रेडिक्शन और चेतावनी दोनों देखें।',
    ],
    limitsTitle: 'ध्यान रखने योग्य सीमाएं',
    limits: [
      'मूल मॉडल को लेख जैसे लंबे टेक्स्ट पर ट्रेन किया गया था।',
      'छोटे इनपुट का विश्लेषण होता है, लेकिन उसका भरोसा कम होता है।',
      'अनुवाद best-effort है और नेटवर्क पर निर्भर करता है।',
    ],
    emptyTitle: 'रिज़ल्ट यहां दिखेगा',
    emptyBody:
      'विश्लेषण चलाने पर यहां पूर्वानुमान, चेतावनी स्तर, भाषा और अनुवादित टेक्स्ट दिखेगा।',
    predictions: {
      REAL: 'संभावित रूप से वास्तविक समाचार',
      FAKE: 'संभावित रूप से फेक समाचार',
    },
    bands: {
      high: 'उच्च कॉन्फिडेंस',
      medium: 'मध्यम कॉन्फिडेंस',
      low: 'कम कॉन्फिडेंस',
    },
    warnings: {
      SHORT_INPUT: 'यह परिणाम छोटे इनपुट पर आधारित है, इसलिए इसे कम भरोसे के साथ देखें।',
    },
    errors: {
      empty: 'डिटेक्टर चलाने से पहले कुछ न्यूज़ टेक्स्ट पेस्ट करें।',
      translation:
        'अभी अनुवाद उपलब्ध नहीं है। थोड़ी देर बाद फिर कोशिश करें या अंग्रेज़ी टेक्स्ट दें।',
      generic: 'स्टोरी का विश्लेषण करते समय कुछ गड़बड़ हो गई।',
    },
  },
  es: {
    badge: 'Vite + Flask + ML',
    eyebrow: 'Escaner multilingue de noticias falsas',
    title: 'TruthLens',
    subtitle: 'Revisa titulares, rumores y parrafos de noticias con mas contexto.',
    description:
      'Pega un rumor, un titular o un fragmento de articulo. TruthLens detecta el idioma, traduce cuando hace falta y muestra una lectura clara de confianza.',
    heroPoints: [
      'Analisis sensible al idioma',
      'Traduccion automatica cuando hace falta',
      'Advertencias claras junto al resultado',
    ],
    featureTitle: 'Hecho para revisar rapido y mejor',
    features: [
      {
        title: 'Compatible con titulares',
        body: 'Las entradas cortas ahora tambien se analizan, pero quedan marcadas como de menor confianza.',
      },
      {
        title: 'Resultados legibles',
        body: 'La probabilidad de falso y real, el idioma detectado y el texto traducido aparecen juntos.',
      },
      {
        title: 'Uso mas simple',
        body: 'Un solo cuadro de texto, ejemplos y un panel enfocado hacen que la experiencia sea mucho mas facil.',
      },
    ],
    composerKicker: 'Analiza una historia',
    composerTitle: 'Pega contenido',
    composerPlaceholder:
      'Pega el titular, parrafo o texto social que quieres revisar.',
    composerHint:
      'Los parrafos completos siguen siendo la mejor opcion, pero los titulares cortos ahora se analizan con advertencia.',
    useSample: 'Usar ejemplo',
    clear: 'Limpiar',
    analyze: 'Analizar',
    analyzing: 'Analizando...',
    wordCount: (count, min) => `${count} palabras · ${min}+ recomendadas`,
    resultKicker: 'Lectura del modelo',
    resultTitle: 'Prediccion',
    qualityStandard: 'Modo articulo',
    qualityShort: 'Modo titular',
    confidenceTitle: 'Confianza',
    detectedLanguage: 'Idioma detectado',
    translatedText: 'Traducido al ingles para el analisis',
    translationNotNeeded: 'No hizo falta traducir este texto.',
    probabilityFake: 'Probabilidad de falso',
    probabilityReal: 'Probabilidad de real',
    howItWorksTitle: 'Como funciona',
    howItWorks: [
      'Pega un fragmento largo o un titular corto.',
      'El backend detecta el idioma y traduce el texto no ingles cuando es posible.',
      'Mira la prediccion junto con el nivel de advertencia antes de confiar en el resultado.',
    ],
    limitsTitle: 'Limites importantes',
    limits: [
      'El modelo original fue entrenado con textos de estilo articulo.',
      'Las entradas cortas se permiten, pero su resultado es menos fiable.',
      'La traduccion es best-effort y depende de la red.',
    ],
    emptyTitle: 'Los resultados apareceran aqui',
    emptyBody:
      'Ejecuta un analisis para ver la prediccion, las advertencias, el idioma detectado y el texto traducido.',
    predictions: {
      REAL: 'Probablemente noticia real',
      FAKE: 'Probablemente noticia falsa',
    },
    bands: {
      high: 'Confianza alta',
      medium: 'Confianza media',
      low: 'Confianza baja',
    },
    warnings: {
      SHORT_INPUT:
        'Este resultado viene de una entrada corta, asi que debes tratarlo como de menor confianza.',
    },
    errors: {
      empty: 'Pega texto antes de ejecutar el detector.',
      translation:
        'La traduccion no esta disponible ahora mismo. Intentalo otra vez o envia texto en ingles.',
      generic: 'Algo salio mal durante el analisis.',
    },
  },
  fr: {
    badge: 'Vite + Flask + ML',
    eyebrow: 'Scanner multilingue de fausses nouvelles',
    title: 'TruthLens',
    subtitle: 'Examinez titres, rumeurs et extraits d articles avec plus de clarte.',
    description:
      'Collez une rumeur, un titre ou un extrait d article. TruthLens detecte la langue, traduit si besoin et affiche une lecture de confiance plus claire.',
    heroPoints: [
      'Analyse sensible a la langue',
      'Traduction automatique si necessaire',
      'Avertissements lisibles avec le resultat',
    ],
    featureTitle: 'Concu pour verifier vite et mieux',
    features: [
      {
        title: 'Titres acceptes',
        body: 'Les textes courts sont maintenant analyses, mais ils sont clairement marques comme moins fiables.',
      },
      {
        title: 'Resultats lisibles',
        body: 'La probabilite faux contre reel, la langue detectee et le texte traduit restent ensemble.',
      },
      {
        title: 'Parcours plus simple',
        body: 'Une seule zone de texte, des exemples et un panneau clair rendent l application plus facile a utiliser.',
      },
    ],
    composerKicker: 'Analyser une histoire',
    composerTitle: 'Collez le contenu',
    composerPlaceholder:
      'Collez le titre, le paragraphe ou le texte social que vous voulez verifier.',
    composerHint:
      'Les paragraphes complets restent preferables, mais les titres courts sont maintenant analyses avec un avertissement.',
    useSample: 'Utiliser un exemple',
    clear: 'Effacer',
    analyze: 'Analyser',
    analyzing: 'Analyse en cours...',
    wordCount: (count, min) => `${count} mots · ${min}+ recommandes`,
    resultKicker: 'Lecture du modele',
    resultTitle: 'Prediction',
    qualityStandard: 'Mode article',
    qualityShort: 'Mode titre',
    confidenceTitle: 'Confiance',
    detectedLanguage: 'Langue detectee',
    translatedText: 'Traduit en anglais pour l analyse',
    translationNotNeeded: "Aucune traduction n'etait necessaire.",
    probabilityFake: 'Probabilite faux',
    probabilityReal: 'Probabilite reel',
    howItWorksTitle: 'Comment cela marche',
    howItWorks: [
      'Collez un extrait long ou un titre court.',
      'Le backend detecte la langue et traduit le texte non anglais quand c est possible.',
      'Examinez la prediction avec le niveau d avertissement avant de vous fier au resultat.',
    ],
    limitsTitle: 'Limites a garder en tete',
    limits: [
      'Le modele original a ete entraine sur des textes de style article.',
      'Les textes courts sont acceptes, mais le resultat est moins fiable.',
      'La traduction est best-effort et depend du reseau.',
    ],
    emptyTitle: 'Les resultats apparaitront ici',
    emptyBody:
      'Lancez une analyse pour voir la prediction, les avertissements, la langue detectee et le texte traduit.',
    predictions: {
      REAL: 'Probablement une vraie actualite',
      FAKE: 'Probablement une fausse actualite',
    },
    bands: {
      high: 'Confiance elevee',
      medium: 'Confiance moyenne',
      low: 'Confiance faible',
    },
    warnings: {
      SHORT_INPUT:
        'Ce resultat vient d un texte court, donc il faut le traiter comme moins fiable.',
    },
    errors: {
      empty: 'Collez du texte avant de lancer le detecteur.',
      translation:
        'La traduction est indisponible pour le moment. Reessayez plus tard ou envoyez un texte en anglais.',
      generic: 'Une erreur est survenue pendant l analyse.',
    },
  },
}
