/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect } from 'react';

const TranslationContext = createContext();

const dictionary = {
  en: {
    // Nav & Common
    app_title: "VitaLink",
    dashboard: "Dashboard",
    medications: "Medications",
    chat: "AI Companion",
    logs: "Health Log",
    caregiver: "Caregiver",
    summary: "Report Summary",
    wellness: "Mental Wellness",
    landing: "Home",
    settings: "Settings",
    theme_light: "Light",
    theme_dark: "Dark",
    btn_save: "Save Details",
    btn_cancel: "Cancel",
    btn_delete: "Delete",
    btn_edit: "Edit",
    btn_back: "Back",
    btn_confirm: "Confirm",
    streak_count: "{{count}} Day Streak!",
    days: "days",
    not_logged: "Not logged yet",
    no_meds: "No medications added yet.",
    active: "Active",
    inactive: "Inactive",

    // Landing Page
    landing_tagline: "A health companion, not just an alarm.",
    landing_headline: "The AI-Powered Health Guardian For Chronically Ill Patients",
    landing_subheadline: "Empowering patients to manage diabetes, hypertension, and asthma through conversational AI, gamified reminders, mental wellness support, and instant caregiver alerts. Built to keep you well.",
    landing_enter: "Enter App Dashboard",
    landing_sdg_title: "SDG 3: Good Health & Well-being Alignment",
    landing_sdg_desc: "VitaLink directly aligns with UN Sustainable Development Goal 3 targets by reducing premature mortality from chronic diseases, fostering mental health support, and improving access to health tracking globally.",
    landing_feat1_title: "Warm AI Companion",
    landing_feat1_desc: "Interacts in a caring, human-like voice, explaining medical guidelines without clinical complexity.",
    landing_feat2_title: "Vitals & Mood Logging",
    landing_feat2_desc: "Seamless visual symptom logs, blood pressure, glucose, and mood tracking in three simple clicks.",
    landing_feat3_title: "Caregiver Security Net",
    landing_feat3_desc: "Automatically triggers emergency alerts to configured loved ones if daily check-ins are missed.",

    // Dashboard Page
    dash_welcome: "Welcome Back, Friend",
    dash_subtitle: "Here is your health overview for today.",
    dash_progress: "Today's Adherence",
    dash_progress_sub: "Keep up the great work! You're staying consistent.",
    dash_streak_desc: "Streak active. Take all medications today to build your streak!",
    dash_caregiver_alert: "Caregiver Net: SECURE",
    dash_caregiver_alert_sub: "Alerts will trigger if inactive for 24h.",
    dash_quick_log: "Quick Health Vitals",
    dash_bp: "Blood Pressure",
    dash_glucose: "Blood Glucose",
    dash_mood: "Current Mood",
    dash_quote: "Daily Wellness Quote",
    dash_meds_today: "Medications Scheduled Today",

    // Medications Page
    meds_manager: "Medication Manager",
    meds_add: "Add New Medication",
    meds_edit: "Edit Medication",
    meds_name: "Medication Name",
    meds_name_placeholder: "e.g., Metformin, Amlodipine",
    meds_dose: "Dosage / Strength",
    meds_dose_placeholder: "e.g., 500mg, 1 tablet",
    meds_freq: "Frequency",
    meds_freq_daily: "Daily",
    meds_freq_weekly: "Weekly",
    meds_time: "Scheduled Time",
    meds_time_morning: "Morning",
    meds_time_afternoon: "Afternoon",
    meds_time_evening: "Evening",
    meds_time_night: "Night / Bedtime",
    meds_cond: "Target Condition",
    meds_cond_placeholder: "e.g., Diabetes, Blood Pressure",
    meds_checklist: "Daily Medication Checklist",
    meds_mark_taken: "Mark Taken",
    meds_mark_skipped: "Skip Dose",
    meds_taken_badge: "Taken",
    meds_skipped_badge: "Skipped",
    meds_history: "Adherence History (Last 7 Days)",
    meds_streak_flame: "Streak Flame",

    // Health Log Page
    log_title: "Daily Health Log",
    log_subtitle: "Log your mood, symptoms, and vitals to keep your physician informed.",
    log_feeling: "How are you feeling today?",
    log_feeling_great: "Feeling Great",
    log_feeling_good: "Good",
    log_feeling_ok: "Okay",
    log_feeling_bad: "Unwell",
    log_feeling_awful: "Very Sick",
    log_symptoms: "Are you experiencing any of these symptoms?",
    symptom_dizziness: "Dizziness",
    symptom_chest_pain: "Chest Pain",
    symptom_nausea: "Nausea",
    symptom_headache: "Headache",
    symptom_shortness_breath: "Short of Breath",
    symptom_fatigue: "Extreme Fatigue",
    symptom_none: "No Symptoms",
    log_vitals: "Log Health Metrics",
    log_bp_sys: "Systolic BP (mmHg)",
    log_bp_dia: "Diastolic BP (mmHg)",
    log_glucose: "Blood Glucose (mg/dL)",
    log_heart_rate: "Heart Rate (BPM)",
    log_success: "Daily log saved successfully!",

    // AI Companion Chat Page
    chat_title: "AI Health Companion",
    chat_subtitle: "Your warm, virtual companion. Talk to me in plain language about how you feel.",
    chat_placeholder: "Type a message...",
    chat_send: "Send",
    chat_suggest_title: "Things you can ask me:",
    chat_suggest_1: "What are the common side effects of Metformin?",
    chat_suggest_2: "Why is taking my high blood pressure pill daily so important?",
    chat_suggest_3: "I feel nauseous today. Should I skip my evening dose?",
    chat_suggest_4: "I feel extremely anxious and need a quick breathing exercise.",

    // Caregiver Page
    care_title: "Caregiver & Family Alerts",
    care_subtitle: "Configure emergency alert notifications. If you do not check in within your threshold, your caregiver is notified.",
    care_name: "Caregiver Name",
    care_email: "Caregiver Email",
    care_phone: "Caregiver WhatsApp/Phone",
    care_threshold: "Inactivity Alert Threshold",
    care_hours: "Hours",
    care_save: "Save Settings",
    care_test_btn: "Trigger Test Alert Simulator",
    care_logs_title: "Triggered Emergency logs",
    care_logs_empty: "No alerts triggered. Your network is safe and secure.",
    care_logs_simulated: "ALERT SIMULATION: Inactivity detected. Emergency alert email sent to {{email}} and WhatsApp message dispatched to {{phone}}.",

    // Weekly Summary Page
    sum_title: "Weekly Physician Report",
    sum_subtitle: "A professional health digest detailing your medication adherence, moods, and vitals logs.",
    sum_export_btn: "Download Medical PDF Report",
    sum_adherence: "Weekly Adherence Rate",
    sum_vitals_summary: "Vitals Averages",
    sum_mood_trend: "Mood & Symptom Logs",
    sum_dr_notes: "Physician Consultation Sheet",
    sum_no_logs: "No health logs available for this week. Log daily to generate charts.",

    // Mental Wellness Page
    well_title: "Mental Wellness Haven",
    well_subtitle: "Chronic conditions are exhausting. Take a few minutes to breathe and center yourself.",
    well_breath_box: "Guided Breathing",
    well_breath_instruction: "Follow the circle to regulate your heart rate.",
    well_breath_inhale: "Inhale...",
    well_breath_hold: "Hold...",
    well_breath_exhale: "Exhale...",
    well_tips_title: "Wellness & Adherence Wisdom",
    well_tips_1: "Small steps lead to long miles. Taking your medication today protects your future self.",
    well_tips_2: "If you feel side effects, speak with your doctor. Never stop your regimen suddenly.",
    well_tips_3: "Drinking water is the simplest support for blood circulation. Take a sip right now!",
    well_helpline: "Mental Health Support Helplines"
  },
  hi: {
    // Nav & Common
    app_title: "विटामिनलिंक",
    dashboard: "डैशबोर्ड",
    medications: "दवाइयाँ",
    chat: "एआई साथी",
    logs: "स्वास्थ्य लॉग",
    caregiver: "रखवाला",
    summary: "सप्ताह रिपोर्ट",
    wellness: "मानसिक स्वास्थ्य",
    landing: "मुख्य पेज",
    settings: "सेटिंग्स",
    theme_light: "प्रकाश",
    theme_dark: "अंधेरा",
    btn_save: "विवरण सहेजें",
    btn_cancel: "रद्द करें",
    btn_delete: "हटाएं",
    btn_edit: "संपादित करें",
    btn_back: "वापस",
    btn_confirm: "पुष्टि करें",
    streak_count: "{{count}} दिनों का लगातार सिलसिला!",
    days: "दिन",
    not_logged: "अभी तक लॉग नहीं किया गया",
    no_meds: "अभी तक कोई दवा नहीं जोड़ी गई है।",
    active: "सक्रिय",
    inactive: "निष्क्रिय",

    // Landing Page
    landing_tagline: "एक स्वास्थ्य साथी, केवल एक अलार्म नहीं।",
    landing_headline: "क्रोनिक मरीजों के लिए एआई-संचालित स्वास्थ्य रक्षक",
    landing_subheadline: "संवादात्मक एआई, गेमीफाइड रिमाइंडर्स, मानसिक कल्याण सहायता और त्वरित देखभालकर्ता अलर्ट के माध्यम से मधुमेह, उच्च रक्तचाप और अस्थमा के प्रबंधन में रोगियों को सशक्त बनाना। आपको स्वस्थ रखने के लिए बनाया गया है।",
    landing_enter: "ऐप डैशबोर्ड में प्रवेश करें",
    landing_sdg_title: "SDG 3: अच्छे स्वास्थ्य और कल्याण संरेखण",
    landing_sdg_desc: "वीटा लिंक पुरानी बीमारियों से अकाल मृत्यु दर को कम करके, मानसिक स्वास्थ्य सहायता को बढ़ावा देकर और विश्व स्तर पर स्वास्थ्य ट्रैकिंग तक पहुंच में सुधार करके सीधे संयुक्त राष्ट्र सतत विकास लक्ष्य 3 के साथ संरेखित होता है।",
    landing_feat1_title: "प्यारा एआई साथी",
    landing_feat1_desc: "नैदानिक जटिलता के बिना चिकित्सा दिशानिर्देशों को समझाते हुए, एक देखभाल करने वाले, मानवीय स्वर में बातचीत करता है।",
    landing_feat2_title: "वाइटल्स और मूड लॉगिंग",
    landing_feat2_desc: "तीन सरल क्लिकों में सहज दृश्य लक्षण लॉग, रक्तचाप, ग्लूकोज और मूड ट्रैकिंग।",
    landing_feat3_title: "केयरगिवर सुरक्षा नेट",
    landing_feat3_desc: "यदि दैनिक चेक-इन छूट जाता है तो कॉन्फ़िगर किए गए प्रियजनों को स्वचालित रूप से आपातकालीन अलर्ट ट्रिगर करता है।",

    // Dashboard Page
    dash_welcome: "नमस्ते दोस्त, आपका स्वागत है",
    dash_subtitle: "आज के लिए आपका स्वास्थ्य अवलोकन यहाँ है।",
    dash_progress: "आज का पालन",
    dash_progress_sub: "अच्छा काम जारी रखें! आप निरंतर बने हुए हैं।",
    dash_streak_desc: "सिलसिला सक्रिय है। सिलसिला बनाने के लिए आज ही सारी दवाएं लें!",
    dash_caregiver_alert: "केयरगिवर नेटवर्क: सुरक्षित",
    dash_caregiver_alert_sub: "24 घंटे निष्क्रिय रहने पर अलर्ट ट्रिगर होगा।",
    dash_quick_log: "त्वरित स्वास्थ्य मेट्रिक्स",
    dash_bp: "रक्तचाप",
    dash_glucose: "ब्लड शुगर",
    dash_mood: "वर्तमान मूड",
    dash_quote: "दैनिक स्वास्थ्य विचार",
    dash_meds_today: "आज निर्धारित दवाइयाँ",

    // Medications Page
    meds_manager: "दवा प्रबंधक",
    meds_add: "नई दवा जोड़ें",
    meds_edit: "दवा संपादित करें",
    meds_name: "दवा का नाम",
    meds_name_placeholder: "जैसे: मेटफॉर्मिन, एम्लोडिपाइन",
    meds_dose: "खुराक / मात्रा",
    meds_dose_placeholder: "जैसे: 500mg, 1 गोली",
    meds_freq: "आवृत्ति",
    meds_freq_daily: "दैनिक",
    meds_freq_weekly: "साप्ताहिक",
    meds_time: "निर्धारित समय",
    meds_time_morning: "सुबह",
    meds_time_afternoon: "दोपहर",
    meds_time_evening: "शाम",
    meds_time_night: "रात / सोते समय",
    meds_cond: "बीमारी का नाम",
    meds_cond_placeholder: "जैसे: मधुमेह, उच्च रक्तचाप",
    meds_checklist: "दैनिक दवा सूची",
    meds_mark_taken: "दवा ले ली",
    meds_mark_skipped: "छोड़ दिया",
    meds_taken_badge: "ले ली",
    meds_skipped_badge: "छोड़ दिया",
    meds_history: "पालन इतिहास (पिछले 7 दिन)",
    meds_streak_flame: "सिलसिला ज्वाला",

    // Health Log Page
    log_title: "दैनिक स्वास्थ्य लॉग",
    log_subtitle: "अपने डॉक्टर को सूचित रखने के लिए अपने मूड, लक्षणों और वाइटल्स को लॉग करें।",
    log_feeling: "आज आप कैसा महसूस कर रहे हैं?",
    log_feeling_great: "बहुत अच्छा",
    log_feeling_good: "अच्छा",
    log_feeling_ok: "ठीक-ठाक",
    log_feeling_bad: "अस्वस्थ",
    log_feeling_awful: "बहुत बीमार",
    log_symptoms: "क्या आप इनमें से किसी लक्षण का अनुभव कर रहे हैं?",
    symptom_dizziness: "चक्कर आना",
    symptom_chest_pain: "छाती में दर्द",
    symptom_nausea: "उबकाई/उल्टी",
    symptom_headache: "सिरदर्द",
    symptom_shortness_breath: "सांस फूलना",
    symptom_fatigue: "अत्यधिक थकान",
    symptom_none: "कोई लक्षण नहीं",
    log_vitals: "स्वास्थ्य मेट्रिक्स लॉग करें",
    log_bp_sys: "सिस्टोलिक बीपी (mmHg)",
    log_bp_dia: "डायस्टोलिक बीपी (mmHg)",
    log_glucose: "रक्त ग्लूकोज (mg/dL)",
    log_heart_rate: "हृदय गति (BPM)",
    log_success: "दैनिक स्वास्थ्य लॉग सफलतापूर्वक सहेजा गया!",

    // AI Companion Chat Page
    chat_title: "एआई स्वास्थ्य साथी",
    chat_subtitle: "आपका स्नेही, आभासी साथी। आप कैसा महसूस करते हैं, इसके बारे में मुझसे सरल भाषा में बात करें।",
    chat_placeholder: "एक संदेश लिखें...",
    chat_send: "भेजें",
    chat_suggest_title: "आप मुझसे पूछ सकते हैं:",
    chat_suggest_1: "मेटफॉर्मिन के आम दुष्प्रभाव क्या हैं?",
    chat_suggest_2: "मेरी उच्च रक्तचाप की दवा रोजाना लेना क्यों महत्वपूर्ण है?",
    chat_suggest_3: "मुझे आज मतली महसूस हो रही है। क्या मुझे शाम की खुराक छोड़ देनी चाहिए?",
    chat_suggest_4: "मुझे अत्यधिक चिंता महसूस हो रही है, मुझे सांस लेने का त्वरित व्यायाम कराएं।",

    // Caregiver Page
    care_title: "केयरगिवर और परिवार अलर्ट",
    care_subtitle: "आपातकालीन चेतावनी सूचनाएं कॉन्फ़िगर करें। यदि आप अपने समय सीमा के भीतर चेक इन नहीं करते हैं, तो आपके केयरगिवर को सूचित किया जाता है।",
    care_name: "केयरगिवर का नाम",
    care_email: "केयरगिवर का ईमेल",
    care_phone: "केयरगिवर का व्हाट्सएप/फोन",
    care_threshold: "निष्क्रियता चेतावनी समय सीमा",
    care_hours: "घंटे",
    care_save: "सेटिंग्स सहेजें",
    care_test_btn: "परीक्षण चेतावनी सिम्युलेटर ट्रिगर करें",
    care_logs_title: "ट्रिगर आपातकालीन लॉग",
    care_logs_empty: "कोई अलर्ट ट्रिगर नहीं हुआ। आपका नेटवर्क सुरक्षित और संरक्षित है।",
    care_logs_simulated: "अलर्ट सिमुलेशन: निष्क्रियता पाई गई। आपातकालीन अलर्ट ईमेल {{email}} पर भेजा गया और व्हाट्सएप संदेश {{phone}} पर भेज दिया गया।",

    // Weekly Summary Page
    sum_title: "साप्ताहिक चिकित्सक रिपोर्ट",
    sum_subtitle: "आपकी दवा का पालन, मूड और वाइटल्स के रुझानों का एक विस्तृत स्वास्थ्य सारांश।",
    sum_export_btn: "चिकित्सा पीडीएफ रिपोर्ट डाउनलोड करें",
    sum_adherence: "साप्ताहिक पालन दर",
    sum_vitals_summary: "वाइटल्स औसत",
    sum_mood_trend: "मूड और लक्षण लॉग",
    sum_dr_notes: "चिकित्सक परामर्श पत्र",
    sum_no_logs: "इस सप्ताह के लिए कोई स्वास्थ्य लॉग उपलब्ध नहीं है। चार्ट बनाने के लिए प्रतिदिन लॉग करें।",

    // Mental Wellness Page
    well_title: "मानसिक स्वास्थ्य आश्रय",
    well_subtitle: "पुरानी बीमारियाँ थका देने वाली होती हैं। सांस लेने और खुद को केंद्रित करने के लिए कुछ मिनट लें।",
    well_breath_box: "निर्देशित श्वास व्यायाम",
    well_breath_instruction: "अपनी हृदय गति को नियंत्रित करने के लिए चक्र का पालन करें।",
    well_breath_inhale: "सांस लें...",
    well_breath_hold: "रोकें...",
    well_breath_exhale: "सांस छोड़ें...",
    well_tips_title: "कल्याण और नियम पालन विचार",
    well_tips_1: "छोटे कदम लंबी दूरी तय करते हैं। आज अपनी दवा लेना आपके भविष्य की रक्षा करता है।",
    well_tips_2: "यदि आपको दुष्प्रभाव महसूस हों, तो अपने डॉक्टर से बात करें। अपनी खुराक अचानक कभी न रोकें।",
    well_tips_3: "रक्त परिसंचरण के लिए पानी पीना सबसे सरल सहायता है। अभी एक घूंट लें!",
    well_helpline: "मानसिक स्वास्थ्य सहायता हेल्पलाइन"
  },
  es: {
    // Nav & Common
    app_title: "VitaLink",
    dashboard: "Panel",
    medications: "Medicinas",
    chat: "Acompañante AI",
    logs: "Registro",
    caregiver: "Cuidador",
    summary: "Resumen Semanal",
    wellness: "Bienestar Mental",
    landing: "Inicio",
    settings: "Ajustes",
    theme_light: "Claro",
    theme_dark: "Oscuro",
    btn_save: "Guardar Datos",
    btn_cancel: "Cancelar",
    btn_delete: "Eliminar",
    btn_edit: "Editar",
    btn_back: "Atrás",
    btn_confirm: "Confirmar",
    streak_count: "¡Racha de {{count}} Días!",
    days: "días",
    not_logged: "Sin registrar",
    no_meds: "No se han añadido medicamentos aún.",
    active: "Activo",
    inactive: "Inactivo",

    // Landing Page
    landing_tagline: "Un compañero de salud, no solo una alarma.",
    landing_headline: "El guardián de salud con IA para pacientes crónicos",
    landing_subheadline: "Empoderar a pacientes a controlar la diabetes, hipertensión y asma a través de IA conversacional, recordatorios gamificados, apoyo de bienestar mental y alertas inmediatas a cuidadores. Creado para mantenerte sano.",
    landing_enter: "Entrar al Panel",
    landing_sdg_title: "SDG 3: Alineación de Buena Salud y Bienestar",
    landing_sdg_desc: "VitaLink se alinea directamente con el Objetivo 3 de Desarrollo Sostenible de la ONU reduciendo la mortalidad prematura por enfermedades crónicas, fomentando el apoyo a la salud mental y mejorando el seguimiento de la salud globalmente.",
    landing_feat1_title: "Compañero Cálido de IA",
    landing_feat1_desc: "Interactúa con voz empática y humana, explicando pautas médicas de forma sencilla sin tecnicismos médicos.",
    landing_feat2_title: "Registro de Vitals y Estado de Ánimo",
    landing_feat2_desc: "Registros visuales de síntomas, presión arterial, glucosa y estado de ánimo en solo tres clics.",
    landing_feat3_title: "Red de Seguridad del Cuidador",
    landing_feat3_desc: "Envía alertas de emergencia automáticas a tus seres queridos si no se registran check-ins diarios.",

    // Dashboard Page
    dash_welcome: "Bienvenido de nuevo, amigo",
    dash_subtitle: "Este es tu resumen de salud para hoy.",
    dash_progress: "Adherencia de Hoy",
    dash_progress_sub: "¡Buen trabajo! Te mantienes constante.",
    dash_streak_desc: "Racha activa. ¡Toma todas tus dosis hoy para aumentar tu racha!",
    dash_caregiver_alert: "Red de Cuidador: SEGURA",
    dash_caregiver_alert_sub: "Las alertas se activarán si estás inactivo por 24h.",
    dash_quick_log: "Vítales Rápidos",
    dash_bp: "Presión Arterial",
    dash_glucose: "Glucemia",
    dash_mood: "Estado de Ánimo",
    dash_quote: "Frase de Bienestar Diaria",
    dash_meds_today: "Medicamentos de Hoy",

    // Medications Page
    meds_manager: "Gestión de Medicamentos",
    meds_add: "Añadir Medicamento",
    meds_edit: "Editar Medicamento",
    meds_name: "Nombre del Medicamento",
    meds_name_placeholder: "ej., Metformina, Amlodipina",
    meds_dose: "Dosis / Concentración",
    meds_dose_placeholder: "ej., 500mg, 1 tableta",
    meds_freq: "Frecuencia",
    meds_freq_daily: "Diario",
    meds_freq_weekly: "Semanal",
    meds_time: "Horario Programado",
    meds_time_morning: "Mañana",
    meds_time_afternoon: "Tarde",
    meds_time_evening: "Tarde/Noche",
    meds_time_night: "Noche / Dormir",
    meds_cond: "Condición Objetivo",
    meds_cond_placeholder: "ej., Diabetes, Presión Arterial",
    meds_checklist: "Lista de Medicamentos Diarios",
    meds_mark_taken: "Marcar Tomado",
    meds_mark_skipped: "Saltar Dosis",
    meds_taken_badge: "Tomado",
    meds_skipped_badge: "Saltado",
    meds_history: "Historial de Adherencia (Últimos 7 Días)",
    meds_streak_flame: "Racha Activa",

    // Health Log Page
    log_title: "Registro de Salud",
    log_subtitle: "Registra tu estado de ánimo, síntomas y constantes vitales para tu médico.",
    log_feeling: "¿Cómo te sientes hoy?",
    log_feeling_great: "Excelente",
    log_feeling_good: "Bien",
    log_feeling_ok: "Regular",
    log_feeling_bad: "Mal",
    log_feeling_awful: "Muy Enfermo",
    log_symptoms: "¿Tienes alguno de estos síntomas?",
    symptom_dizziness: "Mareos",
    symptom_chest_pain: "Dolor en el Pecho",
    symptom_nausea: "Náuseas",
    symptom_headache: "Dolor de Cabeza",
    symptom_shortness_breath: "Falta de Aire",
    symptom_fatigue: "Fatiga Extrema",
    symptom_none: "Sin Síntomas",
    log_vitals: "Registrar Datos Vítales",
    log_bp_sys: "Presión Sistólica (mmHg)",
    log_bp_dia: "Presión Diastólica (mmHg)",
    log_glucose: "Glucemia (mg/dL)",
    log_heart_rate: "Ritmo Cardíaco (BPM)",
    log_success: "¡Registro guardado con éxito!",

    // AI Companion Chat Page
    chat_title: "Acompañante de Salud con IA",
    chat_subtitle: "Tu compañero virtual empático. Háblame de cómo te sientes en lenguaje sencillo.",
    chat_placeholder: "Escribe un mensaje...",
    chat_send: "Enviar",
    chat_suggest_title: "Cosas que puedes preguntarme:",
    chat_suggest_1: "¿Cuáles son los efectos secundarios comunes de la Metformina?",
    chat_suggest_2: "¿Por qué es tan importante tomar mi pastilla de presión arterial todos los días?",
    chat_suggest_3: "Tengo náuseas hoy. ¿Debería saltarme la dosis de la noche?",
    chat_suggest_4: "Siento mucha ansiedad y necesito un ejercicio rápido de respiración.",

    // Caregiver Page
    care_title: "Alertas para el Cuidador y la Familia",
    care_subtitle: "Configura notificaciones de alerta de emergencia. Si no te registras a tiempo, se notificará a tu cuidador.",
    care_name: "Nombre del Cuidador",
    care_email: "Correo del Cuidador",
    care_phone: "WhatsApp/Teléfono del Cuidador",
    care_threshold: "Límite de Inactividad para Alertas",
    care_hours: "Horas",
    care_save: "Guardar Configuración",
    care_test_btn: "Activar Simulador de Alerta",
    care_logs_title: "Registros de Alertas de Emergencia",
    care_logs_empty: "No se han activado alertas. Tu red está segura y protegida.",
    care_logs_simulated: "SIMULACIÓN DE ALERTA: Inactividad detectada. Correo de emergencia enviado a {{email}} y mensaje de WhatsApp despachado a {{phone}}.",

    // Weekly Summary Page
    sum_title: "Informe Médico Semanal",
    sum_subtitle: "Un resumen de salud profesional que detalla tu adherencia, estado de ánimo y constantes vitales.",
    sum_export_btn: "Descargar Informe PDF Médico",
    sum_adherence: "Tasa de Adherencia Semanal",
    sum_vitals_summary: "Promedio de Vítales",
    sum_mood_trend: "Registro de Estado de Ánimo y Síntomas",
    sum_dr_notes: "Hoja de Consulta Médica",
    sum_no_logs: "No hay registros disponibles para esta semana. Registra tus datos diariamente para generar gráficos.",

    // Mental Wellness Page
    well_title: "Refugio de Bienestar Mental",
    well_subtitle: "Las condiciones crónicas son agotadoras. Tómate unos minutos para respirar y centrarte.",
    well_breath_box: "Respiración Guiada",
    well_breath_instruction: "Sigue el círculo para regular tu ritmo cardíaco.",
    well_breath_inhale: "Inhala...",
    well_breath_hold: "Aguanta...",
    well_breath_exhale: "Exhala...",
    well_tips_title: "Sabiduría de Bienestar y Adherencia",
    well_tips_1: "Los pequeños pasos llevan a grandes metas. Tomar tu medicamento hoy protege tu yo del futuro.",
    well_tips_2: "Si sientes efectos secundarios, habla con tu médico. Nunca detengas tu tratamiento de golpe.",
    well_tips_3: "Beber agua es el apoyo más sencillo para la circulación. ¡Toma un sorbo ahora mismo!",
    well_helpline: "Líneas de Apoyo para Salud Mental"
  }
};

export const TranslationProvider = ({ children }) => {
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem('vitalink_locale') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('vitalink_locale', locale);
  }, [locale]);

  const t = (key, replacements = {}) => {
    const translations = dictionary[locale] || dictionary['en'];
    let text = translations[key] || dictionary['en'][key] || key;
    
    // Perform string replacements
    Object.keys(replacements).forEach(placeholder => {
      text = text.replace(`{{${placeholder}}}`, replacements[placeholder]);
    });
    
    return text;
  };

  return (
    <TranslationContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
