import type { Locale } from "./i18n/translations"
import type { SubjectId, Difficulty } from "./catalog"
import { loadCustomQuestions } from "./admin-store"

export type Question = {
  id: string
  prompt: Record<Locale, string>
  options: Record<Locale, string[]>
  answer: number // index of correct option
  hint: Record<Locale, string>
  explanation?: Record<Locale, string>
}

type Bank = Partial<Record<SubjectId, Partial<Record<Difficulty, Question[]>>>>

function englishQuestion(id: string, prompt: string, options: string[], answer: number, hint = "Choose the correct answer."): Question {
  return {
    id,
    prompt: { en: prompt, fr: prompt, ar: prompt },
    options: { en: options, fr: options, ar: options },
    answer,
    hint: { en: hint, fr: hint, ar: hint },
    explanation: { en: hint, fr: hint, ar: hint },
  }
}

// A representative, real (non-placeholder) question bank. Subjects without a
// specific entry fall back to a generated set so every quest is playable.
const bank: Bank = {
  math: {
    easy: [
      {
        id: "m-e-1",
        prompt: { en: "What is 7 × 8?", fr: "Combien font 7 × 8 ?", ar: "كم يساوي 7 × 8؟" },
        options: { en: ["54", "56", "48", "64"], fr: ["54", "56", "48", "64"], ar: ["54", "56", "48", "64"] },
        answer: 1,
        hint: {
          en: "Think of 7 × 8 as 7 × 10 minus 7 × 2.",
          fr: "Pense à 7 × 8 comme 7 × 10 moins 7 × 2.",
          ar: "فكر في 7 × 8 على أنها 7 × 10 ناقص 7 × 2.",
        },
      },
      {
        id: "m-e-2",
        prompt: { en: "What is the perimeter of a square with side 5?", fr: "Quel est le périmètre d'un carré de côté 5 ?", ar: "ما محيط مربع طول ضلعه 5؟" },
        options: { en: ["10", "15", "20", "25"], fr: ["10", "15", "20", "25"], ar: ["10", "15", "20", "25"] },
        answer: 2,
        hint: { en: "Perimeter of a square = 4 × side.", fr: "Périmètre d'un carré = 4 × côté.", ar: "محيط المربع = 4 × الضلع." },
      },
      {
        id: "m-e-3",
        prompt: { en: "Which fraction equals 0.5?", fr: "Quelle fraction vaut 0,5 ?", ar: "أي كسر يساوي 0.5؟" },
        options: { en: ["1/4", "1/2", "1/3", "2/3"], fr: ["1/4", "1/2", "1/3", "2/3"], ar: ["1/4", "1/2", "1/3", "2/3"] },
        answer: 1,
        hint: { en: "0.5 means one half.", fr: "0,5 signifie une moitié.", ar: "0.5 تعني نصف واحد." },
      },
      {
        id: "m-e-4",
        prompt: { en: "What is 15% of 200?", fr: "Combien font 15 % de 200 ?", ar: "كم يساوي 15% من 200؟" },
        options: { en: ["20", "25", "30", "35"], fr: ["20", "25", "30", "35"], ar: ["20", "25", "30", "35"] },
        answer: 2,
        hint: { en: "10% of 200 is 20, then add half of that.", fr: "10 % de 200 = 20, ajoute la moitié.", ar: "10% من 200 = 20، ثم أضف نصفها." },
      },
      {
        id: "m-e-5",
        prompt: { en: "Solve: x + 4 = 9", fr: "Résous : x + 4 = 9", ar: "حل المعادلة: x + 4 = 9" },
        options: { en: ["3", "4", "5", "13"], fr: ["3", "4", "5", "13"], ar: ["3", "4", "5", "13"] },
        answer: 2,
        hint: { en: "Subtract 4 from both sides.", fr: "Soustrais 4 des deux côtés.", ar: "اطرح 4 من الطرفين." },
      },
    ],
    hard: [
      {
        id: "m-h-1",
        prompt: { en: "Solve: 3x − 7 = 2x + 5", fr: "Résous : 3x − 7 = 2x + 5", ar: "حل: 3x − 7 = 2x + 5" },
        options: { en: ["10", "12", "−2", "5"], fr: ["10", "12", "−2", "5"], ar: ["10", "12", "−2", "5"] },
        answer: 1,
        hint: { en: "Move all x to one side, numbers to the other.", fr: "Mets les x d'un côté, les nombres de l'autre.", ar: "اجمع المتغيرات في طرف والأعداد في الآخر." },
      },
      {
        id: "m-h-2",
        prompt: { en: "Area of a triangle with base 8 and height 5?", fr: "Aire d'un triangle de base 8 et hauteur 5 ?", ar: "مساحة مثلث قاعدته 8 وارتفاعه 5؟" },
        options: { en: ["40", "20", "13", "26"], fr: ["40", "20", "13", "26"], ar: ["40", "20", "13", "26"] },
        answer: 1,
        hint: { en: "Area = (base × height) / 2.", fr: "Aire = (base × hauteur) / 2.", ar: "المساحة = (القاعدة × الارتفاع) ÷ 2." },
      },
      {
        id: "m-h-3",
        prompt: { en: "What is √144?", fr: "Combien vaut √144 ?", ar: "كم يساوي الجذر التربيعي لـ 144؟" },
        options: { en: ["11", "12", "13", "14"], fr: ["11", "12", "13", "14"], ar: ["11", "12", "13", "14"] },
        answer: 1,
        hint: { en: "12 × 12 = ?", fr: "12 × 12 = ?", ar: "12 × 12 = ؟" },
      },
      {
        id: "m-h-4",
        prompt: { en: "If a = 3 and b = −2, what is a² + b²?", fr: "Si a = 3 et b = −2, que vaut a² + b² ?", ar: "إذا كان a = 3 و b = −2، فما قيمة a² + b²؟" },
        options: { en: ["1", "5", "13", "7"], fr: ["1", "5", "13", "7"], ar: ["1", "5", "13", "7"] },
        answer: 2,
        hint: { en: "Square each: 9 + 4.", fr: "Élève au carré : 9 + 4.", ar: "ربّع كلاً منهما: 9 + 4." },
      },
      {
        id: "m-h-5",
        prompt: { en: "Expand: (x + 3)(x − 2)", fr: "Développe : (x + 3)(x − 2)", ar: "انشر: (x + 3)(x − 2)" },
        options: {
          en: ["x² + x − 6", "x² − x − 6", "x² + 5x − 6", "x² − 6"],
          fr: ["x² + x − 6", "x² − x − 6", "x² + 5x − 6", "x² − 6"],
          ar: ["x² + x − 6", "x² − x − 6", "x² + 5x − 6", "x² − 6"],
        },
        answer: 0,
        hint: { en: "Use FOIL: first, outer, inner, last.", fr: "Utilise la double distributivité.", ar: "استخدم خاصية التوزيع المزدوج." },
      },
    ],
  },
  english: {
    easy: [
      englishQuestion("eng-school-grammar-be-1", "I ___ a student.", ["am", "is", "are"], 0, "Use 'am' with I."),
      englishQuestion("eng-school-grammar-be-2", "She ___ my friend.", ["am", "is", "are"], 1, "Use 'is' with she."),
      englishQuestion("eng-school-grammar-be-3", "They ___ happy.", ["am", "is", "are"], 2, "Use 'are' with they."),
      englishQuestion("eng-school-grammar-be-4", "We ___ in class.", ["am", "is", "are"], 2, "Use 'are' with we."),
      englishQuestion("eng-school-grammar-be-5", "He ___ from Morocco.", ["am", "is", "are"], 1, "Use 'is' with he."),
      englishQuestion("eng-school-grammar-present-1", "She ___ English every day.", ["study", "studies", "studying"], 1, "With she in the present simple, add -s or -es."),
      englishQuestion("eng-school-grammar-present-2", "I ___ football on Sunday.", ["play", "plays", "playing"], 0, "Use the base verb with I."),
      englishQuestion("eng-school-grammar-present-3", "My father ___ coffee every morning.", ["drink", "drinks", "drinking"], 1, "With my father, use the third-person singular form."),
      englishQuestion("eng-school-grammar-present-4", "They ___ to school by bus.", ["goes", "go", "going"], 1, "Use the base verb with they."),
      englishQuestion("eng-school-grammar-present-5", "Ahmed ___ his homework after school.", ["do", "does", "doing"], 1, "With Ahmed, use 'does'."),
      englishQuestion("eng-school-grammar-articles-1", "I have ___ cat.", ["a", "an", "the"], 0, "Use 'a' before a singular noun that starts with a consonant sound."),
      englishQuestion("eng-school-grammar-articles-2", "This is ___ orange.", ["a", "an", "the"], 1, "Use 'an' before a vowel sound."),
      englishQuestion("eng-school-grammar-articles-3", "___ sun is hot.", ["A", "An", "The"], 2, "Use 'the' for something unique like the sun."),
      englishQuestion("eng-school-grammar-articles-4", "She is eating ___ apple.", ["a", "an", "the"], 1, "Use 'an' before apple."),
      englishQuestion("eng-school-grammar-articles-5", "We live in ___ house near the park.", ["a", "an", "the"], 0, "Use 'a' for one non-specific house."),
      englishQuestion("eng-school-grammar-pronouns-1", "___ am a teacher.", ["I", "He", "She"], 0, "Only 'I' is used with am."),
      englishQuestion("eng-school-grammar-pronouns-2", "Sarah is my friend. ___ is kind.", ["He", "She", "It"], 1, "Use 'she' for Sarah."),
      englishQuestion("eng-school-grammar-pronouns-3", "My brother and I are students. ___ study English.", ["We", "They", "You"], 0, "My brother and I means we."),
      englishQuestion("eng-school-grammar-pronouns-4", "Tom is my friend. ___ likes football.", ["She", "He", "We"], 1, "Use 'he' for Tom."),
      englishQuestion("eng-school-grammar-pronouns-5", "The dog is hungry. ___ wants food.", ["He", "She", "It"], 2, "Use 'it' for an animal when the gender is not given."),
      englishQuestion("eng-school-vocab-1", "A teacher works in a:", ["Hospital", "School", "Bank"], 1, "A teacher works in a school."),
      englishQuestion("eng-school-vocab-2", "We write with a:", ["Pencil", "Spoon", "Fork"], 0, "We write with a pencil."),
      englishQuestion("eng-school-vocab-3", "The opposite of BIG is:", ["Tall", "Small", "Long"], 1, "The opposite of big is small."),
      englishQuestion("eng-school-vocab-4", "A lion is:", ["A fruit", "An animal", "A color"], 1, "A lion is an animal."),
      englishQuestion("eng-school-vocab-5", "We sleep in the:", ["Kitchen", "Bedroom", "Garden"], 1, "We sleep in the bedroom."),
      englishQuestion("eng-school-vocab-6", "Monday comes before:", ["Tuesday", "Friday", "Sunday"], 0, "Tuesday comes after Monday."),
      englishQuestion("eng-school-vocab-7", "Red is a:", ["Job", "Color", "Country"], 1, "Red is a color."),
      englishQuestion("eng-school-vocab-8", "We drink:", ["Bread", "Water", "Rice"], 1, "Water is something we drink."),
      englishQuestion("eng-school-vocab-9", "A doctor works in a:", ["Hospital", "School", "Library"], 0, "A doctor works in a hospital."),
      englishQuestion("eng-school-vocab-10", "The opposite of HAPPY is:", ["Hungry", "Sad", "Young"], 1, "The opposite of happy is sad."),
      englishQuestion("eng-school-personal-1", "What is your favorite color?", ["Blue", "Red", "Green"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-2", "What is your favorite food?", ["Pizza", "Burger", "Pasta"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-3", "What do you do after school?", ["I watch TV.", "I sleep.", "I play football."], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-4", "What is your favorite subject?", ["English", "Math", "Science"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-5", "How do you go to school?", ["By bus", "By car", "On foot"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-6", "What pet would you like?", ["Cat", "Dog", "Bird"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-7", "What is your favorite season?", ["Summer", "Winter", "Spring"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-8", "What do you like to do on weekends?", ["Read books", "Play games", "Visit family"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-9", "What is your favorite drink?", ["Water", "Juice", "Milk"], 0, "Personal question activity."),
      englishQuestion("eng-school-personal-10", "Which country would you like to visit?", ["Japan", "France", "Spain"], 0, "Personal question activity."),
      englishQuestion("eng-school-reading-1", "Read the text: My name is Adam. I am 12 years old. I live in Morocco. I have one sister. My favorite subject is English. I play football after school. What is the boy's name?", ["Ali", "Adam", "Omar"], 1, "The text says: My name is Adam."),
      englishQuestion("eng-school-reading-2", "Read the text: My name is Adam. I am 12 years old. I live in Morocco. I have one sister. My favorite subject is English. I play football after school. How old is Adam?", ["10", "11", "12"], 2, "The text says Adam is 12 years old."),
      englishQuestion("eng-school-reading-3", "Read the text: My name is Adam. I am 12 years old. I live in Morocco. I have one sister. My favorite subject is English. I play football after school. Where does he live?", ["France", "Morocco", "Spain"], 1, "The text says he lives in Morocco."),
      englishQuestion("eng-school-reading-4", "Read the text: My name is Adam. I am 12 years old. I live in Morocco. I have one sister. My favorite subject is English. I play football after school. How many sisters does he have?", ["One", "Two", "Three"], 0, "The text says he has one sister."),
      englishQuestion("eng-school-reading-5", "Read the text: My name is Adam. I am 12 years old. I live in Morocco. I have one sister. My favorite subject is English. I play football after school. What is his favorite subject?", ["Math", "French", "English"], 2, "The text says his favorite subject is English."),
      englishQuestion("eng-school-reading-6", "Read the text: My name is Adam. I am 12 years old. I live in Morocco. I have one sister. My favorite subject is English. I play football after school. What does he do after school?", ["Sleeps", "Plays football", "Watches TV"], 1, "The text says he plays football after school."),
      englishQuestion("eng-school-challenge-1", "Which sentence is correct?", ["She play football.", "She plays football.", "She playing football."], 1, "With she, use plays."),
      englishQuestion("eng-school-challenge-2", "Which word is a fruit?", ["Apple", "Table", "School"], 0, "Apple is a fruit."),
      englishQuestion("eng-school-challenge-3", "Which sentence is correct?", ["I am happy.", "I is happy.", "I are happy."], 0, "Use am with I."),
      englishQuestion("eng-school-challenge-4", "Which word is a day of the week?", ["Monday", "January", "Summer"], 0, "Monday is a day of the week."),
    ],
  },
  svt: {
    easy: [
      {
        id: "s-e-1",
        prompt: { en: "Which organ pumps blood?", fr: "Quel organe pompe le sang ?", ar: "أي عضو يضخ الدم؟" },
        options: { en: ["Liver", "Heart", "Lung", "Kidney"], fr: ["Foie", "Cœur", "Poumon", "Rein"], ar: ["الكبد", "القلب", "الرئة", "الكلية"] },
        answer: 1,
        hint: { en: "It beats inside your chest.", fr: "Il bat dans ta poitrine.", ar: "ينبض داخل صدرك." },
      },
      {
        id: "s-e-2",
        prompt: { en: "Plants make food using…", fr: "Les plantes fabriquent leur nourriture par…", ar: "تصنع النباتات غذاءها عبر…" },
        options: { en: ["Digestion", "Respiration", "Photosynthesis", "Filtration"], fr: ["Digestion", "Respiration", "Photosynthèse", "Filtration"], ar: ["الهضم", "التنفس", "التركيب الضوئي", "الترشيح"] },
        answer: 2,
        hint: { en: "It needs sunlight.", fr: "Cela nécessite la lumière du soleil.", ar: "يحتاج إلى ضوء الشمس." },
      },
      {
        id: "s-e-3",
        prompt: { en: "How many bones in the adult human body?", fr: "Combien d'os dans le corps humain adulte ?", ar: "كم عدد عظام جسم الإنسان البالغ؟" },
        options: { en: ["106", "206", "306", "406"], fr: ["106", "206", "306", "406"], ar: ["106", "206", "306", "406"] },
        answer: 1,
        hint: { en: "Just over two hundred.", fr: "Un peu plus de deux cents.", ar: "أكثر بقليل من مئتين." },
      },
      {
        id: "s-e-4",
        prompt: { en: "Which gas do we breathe in to live?", fr: "Quel gaz respirons-nous pour vivre ?", ar: "أي غاز نستنشقه لنعيش؟" },
        options: { en: ["Nitrogen", "Carbon dioxide", "Oxygen", "Helium"], fr: ["Azote", "Dioxyde de carbone", "Oxygène", "Hélium"], ar: ["النيتروجين", "ثاني أكسيد الكربون", "الأكسجين", "الهيليوم"] },
        answer: 2,
        hint: { en: "Our cells need it for energy.", fr: "Nos cellules en ont besoin pour l'énergie.", ar: "تحتاجه خلايانا للطاقة." },
      },
      {
        id: "s-e-5",
        prompt: { en: "The basic unit of life is the…", fr: "L'unité de base de la vie est la…", ar: "الوحدة الأساسية للحياة هي…" },
        options: { en: ["Atom", "Cell", "Tissue", "Organ"], fr: ["Atome", "Cellule", "Tissu", "Organe"], ar: ["الذرة", "الخلية", "النسيج", "العضو"] },
        answer: 1,
        hint: { en: "Tissues are made of these.", fr: "Les tissus en sont composés.", ar: "تتكون منها الأنسجة." },
      },
    ],
  },
  physics: {
    easy: [
      {
        id: "p-e-1",
        prompt: { en: "Which unit is used to measure electric current?", fr: "Quelle unité mesure l'intensité du courant électrique ?", ar: "ما الوحدة المستعملة لقياس شدة التيار الكهربائي؟" },
        options: { en: ["Volt", "Ampere", "Ohm", "Watt"], fr: ["Volt", "Ampère", "Ohm", "Watt"], ar: ["الفولط", "الأمبير", "الأوم", "الواط"] },
        answer: 1,
        hint: { en: "Current is measured with an ammeter.", fr: "L'intensité se mesure avec un ampèremètre.", ar: "شدة التيار تقاس بجهاز الأمبيرمتر." },
        explanation: { en: "The ampere is the unit of electric current. Volt measures voltage, ohm measures resistance, and watt measures power.", fr: "L'ampère est l'unité de l'intensité du courant. Le volt mesure la tension, l'ohm la résistance, et le watt la puissance.", ar: "الأمبير هو وحدة شدة التيار الكهربائي. الفولط يقيس التوتر، والأوم يقيس المقاومة، والواط يقيس القدرة." },
      },
      {
        id: "p-e-2",
        prompt: { en: "What happens to water at 100°C under normal pressure?", fr: "Que devient l'eau à 100 °C sous pression normale ?", ar: "ماذا يحدث للماء عند 100°C تحت الضغط العادي؟" },
        options: { en: ["It freezes", "It boils", "It becomes salt", "It disappears"], fr: ["Elle gèle", "Elle bout", "Elle devient du sel", "Elle disparaît"], ar: ["يتجمد", "يغلي", "يتحول إلى ملح", "يختفي"] },
        answer: 1,
        hint: { en: "Think about the boiling point of pure water.", fr: "Pense au point d'ébullition de l'eau pure.", ar: "فكر في درجة غليان الماء النقي." },
        explanation: { en: "At normal pressure, pure water boils at 100°C and changes from liquid to gas.", fr: "Sous pression normale, l'eau pure bout à 100 °C et passe de l'état liquide à l'état gazeux.", ar: "تحت الضغط العادي، يغلي الماء النقي عند 100°C وينتقل من الحالة السائلة إلى الحالة الغازية." },
      },
      {
        id: "p-e-3",
        prompt: { en: "Which material is a good electrical conductor?", fr: "Quel matériau conduit bien l'électricité ?", ar: "أي مادة تعتبر موصلة جيدة للكهرباء؟" },
        options: { en: ["Plastic", "Wood", "Copper", "Glass"], fr: ["Plastique", "Bois", "Cuivre", "Verre"], ar: ["البلاستيك", "الخشب", "النحاس", "الزجاج"] },
        answer: 2,
        hint: { en: "Electrical wires are often made from it.", fr: "Les fils électriques sont souvent fabriqués avec ce matériau.", ar: "الأسلاك الكهربائية غالباً تصنع منه." },
        explanation: { en: "Copper lets electric charges move easily, so it is used in electrical wires.", fr: "Le cuivre laisse les charges électriques se déplacer facilement, donc on l'utilise dans les fils.", ar: "النحاس يسمح بمرور الشحنات الكهربائية بسهولة، لذلك يستعمل في الأسلاك الكهربائية." },
      },
      {
        id: "p-e-4",
        prompt: { en: "What is the role of a switch in an electric circuit?", fr: "Quel est le rôle d'un interrupteur dans un circuit électrique ?", ar: "ما دور القاطع في الدارة الكهربائية؟" },
        options: { en: ["Store energy", "Open or close the circuit", "Make water", "Measure mass"], fr: ["Stocker l'énergie", "Ouvrir ou fermer le circuit", "Fabriquer de l'eau", "Mesurer la masse"], ar: ["تخزين الطاقة", "فتح أو غلق الدارة", "صنع الماء", "قياس الكتلة"] },
        answer: 1,
        hint: { en: "It controls whether current can pass.", fr: "Il contrôle le passage du courant.", ar: "يتحكم في مرور التيار." },
        explanation: { en: "A switch opens the circuit to stop current or closes it to allow current to flow.", fr: "L'interrupteur ouvre le circuit pour arrêter le courant ou le ferme pour le laisser passer.", ar: "القاطع يفتح الدارة لإيقاف التيار أو يغلقها للسماح بمروره." },
      },
      {
        id: "p-e-5",
        prompt: { en: "Which change is chemical?", fr: "Quel changement est chimique ?", ar: "أي تغير يعتبر تغيراً كيميائياً؟" },
        options: { en: ["Melting ice", "Cutting paper", "Burning wood", "Breaking glass"], fr: ["Faire fondre la glace", "Couper le papier", "Brûler du bois", "Casser du verre"], ar: ["ذوبان الجليد", "قطع الورق", "احتراق الخشب", "كسر الزجاج"] },
        answer: 2,
        hint: { en: "A new substance is formed.", fr: "Une nouvelle substance se forme.", ar: "تتشكل مادة جديدة." },
        explanation: { en: "Burning wood creates new substances such as ash and gases, so it is a chemical change.", fr: "La combustion du bois produit de nouvelles substances comme la cendre et des gaz, donc c'est un changement chimique.", ar: "احتراق الخشب ينتج مواد جديدة مثل الرماد والغازات، لذلك فهو تغير كيميائي." },
      },
    ],
  },
  arabic: {
    easy: [
      {
        id: "ar-e-1",
        prompt: { en: "In Arabic grammar, which word is a verb?", fr: "En grammaire arabe, quel mot est un verbe ?", ar: "في النحو العربي، أي كلمة مما يلي فعل؟" },
        options: { en: ["School", "He wrote", "Book", "Beautiful"], fr: ["École", "Il a écrit", "Livre", "Beau"], ar: ["مدرسة", "كتبَ", "كتاب", "جميل"] },
        answer: 1,
        hint: { en: "A verb expresses an action linked to time.", fr: "Un verbe exprime une action liée au temps.", ar: "الفعل يدل على حدث مرتبط بزمن." },
        explanation: { en: "The word 'كتبَ' expresses an action in the past, so it is a verb.", fr: "Le mot 'كتبَ' exprime une action passée, donc c'est un verbe.", ar: "كلمة 'كتبَ' تدل على حدث وقع في الزمن الماضي، لذلك فهي فعل." },
      },
      {
        id: "ar-e-2",
        prompt: { en: "What is the plural of 'قلم'?", fr: "Quel est le pluriel de 'قلم' ?", ar: "ما جمع كلمة 'قلم'؟" },
        options: { en: ["قلمان", "أقلام", "قلمة", "قلمون"], fr: ["قلمان", "أقلام", "قلمة", "قلمون"], ar: ["قلمان", "أقلام", "قلمة", "قلمون"] },
        answer: 1,
        hint: { en: "It is a broken plural.", fr: "C'est un pluriel irrégulier en arabe.", ar: "هو جمع تكسير." },
        explanation: { en: "'أقلام' is the correct broken plural of 'قلم'.", fr: "'أقلام' est le pluriel correct de 'قلم'.", ar: "'أقلام' هو جمع التكسير الصحيح لكلمة 'قلم'." },
      },
      {
        id: "ar-e-3",
        prompt: { en: "Which sentence is nominal?", fr: "Quelle phrase est nominale ?", ar: "أي جملة مما يلي جملة اسمية؟" },
        options: { en: ["ذهب التلميذ", "السماء صافية", "اكتب الدرس", "قرأ محمد"], fr: ["ذهب التلميذ", "السماء صافية", "اكتب الدرس", "قرأ محمد"], ar: ["ذهب التلميذ", "السماء صافية", "اكتب الدرس", "قرأ محمد"] },
        answer: 1,
        hint: { en: "A nominal sentence begins with a noun.", fr: "La phrase nominale commence par un nom.", ar: "الجملة الاسمية تبدأ باسم." },
        explanation: { en: "'السماء صافية' begins with the noun 'السماء', so it is a nominal sentence.", fr: "'السماء صافية' commence par le nom 'السماء', donc c'est une phrase nominale.", ar: "جملة 'السماء صافية' بدأت باسم وهو 'السماء'، لذلك فهي جملة اسمية." },
      },
      {
        id: "ar-e-4",
        prompt: { en: "What is the opposite of 'قريب'?", fr: "Quel est le contraire de 'قريب' ?", ar: "ما ضد كلمة 'قريب'؟" },
        options: { en: ["بعيد", "سريع", "كبير", "قديم"], fr: ["بعيد", "سريع", "كبير", "قديم"], ar: ["بعيد", "سريع", "كبير", "قديم"] },
        answer: 0,
        hint: { en: "It means not near.", fr: "Cela signifie non proche.", ar: "تعني غير قريب." },
        explanation: { en: "The opposite of 'قريب' is 'بعيد' because it means far.", fr: "Le contraire de 'قريب' est 'بعيد' car il signifie loin.", ar: "ضد 'قريب' هو 'بعيد' لأنه يدل على المسافة البعيدة." },
      },
      {
        id: "ar-e-5",
        prompt: { en: "Which punctuation mark ends a question?", fr: "Quel signe termine une question ?", ar: "أي علامة ترقيم توضع في نهاية السؤال؟" },
        options: { en: ["؟", "،", ".", ":"], fr: ["؟", "،", ".", ":"], ar: ["؟", "،", ".", ":"] },
        answer: 0,
        hint: { en: "It is the Arabic question mark.", fr: "C'est le point d'interrogation arabe.", ar: "إنها علامة الاستفهام." },
        explanation: { en: "A question ends with the question mark '؟' in Arabic writing.", fr: "Une question se termine par le point d'interrogation '؟' en écriture arabe.", ar: "ينتهي السؤال بعلامة الاستفهام '؟' في الكتابة العربية." },
      },
    ],
  },
  informatics: {
    easy: [
      {
        id: "i-e-1",
        prompt: { en: "What does CPU mean?", fr: "Que signifie CPU ?", ar: "ماذا تعني CPU في الحاسوب؟" },
        options: { en: ["Central Processing Unit", "Computer Personal User", "Control Power USB", "Central Print Unit"], fr: ["Unité centrale de traitement", "Utilisateur personnel", "Contrôle USB", "Unité d'impression"], ar: ["وحدة المعالجة المركزية", "مستخدم الحاسوب", "منفذ الطاقة", "وحدة الطباعة"] },
        answer: 0,
        hint: { en: "It is often called the brain of the computer.", fr: "On l'appelle souvent le cerveau de l'ordinateur.", ar: "تسمى غالباً عقل الحاسوب." },
        explanation: { en: "The CPU executes instructions and processes data, so it is the central processing unit.", fr: "Le CPU exécute les instructions et traite les données, c'est l'unité centrale de traitement.", ar: "تقوم CPU بتنفيذ التعليمات ومعالجة البيانات، لذلك تسمى وحدة المعالجة المركزية." },
      },
      {
        id: "i-e-2",
        prompt: { en: "Which device is used to enter text?", fr: "Quel périphérique sert à saisir du texte ?", ar: "أي جهاز يُستعمل لإدخال النصوص؟" },
        options: { en: ["Keyboard", "Monitor", "Speaker", "Printer"], fr: ["Clavier", "Écran", "Haut-parleur", "Imprimante"], ar: ["لوحة المفاتيح", "الشاشة", "مكبر الصوت", "الطابعة"] },
        answer: 0,
        hint: { en: "It has letters and numbers.", fr: "Il contient des lettres et des chiffres.", ar: "تحتوي على حروف وأرقام." },
        explanation: { en: "The keyboard is an input device used to type letters, numbers, and commands.", fr: "Le clavier est un périphérique d'entrée pour saisir des lettres, des chiffres et des commandes.", ar: "لوحة المفاتيح جهاز إدخال نستعمله لكتابة الحروف والأرقام والأوامر." },
      },
      {
        id: "i-e-3",
        prompt: { en: "What is an algorithm?", fr: "Qu'est-ce qu'un algorithme ?", ar: "ما الخوارزمية؟" },
        options: { en: ["A random drawing", "A set of ordered steps", "A computer virus", "A screen color"], fr: ["Un dessin au hasard", "Une suite d'étapes ordonnées", "Un virus", "Une couleur d'écran"], ar: ["رسم عشوائي", "مجموعة خطوات مرتبة", "فيروس حاسوبي", "لون الشاشة"] },
        answer: 1,
        hint: { en: "It tells us what to do step by step.", fr: "Il indique quoi faire étape par étape.", ar: "تخبرنا ماذا نفعل خطوة بخطوة." },
        explanation: { en: "An algorithm is a clear ordered set of instructions used to solve a problem.", fr: "Un algorithme est une suite claire et ordonnée d'instructions pour résoudre un problème.", ar: "الخوارزمية هي مجموعة تعليمات واضحة ومرتبة لحل مشكلة معينة." },
      },
      {
        id: "i-e-4",
        prompt: { en: "Which one is an output device?", fr: "Lequel est un périphérique de sortie ?", ar: "أي مما يلي جهاز إخراج؟" },
        options: { en: ["Mouse", "Keyboard", "Monitor", "Scanner"], fr: ["Souris", "Clavier", "Écran", "Scanner"], ar: ["الفأرة", "لوحة المفاتيح", "الشاشة", "الماسح الضوئي"] },
        answer: 2,
        hint: { en: "It shows results to the user.", fr: "Il affiche les résultats à l'utilisateur.", ar: "يعرض النتائج للمستخدم." },
        explanation: { en: "The monitor is an output device because it displays information from the computer.", fr: "L'écran est un périphérique de sortie car il affiche les informations de l'ordinateur.", ar: "الشاشة جهاز إخراج لأنها تعرض المعلومات التي ينتجها الحاسوب." },
      },
      {
        id: "i-e-5",
        prompt: { en: "Why should we use strong passwords?", fr: "Pourquoi utiliser des mots de passe forts ?", ar: "لماذا يجب استعمال كلمات مرور قوية؟" },
        options: { en: ["To protect accounts", "To slow the screen", "To delete files", "To turn off Wi-Fi"], fr: ["Protéger les comptes", "Ralentir l'écran", "Supprimer les fichiers", "Éteindre le Wi-Fi"], ar: ["لحماية الحسابات", "لإبطاء الشاشة", "لحذف الملفات", "لإطفاء الويفي"] },
        answer: 0,
        hint: { en: "Security protects personal information.", fr: "La sécurité protège les informations personnelles.", ar: "الأمن الرقمي يحمي المعلومات الشخصية." },
        explanation: { en: "Strong passwords make it harder for others to access your accounts and personal data.", fr: "Les mots de passe forts rendent l'accès à tes comptes et données plus difficile.", ar: "كلمات المرور القوية تصعّب على الآخرين الدخول إلى حساباتك وبياناتك الشخصية." },
      },
    ],
  },
  french: {
    easy: [
      {
        id: "f-e-1",
        prompt: { en: "Choose the correct plural: un journal → des ___", fr: "Choisis le bon pluriel : un journal → des ___", ar: "اختر الجمع الصحيح: un journal → des ___" },
        options: { en: ["journals", "journaux", "journales", "journal"], fr: ["journals", "journaux", "journales", "journal"], ar: ["journals", "journaux", "journales", "journal"] },
        answer: 1,
        hint: { en: "Many French words ending in -al become -aux.", fr: "Beaucoup de mots en -al deviennent -aux.", ar: "كثير من الكلمات الفرنسية المنتهية بـ al تصبح aux في الجمع." },
        explanation: { en: "'Journal' becomes 'journaux' in the plural because many -al endings change to -aux.", fr: "'Journal' devient 'journaux' au pluriel car beaucoup de mots en -al deviennent -aux.", ar: "كلمة 'journal' تصبح 'journaux' في الجمع لأن كثيراً من الكلمات المنتهية بـ al تتحول إلى aux." },
      },
      {
        id: "f-e-2",
        prompt: { en: "Which word is feminine?", fr: "Quel mot est féminin ?", ar: "أي كلمة مؤنثة في الفرنسية؟" },
        options: { en: ["le livre", "la table", "le stylo", "le cahier"], fr: ["le livre", "la table", "le stylo", "le cahier"], ar: ["le livre", "la table", "le stylo", "le cahier"] },
        answer: 1,
        hint: { en: "Look at the article.", fr: "Regarde l'article.", ar: "انظر إلى أداة التعريف." },
        explanation: { en: "'La' is a feminine article, so 'la table' is feminine.", fr: "'La' est un article féminin, donc 'la table' est féminin.", ar: "الأداة 'la' تستعمل للمؤنث، لذلك 'la table' كلمة مؤنثة." },
      },
      {
        id: "f-e-3",
        prompt: { en: "Complete: Je ___ au collège.", fr: "Complète : Je ___ au collège.", ar: "أكمل: Je ___ au collège." },
        options: { en: ["vas", "va", "vais", "vont"], fr: ["vas", "va", "vais", "vont"], ar: ["vas", "va", "vais", "vont"] },
        answer: 2,
        hint: { en: "With 'je', the verb aller becomes 'vais'.", fr: "Avec 'je', le verbe aller devient 'vais'.", ar: "مع الضمير je نصرف الفعل aller إلى vais." },
        explanation: { en: "The correct conjugation is 'je vais', so the sentence is 'Je vais au collège'.", fr: "La conjugaison correcte est 'je vais', donc la phrase est 'Je vais au collège'.", ar: "التصريف الصحيح هو 'je vais'، لذلك الجملة الصحيحة: Je vais au collège." },
      },
      {
        id: "f-e-4",
        prompt: { en: "What is the opposite of 'grand'?", fr: "Quel est le contraire de 'grand' ?", ar: "ما ضد كلمة 'grand'؟" },
        options: { en: ["petit", "beau", "rapide", "rouge"], fr: ["petit", "beau", "rapide", "rouge"], ar: ["petit", "beau", "rapide", "rouge"] },
        answer: 0,
        hint: { en: "It means small.", fr: "Cela signifie petit.", ar: "تعني صغير." },
        explanation: { en: "The opposite of 'grand' is 'petit'.", fr: "Le contraire de 'grand' est 'petit'.", ar: "ضد كلمة 'grand' هو 'petit'." },
      },
      {
        id: "f-e-5",
        prompt: { en: "Which sentence is in the present tense?", fr: "Quelle phrase est au présent ?", ar: "أي جملة في زمن المضارع؟" },
        options: { en: ["Il mange.", "Il a mangé.", "Il mangera.", "Il mangeait."], fr: ["Il mange.", "Il a mangé.", "Il mangera.", "Il mangeait."], ar: ["Il mange.", "Il a mangé.", "Il mangera.", "Il mangeait."] },
        answer: 0,
        hint: { en: "Present describes what happens now.", fr: "Le présent décrit ce qui se passe maintenant.", ar: "المضارع يصف ما يحدث الآن." },
        explanation: { en: "'Il mange' is present tense. The other forms are past, future, or imperfect.", fr: "'Il mange' est au présent. Les autres formes sont passé, futur ou imparfait.", ar: "'Il mange' في المضارع، أما الباقي فهي أزمنة ماضية أو مستقبلية." },
      },
    ],
  },
  history: {
    easy: [
      {
        id: "h-e-1",
        prompt: { en: "What does a map scale help us know?", fr: "À quoi sert l'échelle d'une carte ?", ar: "بماذا تساعدنا مقاييس الخريطة؟" },
        options: { en: ["Real distances", "Weather only", "Population names", "Colors only"], fr: ["Les distances réelles", "La météo seulement", "Les noms de population", "Les couleurs seulement"], ar: ["المسافات الحقيقية", "الطقس فقط", "أسماء السكان", "الألوان فقط"] },
        answer: 0,
        hint: { en: "It links map distance to real distance.", fr: "Elle relie la distance sur la carte à la distance réelle.", ar: "يربط بين المسافة على الخريطة والمسافة الحقيقية." },
        explanation: { en: "The map scale lets us convert a distance measured on the map into a real distance on the ground.", fr: "L'échelle permet de convertir une distance sur la carte en distance réelle.", ar: "مقياس الخريطة يساعدنا على تحويل المسافة على الخريطة إلى مسافة حقيقية على الأرض." },
      },
      {
        id: "h-e-2",
        prompt: { en: "Which direction is usually at the top of a map?", fr: "Quelle direction est généralement en haut d'une carte ?", ar: "أي اتجاه يكون غالباً في أعلى الخريطة؟" },
        options: { en: ["South", "North", "West", "East"], fr: ["Sud", "Nord", "Ouest", "Est"], ar: ["الجنوب", "الشمال", "الغرب", "الشرق"] },
        answer: 1,
        hint: { en: "Look at the compass rose.", fr: "Regarde la rose des vents.", ar: "انظر إلى وردة الاتجاهات." },
        explanation: { en: "On most maps, north is placed at the top unless the map says otherwise.", fr: "Sur la plupart des cartes, le nord est placé en haut sauf indication contraire.", ar: "في أغلب الخرائط يوضع اتجاه الشمال في الأعلى ما لم تذكر الخريطة غير ذلك." },
      },
      {
        id: "h-e-3",
        prompt: { en: "What is a timeline used for?", fr: "À quoi sert une frise chronologique ?", ar: "لماذا نستعمل الخط الزمني؟" },
        options: { en: ["Ordering events by time", "Measuring temperature", "Drawing rivers", "Counting money"], fr: ["Classer les événements dans le temps", "Mesurer la température", "Dessiner les rivières", "Compter l'argent"], ar: ["ترتيب الأحداث زمنياً", "قياس الحرارة", "رسم الأنهار", "عد النقود"] },
        answer: 0,
        hint: { en: "Chronology means time order.", fr: "Chronologie signifie ordre du temps.", ar: "التسلسل الزمني يعني ترتيب الأحداث حسب الزمن." },
        explanation: { en: "A timeline organizes events from older to newer so we understand their order.", fr: "Une frise chronologique organise les événements du plus ancien au plus récent.", ar: "الخط الزمني يرتب الأحداث من الأقدم إلى الأحدث لفهم تسلسلها." },
      },
      {
        id: "h-e-4",
        prompt: { en: "Which element shows the meaning of map symbols?", fr: "Quel élément explique les symboles d'une carte ?", ar: "أي عنصر يشرح رموز الخريطة؟" },
        options: { en: ["Legend", "Title only", "Border", "Page number"], fr: ["La légende", "Le titre seulement", "La bordure", "Le numéro de page"], ar: ["المفتاح", "العنوان فقط", "الإطار", "رقم الصفحة"] },
        answer: 0,
        hint: { en: "It explains colors and signs.", fr: "Elle explique les couleurs et les signes.", ar: "يشرح الألوان والرموز." },
        explanation: { en: "The legend explains what each color, line, and symbol on a map means.", fr: "La légende explique la signification des couleurs, lignes et symboles.", ar: "مفتاح الخريطة يشرح معنى كل لون أو خط أو رمز على الخريطة." },
      },
      {
        id: "h-e-5",
        prompt: { en: "What is a historical source?", fr: "Qu'est-ce qu'une source historique ?", ar: "ما هو المصدر التاريخي؟" },
        options: { en: ["Evidence about the past", "A math formula", "A weather app", "A video game"], fr: ["Une preuve sur le passé", "Une formule mathématique", "Une application météo", "Un jeu vidéo"], ar: ["دليل حول الماضي", "صيغة رياضية", "تطبيق طقس", "لعبة فيديو"] },
        answer: 0,
        hint: { en: "It helps historians know what happened.", fr: "Elle aide les historiens à savoir ce qui s'est passé.", ar: "يساعد المؤرخين على معرفة ما حدث." },
        explanation: { en: "A historical source is a document, object, image, or testimony that gives information about the past.", fr: "Une source historique est un document, objet, image ou témoignage qui informe sur le passé.", ar: "المصدر التاريخي وثيقة أو أثر أو صورة أو شهادة تعطينا معلومات عن الماضي." },
      },
    ],
  },
  islamic: {
    easy: [
      {
        id: "is-e-1",
        prompt: { en: "How many obligatory daily prayers are there in Islam?", fr: "Combien de prières obligatoires par jour en Islam ?", ar: "كم عدد الصلوات المفروضة في اليوم؟" },
        options: { en: ["Three", "Five", "Seven", "Ten"], fr: ["Trois", "Cinq", "Sept", "Dix"], ar: ["ثلاث", "خمس", "سبع", "عشر"] },
        answer: 1,
        hint: { en: "They are Fajr, Dhuhr, Asr, Maghrib, and Isha.", fr: "Ce sont Fajr, Dhuhr, Asr, Maghrib et Isha.", ar: "هي الفجر والظهر والعصر والمغرب والعشاء." },
        explanation: { en: "Muslims perform five obligatory prayers every day: Fajr, Dhuhr, Asr, Maghrib, and Isha.", fr: "Les musulmans accomplissent cinq prières obligatoires par jour : Fajr, Dhuhr, Asr, Maghrib et Isha.", ar: "عدد الصلوات المفروضة خمس: الفجر والظهر والعصر والمغرب والعشاء." },
      },
      {
        id: "is-e-2",
        prompt: { en: "What is honesty called in Arabic Islamic ethics?", fr: "Comment appelle-t-on l'honnêteté en arabe dans l'éthique islamique ?", ar: "ماذا تسمى قيمة الصدق في الأخلاق الإسلامية؟" },
        options: { en: ["الصدق", "الغش", "الكذب", "الإهمال"], fr: ["الصدق", "الغش", "الكذب", "الإهمال"], ar: ["الصدق", "الغش", "الكذب", "الإهمال"] },
        answer: 0,
        hint: { en: "It is the opposite of lying.", fr: "C'est le contraire du mensonge.", ar: "هو ضد الكذب." },
        explanation: { en: "Honesty is 'الصدق', a central value because it builds trust between people.", fr: "L'honnêteté est 'الصدق', une valeur essentielle car elle construit la confiance.", ar: "الصدق قيمة أساسية لأنه يبني الثقة بين الناس، وهو ضد الكذب." },
      },
      {
        id: "is-e-3",
        prompt: { en: "What is Zakat mainly meant to do?", fr: "Quel est l'objectif principal de la zakat ?", ar: "ما الهدف الأساسي من الزكاة؟" },
        options: { en: ["Help those in need", "Buy games", "Avoid study", "Decorate homes"], fr: ["Aider les nécessiteux", "Acheter des jeux", "Éviter l'étude", "Décorer les maisons"], ar: ["مساعدة المحتاجين", "شراء الألعاب", "تجنب الدراسة", "تزيين البيوت"] },
        answer: 0,
        hint: { en: "It supports solidarity.", fr: "Elle soutient la solidarité.", ar: "تدعم التكافل." },
        explanation: { en: "Zakat helps people in need and strengthens solidarity in society.", fr: "La zakat aide les personnes dans le besoin et renforce la solidarité sociale.", ar: "الزكاة تساعد المحتاجين وتقوي التكافل داخل المجتمع." },
      },
      {
        id: "is-e-4",
        prompt: { en: "Which book was revealed to Prophet Muhammad?", fr: "Quel livre a été révélé au Prophète Mohammed ?", ar: "ما الكتاب الذي أنزل على النبي محمد ﷺ؟" },
        options: { en: ["The Quran", "The Torah", "A dictionary", "A history atlas"], fr: ["Le Coran", "La Torah", "Un dictionnaire", "Un atlas historique"], ar: ["القرآن الكريم", "التوراة", "قاموس", "أطلس تاريخي"] },
        answer: 0,
        hint: { en: "It is the holy book of Islam.", fr: "C'est le livre sacré de l'Islam.", ar: "هو كتاب الإسلام المقدس." },
        explanation: { en: "The Quran was revealed to Prophet Muhammad and is the holy book of Islam.", fr: "Le Coran a été révélé au Prophète Mohammed et c'est le livre sacré de l'Islam.", ar: "القرآن الكريم أنزل على النبي محمد ﷺ وهو كتاب الإسلام المقدس." },
      },
      {
        id: "is-e-5",
        prompt: { en: "What should a student do when trusted with something?", fr: "Que doit faire un élève lorsqu'on lui confie quelque chose ?", ar: "ماذا يجب على التلميذ إذا ائتُمن على شيء؟" },
        options: { en: ["Keep the trust", "Hide it forever", "Break it", "Lie about it"], fr: ["Respecter la confiance", "Le cacher pour toujours", "Le casser", "Mentir"], ar: ["يحافظ على الأمانة", "يخفيه دائماً", "يكسره", "يكذب بشأنه"] },
        answer: 0,
        hint: { en: "This is called amanah.", fr: "Cela s'appelle l'amanah.", ar: "هذه تسمى الأمانة." },
        explanation: { en: "Keeping trust is amanah, an important Islamic value in school and daily life.", fr: "Respecter la confiance est l'amanah, une valeur islamique importante à l'école et dans la vie.", ar: "حفظ الأمانة خلق إسلامي مهم في المدرسة والحياة اليومية." },
      },
    ],
  },
}

// Generic, subject-aware fallback questions so every combination is playable.
function fallbackQuestions(subject: SubjectId, difficulty: Difficulty): Question[] {
  const base: Omit<Question, "id">[] = [
    {
      prompt: {
        en: "Which study habit helps you remember more?",
        fr: "Quelle habitude d'étude aide à mieux retenir ?",
        ar: "أي عادة دراسية تساعدك على التذكّر أكثر؟",
      },
      options: {
        en: ["Cramming once", "Spaced practice", "Skipping review", "Reading silently once"],
        fr: ["Bachoter une fois", "Pratique espacée", "Sauter la révision", "Lire en silence une fois"],
        ar: ["الحشو مرة واحدة", "المراجعة المتباعدة", "تجاهل المراجعة", "القراءة الصامتة مرة"],
      },
      answer: 1,
      hint: { en: "Reviewing over time beats one long session.", fr: "Réviser dans le temps vaut mieux qu'une longue séance.", ar: "المراجعة على مراحل أفضل من جلسة طويلة." },
    },
    {
      prompt: {
        en: "A good way to check understanding is to…",
        fr: "Une bonne façon de vérifier sa compréhension est de…",
        ar: "إحدى الطرق الجيدة للتحقق من الفهم هي…",
      },
      options: {
        en: ["Teach it to someone", "Ignore mistakes", "Copy answers", "Guess randomly"],
        fr: ["L'expliquer à quelqu'un", "Ignorer les erreurs", "Copier les réponses", "Deviner au hasard"],
        ar: ["أن تشرحها لشخص آخر", "تجاهل الأخطاء", "نسخ الإجابات", "التخمين عشوائياً"],
      },
      answer: 0,
      hint: { en: "Explaining reveals gaps in knowledge.", fr: "Expliquer révèle les lacunes.", ar: "الشرح يكشف الثغرات." },
    },
    {
      prompt: {
        en: "Which is the best first step to solve a problem?",
        fr: "Quelle est la meilleure première étape pour résoudre un problème ?",
        ar: "ما أفضل خطوة أولى لحل مشكلة؟",
      },
      options: {
        en: ["Understand the question", "Write any answer", "Skip it", "Wait for help"],
        fr: ["Comprendre la question", "Écrire n'importe quoi", "Le sauter", "Attendre de l'aide"],
        ar: ["فهم السؤال", "كتابة أي إجابة", "تخطيه", "انتظار المساعدة"],
      },
      answer: 0,
      hint: { en: "You can't solve what you don't understand.", fr: "On ne résout pas ce qu'on ne comprend pas.", ar: "لا يمكنك حل ما لا تفهمه." },
    },
    {
      prompt: {
        en: "Keeping a daily learning streak mainly builds…",
        fr: "Garder une série d'apprentissage quotidienne développe surtout…",
        ar: "الحفاظ على سلسلة تعلّم يومية يبني أساساً…",
      },
      options: {
        en: ["Consistency", "Luck", "Confusion", "Boredom"],
        fr: ["La régularité", "La chance", "La confusion", "L'ennui"],
        ar: ["الانتظام", "الحظ", "الارتباك", "الملل"],
      },
      answer: 0,
      hint: { en: "Small steps every day add up.", fr: "De petits pas chaque jour comptent.", ar: "الخطوات الصغيرة اليومية تتراكم." },
    },
    {
      prompt: {
        en: "When you get an answer wrong, the smartest move is to…",
        fr: "Quand tu te trompes, le plus intelligent est de…",
        ar: "عندما تخطئ في إجابة، أذكى تصرف هو…",
      },
      options: {
        en: ["Learn why and retry", "Give up", "Get angry", "Hide it"],
        fr: ["Comprendre pourquoi et réessayer", "Abandonner", "Se fâcher", "Le cacher"],
        ar: ["معرفة السبب وإعادة المحاولة", "الاستسلام", "الغضب", "إخفاؤه"],
      },
      answer: 0,
      hint: { en: "Mistakes are data for improvement.", fr: "Les erreurs sont des informations pour progresser.", ar: "الأخطاء معلومات للتحسّن." },
    },
  ]
  return base.map((q, i) => ({ ...q, id: `${subject}-${difficulty}-fb-${i}` }))
}

export function getQuestions(subject: SubjectId, difficulty: Difficulty, count: number): Question[] {
  const specific = bank[subject]?.[difficulty]
  if (subject === "english" && specific?.length) {
    return specific
  }

  const custom = loadCustomQuestions().filter((q) => q.subject === subject && q.difficulty === difficulty)
  const subjectQuestions = Object.values(bank[subject] ?? {}).flat()
  const basePool = specific && specific.length ? specific : subjectQuestions.length ? subjectQuestions : fallbackQuestions(subject, difficulty)
  const pool = [...custom, ...basePool]
  const result: Question[] = []
  let i = 0
  while (result.length < count) {
    result.push(pool[i % pool.length])
    i++
  }
  return shuffle(result).slice(0, count)
}

export function getQuestionExplanation(question: Question, locale: Locale) {
  if (question.explanation?.[locale]) return question.explanation[locale]
  return question.hint[locale]
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
