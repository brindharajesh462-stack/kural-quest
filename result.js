// =====================================
// KURAL QUEST - RESULT PAGE
// =====================================


// =====================================
// GET SAVED DETAILS
// =====================================

const visitorName = sessionStorage.getItem("visitorName");
const kuralNumber = sessionStorage.getItem("kuralNumber");
const kural = sessionStorage.getItem("kural");
const meaning = sessionStorage.getItem("meaning");
const story = sessionStorage.getItem("story");
const message = sessionStorage.getItem("message");


// =====================================
// DISPLAY VISITOR NAME
// =====================================

const displayName = visitorName || "நண்பரே";

document.getElementById("visitorGreeting").innerText =
    "🌸 வாழ்த்துகள், " + displayName + "! 🌸";


// =====================================
// DISPLAY KURAL NUMBER
// =====================================

document.getElementById("resultKuralNumber").innerText =
    "திருக்குறள் எண்: " + (kuralNumber || "தகவல் இல்லை");


// =====================================
// DISPLAY THIRUKKURAL
// =====================================

document.getElementById("resultKural").innerText =
    kural || "திருக்குறள் விவரம் கிடைக்கவில்லை";


// =====================================
// DISPLAY MEANING
// =====================================

document.getElementById("resultMeaning").innerText =
    meaning || "பொருள் கிடைக்கவில்லை";


// =====================================
// DISPLAY PERSONALIZED STORY
// =====================================

let personalizedStory = story || "கதை கிடைக்கவில்லை.";

// Replace {name} with visitor name

personalizedStory = personalizedStory.replace(
    /\{name\}/g,
    visitorName || "நண்பன்"
);

document.getElementById("resultStory").innerText =
    personalizedStory;


// =====================================
// DISPLAY LIFE LESSON
// =====================================

document.getElementById("resultMessage").innerText =
    message || "நல்ல பழக்கங்களைக் கற்றுக்கொள்வோம்!";


// =====================================
// END OF RESULT PAGE
// =====================================s