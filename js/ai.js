/* -------------------------------------------------------------
   MP Citizen Portal 2.0 - AI Chatbot & Voice Core Engine
   ------------------------------------------------------------- */

// FAQ Database for AI responses
const AIFaqDatabase = {
    greetings: [
        "Namaste! I am your MP Digital Sevak. How can I help you today? You can ask about Samagra ID, scholarships, crop insurance, or Ladli Behna Yojana.",
        "Hello! I am your AI assistant. I can guide you through the Madhya Pradesh government services. What are you looking to apply for today?"
    ],
    samagra: "To apply for or update a Samagra ID, you can go to the Samagra Portal (samagra.gov.in). You will need your Aadhaar card and a registered mobile number for e-KYC. I can redirect you to the Samagra service page if you wish.",
    scholarship: "Madhya Pradesh offers various scholarships such as MPTAAS and MPDTE for ST/SC/OBC and General category students. You can apply directly through the Student Dashboard using your Samagra ID and income certificate.",
    kisan: "Under the PM Kisan Kalyan Yojana, eligible farmers receive financial assistance of ₹6,000 per year in three installments. You can register via the Farmer Dashboard or the PM Kisan Portal with your Land records (Khasra/Khateoni).",
    behna: "The Chief Minister Ladli Behna Yojana provides ₹1,250 monthly directly to the bank accounts of married women aged 21-60. Registration requires Samagra KYC, Aadhaar, and a bank account linked to DBT (Direct Benefit Transfer).",
    license: "For driving license services, you can apply through the Parivahan Portal linked on our services page. First, register for a Learner's License, pay the fees, and book a test slot.",
    domicile: "Domicile certificates (मूल निवासी) verify your residence in MP. You can apply online via the MP e-District portal or at any Lok Seva Kendra. The processing time is typically 7-15 days.",
    help: "I can help you search services, explain eligibility for government schemes, track applications, or register complaints. Type keywords like 'women', 'agriculture', 'education', or 'complaint'."
};

// Document Load Listener
document.addEventListener("DOMContentLoaded", () => {
    initAIChat();
});

function initAIChat() {
    const bubble = document.getElementById("ai-bubble");
    const chatWindow = document.getElementById("ai-chat-window");
    const closeBtn = document.getElementById("ai-close-chat");
    const sendBtn = document.getElementById("ai-send-message");
    const inputField = document.getElementById("ai-input-text");
    const messagesContainer = document.getElementById("ai-chat-messages-box");
    const voiceInputBtn = document.getElementById("ai-voice-input-btn");

    if (!bubble || !chatWindow) return;

    // Toggle Chat Window
    bubble.addEventListener("click", () => {
        chatWindow.classList.toggle("open");
        if (chatWindow.classList.contains("open")) {
            inputField.focus();
            // Send initial bot greeting if empty
            if (messagesContainer.children.length === 0) {
                simulateBotResponse("greetings");
            }
        }
    });

    closeBtn.addEventListener("click", () => {
        chatWindow.classList.remove("open");
    });

    // Send Message Handlers
    sendBtn.addEventListener("click", () => {
        sendMessage(inputField.value);
    });

    inputField.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage(inputField.value);
        }
    });

    // Voice Input Speech Recognition Trigger
    if (voiceInputBtn) {
        voiceInputBtn.addEventListener("click", () => {
            startSpeechRecognition((text) => {
                inputField.value = text;
                sendMessage(text);
            });
        });
    }

    // AI Suggestions Quick Chips
    document.querySelectorAll(".quick-prompt-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            sendMessage(chip.textContent.trim());
        });
    });

    function sendMessage(text) {
        const cleanedText = text.trim();
        if (!cleanedText) return;

        // Render User Message
        appendMessage(cleanedText, "user");
        inputField.value = "";

        // Parse query and answer
        setTimeout(() => {
            processQuery(cleanedText);
        }, 800);
    }

    function processQuery(query) {
        const lowerQuery = query.toLowerCase();
        let matchedKey = "help";

        if (lowerQuery.includes("hello") || lowerQuery.includes("hi") || lowerQuery.includes("namaste") || lowerQuery.includes("hey")) {
            matchedKey = "greetings";
        } else if (lowerQuery.includes("samagra") || lowerQuery.includes("family id")) {
            matchedKey = "samagra";
        } else if (lowerQuery.includes("scholarship") || lowerQuery.includes("mptaas") || lowerQuery.includes("student") || lowerQuery.includes("education")) {
            matchedKey = "scholarship";
        } else if (lowerQuery.includes("kisan") || lowerQuery.includes("farmer") || lowerQuery.includes("crop") || lowerQuery.includes("mandi")) {
            matchedKey = "kisan";
        } else if (lowerQuery.includes("behna") || lowerQuery.includes("ladli") || lowerQuery.includes("women")) {
            matchedKey = "behna";
        } else if (lowerQuery.includes("license") || lowerQuery.includes("driving") || lowerQuery.includes("parivahan")) {
            matchedKey = "license";
        } else if (lowerQuery.includes("domicile") || lowerQuery.includes("residence") || lowerQuery.includes("niwasi")) {
            matchedKey = "domicile";
        }

        simulateBotResponse(matchedKey);
    }

    function simulateBotResponse(key) {
        // Show Typing Indicator
        const typingIndicator = document.createElement("div");
        typingIndicator.className = "chat-msg bot typing";
        typingIndicator.innerHTML = `
            <div class="ai-typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        messagesContainer.appendChild(typingIndicator);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Resolve response text
        let answer = AIFaqDatabase[key];
        if (Array.isArray(answer)) {
            // Pick a random greeting
            answer = answer[Math.floor(Math.random() * answer.length)];
        }

        // Simulate network delay
        setTimeout(() => {
            typingIndicator.remove();
            appendMessage(answer, "bot");
            
            // Speak response if user prefers voice output (Optional accessibility toggle)
            if (AppState.currentLanguage === "EN") {
                speakAudioResponse(answer);
            }
        }, 1200);
    }

    function appendMessage(text, sender) {
        const msgDiv = document.createElement("div");
        msgDiv.className = `chat-msg ${sender}`;
        
        // Render text + optional speak button for bots
        if (sender === "bot") {
            msgDiv.innerHTML = `
                <div>${text}</div>
                <button class="ai-audio-speaker-btn" style="position: absolute; right: 8px; bottom: 4px; font-size: 11px; opacity: 0.6; cursor: pointer; color: var(--text-secondary);" title="Speak Response">
                    <i class="fas fa-volume-up"></i>
                </button>
            `;
            
            // Attach Speak handler
            msgDiv.querySelector(".ai-audio-speaker-btn").addEventListener("click", () => {
                speakAudioResponse(text);
            });
        } else {
            msgDiv.textContent = text;
        }

        messagesContainer.appendChild(msgDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

/* -------------------------------------------------------------
   Web Speech Synthesis (Text-to-Speech)
   ------------------------------------------------------------- */
function speakAudioResponse(text) {
    if (!('speechSynthesis' in window)) {
        console.warn("Speech Synthesis is not supported in this browser.");
        return;
    }

    // Cancel currently speaking voices
    window.speechSynthesis.cancel();

    // Remove emoji icons and special characters for clear reading
    const cleanText = text.replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Detect language of text for Hindi voice
    if (AppState.currentLanguage === "HI" || cleanText.match(/[\u0900-\u097F]/)) {
        utterance.lang = "hi-IN";
    } else {
        utterance.lang = "en-IN";
    }

    // Find custom voices (selects nationalized sounding voice if available)
    const voices = window.speechSynthesis.getVoices();
    const selectedVoice = voices.find(voice => voice.lang.includes(utterance.lang));
    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }

    window.speechSynthesis.speak(utterance);
}

/* -------------------------------------------------------------
   Web Speech Recognition (Speech-to-Text)
   ------------------------------------------------------------- */
function startSpeechRecognition(callback) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
        showToast("Speech recognition is not supported in this browser. Try Chrome/Edge.", "error");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.lang = AppState.currentLanguage === "HI" ? "hi-IN" : "en-IN";

    showToast("Listening... Speak now.", "info");

    recognition.onstart = () => {
        // Visual indicator on microphone icon could be activated
    };

    recognition.onerror = (event) => {
        console.error("Speech Recognition Error: ", event.error);
        showToast("Voice input failed. Please type your query.", "error");
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        showToast(`Voice Query Recognized: "${transcript}"`, "success");
        if (callback) callback(transcript);
    };

    recognition.start();
}
