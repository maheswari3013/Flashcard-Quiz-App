/* ==========================================================================
   Memora Flashcard Quiz App Logic & State Management (Defensive & Robust)
   ========================================================================== */

// 1. Global Error Boundary for Debugging
window.addEventListener('error', function(e) {
    console.error("Global JS Error: ", e);
    const errorDiv = document.getElementById('js-error-banner') || document.createElement('div');
    errorDiv.id = 'js-error-banner';
    errorDiv.style.position = 'fixed';
    errorDiv.style.top = '0';
    errorDiv.style.left = '0';
    errorDiv.style.width = '100%';
    errorDiv.style.background = '#f43f5e';
    errorDiv.style.color = '#ffffff';
    errorDiv.style.padding = '16px';
    errorDiv.style.zIndex = '99999';
    errorDiv.style.fontFamily = 'monospace';
    errorDiv.style.fontSize = '13px';
    errorDiv.style.lineHeight = '1.4';
    errorDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
    errorDiv.innerHTML = `<strong>Memora Runtime Error:</strong> ${e.message}<br><small>Location: ${e.filename}:${e.lineno}:${e.colno}</small>`;
    document.body.appendChild(errorDiv);
});

// Default Seed Flashcards (14 Topics x 4 Cards = 56 Cards)
const DEFAULT_DECK = [
    // 1. Web Development
    {
        id: "seed-web-1",
        topic: "Web Development",
        question: "What is the purpose of the 'DOMContentLoaded' event in JavaScript?",
        answer: "It fires when the HTML document has been completely parsed and all scripts are loaded, without waiting for stylesheets, images, and subframes to finish loading."
    },
    {
        id: "seed-web-2",
        topic: "Web Development",
        question: "What is CSS Glassmorphism?",
        answer: "A design trend characterized by translucent, glass-like elements. It uses 'backdrop-filter: blur()', semi-transparent background colors (e.g. rgba(255, 255, 255, 0.2)), and thin borders to mimic real glass refraction."
    },
    {
        id: "seed-web-3",
        topic: "Web Development",
        question: "What is the difference between 'let', 'const', and 'var' in JavaScript?",
        answer: "'var' is function-scoped and hoisted. 'let' and 'const' are block-scoped and not hoisted in the same way (temporal dead zone). 'const' creates a read-only reference that cannot be reassigned."
    },
    {
        id: "seed-web-4",
        topic: "Web Development",
        question: "What is the event delegation pattern in JavaScript?",
        answer: "A technique where a single event listener is attached to a parent element to manage events for all of its children. It uses event bubbling to catch events at the parent level, which improves memory usage and handles dynamic elements."
    },
    // 2. Python Programming
    {
        id: "seed-py-1",
        topic: "Python Programming",
        question: "What is a list comprehension in Python?",
        answer: "A concise way to create lists. It consists of brackets containing an expression followed by a for clause, then zero or more for or if clauses. Example: [x**2 for x in range(10)]"
    },
    {
        id: "seed-py-2",
        topic: "Python Programming",
        question: "What is the difference between a list and a tuple in Python?",
        answer: "Lists are mutable (can be changed after creation, syntax uses []), while tuples are immutable (cannot be changed, syntax uses ()). Tuples are generally faster and consume less memory."
    },
    {
        id: "seed-py-3",
        topic: "Python Programming",
        question: "What is the __init__ method in Python classes?",
        answer: "It is the constructor method in Python. It is automatically called when a new object of a class is instantiated, allowing the object to initialize its attributes."
    },
    {
        id: "seed-py-4",
        topic: "Python Programming",
        question: "What is a decorator in Python?",
        answer: "A decorator is a design pattern in Python that allows you to modify or extend the behavior of a function or class wrapper without changing its source code. It is represented by the '@decorator_name' syntax."
    },
    // 3. General Science
    {
        id: "seed-sci-1",
        topic: "General Science",
        question: "What is the speed of light in a vacuum?",
        answer: "Approximately 299,792 kilometers per second (or about 186,282 miles per second)."
    },
    {
        id: "seed-sci-2",
        topic: "General Science",
        question: "What gas do plants absorb from the atmosphere for photosynthesis?",
        answer: "Carbon Dioxide (CO2)."
    },
    {
        id: "seed-sci-3",
        topic: "General Science",
        question: "What is the primary function of DNA in living organisms?",
        answer: "DNA (Deoxyribonucleic Acid) stores the genetic instructions and biological blueprint required for the growth, development, functioning, and reproduction of all known living organisms."
    },
    {
        id: "seed-sci-4",
        topic: "General Science",
        question: "What are the three main states of matter?",
        answer: "Solid (fixed shape and volume), Liquid (fixed volume, takes shape of container), and Gas (expands to fill container). Plasma is also considered a state under extreme heat."
    },
    // 4. World Geography
    {
        id: "seed-geo-1",
        topic: "World Geography",
        question: "What is the capital of Japan?",
        answer: "Tokyo."
    },
    {
        id: "seed-geo-2",
        topic: "World Geography",
        question: "Which is the longest river in the world?",
        answer: "The Nile River in Africa (approx. 6,650 km)."
    },
    {
        id: "seed-geo-3",
        topic: "World Geography",
        question: "Which country is both a continent and a country?",
        answer: "Australia."
    },
    {
        id: "seed-geo-4",
        topic: "World Geography",
        question: "What is the largest ocean on Earth?",
        answer: "The Pacific Ocean, covering more than 30% of the Earth's surface."
    },
    // 5. Human Anatomy
    {
        id: "seed-anat-1",
        topic: "Human Anatomy",
        question: "What is the largest organ in the human body?",
        answer: "The skin."
    },
    {
        id: "seed-anat-2",
        topic: "Human Anatomy",
        question: "How many bones are there in an adult human skeleton?",
        answer: "206 bones."
    },
    {
        id: "seed-anat-3",
        topic: "Human Anatomy",
        question: "What is the primary function of red blood cells?",
        answer: "To transport oxygen from the lungs to all the body's tissues and carry carbon dioxide back to the lungs to be exhaled."
    },
    {
        id: "seed-anat-4",
        topic: "Human Anatomy",
        question: "What is the largest bone in the human body?",
        answer: "The femur (thigh bone), which is also the strongest bone."
    },
    // 6. World History
    {
        id: "seed-hist-1",
        topic: "World History",
        question: "In which year did World War I begin?",
        answer: "1914 (it ended in 1918)."
    },
    {
        id: "seed-hist-2",
        topic: "World History",
        question: "Who was the first President of the United States?",
        answer: "George Washington."
    },
    {
        id: "seed-hist-3",
        topic: "World History",
        question: "Who founded the Mongol Empire and created the largest contiguous land empire in history?",
        answer: "Genghis Khan (founded in 1206)."
    },
    {
        id: "seed-hist-4",
        topic: "World History",
        question: "Which ancient civilization constructed the Great Pyramids of Giza?",
        answer: "The Ancient Egyptians, built as monumental tombs for their pharaohs during the Old Kingdom period."
    },
    // 7. Basic Astronomy
    {
        id: "seed-astro-1",
        topic: "Basic Astronomy",
        question: "Which planet is known as the Red Planet?",
        answer: "Mars, due to the iron oxide (rust) on its surface."
    },
    {
        id: "seed-astro-2",
        topic: "Basic Astronomy",
        question: "What is the name of our galaxy?",
        answer: "The Milky Way."
    },
    {
        id: "seed-astro-3",
        topic: "Basic Astronomy",
        question: "What is the hottest planet in our solar system?",
        answer: "Venus, due to its dense atmosphere that traps heat through a runaway greenhouse effect (temperatures reach 462°C)."
    },
    {
        id: "seed-astro-4",
        topic: "Basic Astronomy",
        question: "What is a light-year?",
        answer: "A unit of distance (not time) equal to the distance that light travels in one vacuum year (approximately 9.46 trillion kilometers)."
    },
    // 8. Mathematics
    {
        id: "seed-math-1",
        topic: "Mathematics",
        question: "What is the value of Pi rounded to two decimal places?",
        answer: "3.14."
    },
    {
        id: "seed-math-2",
        topic: "Mathematics",
        question: "What is the Pythagorean theorem formula?",
        answer: "a² + b² = c², where c is the hypotenuse of a right-angled triangle."
    },
    {
        id: "seed-math-3",
        topic: "Mathematics",
        question: "What is a prime number?",
        answer: "A whole number greater than 1 whose only divisors are 1 and itself. Examples include 2, 3, 5, 7, 11, and 13."
    },
    {
        id: "seed-math-4",
        topic: "Mathematics",
        question: "What is the factorial of 5 (written as 5!)?",
        answer: "120, calculated as: 5 × 4 × 3 × 2 × 1 = 120."
    },
    // 9. English Vocabulary
    {
        id: "seed-vocab-1",
        topic: "English Vocabulary",
        question: "What is a synonym for 'Meticulous'?",
        answer: "Precise, thorough, or showing great attention to detail."
    },
    {
        id: "seed-vocab-2",
        topic: "English Vocabulary",
        question: "What does 'Ephemeral' mean?",
        answer: "Lasting for a very short time; transient."
    },
    {
        id: "seed-vocab-3",
        topic: "English Vocabulary",
        question: "What is a synonym for 'Loquacious'?",
        answer: "Talkative, chatty, or wordy; fond of talking."
    },
    {
        id: "seed-vocab-4",
        topic: "English Vocabulary",
        question: "What does 'Anachronism' mean?",
        answer: "Something belonging or appropriate to a period other than that in which it exists, especially a thing that is conspicuously old-fashioned."
    },
    // 10. Chemistry Basics
    {
        id: "seed-chem-1",
        topic: "Chemistry Basics",
        question: "What is the chemical symbol for Gold?",
        answer: "Au (from the Latin word 'Aurum')."
    },
    {
        id: "seed-chem-2",
        topic: "Chemistry Basics",
        question: "What is the pH level of pure water?",
        answer: "7 (neutral)."
    },
    {
        id: "seed-chem-3",
        topic: "Chemistry Basics",
        question: "What is the chemical symbol for Sodium?",
        answer: "Na (from the Latin word 'Natrium')."
    },
    {
        id: "seed-chem-4",
        topic: "Chemistry Basics",
        question: "What is the law of conservation of mass?",
        answer: "A fundamental principle stating that mass in an enclosed system is neither created nor destroyed by chemical reactions; the mass of reactants equals the mass of products."
    },
    // 11. Cryptocurrency
    {
        id: "seed-crypto-1",
        topic: "Cryptocurrency",
        question: "Who created Bitcoin?",
        answer: "Satoshi Nakamoto (a pseudonym for an anonymous person or group)."
    },
    {
        id: "seed-crypto-2",
        topic: "Cryptocurrency",
        question: "What is a smart contract?",
        answer: "A self-executing contract with the terms of the agreement directly written into lines of code, running on a blockchain."
    },
    {
        id: "seed-crypto-3",
        topic: "Cryptocurrency",
        question: "What is double-spending in digital currency?",
        answer: "A potential vulnerability in digital cash systems where the same single digital token can be spent more than once, solved by blockchain's consensus mechanisms."
    },
    {
        id: "seed-crypto-4",
        topic: "Cryptocurrency",
        question: "What is a cold wallet?",
        answer: "A physical device (like a USB drive) that stores cryptocurrency offline, providing high security against hacking and online threats."
    },
    // 12. Environmental Science
    {
        id: "seed-env-1",
        topic: "Environmental Science",
        question: "What is the primary cause of global warming?",
        answer: "The greenhouse effect, caused by the accumulation of greenhouse gases (like carbon dioxide and methane) in the atmosphere."
    },
    {
        id: "seed-env-2",
        topic: "Environmental Science",
        question: "What is renewable energy?",
        answer: "Energy collected from resources that naturally replenish on a human timescale, such as sunlight, wind, and geothermal heat."
    },
    {
        id: "seed-env-3",
        topic: "Environmental Science",
        question: "What is deforestation?",
        answer: "The purposeful clearing of forested land, which reduces biodiversity, disrupts water cycles, and contributes significantly to greenhouse gas emissions."
    },
    {
        id: "seed-env-4",
        topic: "Environmental Science",
        question: "What is the ozone layer and why is it important?",
        answer: "A region of Earth's stratosphere that absorbs most of the Sun's harmful ultraviolet (UV) radiation, protecting life on Earth from skin cancer and damage."
    },
    // 13. Literature & Arts
    {
        id: "seed-lit-1",
        topic: "Literature & Arts",
        question: "Who wrote 'Romeo and Juliet'?",
        answer: "William Shakespeare."
    },
    {
        id: "seed-lit-2",
        topic: "Literature & Arts",
        question: "Who painted the Mona Lisa?",
        answer: "Leonardo da Vinci."
    },
    {
        id: "seed-lit-3",
        topic: "Literature & Arts",
        question: "Who wrote the classic 1818 novel 'Frankenstein'?",
        answer: "Mary Shelley."
    },
    {
        id: "seed-lit-4",
        topic: "Literature & Arts",
        question: "What is the difference between a portrait and a landscape painting?",
        answer: "A portrait focuses on depicting a person or group of people, while a landscape depicts natural scenery like mountains, valleys, trees, rivers, and forests."
    },
    // 14. Economics
    {
        id: "seed-econ-1",
        topic: "Economics",
        question: "What is inflation?",
        answer: "The general increase in prices and fall in the purchasing value of money over time."
    },
    {
        id: "seed-econ-2",
        topic: "Economics",
        question: "What is the law of demand?",
        answer: "A fundamental principle of economics stating that, keeping other factors constant, as the price of a good increases, consumer demand for it decreases."
    },
    {
        id: "seed-econ-3",
        topic: "Economics",
        question: "What is Opportunity Cost?",
        answer: "The loss of potential gain from other alternatives when one alternative is chosen. It represents the value of the next-best choice foregone."
    },
    {
        id: "seed-econ-4",
        topic: "Economics",
        question: "What is the difference between microeconomics and macroeconomics?",
        answer: "Microeconomics focuses on individual consumer and firm decisions, while macroeconomics looks at the behavior of the economy as a whole (like GDP, unemployment, and interest rates)."
    }
];

// App State
let flashcards = [];
let currentCardIndex = 0;
let currentView = "study"; // "study" | "manage"
let searchQuery = "";
let correctSessionScore = 0;
let wrongSessionScore = 0;
let selectedStudyTopic = null; // null = Dashboard selection, otherwise = specific topic string
let selectedManageTopic = "All"; // "All" | specific topic string
let isSessionCompleted = false; // Tracks if the active deck study is finished
let maxCardIndexVisited = 0; // Enforces that next card is locked until the current is rated

// DOM Elements - Selected Safely at Runtime
const bodyEl = document.body;
const themeToggleBtn = document.getElementById("theme-toggle");
const tabStudyBtn = document.getElementById("tab-study");
const tabManageBtn = document.getElementById("tab-manage");
const viewStudySec = document.getElementById("view-study");
const viewManageSec = document.getElementById("view-manage");

// Study Mode Elements
const progressText = document.getElementById("deck-progress-text");
const progressPercent = document.getElementById("deck-progress-percent");
const progressBarFill = document.getElementById("deck-progress-bar");
const studyEmptyState = document.getElementById("study-empty-state");
const flashcardDeckView = document.getElementById("flashcard-deck-view");
const flashcardCard = document.getElementById("flashcard-card");
const cardQuestionText = document.getElementById("card-question-text");
const cardAnswerText = document.getElementById("card-answer-text");
const btnShowAnswer = document.getElementById("btn-show-answer");
const btnFeedbackWrong = document.getElementById("btn-feedback-wrong");
const btnFeedbackRight = document.getElementById("btn-feedback-right");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const cardIndexIndicator = document.getElementById("card-index-indicator");
const statCorrectCount = document.getElementById("stat-correct-count");
const statWrongCount = document.getElementById("stat-wrong-count");
const btnResetSessionStats = document.getElementById("btn-reset-session-stats");
const emptyStateGoToManageBtn = document.getElementById("empty-state-go-to-manage");

// Dashboard & Session Elements
const studyDashboard = document.getElementById("study-dashboard");
const studySessionContainer = document.getElementById("study-session-container");
const dashboardTopicsGrid = document.getElementById("dashboard-topics-grid");
const btnBackToTopics = document.getElementById("btn-back-to-topics");

// Completion View Elements
const studyCompletionView = document.getElementById("study-completion-view");
const completionTopic = document.getElementById("completion-topic");
const completionCorrect = document.getElementById("completion-correct");
const completionWrong = document.getElementById("completion-wrong");
const completionAccuracy = document.getElementById("completion-accuracy");
const btnCompletionRestart = document.getElementById("btn-completion-restart");
const btnCompletionDashboard = document.getElementById("btn-completion-dashboard");
const btnCompletionManage = document.getElementById("btn-completion-manage");

// Manage Mode Elements
const btnAddCardTrigger = document.getElementById("btn-add-card-trigger");
const btnResetDefaults = document.getElementById("btn-reset-defaults");
const searchCardsInput = document.getElementById("search-cards-input");
const searchCountBadge = document.getElementById("search-count-badge");
const cardsListContainer = document.getElementById("cards-list-container");
const manageEmptyState = document.getElementById("manage-empty-state");
const manageTopicPills = document.getElementById("manage-topic-pills");

// Topic Selector Elements
const studyTopicPills = document.getElementById("study-topic-pills");
const topicsDatalist = document.getElementById("topics-datalist");

// Modal Elements
const cardModal = document.getElementById("card-modal");
const modalTitle = document.getElementById("modal-title");
const btnModalClose = document.getElementById("btn-modal-close");
const btnModalCancel = document.getElementById("btn-modal-cancel");
const cardForm = document.getElementById("card-form");
const modalCardIdInput = document.getElementById("modal-card-id");
const formTopicInput = document.getElementById("form-topic");
const formQuestionTextarea = document.getElementById("form-question");
const formAnswerTextarea = document.getElementById("form-answer");

// ==========================================================================
// Initialization & Storage
// ==========================================================================

function initApp() {
    // 1. Initialize Theme
    const savedTheme = localStorage.getItem("memora-theme") || "dark";
    if (document.documentElement) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    // 2. Load Flashcards with Validation & Version Check
    const savedCards = localStorage.getItem("memora-flashcards");
    const savedVersion = localStorage.getItem("memora-deck-version");
    const CURRENT_VERSION = "2.2"; // Bumped version to force seed of defaults on load

    if (savedCards && savedVersion === CURRENT_VERSION) {
        try {
            flashcards = JSON.parse(savedCards);
            if (!Array.isArray(flashcards)) {
                flashcards = [...DEFAULT_DECK];
            }
        } catch (e) {
            console.error("Error parsing saved cards, using defaults:", e);
            flashcards = [...DEFAULT_DECK];
        }

        // Migration: Validate and ensure all cards are valid objects and have topics
        flashcards = flashcards.filter(card => card && typeof card === 'object');
        flashcards.forEach(card => {
            if (!card.topic) {
                card.topic = "Web Development";
            }
        });
        saveCardsToStorage();
    } else {
        // First load or outdated version -> Seed the 14 topics with 56 questions!
        flashcards = [...DEFAULT_DECK];
        saveCardsToStorage();
        localStorage.setItem("memora-deck-version", CURRENT_VERSION);
    }

    // 3. Setup Event Listeners
    setupEventListeners();

    // 4. Render Initial State
    renderView();
}

function saveCardsToStorage() {
    try {
        localStorage.setItem("memora-flashcards", JSON.stringify(flashcards));
    } catch (e) {
        console.error("Failed to save cards to localStorage:", e);
    }
}

// ==========================================================================
// Event Listeners Setup
// ==========================================================================

function setupEventListeners() {
    const listen = (el, event, callback) => {
        if (el) el.addEventListener(event, callback);
    };

    listen(themeToggleBtn, "click", toggleTheme);
    listen(tabStudyBtn, "click", () => switchView("study"));
    listen(tabManageBtn, "click", () => switchView("manage"));
    listen(emptyStateGoToManageBtn, "click", () => switchView("manage"));

    listen(btnBackToTopics, "click", () => {
        selectedStudyTopic = null;
        isSessionCompleted = false;
        maxCardIndexVisited = 0;
        flipCard(false);
        renderStudyView();
    });

    listen(flashcardCard, "click", (e) => {
        if (e.target.closest(".feedback-section") || e.target.closest(".btn-show-answer")) {
            return;
        }
        toggleCardFlip();
    });

    listen(btnShowAnswer, "click", (e) => {
        e.stopPropagation();
        flipCard(true);
    });

    listen(btnPrev, "click", handlePrevCard);
    listen(btnNext, "click", handleNextCard);

    document.addEventListener("keydown", handleKeyboardNav);

    listen(btnFeedbackRight, "click", () => handleFeedback(true));
    listen(btnFeedbackWrong, "click", () => handleFeedback(false));
    listen(btnResetSessionStats, "click", resetSessionStats);

    // Completion Actions
    listen(btnCompletionRestart, "click", restartSession);
    listen(btnCompletionDashboard, "click", () => {
        selectedStudyTopic = null;
        isSessionCompleted = false;
        maxCardIndexVisited = 0;
        flipCard(false);
        renderStudyView();
    });
    listen(btnCompletionManage, "click", () => {
        isSessionCompleted = false;
        switchView("manage");
    });

    // Reset Defaults Actions
    listen(btnResetDefaults, "click", restoreDefaultDecks);

    listen(searchCardsInput, "input", (e) => {
        searchQuery = e.target.value;
        renderManageView();
    });

    listen(btnAddCardTrigger, "click", () => openCardModal("add"));
    listen(btnModalClose, "click", closeCardModal);
    listen(btnModalCancel, "click", closeCardModal);
    listen(cardForm, "submit", handleFormSubmit);

    listen(cardModal, "click", (e) => {
        if (e.target === cardModal) {
            closeCardModal();
        }
    });
}

// ==========================================================================
// Theme Logic
// ==========================================================================

function toggleTheme() {
    if (!document.documentElement) return;
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("memora-theme", newTheme);
}

// ==========================================================================
// View Switching Logic
// ==========================================================================

function switchView(view) {
    if (currentView === view) return;
    currentView = view;

    flipCard(false);

    if (view === "study") {
        if (tabStudyBtn) {
            tabStudyBtn.classList.add("active");
            tabStudyBtn.setAttribute("aria-selected", "true");
        }
        if (tabManageBtn) {
            tabManageBtn.classList.remove("active");
            tabManageBtn.setAttribute("aria-selected", "false");
        }
        if (viewStudySec) viewStudySec.classList.add("active");
        if (viewStudySec) viewStudySec.classList.remove("hidden"); // Ensure active
        if (viewManageSec) viewManageSec.classList.remove("active");
        renderStudyView();
    } else {
        if (tabManageBtn) {
            tabManageBtn.classList.add("active");
            tabManageBtn.setAttribute("aria-selected", "true");
        }
        if (tabStudyBtn) {
            tabStudyBtn.classList.remove("active");
            tabStudyBtn.setAttribute("aria-selected", "false");
        }
        if (viewManageSec) viewManageSec.classList.add("active");
        if (viewStudySec) viewStudySec.classList.remove("active");
        renderManageView();
    }
}

function renderView() {
    if (currentView === "study") {
        renderStudyView();
    } else {
        renderManageView();
    }
}

// ==========================================================================
// Study View Functions
// ==========================================================================

function getActiveDeck() {
    if (selectedStudyTopic === null || selectedStudyTopic === "All") {
        return flashcards;
    }
    return flashcards.filter(c => c && (c.topic || "General").toLowerCase() === selectedStudyTopic.toLowerCase());
}

function renderStudyView() {
    // 1. Dashboard Mode (Null State)
    if (selectedStudyTopic === null) {
        if (studyDashboard) studyDashboard.classList.remove("hidden");
        if (studySessionContainer) studySessionContainer.classList.add("hidden");
        if (studyCompletionView) studyCompletionView.classList.add("hidden");
        renderDashboard();
        return;
    }

    // 2. Active Session Mode
    if (studyDashboard) studyDashboard.classList.add("hidden");
    if (studySessionContainer) studySessionContainer.classList.remove("hidden");
    renderTopicPills(); 

    // 3. Completion Mode Overlay
    if (isSessionCompleted) {
        if (flashcardDeckView) flashcardDeckView.classList.add("hidden");
        if (studyEmptyState) studyEmptyState.classList.add("hidden");
        if (studyCompletionView) {
            studyCompletionView.classList.remove("hidden");
            if (completionTopic) completionTopic.textContent = selectedStudyTopic === "All" ? "All Decks" : selectedStudyTopic;
            if (completionCorrect) completionCorrect.textContent = correctSessionScore;
            if (completionWrong) completionWrong.textContent = wrongSessionScore;
            
            const total = correctSessionScore + wrongSessionScore;
            const pct = total > 0 ? Math.round((correctSessionScore / total) * 100) : 0;
            if (completionAccuracy) completionAccuracy.textContent = `${pct}%`;
        }
        return;
    }

    // Normal active card state: ensure completion view is hidden
    if (studyCompletionView) studyCompletionView.classList.add("hidden");

    const activeDeck = getActiveDeck();
    const cardCount = activeDeck.length;

    // Handle Empty State
    if (cardCount === 0) {
        if (studyEmptyState) {
            studyEmptyState.classList.remove("hidden");
            const h3 = studyEmptyState.querySelector("h3");
            const p = studyEmptyState.querySelector("p");
            if (h3) h3.textContent = `No cards in '${selectedStudyTopic}'`;
            if (p) p.textContent = `You don't have any flashcards under this topic yet. Add cards with this topic or choose another topic to study!`;
        }
        if (flashcardDeckView) flashcardDeckView.classList.add("hidden");
        if (progressBarFill) progressBarFill.style.width = "0%";
        if (progressText) progressText.textContent = "Progress: 0 / 0 Cards";
        if (progressPercent) progressPercent.textContent = "0%";
        return;
    }

    if (studyEmptyState) studyEmptyState.classList.add("hidden");
    if (flashcardDeckView) flashcardDeckView.classList.remove("hidden");

    // Clamp current index
    if (currentCardIndex >= cardCount) {
        currentCardIndex = Math.max(0, cardCount - 1);
    }

    const activeCard = activeDeck[currentCardIndex];
    if (cardQuestionText) cardQuestionText.textContent = activeCard.question || "";
    if (cardAnswerText) cardAnswerText.textContent = activeCard.answer || "";

    // Update Progress Indicators
    const displayIndex = currentCardIndex + 1;
    if (cardIndexIndicator) cardIndexIndicator.textContent = `Card ${displayIndex} of ${cardCount}`;
    
    const progressVal = Math.round((displayIndex / cardCount) * 100);
    if (progressBarFill) progressBarFill.style.width = `${progressVal}%`;
    if (progressText) progressText.textContent = `Progress: ${displayIndex} / ${cardCount} Cards`;
    if (progressPercent) progressPercent.textContent = `${progressVal}%`;

    // Disable navigation if out of bounds, OR disable Next if the current card hasn't been answered yet
    if (btnPrev) btnPrev.disabled = currentCardIndex === 0;
    if (btnNext) btnNext.disabled = currentCardIndex === cardCount - 1 || currentCardIndex >= maxCardIndexVisited;

    // Render Stats
    if (statCorrectCount) statCorrectCount.textContent = correctSessionScore;
    if (statWrongCount) statWrongCount.textContent = wrongSessionScore;
}

function renderDashboard() {
    if (!dashboardTopicsGrid) return;
    dashboardTopicsGrid.innerHTML = "";
    
    const topics = getUniqueTopics();
    
    // Render "All Topics" card if library is populated
    if (flashcards.length > 0) {
        const allCard = createTopicCard("All Topics", flashcards.length, "A");
        dashboardTopicsGrid.appendChild(allCard);
    }
    
    // Render topic cards
    topics.forEach(topic => {
        const count = flashcards.filter(c => c && (c.topic || "General").toLowerCase() === topic.toLowerCase()).length;
        const iconChar = topic.charAt(0).toUpperCase();
        const card = createTopicCard(topic, count, iconChar);
        dashboardTopicsGrid.appendChild(card);
    });

    if (flashcards.length === 0) {
        const noTopicsWrap = document.createElement("div");
        noTopicsWrap.className = "empty-state";
        noTopicsWrap.innerHTML = `
            <h3>No Decks Found</h3>
            <p>Your flashcard library is empty. Go to "Manage Cards" or restore the default decks to start learning!</p>
            <button id="btn-empty-restore" class="btn btn-primary" style="margin-top: 16px;">
                <span>Restore Default Decks</span>
            </button>
        `;
        dashboardTopicsGrid.appendChild(noTopicsWrap);
        const emptyRestoreBtn = document.getElementById("btn-empty-restore");
        if (emptyRestoreBtn) {
            emptyRestoreBtn.addEventListener("click", restoreDefaultDecks);
        }
    }
}

function createTopicCard(title, count, iconChar) {
    const cardEl = document.createElement("div");
    cardEl.className = "topic-select-card";
    cardEl.innerHTML = `
        <div class="topic-card-icon">${iconChar}</div>
        <h4 class="topic-card-title">${title}</h4>
        <p class="topic-card-count">${count} ${count === 1 ? 'card' : 'cards'}</p>
        <button class="topic-card-btn">
            <span>Start Study</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m12 5 7 7-7 7"></path>
            </svg>
        </button>
    `;
    cardEl.addEventListener("click", () => {
        selectedStudyTopic = title === "All Topics" ? "All" : title;
        currentCardIndex = 0;
        isSessionCompleted = false;
        maxCardIndexVisited = 0; // Reset progress limit
        correctSessionScore = 0;
        wrongSessionScore = 0;
        flipCard(false);
        renderStudyView();
    });
    return cardEl;
}

function toggleCardFlip() {
    if (flashcardCard) flashcardCard.classList.toggle("flipped");
}

function flipCard(shouldFlip) {
    if (!flashcardCard) return;
    if (shouldFlip) {
        flashcardCard.classList.add("flipped");
    } else {
        flashcardCard.classList.remove("flipped");
    }
}

function handleNextCard() {
    const activeDeck = getActiveDeck();
    if (currentCardIndex < activeDeck.length - 1 && currentCardIndex < maxCardIndexVisited) {
        transitionToCard(currentCardIndex + 1);
    }
}

// Previous is always unlocked
function handlePrevCard() {
    if (currentCardIndex > 0) {
        transitionToCard(currentCardIndex - 1);
    }
}

function transitionToCard(newIndex) {
    const isFlipped = flashcardCard && flashcardCard.classList.contains("flipped");
    
    if (isFlipped) {
        flipCard(false);
        setTimeout(() => {
            currentCardIndex = newIndex;
            renderStudyView();
        }, 220); 
    } else {
        currentCardIndex = newIndex;
        renderStudyView();
    }
}

function handleFeedback(isCorrect) {
    if (isCorrect) {
        correctSessionScore++;
    } else {
        wrongSessionScore++;
    }
    
    // Mark the current card index as answered by pushing the linear boundary forward
    maxCardIndexVisited = Math.max(maxCardIndexVisited, currentCardIndex + 1);
    
    const activeDeck = getActiveDeck();
    
    // Check if we just scored the last card in the deck
    if (currentCardIndex === activeDeck.length - 1) {
        setTimeout(() => {
            isSessionCompleted = true;
            renderStudyView();
        }, 300); // Let them see the card rating register for a moment
    } else {
        renderStudyView();
        // Auto advance to next card if available after a brief delay
        setTimeout(() => {
            handleNextCard();
        }, 500);
    }
}

function resetSessionStats() {
    correctSessionScore = 0;
    wrongSessionScore = 0;
    currentCardIndex = 0;
    maxCardIndexVisited = 0; // Lock the user's progress back to the starting card
    flipCard(false);
    renderStudyView();
}

function restartSession() {
    isSessionCompleted = false;
    currentCardIndex = 0;
    maxCardIndexVisited = 0; // Lock next navigation
    correctSessionScore = 0;
    wrongSessionScore = 0;
    flipCard(false);
    renderStudyView();
}

function restoreDefaultDecks() {
    const confirmReset = confirm("Are you sure you want to restore the 56 default cards? This will reset all current progress and customization.");
    if (!confirmReset) return;
    
    flashcards = [...DEFAULT_DECK];
    saveCardsToStorage();
    
    selectedStudyTopic = null;
    selectedManageTopic = "All";
    isSessionCompleted = false;
    maxCardIndexVisited = 0;
    correctSessionScore = 0;
    wrongSessionScore = 0;
    
    flipCard(false);
    renderView();
}

function handleKeyboardNav(e) {
    const activeDeck = getActiveDeck();
    if (currentView !== "study" || activeDeck.length === 0 || isSessionCompleted) return;
    
    if (cardModal && !cardModal.classList.contains("hidden")) return;
    if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA")) return;

    if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleCardFlip();
    } else if (e.key === "ArrowRight" || e.key === "n") {
        if (currentCardIndex < maxCardIndexVisited) {
            handleNextCard();
        }
    } else if (e.key === "ArrowLeft" || e.key === "p") {
        handlePrevCard();
    } else if (e.key === "1") {
        if (flashcardCard && flashcardCard.classList.contains("flipped")) {
            handleFeedback(false);
        }
    } else if (e.key === "2") {
        if (flashcardCard && flashcardCard.classList.contains("flipped")) {
            handleFeedback(true);
        }
    }
}

// ==========================================================================
// Manage View Functions
// ==========================================================================

function renderManageView() {
    renderManageTopicPills();

    const filteredCards = flashcards.filter(card => {
        if (!card || typeof card !== 'object') return false;
        
        // Defensive type casting to guarantee string checks
        const question = (card.question || "").toString().toLowerCase();
        const answer = (card.answer || "").toString().toLowerCase();
        const topic = (card.topic || "General").toString().toLowerCase();
        
        const query = searchQuery.toLowerCase();
        const matchesSearch = question.includes(query) || 
                              answer.includes(query) ||
                              topic.includes(query);

        const matchesTopic = selectedManageTopic === "All" ||
                             topic === selectedManageTopic.toLowerCase();

        return matchesSearch && matchesTopic;
    });

    if (cardsListContainer) cardsListContainer.innerHTML = "";

    if (searchQuery.trim() !== "") {
        if (searchCountBadge) {
            searchCountBadge.classList.remove("hidden");
            searchCountBadge.textContent = `${filteredCards.length} found`;
        }
    } else {
        if (searchCountBadge) searchCountBadge.classList.add("hidden");
    }

    if (filteredCards.length === 0) {
        if (manageEmptyState) manageEmptyState.classList.remove("hidden");
    } else {
        if (manageEmptyState) manageEmptyState.classList.add("hidden");
        
        filteredCards.forEach(card => {
            if (!card) return;
            const cardRow = document.createElement("div");
            cardRow.className = "list-card-item";
            cardRow.innerHTML = `
                <div class="list-col-topic" title="${escapeHTML(card.topic || "General")}">${escapeHTML(card.topic || "General")}</div>
                <div class="list-col-question">${escapeHTML(card.question || "")}</div>
                <div class="list-col-answer">${escapeHTML(card.answer || "")}</div>
                <div class="list-col-actions">
                    <button class="btn-card-action btn-card-edit" data-id="${card.id}" aria-label="Edit card">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 20h9"></path>
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>
                        </svg>
                    </button>
                    <button class="btn-card-action btn-card-delete" data-id="${card.id}" aria-label="Delete card">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 6h18"></path>
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                            <line x1="10" x2="10" y1="11" y2="17"></line>
                            <line x1="14" x2="14" y1="11" y2="17"></line>
                        </svg>
                    </button>
                </div>
            `;
            
            const btnEdit = cardRow.querySelector(".btn-card-edit");
            const btnDel = cardRow.querySelector(".btn-card-delete");
            if (btnEdit) btnEdit.addEventListener("click", () => openCardModal("edit", card.id));
            if (btnDel) btnDel.addEventListener("click", () => handleDeleteCard(card.id));

            if (cardsListContainer) cardsListContainer.appendChild(cardRow);
        });
    }
}

function handleDeleteCard(id) {
    const confirmDelete = confirm("Are you sure you want to delete this flashcard?");
    if (!confirmDelete) return;

    flashcards = flashcards.filter(card => card && card.id !== id);
    saveCardsToStorage();

    const activeDeck = getActiveDeck();
    if (currentCardIndex >= activeDeck.length) {
        currentCardIndex = Math.max(0, activeDeck.length - 1);
    }

    renderTopicPills();
    renderManageView();
    renderStudyView(); 
}

// Bulletproof HTML escaping wrapper casting non-string variables
function escapeHTML(str) {
    if (str === null || str === undefined) return "";
    const s = str.toString();
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ==========================================================================
// Modal Form Handlers
// ==========================================================================

function openCardModal(mode, cardId = null) {
    if (cardForm) cardForm.reset();
    if (modalCardIdInput) modalCardIdInput.value = "";
    updateTopicDatalist();
    
    if (mode === "add") {
        if (modalTitle) modalTitle.textContent = "Add Flashcard";
        const submitBtnText = document.getElementById("btn-modal-submit");
        if (submitBtnText) submitBtnText.querySelector("span").textContent = "Save Flashcard";
        
        if (formTopicInput) {
            if (selectedStudyTopic !== null && selectedStudyTopic !== "All") {
                formTopicInput.value = selectedStudyTopic;
            } else if (selectedManageTopic !== "All") {
                formTopicInput.value = selectedManageTopic;
            } else {
                formTopicInput.value = "";
            }
        }
    } else if (mode === "edit" && cardId !== null) {
        if (modalTitle) modalTitle.textContent = "Edit Flashcard";
        const submitBtnText = document.getElementById("btn-modal-submit");
        if (submitBtnText) submitBtnText.querySelector("span").textContent = "Save Changes";
        
        const cardToEdit = flashcards.find(card => card && card.id === cardId);
        if (cardToEdit) {
            if (modalCardIdInput) modalCardIdInput.value = cardToEdit.id || "";
            if (formTopicInput) formTopicInput.value = cardToEdit.topic || "General";
            if (formQuestionTextarea) formQuestionTextarea.value = cardToEdit.question || "";
            if (formAnswerTextarea) formAnswerTextarea.value = cardToEdit.answer || "";
        }
    }

    if (cardModal) {
        cardModal.classList.remove("hidden");
        cardModal.setAttribute("aria-hidden", "false");
    }
    if (formTopicInput) formTopicInput.focus();
}

function closeCardModal() {
    if (cardModal) {
        cardModal.classList.add("hidden");
        cardModal.setAttribute("aria-hidden", "true");
    }
    if (cardForm) cardForm.reset();
}

function handleFormSubmit(e) {
    e.preventDefault();

    const id = modalCardIdInput ? modalCardIdInput.value : "";
    const topic = formTopicInput ? formTopicInput.value.trim() || "General" : "General";
    const question = formQuestionTextarea ? formQuestionTextarea.value.trim() : "";
    const answer = formAnswerTextarea ? formAnswerTextarea.value.trim() : "";

    if (!question || !answer) return;

    if (id) {
        flashcards = flashcards.map(card => {
            if (card && card.id === id) {
                return { ...card, topic, question, answer };
            }
            return card;
        });
    } else {
        const newCard = {
            id: Date.now().toString(),
            topic,
            question,
            answer
        };
        flashcards.push(newCard);
        
        if (flashcards.length === 1) {
            currentCardIndex = 0;
        }
    }

    saveCardsToStorage();
    closeCardModal();
    renderTopicPills();
    renderManageView();
    renderStudyView();
}

// ==========================================================================
// Helper functions for Dynamic Topics
// ==========================================================================

function getUniqueTopics() {
    const topics = flashcards
        .filter(card => card && typeof card === 'object')
        .map(card => card.topic || "General");
    return [...new Set(topics)].filter(topic => topic && typeof topic === 'string' && topic.trim() !== "");
}

// Update suggestions in modal
function updateTopicDatalist() {
    if (!topicsDatalist) return;
    topicsDatalist.innerHTML = "";
    const uniqueTopics = getUniqueTopics();
    uniqueTopics.forEach(topic => {
        const option = document.createElement("option");
        option.value = topic;
        topicsDatalist.appendChild(option);
    });
}

function renderTopicPills() {
    if (!studyTopicPills) return;
    studyTopicPills.innerHTML = "";
    
    const allPill = document.createElement("button");
    const allActive = (selectedStudyTopic || "All").toLowerCase() === "all" ? "active" : "";
    allPill.className = `topic-pill ${allActive}`;
    allPill.textContent = "All Topics";
    allPill.addEventListener("click", () => handleTopicPillClick("All"));
    studyTopicPills.appendChild(allPill);

    const uniqueTopics = getUniqueTopics();
    uniqueTopics.forEach(topic => {
        const pill = document.createElement("button");
        const topicActive = selectedStudyTopic !== null && selectedStudyTopic.toLowerCase() === topic.toLowerCase() ? "active" : "";
        pill.className = `topic-pill ${topicActive}`;
        pill.textContent = topic;
        pill.addEventListener("click", () => handleTopicPillClick(topic));
        studyTopicPills.appendChild(pill);
    });
}

function handleTopicPillClick(topic) {
    if (selectedStudyTopic === topic) return;
    selectedStudyTopic = topic;
    currentCardIndex = 0;
    isSessionCompleted = false; // Reset completion state on topic switch
    maxCardIndexVisited = 0; // Reset progress limit
    
    correctSessionScore = 0;
    wrongSessionScore = 0;
    
    flipCard(false);
    renderTopicPills();
    renderStudyView();
}

function renderManageTopicPills() {
    if (!manageTopicPills) return;
    manageTopicPills.innerHTML = "";
    
    const allPill = document.createElement("button");
    const allActive = (selectedManageTopic || "All").toLowerCase() === "all" ? "active" : "";
    allPill.className = `topic-pill ${allActive}`;
    allPill.textContent = "All Topics";
    allPill.addEventListener("click", () => handleManageTopicPillClick("All"));
    manageTopicPills.appendChild(allPill);

    const uniqueTopics = getUniqueTopics();
    uniqueTopics.forEach(topic => {
        const pill = document.createElement("button");
        const topicActive = (selectedManageTopic || "All").toLowerCase() === topic.toLowerCase() ? "active" : "";
        pill.className = `topic-pill ${topicActive}`;
        pill.textContent = topic;
        pill.addEventListener("click", () => handleManageTopicPillClick(topic));
        manageTopicPills.appendChild(pill);
    });
}

function handleManageTopicPillClick(topic) {
    if (selectedManageTopic === topic) return;
    selectedManageTopic = topic;
    renderManageView();
}

// ==========================================================================
// Boot App
// ==========================================================================
window.addEventListener("DOMContentLoaded", initApp);
