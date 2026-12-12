// Functional medicine / IV infusion: enquiry only. Wording approved by Pavan (12 Dec 2026), same text as the Labit store.
// No prices, drip names, ingredients, doctor names or disease-treatment claims belong in this file.
export const functionalMedicine = {
  title: "Functional medicine: IV infusion",
  intro:
    "Infusion plans designed for you. A doctor with a special interest in functional medicine oversees your plan. No two plans are the same: the mix is built from your history and your test results.",
  steps: [
    "Consultation and tests",
    "Your doctor designs your infusion mix",
    "Sessions at an SDRC centre",
    "We repeat the same tests to review progress",
  ],
  goals: [
    {
      name: "General wellness",
      aim: "Support overall wellbeing and correct nutrient gaps your tests show.",
      review: "Repeat vitamin D, vitamin B12, thyroid profile and complete blood picture.",
    },
    {
      name: "Inflammation",
      aim: "Supportive care alongside your treatment for inflammatory conditions.",
      review:
        "Repeat anti-CCP, RA factor, ESR, hs-CRP and ANA (IFA), with the ANA profile if needed; thyroid function and anti-TPO where relevant.",
    },
    {
      name: "Energy and fatigue",
      aim: "Address nutrient gaps that can contribute to tiredness.",
      review: "Repeat iron studies, ferritin, vitamin B12, thyroid profile.",
    },
    {
      name: "Hydration and recovery",
      aim: "Restore fluids and electrolytes after exertion or illness.",
      review: "Repeat electrolytes, kidney function, blood sugar.",
    },
    {
      name: "Immunity support",
      aim: "Replenish nutrients linked to normal immune function.",
      review: "Repeat complete blood picture, vitamin D, zinc.",
    },
  ],
  testsNote: "The tests we repeat depend on your case. Your doctor chooses them.",
  disclaimer:
    "Given only after a doctor's assessment. IV infusion is not a substitute for medical treatment, may not be suitable for everyone, and results vary. Not a cure.",
  waMessage: (goal) => `Hello, I need help with a doctor consultation for IV infusion${goal ? ` (${goal})` : ""}.`,
};
