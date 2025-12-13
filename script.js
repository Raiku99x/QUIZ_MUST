// script.js

/**
 * Quiz Application - Vanilla JavaScript
 * Author: John Lhoel
 * 
 * This application manages a multi-screen quiz experience with:
 * - Profile management
 * - Multiple quiz categories
 * - Timed questions
 * - Score tracking and leaderboard
 * - Statistics and achievements
 * - Dark/light theme
 * - LocalStorage persistence
 */

(function() {
    'use strict';

    // ==================== DATA STRUCTURES ====================

    /**
     * Question format:
     * {
     *   id: string,
     *   category: string,
     *   difficulty: string,
     *   question: string,
     *   options: string[],
     *   answerIndex: number,
     *   explanation: string
     * }
     */

    const QUESTIONS = [
        // General Knowledge
        {
            id: "gk-01",
            category: "General Knowledge",
            difficulty: "hard",
            question: "Which of the following logical fallacies involves attacking the person instead of the argument?",
            options: ["Strawman", "Ad Hominem", "Red Herring", "False Dilemma"],
            answerIndex: 1,
            explanation: "Ad Hominem is a fallacy where someone attacks the person making an argument rather than addressing the argument itself."
        },
        {
            id: "gk-02",
            category: "General Knowledge",
            difficulty: "hard",
            question: "Which Philippine language is classified as part of the Central Philippine language family?",
            options: ["Ibanag", "Kapampangan", "Cebuano", "Ivatan"],
            answerIndex: 2,
            explanation: "Cebuano is part of the Central Philippine language family, which includes many of the major languages in the Visayas and parts of Mindanao."
        },
        {
            id: "gk-03",
            category: "General Knowledge",
            difficulty: "hard",
            question: "What is the term for the ability of a text to maintain consistent meaning despite different interpretations?",
            options: ["Cohesion", "Ambiguity", "Semantic Stability", "Pragmatics"],
            answerIndex: 2,
            explanation: "Semantic Stability refers to a text's ability to maintain consistent meaning across various interpretations and contexts."
        },
        {
            id: "gk-04",
            category: "General Knowledge",
            difficulty: "hard",
            question: "In economics, what law states that as consumption increases, marginal utility decreases?",
            options: ["Law of Supply", "Law of Demand", "Law of Diminishing Returns", "Marginal Principle"],
            answerIndex: 2,
            explanation: "The Law of Diminishing Returns states that as consumption increases, the marginal utility derived from each additional unit decreases."
        },
        {
            id: "gk-05",
            category: "General Knowledge",
            difficulty: "hard",
            question: "Which branch of mathematics deals with statements that are absolutely true or false?",
            options: ["Calculus", "Boolean Algebra", "Statistics", "Trigonometry"],
            answerIndex: 1,
            explanation: "Boolean Algebra deals with binary logic where statements can only be true or false, forming the basis of computer science logic."
        },
        {
            id: "gk-06",
            category: "General Knowledge",
            difficulty: "medium",
            question: "Which Philippine government agency handles national statistics and census?",
            options: ["DOF", "PSA", "NEDA", "PDIC"],
            answerIndex: 1,
            explanation: "The Philippine Statistics Authority (PSA) is responsible for collecting, compiling, and publishing statistical information including the national census."
        },
        {
            id: "gk-07",
            category: "General Knowledge",
            difficulty: "hard",
            question: "What is the term for the ability to process and understand information quickly?",
            options: ["Fluid Intelligence", "Crystallized Intelligence", "Intuition", "Aptitude"],
            answerIndex: 0,
            explanation: "Fluid Intelligence refers to the capacity to reason quickly, think abstractly, and solve novel problems without relying on prior knowledge."
        },
        {
            id: "gk-08",
            category: "General Knowledge",
            difficulty: "medium",
            question: "Which literary device refers to an indirect reference to a known event or text?",
            options: ["Allusion", "Metaphor", "Irony", "Hyperbole"],
            answerIndex: 0,
            explanation: "Allusion is a literary device that makes an indirect reference to a person, place, event, or literary work that the audience is expected to recognize."
        },
        {
            id: "gk-09",
            category: "General Knowledge",
            difficulty: "hard",
            question: "Which philosopher proposed the concept of the 'categorical imperative'?",
            options: ["Descartes", "Kant", "Aristotle", "Locke"],
            answerIndex: 1,
            explanation: "Immanuel Kant proposed the categorical imperative as a central philosophical concept in his deontological moral philosophy."
        },
        {
            id: "gk-10",
            category: "General Knowledge",
            difficulty: "medium",
            question: "Which of the following is considered a primary source document?",
            options: ["Historical analysis", "Documentary film", "Diary entry", "Textbook summary"],
            answerIndex: 2,
            explanation: "A diary entry is a primary source as it provides first-hand testimony or direct evidence concerning a topic under investigation."
        },

        // Science
        {
            id: "sci-01",
            category: "Science",
            difficulty: "hard",
            question: "Which part of the cell is responsible for synthesizing ATP through oxidative phosphorylation?",
            options: ["Ribosome", "Golgi Apparatus", "Mitochondria", "Lysosome"],
            answerIndex: 2,
            explanation: "Mitochondria are the powerhouses of the cell, producing ATP through the process of oxidative phosphorylation in the electron transport chain."
        },
        {
            id: "sci-02",
            category: "Science",
            difficulty: "medium",
            question: "Which law of motion states that force is equal to mass times acceleration?",
            options: ["1st Law", "2nd Law", "3rd Law", "Law of Gravitation"],
            answerIndex: 1,
            explanation: "Newton's Second Law of Motion is expressed as F = ma, where force equals mass multiplied by acceleration."
        },
        {
            id: "sci-03",
            category: "Science",
            difficulty: "medium",
            question: "Which chemical bond involves the sharing of electron pairs between atoms?",
            options: ["Ionic Bond", "Metallic Bond", "Covalent Bond", "Hydrogen Bond"],
            answerIndex: 2,
            explanation: "Covalent bonds form when atoms share one or more pairs of electrons to achieve stable electron configurations."
        },
        {
            id: "sci-04",
            category: "Science",
            difficulty: "hard",
            question: "Which part of the brain regulates breathing and heart rate?",
            options: ["Cerebellum", "Medulla Oblongata", "Cerebrum", "Hypothalamus"],
            answerIndex: 1,
            explanation: "The Medulla Oblongata controls vital autonomic functions including breathing, heart rate, and blood pressure."
        },
        {
            id: "sci-05",
            category: "Science",
            difficulty: "medium",
            question: "Which particle determines the identity of an atom?",
            options: ["Neutron", "Proton", "Electron", "Photon"],
            answerIndex: 1,
            explanation: "The number of protons in an atom's nucleus determines its atomic number and thus its identity as a specific element."
        },
        {
            id: "sci-06",
            category: "Science",
            difficulty: "hard",
            question: "Which phenomenon explains why stars appear to twinkle?",
            options: ["Diffraction", "Atmospheric Refraction", "Polarization", "Dispersion"],
            answerIndex: 1,
            explanation: "Atmospheric refraction causes starlight to bend as it passes through different layers of Earth's atmosphere, creating the twinkling effect."
        },
        {
            id: "sci-07",
            category: "Science",
            difficulty: "medium",
            question: "Which branch of computer science focuses on making algorithms learn from data?",
            options: ["Cybersecurity", "Machine Learning", "Networking", "Data Structures"],
            answerIndex: 1,
            explanation: "Machine Learning is a branch of artificial intelligence that focuses on developing algorithms that can learn from and make predictions based on data."
        },
        {
            id: "sci-08",
            category: "Science",
            difficulty: "hard",
            question: "Which organelle packages proteins for secretion?",
            options: ["Nucleus", "Golgi Apparatus", "Ribosome", "ER"],
            answerIndex: 1,
            explanation: "The Golgi Apparatus modifies, sorts, and packages proteins and lipids for storage or transport out of the cell."
        },
        {
            id: "sci-09",
            category: "Science",
            difficulty: "medium",
            question: "Which natural process maintains Earth's temperature by trapping heat?",
            options: ["Photosynthesis", "Greenhouse Effect", "Convection", "Radiation"],
            answerIndex: 1,
            explanation: "The Greenhouse Effect occurs when certain gases in Earth's atmosphere trap heat, maintaining temperatures suitable for life."
        },
        {
            id: "sci-10",
            category: "Science",
            difficulty: "medium",
            question: "What is the smallest unit of heredity?",
            options: ["Gene", "Chromosome", "Allele", "Protein"],
            answerIndex: 0,
            explanation: "A gene is the basic physical and functional unit of heredity, consisting of DNA sequences that code for specific proteins."
        },

        // History
        {
            id: "hist-01",
            category: "History",
            difficulty: "medium",
            question: "Who authored the 1896 novel 'Noli Me Tangere' criticizing Spanish rule?",
            options: ["Aguinaldo", "Bonifacio", "Rizal", "Mabini"],
            answerIndex: 2,
            explanation: "José Rizal wrote 'Noli Me Tangere' in 1887 (not 1896) as a social commentary exposing the injustices of Spanish colonial rule in the Philippines."
        },
        {
            id: "hist-02",
            category: "History",
            difficulty: "medium",
            question: "Which event marked the start of World War II?",
            options: ["Pearl Harbor Attack", "Invasion of Poland", "Battle of Britain", "Fall of France"],
            answerIndex: 1,
            explanation: "World War II began on September 1, 1939, when Germany invaded Poland, prompting Britain and France to declare war on Germany."
        },
        {
            id: "hist-03",
            category: "History",
            difficulty: "easy",
            question: "Which Philippine president declared Martial Law in 1972?",
            options: ["Roxas", "Marcos", "Duterte", "Macapagal"],
            answerIndex: 1,
            explanation: "Ferdinand Marcos declared Martial Law on September 21, 1972, which lasted until 1981, marking a dark period in Philippine history."
        },
        {
            id: "hist-04",
            category: "History",
            difficulty: "hard",
            question: "What ancient civilization built the ziggurats?",
            options: ["Egyptians", "Sumerians", "Hittites", "Indus Valley"],
            answerIndex: 1,
            explanation: "The Sumerians in ancient Mesopotamia built ziggurats, which were massive stepped temple structures used for religious purposes."
        },
        {
            id: "hist-05",
            category: "History",
            difficulty: "hard",
            question: "Which treaty ended the Spanish-American War?",
            options: ["Treaty of Versailles", "Treaty of Paris (1898)", "Treaty of Manila", "Pact of Biak-na-Bato"],
            answerIndex: 1,
            explanation: "The Treaty of Paris, signed on December 10, 1898, officially ended the Spanish-American War and ceded the Philippines to the United States."
        },
        {
            id: "hist-06",
            category: "History",
            difficulty: "hard",
            question: "Who led the Philippine forces in the Battle of Tirad Pass?",
            options: ["Del Pilar", "Luna", "Aguinaldo", "Sikatuna"],
            answerIndex: 0,
            explanation: "General Gregorio del Pilar led Filipino forces in the Battle of Tirad Pass on December 2, 1899, where he died at age 23 defending the retreat of President Aguinaldo."
        },
        {
            id: "hist-07",
            category: "History",
            difficulty: "hard",
            question: "Which empire is known for developing the first democratic government?",
            options: ["Roman Empire", "Persian Empire", "Athenian Greek City-State", "Ottoman Empire"],
            answerIndex: 2,
            explanation: "Ancient Athens is credited with developing the first known democracy around 508 BCE under the reforms of Cleisthenes."
        },
        {
            id: "hist-08",
            category: "History",
            difficulty: "hard",
            question: "Which Philippine document served as the first constitution?",
            options: ["Malolos Constitution", "1935 Constitution", "1973 Constitution", "Biak-na-Bato Constitution"],
            answerIndex: 3,
            explanation: "The Biak-na-Bato Constitution was established in 1897, serving as the first constitutional document of the Philippine Republic."
        },
        {
            id: "hist-09",
            category: "History",
            difficulty: "hard",
            question: "Which civilization used cuneiform writing?",
            options: ["Maya", "Chinese", "Sumerians", "Romans"],
            answerIndex: 2,
            explanation: "The Sumerians developed cuneiform, one of the earliest known systems of writing, around 3400 BCE in ancient Mesopotamia."
        },
        {
            id: "hist-10",
            category: "History",
            difficulty: "medium",
            question: "The Cold War was primarily a conflict between which two nations?",
            options: ["USA and Germany", "USA and USSR", "China and Japan", "UK and France"],
            answerIndex: 1,
            explanation: "The Cold War (1947-1991) was a prolonged period of geopolitical tension between the United States and the Soviet Union (USSR)."
        },

        // Movies
        {
            id: "mov-01",
            category: "Movies",
            difficulty: "hard",
            question: "Which Filipino director is known for the film 'Himala'?",
            options: ["Lino Brocka", "Ishmael Bernal", "Mike de Leon", "Brillante Mendoza"],
            answerIndex: 1,
            explanation: "Ishmael Bernal directed 'Himala' (1982), a landmark Filipino film starring Nora Aunor about religious fanaticism and social commentary."
        },
        {
            id: "mov-02",
            category: "Movies",
            difficulty: "medium",
            question: "Which film technique involves rapidly cutting between two scenes happening simultaneously?",
            options: ["Montage", "Cross-cutting", "Freeze Frame", "Dolly Shot"],
            answerIndex: 1,
            explanation: "Cross-cutting (also called parallel editing) is a technique where the narrative alternates between two or more scenes happening at the same time."
        },
        {
            id: "mov-03",
            category: "Movies",
            difficulty: "easy",
            question: "Which Pixar film explores the concept of emotional cognition?",
            options: ["Up", "Inside Out", "Soul", "Coco"],
            answerIndex: 1,
            explanation: "'Inside Out' (2015) personifies emotions and explores how they work together to help a young girl navigate life changes."
        },
        {
            id: "mov-04",
            category: "Movies",
            difficulty: "easy",
            question: "Who directed the Lord of the Rings trilogy?",
            options: ["Christopher Nolan", "Steven Spielberg", "Peter Jackson", "James Cameron"],
            answerIndex: 2,
            explanation: "Peter Jackson directed The Lord of the Rings trilogy (2001-2003), which won multiple Academy Awards including Best Picture for Return of the King."
        },
        {
            id: "mov-05",
            category: "Movies",
            difficulty: "hard",
            question: "Which Filipino film won the Golden Leopard at the Locarno Film Festival?",
            options: ["Ma' Rosa", "The Woman Who Left", "Mula sa Kung Ano ang Noon", "Ang Babae sa Septic Tank"],
            answerIndex: 2,
            explanation: "'Mula sa Kung Ano ang Noon' (From What is Before) directed by Lav Diaz won the Golden Leopard at the 2014 Locarno Film Festival."
        },
        {
            id: "mov-06",
            category: "Movies",
            difficulty: "medium",
            question: "In filmmaking, what does the term 'diegetic sound' refer to?",
            options: ["Soundtrack music", "Sounds characters can hear", "Narration", "Background score"],
            answerIndex: 1,
            explanation: "Diegetic sound is any sound that originates from within the film's world and can be heard by the characters (dialogue, sound effects, music from a radio, etc.)."
        },
        {
            id: "mov-07",
            category: "Movies",
            difficulty: "medium",
            question: "Which 2019 film won the Academy Award for Best Picture?",
            options: ["1917", "Parasite", "Joker", "Ford v Ferrari"],
            answerIndex: 1,
            explanation: "'Parasite' directed by Bong Joon-ho made history as the first non-English language film to win Best Picture at the 2020 Oscars (for 2019 films)."
        },
        {
            id: "mov-08",
            category: "Movies",
            difficulty: "medium",
            question: "Which Filipino actor portrayed Heneral Luna in the biographical film?",
            options: ["Coco Martin", "John Arcilla", "Jericho Rosales", "Piolo Pascual"],
            answerIndex: 1,
            explanation: "John Arcilla portrayed General Antonio Luna in the 2015 historical film 'Heneral Luna', earning critical acclaim for his performance."
        },
        {
            id: "mov-09",
            category: "Movies",
            difficulty: "easy",
            question: "What genre heavily relies on suspense, plot twists, and psychological tension?",
            options: ["Comedy", "Thriller", "Action", "Documentary"],
            answerIndex: 1,
            explanation: "Thriller is a genre characterized by suspense, tension, and excitement, often featuring plot twists and psychological elements."
        },
        {
            id: "mov-10",
            category: "Movies",
            difficulty: "easy",
            question: "Which film popularized the line 'May the Force be with you'?",
            options: ["Star Trek", "Star Wars", "Avatar", "The Matrix"],
            answerIndex: 1,
            explanation: "'May the Force be with you' is one of the most iconic lines from the Star Wars franchise, first appearing in the 1977 original film."
        },

        // Geography<!-- TGhvZWwgTW9yaWxsbyAyMDI1 -->
        {
            id: "geo-01",
            category: "Geography",
            difficulty: "medium",
            question: "Which Philippine region is known as the 'Cordillera Administrative Region'?",
            options: ["Region I", "CAR", "Region II", "NCR"],
            answerIndex: 1,
            explanation: "The Cordillera Administrative Region (CAR) is located in northern Luzon and includes the provinces of Abra, Apayao, Benguet, Ifugao, Kalinga, and Mountain Province."
        },
        {
            id: "geo-02",
            category: "Geography",
            difficulty: "hard",
            question: "What is the longest river in the Philippines?",
            options: ["Pampanga River", "Agusan River", "Cagayan River", "Pasig River"],
            answerIndex: 2,
            explanation: "The Cagayan River is the longest river in the Philippines at approximately 505 kilometers, flowing through the Cagayan Valley in northern Luzon."
        },
        {
            id: "geo-03",
            category: "Geography",
            difficulty: "easy",
            question: "Which country has the largest land area in the world?",
            options: ["USA", "China", "Canada", "Russia"],
            answerIndex: 3, 
            explanation: "Russia is the largest country in the world by land area, covering approximately 17.1 million square kilometers."
        },
        {
            id: "geo-04",
            category: "Geography",
            difficulty: "easy",
            question: "Manila is located on which island?",
            options: ["Visayas", "Mindanao", "Luzon", "Palawan"],
            answerIndex: 2,
            explanation: "Manila, the capital of the Philippines, is located on the island of Luzon, the largest and most populous island in the country."
        },
        {
            id: "geo-05",
            category: "Geography",
            difficulty: "easy",
            question: "Which natural phenomenon is measured using the Richter scale?",
            options: ["Tornado", "Earthquake", "Tsunami", "Landslide"],
            answerIndex: 1,
            explanation: "The Richter scale measures the magnitude of earthquakes based on the amplitude of seismic waves recorded by seismographs."
        },
        {
            id: "geo-06",
            category: "Geography",
            difficulty: "medium",
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            answerIndex: 2,
            explanation: "Canberra is the capital city of Australia, located in the Australian Capital Territory between Sydney and Melbourne."
        },
        {
            id: "geo-07",
            category: "Geography",
            difficulty: "medium",
            question: "Which Philippine sea lies to the east of Luzon?",
            options: ["South China Sea", "Philippine Sea", "Celebes Sea", "Sulu Sea"],
            answerIndex: 1,
            explanation: "The Philippine Sea is a marginal sea of the western Pacific Ocean that lies to the east of the Philippine archipelago."
        },
        {
            id: "geo-08",
            category: "Geography",
            difficulty: "easy",
            question: "Which African desert is the largest in the world?",
            options: ["Kalahari", "Sahara", "Gobi", "Namib"],
            answerIndex: 1,
            explanation: "The Sahara Desert is the largest hot desert in the world, covering approximately 9 million square kilometers across North Africa."
        },
        {
            id: "geo-09",
            category: "Geography",
            difficulty: "easy",
            question: "Which country is known as the 'Land of the Rising Sun'?",
            options: ["China", "South Korea", "Japan", "Vietnam"],
            answerIndex: 2,
            explanation: "Japan is known as the 'Land of the Rising Sun' because the sun rises in the east, and Japan is east of the Asian mainland."
        },
        {
            id: "geo-10",
            category: "Geography",
            difficulty: "medium",
            question: "Palawan is part of which Philippine region?",
            options: ["Region VI", "MIMAROPA", "CARAGA", "NCR"],
            answerIndex: 1,
            explanation: "Palawan is part of MIMAROPA (Southwestern Tagalog Region), which also includes Mindoro, Marinduque, and Romblon."
        }
    ];

    // Achievements definitions
    const ACHIEVEMENTS = [
        { id: "first_game", name: "First Steps", description: "Complete your first quiz", icon: "🎯" },
        { id: "ten_games", name: "Dedicated", description: "Complete 10 quizzes", icon: "🔟" },
        { id: "perfect_score", name: "Perfectionist", description: "Get 100% on a quiz", icon: "💯" },
        { id: "five_perfect", name: "Master", description: "Get 5 perfect scores", icon: "👑" },
        { id: "high_scorer", name: "High Achiever", description: "Score 90% or higher", icon: "⭐" },
        { id: "speed_demon", name: "Speed Demon", description: "Complete a 10-question quiz in under 2 minutes", icon: "⚡" },
        { id: "marathon", name: "Marathon Runner", description: "Complete a 50-question quiz", icon: "🏃" },
        { id: "multi_category", name: "Versatile", description: "Play all 5 categories", icon: "🎨" }
    ];

    // ==================== STATE MANAGEMENT ====================

    const STATE = {
        currentProfile: null,
        currentScreen: 'splash',
        quiz: {
            questions: [],
            currentQuestionIndex: 0,
            score: 0,
            correctAnswers: 0,
            incorrectAnswers: 0,
            startTime: null,
            categoryStats: {},
            timerInterval: null,
            timerDuration: 20,
            isPaused: false
        },
        settings: {
            theme: 'light',
            questionCount: 50,
            timerDuration: 20
        }
    };

    // ==================== STORAGE KEYS ====================
    // Storage keys used in localStorage:
    // - quiz_profiles: Array of profile objects
    // - quiz_leaderboard: Array of leaderboard entries
    // - quiz_settings: Settings object
    // - quiz_question_history_[profileId]: Array of seen question IDs per profile
    // - quiz_achievements_[profileId]: Object with achievement status per profile

    // ==================== UTILITY FUNCTIONS ====================

    /**
     * Check if localStorage is available and functional
     */
    function storageAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            console.warn('localStorage not available, operating in session-only mode');
            return false;
        }
    }

    /**
     * Get data from localStorage
     */
    function getFromStorage(key, defaultValue = null) {
        if (!storageAvailable()) return defaultValue;
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from storage:', e);
            return defaultValue;
        }
    }

    /**
     * Save data to localStorage
     */
    function saveToStorage(key, value) {
        if (!storageAvailable()) return false;
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error saving to storage:', e);
            return false;
        }
    }

    /**
     * Shuffle array using Fisher-Yates algorithm
     */
    function shuffle(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Format time in MM:SS
     */
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * Get all unique categories from questions
     */
    function getCategories() {
        return [...new Set(QUESTIONS.map(q => q.category))];
    }

    /**
     * Show a specific screen
     */
    function showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
        STATE.currentScreen = screenId;
    }

    /**
     * Show modal
     */
    function showModal(modalId) {
        document.getElementById(modalId).classList.remove('hidden');
    }

    /**
     * Hide modal
     */
    function hideModal(modalId) {
        document.getElementById(modalId).classList.add('hidden');
    }

    // ==================== PROFILE MANAGEMENT ====================

    function loadProfiles() {
        return getFromStorage('quiz_profiles', []);
    }

    function saveProfiles(profiles) {
        saveToStorage('quiz_profiles', profiles);
    }

    function createProfile(name) {
        const profiles = loadProfiles();
        
        if (profiles.some(p => p.name.toLowerCase() === name.toLowerCase())) {
            return { success: false, error: 'Profile name already exists' };
        }

        const newProfile = {
            id: Date.now().toString(),
            name: name,
            createdAt: new Date().toISOString()
        };

        profiles.push(newProfile);
        saveProfiles(profiles);
        
        // Initialize empty data for this profile
        saveToStorage(`quiz_question_history_${newProfile.id}`, []);
        saveToStorage(`quiz_achievements_${newProfile.id}`, {});

        return { success: true, profile: newProfile };
    }

    function populateProfileSelect() {
        const profiles = loadProfiles();
        const selects = [
            document.getElementById('profile-select'),
            document.getElementById('leaderboard-profile-filter'),
            document.getElementById('stats-profile-filter')
        ];

        selects.forEach(select => {
            if (!select) return;
            
            const isFilter = select.id.includes('filter');
            const currentValue = select.value;
            
            // Clear existing options except Guest/All
            while (select.options.length > 1) {
                select.remove(1);
            }

            // Add profile options
            profiles.forEach(profile => {
                const option = document.createElement('option');
                option.value = profile.id;
                option.textContent = profile.name;
                select.appendChild(option);
            });

            // Restore selection if it still exists
            if (currentValue && Array.from(select.options).some(opt => opt.value === currentValue)) {
                select.value = currentValue;
            }
        });
    }

    // ==================== SETTINGS MANAGEMENT ====================

    function loadSettings() {
        STATE.settings = getFromStorage('quiz_settings', {
            theme: 'light',
            questionCount: 50,
            timerDuration: 20
        });
        applyTheme();
    }

    function saveSettings() {
        saveToStorage('quiz_settings', STATE.settings);
    }

    function applyTheme() {
        document.documentElement.setAttribute('data-theme', STATE.settings.theme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = STATE.settings.theme === 'dark' ? '☀️' : '🌙';
        }
    }

    function toggleTheme() {
        STATE.settings.theme = STATE.settings.theme === 'light' ? 'dark' : 'light';
        applyTheme();
        saveSettings();
    }

    // ==================== QUIZ LOGIC ====================

    function startQuiz() {
        // Get selected categories
        const selectedCategories = Array.from(
            document.querySelectorAll('#category-checkboxes input:checked')
        ).map(cb => cb.value);

        if (selectedCategories.length === 0) {
            alert('Please select at least one category!');
            return;
        }

        // Get settings
        const questionCount = parseInt(document.getElementById('question-count').value);
        const timerDuration = parseInt(document.getElementById('timer-setting').value);

        // Filter questions by selected categories
        let availableQuestions = QUESTIONS.filter(q => selectedCategories.includes(q.category));

        // Shuffle and select questions
        availableQuestions = shuffle(availableQuestions).slice(0, questionCount);

        // Shuffle options for each question
        availableQuestions = availableQuestions.map(q => {
            const correctAnswer = q.options[q.answerIndex];
            const shuffledOptions = shuffle(q.options);
            return {
                ...q,
                options: shuffledOptions,
                answerIndex: shuffledOptions.indexOf(correctAnswer)
            };
        });

        // Initialize quiz state
        STATE.quiz = {
            questions: availableQuestions,
            currentQuestionIndex: 0,
            score: 0,
            correctAnswers: 0,
            incorrectAnswers: 0,
            startTime: Date.now(),
            categoryStats: {},
            timerInterval: null,
            timerDuration: timerDuration,
            isPaused: false
        };

        // Initialize category stats
        selectedCategories.forEach(cat => {
            STATE.quiz.categoryStats[cat] = { correct: 0, total: 0 };
        });

        showScreen('quiz-screen');
        displayQuestion();
    }

    function displayQuestion() {
        const question = STATE.quiz.questions[STATE.quiz.currentQuestionIndex];
        
        // Update question counter
        document.getElementById('question-counter').textContent = 
            `Question ${STATE.quiz.currentQuestionIndex + 1} of ${STATE.quiz.questions.length}`;
        
        // Update score
        document.getElementById('score-display').textContent = `Score: ${STATE.quiz.score}`;
        
        // Update progress bar
        const progress = ((STATE.quiz.currentQuestionIndex) / STATE.quiz.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;

        // Display question
        document.getElementById('question-text').textContent = question.question;

        // Display options
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.onclick = () => selectAnswer(index);
            optionsContainer.appendChild(btn);
        });

        // Hide feedback
        document.getElementById('feedback-container').classList.add('hidden');

        // Start timer
        startTimer();
    }

    function startTimer() {
        let timeLeft = STATE.quiz.timerDuration;
        document.getElementById('timer-text').textContent = timeLeft;

        // Update timer progress circle
        const circumference = 283; // 2 * π * r (r = 45)
        
        STATE.quiz.timerInterval = setInterval(() => {
            if (STATE.quiz.isPaused) return;

            timeLeft--;
            document.getElementById('timer-text').textContent = timeLeft;

            // Update circle
            const progress = (timeLeft / STATE.quiz.timerDuration) * circumference;
            document.getElementById('timer-progress').style.strokeDashoffset = circumference - progress;

            if (timeLeft <= 0) {
                clearInterval(STATE.quiz.timerInterval);
                handleTimeout();
            }
        }, 1000);
    }

    function selectAnswer(selectedIndex) {
        clearInterval(STATE.quiz.timerInterval);

        const question = STATE.quiz.questions[STATE.quiz.currentQuestionIndex];
        const isCorrect = selectedIndex === question.answerIndex;

        // Update stats
        STATE.quiz.categoryStats[question.category].total++;
        if (isCorrect) {
            STATE.quiz.correctAnswers++;
            STATE.quiz.score += 10;
            STATE.quiz.categoryStats[question.category].correct++;
        } else {
            STATE.quiz.incorrectAnswers++;
        }

        // Visual feedback
        const optionBtns = document.querySelectorAll('.option-btn');
        optionBtns.forEach((btn, index) => {
            btn.disabled = true;
            if (index === question.answerIndex) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });

        // Show feedback
        showFeedback(isCorrect, question.explanation);

        // Track question as seen
        if (STATE.currentProfile) {
            const history = getFromStorage(`quiz_question_history_${STATE.currentProfile.id}`, []);
            if (!history.includes(question.id)) {
                history.push(question.id);
                saveToStorage(`quiz_question_history_${STATE.currentProfile.id}`, history);
            }
        }

        // Move to next question after delay
        setTimeout(() => {
            STATE.quiz.currentQuestionIndex++;
            if (STATE.quiz.currentQuestionIndex < STATE.quiz.questions.length) {
                displayQuestion();
            } else {
                endQuiz();
            }
        }, 2000);
    }

    function handleTimeout() {
        const question = STATE.quiz.questions[STATE.quiz.currentQuestionIndex];
        
        // Update stats
        STATE.quiz.categoryStats[question.category].total++;
        STATE.quiz.incorrectAnswers++;

        // Show correct answer
        const optionBtns = document.querySelectorAll('.option-btn');
        optionBtns.forEach((btn, index) => {
            btn.disabled = true;
            if (index === question.answerIndex) {
                btn.classList.add('correct');
            }
        });

        showFeedback(false, question.explanation);

        // Move to next question
        setTimeout(() => {
            STATE.quiz.currentQuestionIndex++;
            if (STATE.quiz.currentQuestionIndex < STATE.quiz.questions.length) {
                displayQuestion();
            } else {
                endQuiz();
            }
        }, 2000);
    }

    function showFeedback(isCorrect, explanation) {
        const feedbackContainer = document.getElementById('feedback-container');
        const feedbackText = document.getElementById('feedback-text');
        const explanationText = document.getElementById('explanation-text');

        feedbackText.textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect';
        feedbackText.style.color = isCorrect ? 'var(--accent-success)' : 'var(--accent-error)';
        explanationText.textContent = explanation;

        feedbackContainer.classList.remove('hidden');
    }

    function pauseQuiz() {
        STATE.quiz.isPaused = true;
        showModal('pause-modal');
    }

    function resumeQuiz() {
        STATE.quiz.isPaused = false;
        hideModal('pause-modal');
    }

    function quitQuiz() {
        if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
            clearInterval(STATE.quiz.timerInterval);
            hideModal('pause-modal');
            showScreen('start-screen');
        }
    }

    function endQuiz() {
        const timeTaken = Math.floor((Date.now() - STATE.quiz.startTime) / 1000);
        const percentage = Math.round((STATE.quiz.correctAnswers / STATE.quiz.questions.length) * 100);

        // Display results
        document.getElementById('final-score').textContent = STATE.quiz.correctAnswers;
        document.getElementById('final-percentage').textContent = `${percentage}%`;
        document.getElementById('final-time').textContent = formatTime(timeTaken);
        document.getElementById('final-accuracy').textContent = `${percentage}%`;

        // Category breakdown
        const breakdownContainer = document.getElementById('category-breakdown');
        breakdownContainer.innerHTML = '<h3>Category Breakdown</h3>';
        
        Object.entries(STATE.quiz.categoryStats).forEach(([category, stats]) => {
            if (stats.total > 0) {
                const catDiv = document.createElement('div');
                catDiv.className = 'category-stat';
                const catPercent = Math.round((stats.correct / stats.total) * 100);
                catDiv.innerHTML = `
                    <span>${category}</span>
                    <span>${stats.correct}/${stats.total} (${catPercent}%)</span>
                `;
                breakdownContainer.appendChild(catDiv);
            }
        });

        // Check achievements
        checkAchievements(percentage, timeTaken);

        showScreen('results-screen');
    }

    function checkAchievements(percentage, timeTaken) {
        if (!STATE.currentProfile) return;

        const achievements = getFromStorage(`quiz_achievements_${STATE.currentProfile.id}`, {});
        const leaderboard = getFromStorage('quiz_leaderboard', []);
        const profileGames = leaderboard.filter(entry => 
            entry.profileId === STATE.currentProfile.id
        ).length + 1;

        let newAchievements = [];

        // First game
        if (!achievements.first_game && profileGames === 1) {
            achievements.first_game = true;
            newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'first_game'));
        }

        // Ten games
        if (!achievements.ten_games && profileGames >= 10) {
            achievements.ten_games = true;
            newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'ten_games'));
        }

        // Perfect score
        if (percentage === 100) {
            if (!achievements.perfect_score) {
                achievements.perfect_score = true;
                newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'perfect_score'));
            }
            
            // Count perfect scores
            achievements.perfect_count = (achievements.perfect_count || 0) + 1;
            if (!achievements.five_perfect && achievements.perfect_count >= 5) {
                achievements.five_perfect = true;
                newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'five_perfect'));
            }
        }

        // High scorer
        if (!achievements.high_scorer && percentage >= 90) {
            achievements.high_scorer = true;
            newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'high_scorer'));
        }

        // Speed demon
        if (!achievements.speed_demon && STATE.quiz.questions.length === 10 && timeTaken < 120) {
            achievements.speed_demon = true;
            newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'speed_demon'));
        }

        // Marathon
        if (!achievements.marathon && STATE.quiz.questions.length === 50) {
            achievements.marathon = true;
            newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'marathon'));
        }

        // Multi-category
        const playedCategories = new Set();
        leaderboard.forEach(entry => {
            if (entry.profileId === STATE.currentProfile.id) {
                entry.categories.forEach(cat => playedCategories.add(cat));
            }
        });
        Object.keys(STATE.quiz.categoryStats).forEach(cat => playedCategories.add(cat));
        
        if (!achievements.multi_category && playedCategories.size >= 5) {
            achievements.multi_category = true;
            newAchievements.push(ACHIEVEMENTS.find(a => a.id === 'multi_category'));
        }

        saveToStorage(`quiz_achievements_${STATE.currentProfile.id}`, achievements);

        // Display new achievement
        if (newAchievements.length > 0) {
            const achievementNotif = document.getElementById('achievement-earned');
            const achievementText = document.getElementById('achievement-text');
            achievementText.textContent = `${newAchievements[0].icon} ${newAchievements[0].name}: ${newAchievements[0].description}`;
            achievementNotif.classList.remove('hidden');
        } else {
            document.getElementById('achievement-earned').classList.add('hidden');
        }
    }

    // ==================== LEADERBOARD ====================

    function saveScoreToLeaderboard() {
        if (!STATE.currentProfile) {
            alert('Please create a profile to save your score!');
            return;
        }

        const leaderboard = getFromStorage('quiz_leaderboard', []);
        const timeTaken = Math.floor((Date.now() - STATE.quiz.startTime) / 1000);
        const percentage = Math.round((STATE.quiz.correctAnswers / STATE.quiz.questions.length) * 100);

        const entry = {
            id: Date.now().toString(),
            profileId: STATE.currentProfile.id,
            profileName: STATE.currentProfile.name,
            score: STATE.quiz.correctAnswers,
            totalQuestions: STATE.quiz.questions.length,
            percentage: percentage,
            timeTaken: timeTaken,
            date: new Date().toISOString(),
            categories: Object.keys(STATE.quiz.categoryStats)
        };

        leaderboard.push(entry);
        
        // Sort by percentage (desc), then by time (asc)
        leaderboard.sort((a, b) => {
            if (b.percentage !== a.percentage) {
                return b.percentage - a.percentage;
            }
            return a.timeTaken - b.timeTaken;
        });

        // Keep top 100 entries
        if (leaderboard.length > 100) {
            leaderboard.splice(100);
        }

        saveToStorage('quiz_leaderboard', leaderboard);
        alert('Score saved to leaderboard!');
    }

    function displayLeaderboard() {
        const leaderboard = getFromStorage('quiz_leaderboard', []);
        const filterValue = document.getElementById('leaderboard-profile-filter').value;

        let filteredLeaderboard = leaderboard;
        if (filterValue && filterValue !== 'all') {
            filteredLeaderboard = leaderboard.filter(entry => entry.profileId === filterValue);
        }

        const tbody = document.getElementById('leaderboard-tbody');
        tbody.innerHTML = '';

        filteredLeaderboard.slice(0, 10).forEach((entry, index) => {
            const tr = document.createElement('tr');
            if (index === 0) tr.classList.add('rank-1');
            if (index === 1) tr.classList.add('rank-2');
            if (index === 2) tr.classList.add('rank-3');

            const date = new Date(entry.date);
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${entry.profileName}</td>
                <td>${entry.score}/${entry.totalQuestions} (${entry.percentage}%)</td>
                <td>${formatTime(entry.timeTaken)}</td>
                <td>${date.toLocaleDateString()}</td>
            `;
            tbody.appendChild(tr);
        });

        if (filteredLeaderboard.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">No entries yet</td></tr>';
        }
    }

    function exportData() {
        const data = {
            profiles: getFromStorage('quiz_profiles', []),
            leaderboard: getFromStorage('quiz_leaderboard', []),
            settings: getFromStorage('quiz_settings', {}),
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `quiz-app-data-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    function importData() {
        document.getElementById('import-file-input').click();
    }

    function handleImportFile(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (confirm('This will replace all existing data. Continue?')) {
                    if (data.profiles) saveToStorage('quiz_profiles', data.profiles);
                    if (data.leaderboard) saveToStorage('quiz_leaderboard', data.leaderboard);
                    if (data.settings) {
                        saveToStorage('quiz_settings', data.settings);
                        loadSettings();
                    }
                    
                    alert('Data imported successfully!');
                    populateProfileSelect();
                    if (STATE.currentScreen === 'leaderboard-screen') {
                        displayLeaderboard();
                    }
                }
            } catch (error) {
                alert('Error importing data. Please check the file format.');
                console.error(error);
            }
        };
        reader.readAsText(file);
        event.target.value = ''; // Reset input
    }

    // ==================== STATISTICS ====================

    function displayStatistics() {
        const filterValue = document.getElementById('stats-profile-filter').value;
        const leaderboard = getFromStorage('quiz_leaderboard', []);

        let entries = leaderboard;
        if (filterValue) {
            entries = leaderboard.filter(e => e.profileId === filterValue);
        }

        if (entries.length === 0) {
            document.getElementById('stat-games').textContent = '0';
            document.getElementById('stat-best').textContent = '0%';
            document.getElementById('stat-avg').textContent = '0%';
            document.getElementById('stat-time').textContent = '0:00';
            document.getElementById('category-stats-container').innerHTML = '<p>No data available</p>';
            displayAchievements(filterValue);
            return;
        }

        // Calculate stats
        const totalGames = entries.length;
        const bestScore = Math.max(...entries.map(e => e.percentage));
        const avgScore = Math.round(entries.reduce((sum, e) => sum + e.percentage, 0) / totalGames);
        const totalTime = entries.reduce((sum, e) => sum + e.timeTaken, 0);

        document.getElementById('stat-games').textContent = totalGames;
        document.getElementById('stat-best').textContent = `${bestScore}%`;
        document.getElementById('stat-avg').textContent = `${avgScore}%`;
        document.getElementById('stat-time').textContent = formatTime(totalTime);

        // Category stats
        const categoryData = {};
        entries.forEach(entry => {
            entry.categories.forEach(cat => {
                if (!categoryData[cat]) {
                    categoryData[cat] = { count: 0, totalPercentage: 0 };
                }
                categoryData[cat].count++;
                categoryData[cat].totalPercentage += entry.percentage;
            });
        });

        const categoryContainer = document.getElementById('category-stats-container');
        categoryContainer.innerHTML = '';
        
        Object.entries(categoryData).forEach(([category, data]) => {
            const avgPercent = Math.round(data.totalPercentage / data.count);
            const div = document.createElement('div');
            div.className = 'category-stat';
            div.innerHTML = `
                <span>${category}</span>
                <span>${data.count} games, ${avgPercent}% avg</span>
            `;
            categoryContainer.appendChild(div);
        });

        displayAchievements(filterValue);
    }

    function displayAchievements(profileId) {
        const container = document.getElementById('achievements-container');
        container.innerHTML = '';

        let earnedAchievements = {};
        if (profileId) {
            earnedAchievements = getFromStorage(`quiz_achievements_${profileId}`, {});
        }

        ACHIEVEMENTS.forEach(achievement => {
            const div = document.createElement('div');
            div.className = `achievement-card ${earnedAchievements[achievement.id] ? 'earned' : 'locked'}`;
            div.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
            `;
            container.appendChild(div);
        });
    }

    // ==================== INITIALIZATION ====================

    function init() {
        // Ensure splash screen is visible first
        showScreen('splash-screen');
        
        // Show splash screen for 2 seconds then transition to start screen
        setTimeout(() => {
            showScreen('start-screen');
            loadSettings();
            populateProfileSelect();

            // Populate categories
            const categoryContainer = document.getElementById('category-checkboxes');
            getCategories().forEach(category => {
                const div = document.createElement('div');
                div.className = 'checkbox-item';
                div.innerHTML = `
                    <input type="checkbox" id="cat-${category}" value="${category}" checked>
                    <label for="cat-${category}">${category}</label>
                `;
                categoryContainer.appendChild(div);

                // Make the whole div clickable
                div.addEventListener('click', (e) => {
                    if (e.target.tagName !== 'INPUT') {
                        const checkbox = div.querySelector('input');
                        checkbox.checked = !checkbox.checked;
                    }
                });
            });

            // Apply saved settings to UI
            document.getElementById('question-count').value = STATE.settings.questionCount;
            document.getElementById('timer-setting').value = STATE.settings.timerDuration;

        }, 2000);

        // Event listeners - Start Screen
        document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
        document.getElementById('help-btn').addEventListener('click', () => showModal('help-modal'));
        document.getElementById('new-profile-btn').addEventListener('click', () => showModal('new-profile-modal'));
        document.getElementById('start-quiz-btn').addEventListener('click', () => {
            const profileId = document.getElementById('profile-select').value;
            if (profileId) {
                const profiles = loadProfiles();
                STATE.currentProfile = profiles.find(p => p.id === profileId);
            } else {
                STATE.currentProfile = null;
            }
            
            STATE.settings.questionCount = parseInt(document.getElementById('question-count').value);
            STATE.settings.timerDuration = parseInt(document.getElementById('timer-setting').value);
            saveSettings();
            
            startQuiz();
        });

        document.getElementById('view-leaderboard-btn').addEventListener('click', () => {
            showScreen('leaderboard-screen');
            displayLeaderboard();
        });

        document.getElementById('view-stats-btn').addEventListener('click', () => {
            showScreen('stats-screen');
            displayStatistics();
        });

        // Quiz Screen
        document.getElementById('pause-btn').addEventListener('click', pauseQuiz);
        document.getElementById('resume-btn').addEventListener('click', resumeQuiz);
        document.getElementById('quit-quiz-btn').addEventListener('click', quitQuiz);

        // Results Screen
        document.getElementById('save-score-btn').addEventListener('click', saveScoreToLeaderboard);
        document.getElementById('retry-btn').addEventListener('click', () => {
            showScreen('start-screen');
        });
        document.getElementById('home-btn').addEventListener('click', () => {
            showScreen('start-screen');
        });

        // Leaderboard Screen
        document.getElementById('close-leaderboard-btn').addEventListener('click', () => {
            showScreen('start-screen');
        });
        document.getElementById('leaderboard-profile-filter').addEventListener('change', displayLeaderboard);
        document.getElementById('export-data-btn').addEventListener('click', exportData);
        document.getElementById('import-data-btn').addEventListener('click', importData);
        document.getElementById('import-file-input').addEventListener('change', handleImportFile);

        // Statistics Screen
        document.getElementById('close-stats-btn').addEventListener('click', () => {
            showScreen('start-screen');
        });
        document.getElementById('stats-profile-filter').addEventListener('change', displayStatistics);

        // Help Modal
        document.getElementById('close-help-btn').addEventListener('click', () => hideModal('help-modal'));
        document.getElementById('help-ok-btn').addEventListener('click', () => hideModal('help-modal'));

        // New Profile Modal
        document.getElementById('close-new-profile-btn').addEventListener('click', () => {
            hideModal('new-profile-modal');
            document.getElementById('new-profile-name').value = '';
            document.getElementById('profile-error').classList.add('hidden');
        });
        document.getElementById('cancel-profile-btn').addEventListener('click', () => {
            hideModal('new-profile-modal');
            document.getElementById('new-profile-name').value = '';
            document.getElementById('profile-error').classList.add('hidden');
        });
        document.getElementById('create-profile-btn').addEventListener('click', () => {
            const name = document.getElementById('new-profile-name').value.trim();
            const errorEl = document.getElementById('profile-error');

            if (!name) {
                errorEl.textContent = 'Please enter a profile name';
                errorEl.classList.remove('hidden');
                return;
            }

            const result = createProfile(name);
            if (result.success) {
                hideModal('new-profile-modal');
                document.getElementById('new-profile-name').value = '';
                errorEl.classList.add('hidden');
                populateProfileSelect();
                document.getElementById('profile-select').value = result.profile.id;
            } else {
                errorEl.textContent = result.error;
                errorEl.classList.remove('hidden');
            }
        });

        // Enter key in profile name input
        document.getElementById('new-profile-name').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.getElementById('create-profile-btn').click();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (STATE.currentScreen === 'quiz-screen' && !STATE.quiz.isPaused) {
                if (e.key >= '1' && e.key <= '4') {
                    const index = parseInt(e.key) - 1;
                    const optionBtns = document.querySelectorAll('.option-btn');
                    if (optionBtns[index] && !optionBtns[index].disabled) {
                        optionBtns[index].click();
                    }
                }
            }
        });
    }

    // Start the app when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();