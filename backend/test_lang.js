// Language Switcher for MomEase Portal
// Supports English, Hindi and Telugu

// Language data
const languageData = {
    // English translations
    'en': {
        // Navigation
        'nav_home': 'Home',
        'nav_dashboard': 'Dashboard',
        'nav_routine': 'Daily Routine',
        'nav_poems': 'Poems & Stories',
        'nav_tools': 'Tools',
        'nav_calendar': 'Calendar',
        'nav_health': 'Health Tracker',
        'nav_budget': 'Budget Tracker',
        'nav_notes': 'Notes & Reminders',
        'nav_sessions': 'Learning Sessions',
        'nav_inbox': 'Messages',
        'nav_language': 'English',
        'nav_user': 'User',
        'nav_profile': 'Profile',
        'nav_logout': 'Logout',
        
        // Dashboard
        'dashboard_welcome': 'Hello, {name}!',
        'dashboard_title': 'Welcome to your MomEase Dashboard',
        'dashboard_description': 'Manage your kids\' routines, learning, and family activities all in one place.',
        'dashboard_kids': 'Kids',
        'dashboard_kids_desc': 'Manage profiles for up to 4 children',
        'dashboard_routine': 'Daily Routine',
        'dashboard_routine_desc': 'Track your kids\' daily activities',
        'dashboard_progress': 'Progress',
        'dashboard_progress_desc': 'View growth and learning progress',
        'dashboard_tools': 'Quick Tools Access',
        'dashboard_calendar': 'Calendar',
        'dashboard_health': 'Health Tracker',
        'dashboard_budget': 'Budget Tracker',
        'dashboard_notes': 'Notes & Reminders',
        'dashboard_sessions': 'Learning Sessions',
        'dashboard_messages': 'Messages',
        'dashboard_poems': 'Poems & Stories',
        'dashboard_learning': 'Learning Corner',
        'dashboard_parenting': 'Parenting Zone',
        'dashboard_family': 'Family Management',
        'dashboard_safety': 'Safety & SOS',
        
        // Home Page
        'welcome_to_momease': 'Welcome to MomEase',
        'smart_kids_portal': 'Your Smart Kids & Home Management Portal',
        'designed_for_moms': 'Designed especially for moms to manage kids\' schedules, learning, and family life in English, Hindi, and Telugu.',
        'get_started': 'Get Started',
        'login': 'Login',
        'kids_daily_routine': 'Kids Daily Routine',
        'manage_routines': 'Manage morning routines, homework, water intake, exercise, and sleep schedules.',
        'ai_poems_stories': 'AI Poems & Stories',
        'generate_poems': 'Generate fun poems, moral stories, and regional tales in multiple languages.',
        'learning_corner': 'Learning Corner',
        'alphabets_numbers': 'Alphabets, numbers, shapes, Indian culture, festivals, and moral values.',
        'parenting_zone': 'Parenting Zone',
        'health_tips': 'Health tips, nutrition advice, vaccination reminders, and growth tracking.',
        'family_management': 'Family Management',
        'grocery_lists': 'Grocery lists, budget tracker, meal planner, and event organizer.',
        'safety_sos': 'Safety & SOS',
        'emergency_contacts': 'Emergency contacts, doctor directory, and hospital locator.',
        'multilingual_support': 'Multilingual Support',
        'supports_three_languages': 'MomEase supports three languages for better accessibility:',
        'global_communication': 'Global communication',
        'indias_most_spoken': 'India\'s most spoken language',
        'south_india_prominent': 'South India\'s prominent language',
        'switch_with_one_click': 'Switch between languages with one click for a personalized experience.',
        'ai_powered_features': 'AI-Powered Features',
        'mom_ease_leverages_ai': 'MomEase leverages AI to make parenting easier:',
        'ai_parenting_assistant': 'AI Parenting Assistant for personalized advice',
        'behavior_growth_tracking': 'Behavior & Growth Tracking with insights',
        'emotional_support': 'Emotional Support with daily affirmations',
        'voice_first_experience': 'Voice-first experience for hands-free operation',
        'intelligent_suggestions': 'Get intelligent suggestions tailored to your child\'s needs.',
        'smart_portal_description': 'A smart portal designed for modern moms to manage kids\' routines, learning, and family activities with ease.',
        'quick_links': 'Quick Links',
        'connect': 'Connect',
        'smart_kids_home_portal': 'Smart Kids & Home Management Portal',
        'all_rights_reserved': 'All rights reserved.',
        'choose_your_language': 'Choose Your Language',
        'select_preferred_language': 'Select your preferred language for the best experience',
        'advanced_language_settings': 'Advanced Language Settings',
        'current_language_display': 'Current Language: {language}',
        'change_language_instruction': 'Change language for a better experience',
        
        // Common
        'view_kids': 'View Kids',
        'view_routine': 'View Routine',
        'view_reports': 'View Reports',
        'open': 'Open',
        'cancel': 'Cancel',
        'save': 'Save',
        'close': 'Close'
    },
    
    // Hindi translations
    'hi': {
        // Navigation
        'nav_home': 'होम',
        'nav_dashboard': 'डैशबोर्ड',
        'nav_routine': 'दैनिक कार्यक्रम',
        'nav_poems': 'कविताएँ और कहानियाँ',
        'nav_tools': 'उपकरण',
        'nav_calendar': 'कैलेंडर',
        'nav_health': 'स्वास्थ्य ट्रैकर',
        'nav_budget': 'बजट ट्रैकर',
        'nav_notes': 'नोट्स और अनुस्मारक',
        'nav_sessions': 'सीखने के सत्र',
        'nav_inbox': 'संदेश',
        'nav_language': 'हिंदी',
        'nav_user': 'उपयोगकर्ता',
        'nav_profile': 'प्रोफाइल',
        'nav_logout': 'लॉग आउट',
        
        // Dashboard
        'dashboard_welcome': 'नमस्ते, {name}!',
        'dashboard_title': 'आपके मॉमईज़ डैशबोर्ड में आपका स्वागत है',
        'dashboard_description': 'अपने बच्चों के कार्यक्रम, सीखने और पारिवारिक गतिविधियों को एक ही जगह प्रबंधित करें।',
        'dashboard_kids': 'बच्चे',
        'dashboard_kids_desc': '4 बच्चों तक के प्रोफाइल प्रबंधित करें',
        'dashboard_routine': 'दैनिक कार्यक्रम',
        'dashboard_routine_desc': 'अपने बच्चों की दैनिक गतिविधियों पर नज़र रखें',
        'dashboard_progress': 'प्रगति',
        'dashboard_progress_desc': 'विकास और सीखने की प्रगति देखें',
        'dashboard_tools': 'त्वरित उपकरण पहुँच',
        'dashboard_calendar': 'कैलेंडर',
        'dashboard_health': 'स्वास्थ्य ट्रैकर',
        'dashboard_budget': 'बजट ट्रैकर',
        'dashboard_notes': 'नोट्स और अनुस्मारक',
        'dashboard_sessions': 'सीखने के सत्र',
        'dashboard_messages': 'संदेश',
        'dashboard_poems': 'कविताएँ और कहानियाँ',
        'dashboard_learning': 'सीखने का कोना',
        'dashboard_parenting': 'माता-पिता क्षेत्र',
        'dashboard_family': 'पारिवारिक प्रबंधन',
        'dashboard_safety': 'सुरक्षा और एसओएस',
        
        // Home Page
        'welcome_to_momease': 'मॉमईज़ में आपका स्वागत है',
        'smart_kids_portal': 'आपका स्मार्ट किड्स एंड होम मैनेजमेंट पोर्टल',
        'designed_for_moms': 'माँओं के लिए डिज़ाइन किया गया है ताकि वे अंग्रेजी, हिंदी और तेलुगु में बच्चों के शेड्यूल, सीखने और पारिवारिक जीवन का प्रबंधन कर सकें।',
        'get_started': 'शुरू करें',
        'login': 'लॉग इन करें',
        'kids_daily_routine': 'बच्चों का दैनिक कार्यक्रम',
        'manage_routines': 'सुबह के दिनचर्या, होमवर्क, पानी का सेवन, व्यायाम और नींद के निर्धारित समय का प्रबंधन करें।',
        'ai_poems_stories': 'एआई कविताएं और कहानियां',
        'generate_poems': 'मज़ेदार कविताएं, नैतिक कहानियां और क्षेत्रीय कथाएं कई भाषाओं में उत्पन्न करें।',
        'learning_corner': 'सीखने का कोना',
        'alphabets_numbers': 'वर्णमाला, संख्याएं, आकृतियां, भारतीय संस्कृति, त्योहार और नैतिक मूल्य।',
        'parenting_zone': 'माता-पिता क्षेत्र',
        'health_tips': 'स्वास्थ्य युक्तियाँ, पोषण सलाह, टीकाकरण अनुस्मारक और विकास ट्रैकिंग।',
        'family_management': 'पारिवारिक प्रबंधन',
        'grocery_lists': 'किराने की वस्तुओं की सूची, बजट ट्रैकर, भोजन योजना और कार्यक्रम आयोजक।',
        'safety_sos': 'सुरक्षा और एसओएस',
        'emergency_contacts': 'आपातकालीन संपर्क, डॉक्टर निर्देशिका और अस्पताल खोजक।',
        'multilingual_support': 'बहुभाषी समर्थन',
        'supports_three_languages': 'बेहतर पहुँच के लिए मॉमईज़ तीन भाषाओं का समर्थन करता है:',
        'global_communication': 'वैश्विक संचार',
        'indias_most_spoken': 'भारत की सबसे अधिक बोली जाने वाली भाषा',
        'south_india_prominent': 'दक्षिण भारत की प्रमुख भाषा',
        'switch_with_one_click': 'व्यक्तिगत अनुभव के लिए एक क्लिक में भाषाएँ बदलें।',
        'ai_powered_features': 'एआई-संचालित सुविधाएँ',
        'mom_ease_leverages_ai': 'मातृत्व को आसान बनाने के लिए मॉमईज़ एआई का उपयोग करता है:',
        'ai_parenting_assistant': 'व्यक्तिगत सलाह के लिए एआई मातृत्व सहायक',
        'behavior_growth_tracking': 'अंतर्दृष्टि के साथ व्यवहार और विकास ट्रैकिंग',
        'emotional_support': 'दैनिक पुष्टि के साथ भावनात्मक समर्थन',
        'voice_first_experience': 'हाथ-रहित संचालन के लिए वॉयस-फर्स्ट अनुभव',
        'intelligent_suggestions': 'अपने बच्चे की आवश्यकताओं के अनुरूप बुद्धिमान सुझाव प्राप्त करें।',
        'smart_portal_description': 'आधुनिक माँओं के लिए एक स्मार्ट पोर्टल जो बच्चों के कार्यक्रम, सीखने और पारिवारिक गतिविधियों को आसानी से प्रबंधित करने के लिए डिज़ाइन किया गया है।',
        'quick_links': 'त्वरित लिंक',
        'connect': 'जुड़ें',
        'smart_kids_home_portal': 'स्मार्ट किड्स एंड होम मैनेजमेंट पोर्टल',
        'all_rights_reserved': 'सर्वाधिकार सुरक्षित।',
        'choose_your_language': 'अपनी भाषा चुनें',
        'select_preferred_language': 'सर्वोत्तम अनुभव के लिए अपनी पसंदीदा भाषा चुनें',
        'advanced_language_settings': 'उन्नत भाषा सेटिंग्स',
        'current_language_display': 'वर्तमान भाषा: {language}',
        'change_language_instruction': 'बेहतर अनुभव के लिए भाषा बदलें',
        
        // Common
        'view_kids': 'बच्चों को देखें',
        'view_routine': 'कार्यक्रम देखें',
        'view_reports': 'रिपोर्ट देखें',
        'open': 'खोलें',
        'cancel': 'रद्द करें',
        'save': 'सहेजें',
        'close': 'बंद करें'
    },
    
    // Telugu translations
    'te': {
        // Navigation
        'nav_home': 'హోమ్',
        'nav_dashboard': 'డాష్‌బోర్డ్',
        'nav_routine': 'రోజువారీ పద్ధతి',
        'nav_poems': 'పద్యాలు & కథలు',
        'nav_tools': 'సాధనాలు',
        'nav_calendar': 'క్యాలెండర్',
        'nav_health': 'ఆరోగ్య ట్రాకర్',
        'nav_budget': 'బడ్జెట్ ట్రాకర్',
        'nav_notes': 'గమనికలు & గుర్తుచేయలు',
        'nav_sessions': 'నేర్చుకోవడం సెషన్లు',
        'nav_inbox': 'సందేశాలు',
        'nav_language': 'తెలుగు',
        'nav_user': 'వినియోగదారు',
        'nav_profile': 'ప్రొఫైల్',
        'nav_logout': 'లాగౌట్',
        
        // Dashboard
        'dashboard_welcome': 'హలో, {name}!',
        'dashboard_title': 'మీ MomEase డాష్‌బోర్డ్‌కు స్వాగతం',
        'dashboard_description': 'మీ పిల్లల పద్ధతులను, నేర్చుకోవడాన్ని మరియు కుటుంబ కార్యాచరణలను ఒకే చోట నిర్వహించండి.',
        'dashboard_kids': 'పిల్లలు',
        'dashboard_kids_desc': '4 మంది పిల్లల ప్రొఫైల్‌లను నిర్వహించండి',
        'dashboard_routine': 'రోజువారీ పద్ధతి',
        'dashboard_routine_desc': 'మీ పిల్లల రోజువారీ కార్యాచరణలను ట్రాక్ చేయండి',
        'dashboard_progress': 'పురోగతి',
        'dashboard_progress_desc': 'పెరుగుదల మరియు నేర్చుకోవడం పురోగతిని చూడండి',
        'dashboard_tools': 'త్వరిత సాధనాల ప్రాప్తి',
        'dashboard_calendar': 'క్యాలెండర్',
        'dashboard_health': 'ఆరోగ్య ట్రాకర్',
        'dashboard_budget': 'బడ్జెట్ ట్రాకర్',
        'dashboard_notes': 'గమనికలు & గుర్తుచేయలు',
        'dashboard_sessions': 'నేర్చుకోవడం సెషన్లు',
        'dashboard_messages': 'సందేశాలు',
        'dashboard_poems': 'పద్యాలు & కథలు',
        'dashboard_learning': 'నేర్చుకోవడం మూల',
        'dashboard_parenting': 'పెద్దల జాబితా',
        'dashboard_family': 'కుటుంబ నిర్వహణ',
        'dashboard_safety': 'భద్రత & SOS',
        
        // Home Page
        'welcome_to_momease': 'మామ్ ఈజ్ కు స్వాగతం',
        'smart_kids_portal': 'మీ స్మార్ట్ కిడ్స్ & హోమ్ మేనేజ్మెంట్ పోర్టల్',
        'designed_for_moms': 'తల్లులు పిల్లల షెడ్యూల్, నేర్చుకోవడం మరియు కుటుంబ జీవితాన్ని ఇంగ్లీష్, హిందీ మరియు తెలుగులో నిర్వహించడం కోసం డిజైన్ చేయబడింది.',
        'get_started': 'ప్రారంభించండి',
        'login': 'లాగిన్ చేయండి',
        'kids_daily_routine': 'పిల్లల రోజువారీ పద్ధతి',
        'manage_routines': 'ఉదయపు పద్ధతులు, హోంవర్క్, నీటి సేవనం, వ్యాయామం మరియు నిద్ర షెడ్యూల్‌లను నిర్వహించండి.',
        'ai_poems_stories': 'AI పద్యాలు & కథలు',
        'generate_poems': 'ఆనందకరమైన పద్యాలు, నైతిక కథలు మరియు ప్రాంతీయ కథలను బహుళ భాషలలో రూపొందించండి.',
        'learning_corner': 'నేర్చుకోవడం మూల',
        'alphabets_numbers': 'అక్షరాలు, సంఖ్యలు, ఆకృతులు, భారతీయ సంస్కృతి, పండుగలు మరియు నైతిక విలువలు.',
        'parenting_zone': 'తల్లిదండ్రుల జాబితా',
        'health_tips': 'ఆరోగ్య చిట్కాలు, పోషకాహార సలహా, టీకా గుర్తుచేయలు మరియు పెరుగుదల ట్రాకింగ్.',
        'family_management': 'కుటుంబ నిర్వహణ',
        'grocery_lists': 'కిరాణా జాబితా, బడ్జెట్ ట్రాకర్, భోజన ప్రణాళిక మరియు ఈవెంట్ ఆర్గనైజర్.',
        'safety_sos': 'భద్రత & SOS',
        'emergency_contacts': 'అత్యవసర సంప్రదింపులు, డాక్టర్ డైరెక్టరీ మరియు ఆసుపత్రి లొకేటర్.',
        'multilingual_support': 'బహుభాషా మద్దతు',
        'supports_three_languages': 'ఉత్తమ యాక్సెస్‌కు MomEase మూడు భాషలకు మద్దతు ఇస్తుంది:',
        'global_communication': 'గ్లోబల్ కమ్యునికేషన్',
        'indias_most_spoken': 'భారతదేశం యొక్క అత్యధికంగా మాట్లాడే భాష',
        'south_india_prominent': 'దక్షిణ భారతంలో ప్రముఖ భాష',
        'switch_with_one_click': 'వ్యక్తిగత అనుభవం కోసం ఒక క్లిక్‌తో భాషల మధ్య మారుబాటు చేయండి.',
        'ai_powered_features': 'AI-పవర్డ్ ఫీచర్లు',
        'mom_ease_leverages_ai': 'తల్లిదండ్రులను సౌలభ్యంగా చేయడానికి MomEase AIని ఉపయోగిస్తుంది:',
        'ai_parenting_assistant': 'వ్యక్తిగత సలహా కోసం AI తల్లిదండ్రుల సహాయకుడు',
        'behavior_growth_tracking': 'అంతర్దృష్టితో ప్రవర్తన & పెరుగుదల ట్రాకింగ్',
        'emotional_support': 'రోజువారీ ధృవీకరణతో భావోద్వేగ మద్దతు',
        'voice_first_experience': 'చేతులు-రహిత ఆపరేషన్ కోసం వాయిస్-ఫర్స్ట్ అనుభవం',
        'intelligent_suggestions': 'మీ పిల్లవాడి అవసరాలకు అనుగుణంగా బుద్ధిమంతైన సూచనలను పొందండి.',
        'smart_portal_description': 'పిల్లల పద్ధతులు, నేర్చుకోవడం మరియు కుటుంబ కార్యాచరణలను సౌలభ్యంగా నిర్వహించడానికి ఆధునిక తల్లుల కోసం డిజైన్ చేయబడిన స్మార్ట్ పోర్టల్.',
        'quick_links': 'త్వరిత లింకులు',
        'connect': 'కనెక్ట్ అవ్వండి',
        'smart_kids_home_portal': 'స్మార్ట్ కిడ్స్ & హోమ్ మేనేజ్మెంట్ పోర్టల్',
        'all_rights_reserved': 'అన్ని హక్కులు కేటాయించబడ్డాయి.',
        'choose_your_language': 'మీ భాషను ఎంచుకోండి',
        'select_preferred_language': 'ఉత్తమ అనుభవం కోసం మీ ప్రియమైన భాషను ఎంచుకోండి',
        'advanced_language_settings': 'అడ్వాన్స్డ్ భాషా సెట్టింగ్స్',
        'current_language_display': 'ప్రస్తుత భాష: {language}',
        'change_language_instruction': 'ఉత్తమ అనుభవం కోసం భాషను మార్చండి',
        
        // Common
        'view_kids': 'పిల్లలను చూడండి',
        'view_routine': 'పద్ధతిని చూడండి',
        'view_reports': 'నివేదికలను చూడండి',
        'open': 'తెరవండి',
        'cancel': 'రద్దు చేయండి',
        'save': 'సేవ్ చేయండి',
        'close': 'మూసివేయండి'
    }
};

// Language names mapping
const languageNames = {
    'en': 'English',
    'hi': 'Hindi',
    'te': 'Telugu'
};

// Function to get current language from localStorage or default to English
function getCurrentLanguage() {
    return localStorage.getItem('selectedLanguage') || 'en';
}

// Function to set current language
function setCurrentLanguage(lang) {
    localStorage.setItem('selectedLanguage', lang);
}

// Function to translate a key
function translate(key) {
    const currentLang = getCurrentLanguage();
    return languageData[currentLang][key] || languageData['en'][key] || key;
}

// Function to replace placeholders in translated text
function translateWithParams(key, params) {
    let text = translate(key);
    if (params) {
        for (const [param, value] of Object.entries(params)) {
            text = text.replace(`{${param}}`, value);
        }
    }
    return text;
}

// Function to update all translatable elements on the page
function updatePageLanguage() {
    const currentLang = getCurrentLanguage();
    
    // Update language dropdown text
    const langDropdown = document.getElementById('languageDropdown');
    if (langDropdown) {
        langDropdown.innerHTML = `<i class="fas fa-language"></i> ${languageNames[currentLang]}`;
    }
    
    // Update current language display in banner
    const currentLanguageDisplay = document.getElementById('currentLanguageDisplay');
    if (currentLanguageDisplay) {
        currentLanguageDisplay.textContent = languageNames[currentLang];
    }
    
    // Update all elements with data-i18n attributes
    const translatableElements = document.querySelectorAll('[data-i18n]');
    translatableElements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        const params = element.getAttribute('data-i18n-params');
        let translatedText = translate(key);
        
        // Handle parameters if present
        if (params) {
            try {
                const parsedParams = JSON.parse(params);
                // Special handling for current language display
                if (key === 'current_language_display') {
                    parsedParams.language = languageNames[currentLang];
                }
                translatedText = translateWithParams(key, parsedParams);
            } catch (e) {
                console.warn('Error parsing i18n params:', params);
            }
        }
        
        // Update text content or placeholder based on element type
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = translatedText;
        } else {
            element.textContent = translatedText;
        }
    });
    
    // Update language-specific attributes
    const attrElements = document.querySelectorAll('[data-i18n-attr]');
    attrElements.forEach(element => {
        const attrData = element.getAttribute('data-i18n-attr');
        try {
            const parsedAttrData = JSON.parse(attrData);
            for (const [attr, key] of Object.entries(parsedAttrData)) {
                element.setAttribute(attr, translate(key));
            }
        } catch (e) {
            console.warn('Error parsing i18n-attr data:', attrData);
        }
    });
}

// Function to switch language
function switchLanguage(lang) {
    // Validate language
    if (!['en', 'hi', 'te'].includes(lang)) {
        console.warn('Invalid language code:', lang);
        return;
    }
    
    // Set current language
    setCurrentLanguage(lang);
    
    // Update page content
    updatePageLanguage();
    
    // Show notification
    const languageNames = {
        'en': 'English',
        'hi': 'Hindi',
        'te': 'Telugu'
    };
    
    // Try to show notification if function exists
    if (typeof showNotification === 'function') {
        showNotification(`Language switched to ${languageNames[lang]}`, 'success');
    } else {
        console.log(`Language switched to ${languageNames[lang]}`);
    }
}

// Initialize language switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set up language dropdown click handlers
    const languageLinks = document.querySelectorAll('#languageDropdown + .dropdown-menu .dropdown-item:not([href="language_selector.html"])');
    languageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('onclick').match(/'(\w+)'/)[1];
            switchLanguage(lang);
        });
    });
    
    // Initialize page language
    updatePageLanguage();
});

// Make functions available globally
window.switchLanguage = switchLanguage;
window.translate = translate;
window.getCurrentLanguage = getCurrentLanguage;