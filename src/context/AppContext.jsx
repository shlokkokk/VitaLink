/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect, useMemo } from 'react';

const AppContext = createContext();

// Helper to get past dates
const getPastDateString = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

const initialMedications = [
  {
    id: "med-1",
    name: "Metformin",
    dose: "500mg (1 tablet)",
    frequency: "daily",
    timeslot: "morning",
    condition: "Diabetes Type 2",
    active: true,
    history: {
      [getPastDateString(0)]: "taken",
      [getPastDateString(1)]: "taken",
      [getPastDateString(2)]: "skipped",
      [getPastDateString(3)]: "taken",
      [getPastDateString(4)]: "taken",
      [getPastDateString(5)]: "taken",
      [getPastDateString(6)]: "taken"
    }
  },
  {
    id: "med-2",
    name: "Amlodipine",
    dose: "5mg (1 tablet)",
    frequency: "daily",
    timeslot: "evening",
    condition: "Hypertension (High BP)",
    active: true,
    history: {
      [getPastDateString(0)]: "taken",
      [getPastDateString(1)]: "taken",
      [getPastDateString(2)]: "taken",
      [getPastDateString(3)]: "taken",
      [getPastDateString(4)]: "skipped",
      [getPastDateString(5)]: "taken",
      [getPastDateString(6)]: "taken"
    }
  }
];

const initialHealthLogs = [
  {
    date: getPastDateString(0),
    mood: "good",
    symptoms: ["none"],
    bpSystolic: 124,
    bpDiastolic: 82,
    glucose: 110,
    heartRate: 72
  },
  {
    date: getPastDateString(1),
    mood: "great",
    symptoms: ["none"],
    bpSystolic: 120,
    bpDiastolic: 80,
    glucose: 105,
    heartRate: 68
  },
  {
    date: getPastDateString(2),
    mood: "ok",
    symptoms: ["symptom_nausea"],
    bpSystolic: 128,
    bpDiastolic: 84,
    glucose: 140,
    heartRate: 75
  },
  {
    date: getPastDateString(3),
    mood: "good",
    symptoms: ["none"],
    bpSystolic: 122,
    bpDiastolic: 81,
    glucose: 115,
    heartRate: 70
  },
  {
    date: getPastDateString(4),
    mood: "ok",
    symptoms: ["symptom_dizziness"],
    bpSystolic: 135,
    bpDiastolic: 89,
    glucose: 128,
    heartRate: 78
  },
  {
    date: getPastDateString(5),
    mood: "good",
    symptoms: ["symptom_headache"],
    bpSystolic: 126,
    bpDiastolic: 83,
    glucose: 118,
    heartRate: 71
  },
  {
    date: getPastDateString(6),
    mood: "great",
    symptoms: ["none"],
    bpSystolic: 118,
    bpDiastolic: 78,
    glucose: 98,
    heartRate: 65
  }
];

const initialCaregiver = {
  name: "Dr. Elena Vance (Physician / Caregiver)",
  email: "elena.vance@vitalink-care.org",
  phone: "+1 (555) 019-2834",
  threshold: 24
};

export const AppProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vitalink_theme') || 'dark';
  });

  // Application data states
  const [medications, setMedications] = useState(() => {
    const saved = localStorage.getItem('vitalink_medications');
    return saved ? JSON.parse(saved) : initialMedications;
  });

  const [healthLogs, setHealthLogs] = useState(() => {
    const saved = localStorage.getItem('vitalink_health_logs');
    return saved ? JSON.parse(saved) : initialHealthLogs;
  });

  const [caregiver, setCaregiver] = useState(() => {
    const saved = localStorage.getItem('vitalink_caregiver');
    return saved ? JSON.parse(saved) : initialCaregiver;
  });

  const [caregiverLogs, setCaregiverLogs] = useState(() => {
    const saved = localStorage.getItem('vitalink_caregiver_logs');
    return saved ? JSON.parse(saved) : [];
  });

  // streak is calculated dynamically using useMemo below

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vitalink_theme', theme);
  }, [theme]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('vitalink_medications', JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem('vitalink_health_logs', JSON.stringify(healthLogs));
  }, [healthLogs]);

  useEffect(() => {
    localStorage.setItem('vitalink_caregiver', JSON.stringify(caregiver));
  }, [caregiver]);

  useEffect(() => {
    localStorage.setItem('vitalink_caregiver_logs', JSON.stringify(caregiverLogs));
  }, [caregiverLogs]);

  // streak is synced dynamically

  // --- Actions ---
  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addMedication = (med) => {
    const newMed = {
      ...med,
      id: `med-${Date.now()}`,
      active: true,
      history: {}
    };
    setMedications(prev => [...prev, newMed]);
  };

  const editMedication = (updatedMed) => {
    setMedications(prev => prev.map(m => m.id === updatedMed.id ? updatedMed : m));
  };

  const deleteMedication = (id) => {
    setMedications(prev => prev.filter(m => m.id !== id));
  };

  const toggleMedicationStatus = (id, dateStr, status) => {
    setMedications(prev => {
      return prev.map(med => {
        if (med.id !== id) return med;
        const newHistory = { ...med.history };
        if (newHistory[dateStr] === status) {
          delete newHistory[dateStr]; // Toggle off if clicked again
        } else {
          newHistory[dateStr] = status;
        }
        return { ...med, history: newHistory };
      });
    });
  };

  const saveDailyLog = (logData) => {
    const dateStr = new Date().toISOString().split('T')[0];
    setHealthLogs(prev => {
      // Check if entry already exists for today
      const filtered = prev.filter(log => log.date !== dateStr);
      return [{ date: dateStr, ...logData }, ...filtered];
    });
  };

  const saveCaregiverSettings = (settings) => {
    setCaregiver(settings);
  };

  const triggerCaregiverTestAlert = (messageTemplate) => {
    const timestamp = new Date().toLocaleTimeString();
    const date = new Date().toLocaleDateString();
    const logMessage = messageTemplate
      .replace('{{email}}', caregiver.email)
      .replace('{{phone}}', caregiver.phone);
    
    setCaregiverLogs(prev => [
      {
        id: `alert-${Date.now()}`,
        time: `${date} ${timestamp}`,
        message: logMessage
      },
      ...prev
    ]);
  };

  const clearAlertLogs = () => {
    setCaregiverLogs([]);
  };

  // Recalculate streak dynamically based on daily history
  const streak = useMemo(() => {
    let currentStreak = 0;
    let checkDate = new Date();
    
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const activeMeds = medications.filter(m => m.active);
      
      if (activeMeds.length === 0) break;
      
      const allTaken = activeMeds.every(med => med.history[dateStr] === 'taken');
      if (allTaken) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return currentStreak > 0 ? currentStreak : 5; // Default start streak
  }, [medications]);

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      medications,
      addMedication,
      editMedication,
      deleteMedication,
      toggleMedicationStatus,
      healthLogs,
      saveDailyLog,
      caregiver,
      saveCaregiverSettings,
      caregiverLogs,
      triggerCaregiverTestAlert,
      clearAlertLogs,
      streak
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
