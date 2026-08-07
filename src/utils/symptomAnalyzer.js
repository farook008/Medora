/**
 * Rule-based AI Symptom Analysis and Priority Classification
 */

// Recommended Department & Specialist mapping
const DEPARTMENTS = {
  GENERAL: {
    name: "General Medicine",
    specialist: "General Physician",
    advice: "Keep hydrated, rest, monitor your temperature, and seek medical attention if symptoms persist or worsen.",
  },
  DENTISTRY: {
    name: "Dentistry",
    specialist: "Dentist",
    advice: "Avoid extremely hot or cold foods. Maintain good oral hygiene and rinse with warm salt water.",
  },
  DERMATOLOGY: {
    name: "Dermatology",
    specialist: "Dermatologist",
    advice: "Do not scratch the affected skin. Keep it clean and dry. Avoid harsh soaps or chemical products.",
  },
  OPHTHALMOLOGY: {
    name: "Ophthalmology",
    specialist: "Ophthalmologist",
    advice: "Rest your eyes, avoid looking at digital screens, and do not rub or apply pressure to your eyes.",
  },
  CARDIOLOGY: {
    name: "Cardiology",
    specialist: "Cardiologist",
    advice: "Avoid strenuous physical activity immediately. Sit comfortably, stay calm, and seek medical attention.",
  },
  ORTHOPEDICS: {
    name: "Orthopedics",
    specialist: "Orthopedic Surgeon",
    advice: "Immobilize the affected joint or bone. Apply an ice pack wrapped in a cloth to reduce swelling.",
  },
  GASTROENTEROLOGY: {
    name: "Gastroenterology",
    specialist: "Gastroenterologist",
    advice: "Drink plenty of water. Eat light, bland meals (such as toast or bananas), and avoid spicy, greasy foods.",
  },
  PSYCHIATRY: {
    name: "Psychiatry",
    specialist: "Psychiatrist",
    advice: "Practice slow deep breathing. Reach out to a support helpline or trusted loved one to discuss how you feel.",
  }
};

/**
 * Analyzes patient symptoms and determines department, specialist, advice, and priority level.
 * @param {string} symptomsString
 * @returns {object} Analysis result
 */
export function analyzeSymptoms(symptomsString) {
  if (!symptomsString) {
    return {
      department: DEPARTMENTS.GENERAL.name,
      specialist: DEPARTMENTS.GENERAL.specialist,
      advice: "Please enter your symptoms for a personalized AI recommendation.",
      priority: "Low",
      priorityLabel: "Routine",
    };
  }

  const normalized = symptomsString.toLowerCase();

  // 1. Core Rule-based Department Identification
  let departmentKey = "GENERAL";

  if (normalized.includes("tooth") || normalized.includes("teeth") || normalized.includes("cavity") || normalized.includes("gum") || normalized.includes("dentist")) {
    departmentKey = "DENTISTRY";
  } else if (normalized.includes("skin") || normalized.includes("rash") || normalized.includes("acne") || normalized.includes("itching") || normalized.includes("dermat")) {
    departmentKey = "DERMATOLOGY";
  } else if (normalized.includes("eye") || normalized.includes("vision") || normalized.includes("blur") || normalized.includes("ophthal")) {
    departmentKey = "OPHTHALMOLOGY";
  } else if (normalized.includes("chest pain") || normalized.includes("heart") || normalized.includes("cardio") || normalized.includes("palpitation")) {
    departmentKey = "CARDIOLOGY";
  } else if (normalized.includes("joint") || normalized.includes("fracture") || normalized.includes("bone") || normalized.includes("ortho") || normalized.includes("sprain")) {
    departmentKey = "ORTHOPEDICS";
  } else if (normalized.includes("stomach") || normalized.includes("acid") || normalized.includes("gastro") || normalized.includes("belly") || normalized.includes("vomit") || normalized.includes("nausea")) {
    departmentKey = "GASTROENTEROLOGY";
  } else if (normalized.includes("anxiety") || normalized.includes("stress") || normalized.includes("psych") || normalized.includes("depression") || normalized.includes("mental")) {
    departmentKey = "PSYCHIATRY";
  } else if (normalized.includes("fever") || normalized.includes("cold") || normalized.includes("cough") || normalized.includes("flu") || normalized.includes("sore throat")) {
    departmentKey = "GENERAL";
  }

  const dept = DEPARTMENTS[departmentKey] || DEPARTMENTS.GENERAL;

  // 2. Smart Priority Classification
  // High Priority: Chest pain, Breathing difficulty, Severe bleeding
  // Medium Priority: Fever, Infection symptoms, Persistent pain
  // Low Priority: Routine checkup, Consultation, Follow-up visit, default
  let priority = "Low";
  let priorityLabel = "Routine";

  if (
    normalized.includes("chest pain") ||
    normalized.includes("breathing") ||
    normalized.includes("breath") ||
    normalized.includes("bleeding") ||
    normalized.includes("severe blood") ||
    normalized.includes("hemorrhage") ||
    normalized.includes("heart attack")
  ) {
    priority = "High";
    priorityLabel = "Critical";
  } else if (
    normalized.includes("fever") ||
    normalized.includes("infection") ||
    normalized.includes("pus") ||
    normalized.includes("persistent pain") ||
    normalized.includes("severe pain") ||
    normalized.includes("intense pain") ||
    normalized.includes("vomit") ||
    normalized.includes("fracture")
  ) {
    priority = "Medium";
    priorityLabel = "Attention Needed";
  }

  return {
    department: dept.name,
    specialist: dept.specialist,
    advice: dept.advice,
    priority,
    priorityLabel,
  };
}
