/* ================= NOVA AI v3 - COMPLETE UPGRADE ================= */

const STORAGE_KEY = "roboData_v3";

/* ================= DEFAULT KNOWLEDGE ================= */

const defaultKnowledge = [{
        keys: ["hi", "hello"],
        reply: "Hi human 👋\nI’m NOVA\nYour JPNCE Assistant 🤖"
    },

    {
        keys: ["btech", "BTECH", "b-tech"],
        reply: "BTech is a 4-year engineering program 🎓\nIt contains 8 semesters\nIncludes practical + theory subjects"
    },

    {
        keys: ["semester", "sem", "sems", "semisters", "semister"],
        reply: "There are 8 semesters in BTech\nEach year has 2 semesters"
    },

    {
        keys: ["html"],
        reply: "HTML builds website structure 🧱\nUsed to create headings\nParagraphs\nButtons\nForms"
    },

    {
        keys: ["css"],
        reply: "CSS adds style 🎨\nColors\nAnimations\nLayouts\nResponsive design"
    },

    {
        keys: ["javascript"],
        reply: "JavaScript makes websites interactive ⚡\nHandles events\nCreates dynamic content\nConnects backend APIs"
    },

    {
        keys: ["chairman"],
        reply: "Chairman of JPNCE:\nRavi Kumar"
    },

    {
        keys: ["courses", "course"],
        reply: "Courses in JPNCE:\n1. AIML\n2. CSE\n3. DS\n4. Mechanical\n5. ECE\n6. EEE\n7. Civil\n8. Cyber Security (soon)"
    },

    {
        keys: ["collaboration", "collaborations", "collabs", "skills"],
        reply: "JPNCE Collaborations:\nNXT-WAVE\nIBM\nTASK\nProvides Skill Development Training"
    },

    {
        keys: ["canteen", "food"],
        reply: "Canteen Location:\nBackside of College\nWalk 80 meters West from Main Gate\nAvailable:\nSnacks\nMeals\nCool drinks"
    },

    {
        keys: ["hod", "hods", "HOD", "HODS"],
        reply: "HOD Details:\nAIML - Jamuna\nOther departments available in office"
    },

    {
        keys: ["department", "departments"],
        reply: "Available Departments:\nAIML\nCSE\nDS\nMECH\nCIVIL\nECE\nEEE"
    },

    {
        keys: ["aiml", "ai"],
        reply: "AIML:\nArtificial Intelligence & Machine Learning\nModern technology branch\nAvailable at JPNCE"
    },

    {
        keys: ["faculty", "staff", "teachers"],
        reply: "Faculty Information:\nCSE:\nMATHS - Raghunandan\nDS - Swathi\nCOA - Jamuna\nIT - Aruna\nAIML:\nJava - Priyanka\nDBMS - Rakesh\nDM - Swathi\nIAI - Divya"
    },

    {
        keys: ["developed"],
        reply: "I was created by:\nBhavaniprasad Kondoju\nBTech AIML - JPNCE\nI am NOVA 🤖⚡"
    },

    {
        keys: ["jpnce", "college"],
        reply: "JPNCE:\nJayaprakash Narayan College of Engineering\nLocated in Dharmapur\nEstablished in 1997\nOffers multiple BTech programs"
    },

    {
        keys: ["location", "located"],
        reply: "College Location:\nDharmapur\nMahabubnagar District\nRaichur Road"
    },

    {
        keys: ["bus", "buses", "BUS", "BUSES"],
        reply: "Bus Facilities🚌:\nTotal 10 Buses\nMahabubnagar - 3\nJadcherla - 2\nWanaparthy & Kothakota\nLocal Service Available"
    },

    {
        keys: ["history", "HISTORY", "History"],
        reply: "JPNCE Established:\n1997\nMaintained by Chairman Ravi Kumar"
    },

    {
        keys: ["placements", "PLACEMENTS", "Placements", "placement"],
        reply: "PLACEMENTS are good in our college\nBased on the branch.\nRecently 3 of our students placed at the top companies,like\nINFOSYS\nThreadsIT"
    },

    {
        keys: ["Events", "event", "EVENT", "events", "FESTS", "FEST", "fests", "fest"],
        reply: "We celebrate events and cultural fests more every year🔥🎨\nThe events we celebrate:\nSankranthi fest🤩\nFood fest😋🍔🍲\nCulturals fest🕺💃\nHoli fest💕\nART fest✒️\nBathukamma❤️\nSports_Tournaments ⛹️🏏🎮"
    },

    {
        keys: ["javascript"],
        reply: "JavaScript makes websites interactive ⚡\nHandles events\nCreates dynamic content\nConnects backend APIs"
    },









];

/* ================= STORAGE ================= */

function loadKnowledge() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return data && Array.isArray(data) ? data : defaultKnowledge;
    } catch {
        return defaultKnowledge;
    }
}

let knowledge = loadKnowledge();

/* ================= CHAT TOGGLE ================= */

const toggleBtn = document.getElementById("chatToggle");
const chatbot = document.getElementById("chatbot");

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        chatbot.style.display =
            chatbot.style.display === "flex" ? "none" : "flex";
    });
}

/* ================= ENTER KEY SUPPORT ================= */

document.getElementById("userInput").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

/* ================= SEND MESSAGE ================= */

function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    showTyping();

    setTimeout(() => {
        const reply = getReply(text);
        removeTyping();
        addMessage(reply, "bot");
    }, 500);
}

/* ================= MESSAGE DISPLAY ================= */

function addMessage(text, cls) {
    const box = document.getElementById("chatBody");
    const div = document.createElement("div");
    div.className = cls;

    if (cls === "bot") {
        const lines = formatReply(text);

        const ul = document.createElement("ul");

        lines.forEach((line, index) => {
            setTimeout(() => {
                const li = document.createElement("li");
                li.textContent = line;
                ul.appendChild(li);
                box.scrollTop = box.scrollHeight;
            }, index * 250);
        });

        div.appendChild(ul);
    } else {
        div.textContent = text;
    }

    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

/* ================= FORMAT REPLY ================= */

function formatReply(text) {
    return text
        .split(/\n|\d+\./)
        .map(line => line.trim())
        .filter(line => line.length > 0);
}

/* ================= TYPING EFFECT ================= */

function showTyping() {
    const box = document.getElementById("chatBody");
    const typing = document.createElement("div");
    typing.className = "bot typing";
    typing.id = "typing";
    typing.textContent = "NOVA is typing...";
    box.appendChild(typing);
    box.scrollTop = box.scrollHeight;
}

function removeTyping() {
    const typing = document.getElementById("typing");
    if (typing) typing.remove();
}

/* ================= SMART MATCHING ENGINE ================= */

function cleanText(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(" ")
        .filter(Boolean);
}

function getReply(message) {
    const words = cleanText(message);

    let bestMatch = null;
    let highestScore = 0;

    knowledge.forEach(item => {
        let score = 0;

        item.keys.forEach(key => {
            if (words.includes(key.toLowerCase())) {
                score++;
            }
        });

        if (score > highestScore) {
            highestScore = score;
            bestMatch = item;
        }
    });

    if (highestScore > 0) {
        return bestMatch.reply;
    }

    return learnNew(message);
}

/* ================= LEARNING SYSTEM ================= */

function learnNew(question) {
    const answer = prompt("Teach NOVA 🤖\nEnter reply in line-by-line format:");

    if (!answer) {
        return "I don’t know that yet 🤔\nTry asking differently.";
    }

    const newEntry = {
        keys: cleanText(question),
        reply: answer
    };

    knowledge.push(newEntry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(knowledge));

    return "New knowledge saved successfully 🧠✨";
}