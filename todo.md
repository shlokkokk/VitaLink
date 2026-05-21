# Developer Quickstart & Setup — VitaLink

Follow these simple steps to spin up the **VitaLink** web application locally and configure its production features.

---

## 1. Setup Environment Variables (Optional)
VitaLink features a warm AI Health Companion powered by a customizable LLM API. By default, if no settings are specified, it runs in a robust clinical simulation mode. 

To connect the application to your custom LLM API (e.g. xAI Grok, Nvidia NIM, OpenAI, etc.):
1. Create a `.env` file at the root of the project (`c:\Users\Admin\OneDrive\projects\VitaLink\.env`).
2. Add your LLM configuration:
   ```env
   VITE_AI_API_KEY=your_actual_api_key_here
   VITE_AI_BASE_URL=https://api.x.ai/v1
   VITE_AI_MODEL_NAME=grok-2
   ```
3. Restart your development server.

---

## 2. Start the Development Server
From the project root folder, execute the following commands in your shell:
```bash
# Install dependencies (scaffolded and ready)
npm install

# Start Vite server
npm run dev
```

---

## 3. Production Verification
To ensure everything compiles correctly and is ready for production, verify the build:
```bash
npm run build
```

---

## 4. Explore all 8 Sections
Navigating the app:
- **Home (Landing)**: Premium floating graphics and UN SDG 3 alignment overview. Click "Enter App Dashboard" to transition.
- **Dashboard**: Track streak progression, check vitals averages, and mark medications taken.
- **Medications**: Add new pills, select scheduled slots (morning/night), and check compliance dot-matrices.
- **AI Companion**: Engage in deep dialog. Try prompt cards ("Explain Metformin side effects").
- **Health Log**: Click visually glowing symptom indicators and register blood pressure/glucose.
- **Caregiver Net**: Set alerts threshold (e.g. 24h inactivity) and test simulated triggers.
- **Report Summary**: View average vitals graphs and export physician-friendly summaries via browser print (PDF).
- **Mental Wellness**: Experience the guided breathing bubble and toggle synthesized Zen ambient music.
