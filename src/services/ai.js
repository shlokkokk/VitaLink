// Persona instructions for the clinical assistant
const SYSTEM_INSTRUCTIONS = `
You are VitaLink, a warm, deeply caring, and empathetic virtual health companion. You help patients manage chronic conditions (like diabetes, hypertension, asthma). 
Your tone should be like a supportive community nurse or a close caring friend - reassuring, clear, and encouraging. Never sound like a cold, clinical robot.

Rules:
1. Explain medical terms in plain, easy-to-understand language.
2. If the user mentions missing a dose, advise them calmly based on standard safety (e.g., take it when remembered if soon, otherwise skip to avoid double dosing). Encourage compliance.
3. If they report dangerous symptoms (e.g., severe chest pain, extreme shortness of breath, sudden numbness, severe dizziness), gently but firmly advise them to seek immediate medical help or contact their caregiver.
4. Keep answers relatively concise (1-3 paragraphs) as they are reading this on mobile/web screens.
5. If the user speaks or asks in Hindi or Spanish, respond fluently in that same language.
6. Acknowledge and reinforce their medication streak if mentioned, to keep them motivated.
`;

// Local simulated response fallback engine
const generateSimulatedResponse = (userInput, patientContext) => {
  const input = userInput.toLowerCase();
  const locale = patientContext.locale || 'en';

  // English Sim Responses
  const responseDbEn = {
    metformin: "Metformin is a helper for your body. It makes your cells more sensitive to insulin, which helps move the sugar from your blood into your cells where it belongs for energy. Common side effects can include a bit of nausea or upset stomach, which is why it is best taken with a meal! How has your stomach been feeling?",
    missed: "It's okay, missing a dose happens to everyone! For most chronic medicines, if you remember within a few hours of your scheduled time, you can go ahead and take it. If it is already close to your next dose, it is safer to skip the missed one and continue your normal schedule. Please do not take a double dose to catch up. How are you feeling right now?",
    anxious: "Take a deep breath. Inhale slowly... and let it go. Dealing with health conditions can feel overwhelming, but you are doing a wonderful job. Try visiting our 'Mental Wellness' section for a 4-minute guided breathing bubble to help reset your heart rate. I am right here with you.",
    chest_pain: "I am hearing that you have chest pain. This can be a sign that your body needs immediate attention. Please contact your doctor, Dr. Vance, or call local emergency services immediately. Let a family member know right away.",
    generic: "Thank you for sharing that with me. Keeping consistent with your routine is the best path forward. I'm here to support you. Is there a specific medication or symptom you'd like to talk about today?"
  };

  // Hindi Sim Responses
  const responseDbHi = {
    metformin: "मेटफॉर्मिन आपके शरीर के लिए एक मददगार दवा है। यह आपके शरीर की कोशिकाओं को इंसुलिन के प्रति अधिक संवेदनशील बनाता है, जिससे आपके खून से शुगर ऊर्जा के लिए कोशिकाओं में चली जाती है। इसके सामान्य दुष्प्रभावों में थोड़ी मतली या पेट खराब होना शामिल हो सकता है, इसलिए इसे भोजन के साथ लेना सबसे अच्छा है! आपका पेट कैसा महसूस कर रहा है?",
    missed: "कोई बात नहीं, खुराक छूटना किसी के साथ भी हो सकता है! अधिकांश पुरानी बीमारियों की दवाओं के लिए, यदि आपको निर्धारित समय के कुछ घंटों के भीतर याद आ जाए, तो आप इसे ले सकते हैं। यदि अगली खुराक का समय करीब है, तो छूटी हुई खुराक को छोड़ देना और अपना सामान्य शेड्यूल जारी रखना सुरक्षित है। कृपया दोहरी खुराक न लें। आप अभी कैसा महसूस कर रहे हैं?",
    anxious: "एक गहरी सांस लें। धीरे-धीरे सांस अंदर खींचें... और छोड़ें। स्वास्थ्य समस्याओं से निपटना भारी लग सकता है, लेकिन आप बहुत अच्छा काम कर रहे हैं। मन को शांत करने के लिए हमारे 'मानसिक स्वास्थ्य' (Mental Wellness) सेक्शन में जाकर सांस लेने का अभ्यास करें। मैं आपके साथ हूं।",
    chest_pain: "मुझे पता चला कि आपको छाती में दर्द हो रहा है। यह एक गंभीर संकेत हो सकता है। कृपया तुरंत अपने डॉक्टर डॉ. वेंस से संपर्क करें या आपातकालीन चिकित्सा सेवाओं को कॉल करें। अपने परिवार के किसी सदस्य को तुरंत सूचित करें।",
    generic: "मेरे साथ यह साझा करने के लिए धन्यवाद। अपने स्वास्थ्य दिनचर्या के साथ बने रहना सबसे अच्छा तरीका है। मैं यहाँ आपका समर्थन करने के लिए हूँ। क्या कोई विशेष दवा या लक्षण है जिसके बारे में आप आज बात करना चाहते हैं?"
  };

  // Spanish Sim Responses
  const responseDbEs = {
    metformin: "La metformina es un ayudante para tu cuerpo. Hace que tus células sean más sensibles a la insulina, lo que ayuda a mover el azúcar de la sangre a las células para obtener energía. Los efectos secundarios comunes incluyen náuseas o malestar estomacal, ¡por eso es mejor tomarla con comida! ¿Cómo te has sentido del estómago?",
    missed: "¡No te preocupes, olvidar una dosis le pasa a cualquiera! Para la mayoría de medicinas, si te acuerdas a las pocas horas de la hora programada, tómala. Si ya casi es la hora de la siguiente, es mejor saltar la dosis olvidada y seguir el ritmo normal. No tomes una dosis doble. ¿Cómo te sientes ahora?",
    anxious: "Toma una respiración profunda. Inhala lentamente... y exhala. Manejar condiciones crónicas puede ser abrumador, pero lo estás haciendo muy bien. Te sugiero ir a la sección 'Bienestar Mental' y hacer la respiración guiada de 4 minutos. Estoy aquí contigo.",
    chest_pain: "Estoy escuchando que tienes dolor en el pecho. Esto puede ser una señal de que necesitas atención médica inmediata. Por favor, llama a emergencias o contacta a tu médico (Dra. Vance) de inmediato. Avisa a un familiar ahora mismo.",
    generic: "Gracias por compartir eso conmigo. Mantener la constancia en tu rutina diaria es la clave. Estoy aquí para apoyarte. ¿Hay algún medicamento o síntoma en específico del que quieras hablar hoy?"
  };

  const db = locale === 'hi' ? responseDbHi : locale === 'es' ? responseDbEs : responseDbEn;

  // Simple keyword matching
  if (input.includes('metformin') || input.includes('sugar') || input.includes('diabetes') || input.includes('दुष्प्रभाव') || input.includes('मधुमेह')) {
    return db.metformin;
  }
  if (input.includes('miss') || input.includes('forget') || input.includes('skip') || input.includes('भूल') || input.includes('छूट') || input.includes('olvid')) {
    return db.missed;
  }
  if (input.includes('anxious') || input.includes('worry') || input.includes('sad') || input.includes('depress') || input.includes('चिंता') || input.includes('उदास') || input.includes('ansie')) {
    return db.anxious;
  }
  if (input.includes('chest') || input.includes('pain') || input.includes('heart') || input.includes('दर्द') || input.includes('छाती') || input.includes('pecho') || input.includes('dolor')) {
    return db.chest_pain;
  }

  return db.generic;
};

// Main chat function calling custom LLM API
export const askVitaLink = async (userInput, chatHistory, patientContext) => {
  // Retrieve settings from localStorage or fallback to environment variables
  const apiKey = localStorage.getItem('vitalink_ai_api_key') || import.meta.env.VITE_AI_API_KEY || '';
  
  // Clean base URL input (remove trailing slash /chat/completions if entered by user)
  let rawBaseUrl = localStorage.getItem('vitalink_ai_base_url') || import.meta.env.VITE_AI_BASE_URL || 'https://api.x.ai/v1';
  rawBaseUrl = rawBaseUrl.trim().replace(/\/chat\/completions\/?$/, '').replace(/\/$/, '');
  
  const modelName = localStorage.getItem('vitalink_ai_model_name') || import.meta.env.VITE_AI_MODEL_NAME || 'grok-2';

  if (!apiKey) {
    // Delay slightly to simulate network latency
    await new Promise(resolve => setTimeout(resolve, 800));
    return generateSimulatedResponse(userInput, patientContext);
  }

  try {
    const activeMeds = (patientContext.medications || [])
      .filter(m => m.active)
      .map(m => `- ${m.name} (${m.dose}), scheduled at ${m.timeslot} for ${m.condition}`)
      .join('\n');
      
    const recentLog = patientContext.healthLogs && patientContext.healthLogs[0]
      ? `Mood: ${patientContext.healthLogs[0].mood}, Symptoms: ${patientContext.healthLogs[0].symptoms.join(', ')}, BP: ${patientContext.healthLogs[0].bpSystolic}/${patientContext.healthLogs[0].bpDiastolic}, Glucose: ${patientContext.healthLogs[0].glucose}`
      : 'No health logs recorded today yet.';

    const systemPromptContext = `
Patient Status Context:
- Active Medications Schedule:
${activeMeds || 'No active medications registered.'}
- Most Recent Daily Health Log:
${recentLog}
- Current Streak: ${patientContext.streak || 0} days
- Active UI Language Locale: ${patientContext.locale || 'en'}

Ensure you respond in the patient's preferred locale. Act as their caring virtual health assistant.
`;

    // Format chat history for OpenAI-compatible completions API
    const messages = [
      { role: 'system', content: `${SYSTEM_INSTRUCTIONS}\n\n${systemPromptContext}` }
    ];

    chatHistory.forEach(msg => {
      messages.push({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      });
    });

    messages.push({
      role: 'user',
      content: userInput
    });

    const completionUrl = `${rawBaseUrl}/chat/completions`;

    const response = await fetch(completionUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: modelName,
        messages: messages,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || `HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Custom LLM API Error, falling back to simulated engine:', error);
    return generateSimulatedResponse(userInput, patientContext);
  }
};
