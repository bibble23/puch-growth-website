export type InfoCard = {
  title: string;
  copy: string;
};

export type ConfusionRow = {
  confusingThing: string;
  emotion: string;
  currentBehavior: string;
  puchJob: string;
  repeatPotential: "High" | "Medium" | "Low";
  category: string;
  habitScore: number;
};

export type DemoCase = {
  id: string;
  label: string;
  userMessage: string;
  puchResponse: string;
  growthInsight: string;
  shareOutput: string;
  habitStrength: "Strong" | "Growing" | "Moderate";
};

export type Mechanic = {
  title: string;
  copy: string;
};

export type Experiment = {
  title: string;
  activationCta: string;
  mechanic: string;
  goal: string;
  metric: string;
};

export type MetricGroup = {
  stage: string;
  metrics: string[];
};

export type HeroSignal = {
  label: string;
  value: string;
  note: string;
};

export type ArtifactChip = {
  label: string;
  copy: string;
};

export type ConfusionSeed = {
  id: string;
  label: string;
  excerpt: string;
  emotion: string;
  demoId: string;
  top: string;
  left: string;
  rotate: number;
};

export type EdgeCase = {
  risk: string;
  whatCouldBreak: string;
  puchGuardrail: string;
  habitProtection: string;
};

export const problemCards: InfoCard[] = [
  {
    title: "Access is not retention",
    copy: "Being available on WhatsApp makes Puch easy to try. It does not automatically make Puch a habit."
  },
  {
    title: "Blank prompts are cold starts",
    copy: "First-time users often do not know what to ask. A blank prompt asks them to invent the use case."
  },
  {
    title: "Confusion is a natural trigger",
    copy: "Users already receive messages, screenshots, PDFs, and voice notes they need help understanding."
  }
];

export const psychologyJobs: string[] = [
  "Explain this without making me feel stupid",
  "Tell me whether this is urgent",
  "Help me reply without sounding awkward",
  "Translate this into language my family understands",
  "Give me the next action, not a lecture"
];

export const behaviorToday: string[] = [
  "Confusing thing",
  "Parent / friend / CA / doctor / senior / group chat",
  "Explanation",
  "Action"
];

export const behaviorWithPuch: string[] = [
  "Confusing thing",
  "Puch",
  "Clarity",
  "Next action",
  "Shareable simple version",
  "New user"
];

export const confusionIndexRows: ConfusionRow[] = [
  {
    confusingThing: "Bank SMS",
    emotion: "Anxiety",
    currentBehavior: "Forward to parent/partner",
    puchJob: "Explain + next action",
    repeatPotential: "High",
    category: "Money",
    habitScore: 94
  },
  {
    confusingThing: "School circular",
    emotion: "Mild panic",
    currentBehavior: "Family admin translates",
    puchJob: "Summary + checklist",
    repeatPotential: "High",
    category: "Family Admin",
    habitScore: 90
  },
  {
    confusingThing: "Recruiter message",
    emotion: "Self-doubt",
    currentBehavior: "Ask friend to draft reply",
    puchJob: "Polished response",
    repeatPotential: "High",
    category: "Work",
    habitScore: 88
  },
  {
    confusingThing: "Medical report",
    emotion: "Fear",
    currentBehavior: "Panic-Google",
    puchJob: "Calm explanation + doctor questions",
    repeatPotential: "Medium",
    category: "Health",
    habitScore: 74
  },
  {
    confusingThing: "Customer bargain",
    emotion: "Pressure",
    currentBehavior: "Discount too much / reply badly",
    puchJob: "Confident reply",
    repeatPotential: "High",
    category: "Business",
    habitScore: 87
  },
  {
    confusingThing: "Job description",
    emotion: "Uncertainty",
    currentBehavior: "Ask senior: am I fit?",
    puchJob: "Fit check + prep",
    repeatPotential: "High",
    category: "Work",
    habitScore: 85
  },
  {
    confusingThing: "Housing society notice",
    emotion: "Annoyance",
    currentBehavior: "Forward to group",
    puchJob: "Action summary",
    repeatPotential: "Medium",
    category: "Civic",
    habitScore: 68
  },
  {
    confusingThing: "Insurance PDF",
    emotion: "Dread",
    currentBehavior: "Ignore it",
    puchJob: "Simplify fine print",
    repeatPotential: "Medium",
    category: "Money",
    habitScore: 66
  },
  {
    confusingThing: "Government form",
    emotion: "Confusion",
    currentBehavior: "Ask agent",
    puchJob: "Checklist + translation",
    repeatPotential: "Medium",
    category: "Civic",
    habitScore: 70
  },
  {
    confusingThing: "College assignment brief",
    emotion: "Overwhelm",
    currentBehavior: "Ask classmates",
    puchJob: "Plan + outline",
    repeatPotential: "High",
    category: "Student",
    habitScore: 86
  },
  {
    confusingThing: "Family WhatsApp forward",
    emotion: "Doubt",
    currentBehavior: "Ask: is this true?",
    puchJob: "Fact-check + simple explanation",
    repeatPotential: "High",
    category: "Family Admin",
    habitScore: 89
  },
  {
    confusingThing: "Payment reminder",
    emotion: "Awkwardness",
    currentBehavior: "Delay reply",
    puchJob: "Polite message",
    repeatPotential: "High",
    category: "Money",
    habitScore: 82
  }
];

export const interactiveDemos: DemoCase[] = [
  {
    id: "bank-sms",
    label: "Bank SMS",
    userMessage:
      "INR 2,950 has been debited from your HDFC Bank credit card ending 4821 towards FIN CHG + GST. Minimum amount due: INR 8,740. Payment due date: 18 Jun. Late payment charges applicable.",
    puchResponse:
      "Simple version:\nYou have been charged Rs 2,950 as interest/finance charges, likely because the full credit card bill was not paid earlier.\n\nImportant:\n1. Minimum due: Rs 8,740\n2. Due date: 18 June\n3. If you only pay minimum, interest may continue\n4. If this looks wrong, ask the bank why FIN CHG was applied\n\nBest next step:\nPay the full outstanding amount if possible, not just the minimum.\n\nWant me to draft a message to the bank?",
    growthInsight:
      "High anxiety plus high frequency. People already forward confusing bank messages to someone more financially fluent. Puch becomes the private first check before panic-searching or asking someone else.",
    shareOutput: "Shareable: one-line explanation for parent + due date reminder.",
    habitStrength: "Strong"
  },
  {
    id: "school-circular",
    label: "School Circular",
    userMessage:
      "Dear Parents, kindly note that the Annual Activity Contribution of Rs 3,750 is to be remitted on or before 14 June. Students failing to submit the same within the stipulated timeline may not be eligible for participation in inter-house activities scheduled for Term 1. Kindly acknowledge receipt.",
    puchResponse:
      "Simple version:\nYou need to pay Rs 3,750 before 14 June.\n\nThis is for annual school activities. If not paid before the deadline, your child may not be allowed to participate in Term 1 inter-house activities.\n\nWhat to do:\n1. Pay Rs 3,750 before 14 June\n2. Save the receipt\n3. Reply to school confirming payment\n\nShort reply:\nNoted, thank you. We will complete the payment before 14 June and share the receipt.\n\nWant this in Hindi for your family?",
    growthInsight:
      "Family admin is repeat behavior. One person in every family becomes the unofficial translator of circulars, notices, forms, and instructions.",
    shareOutput: "Shareable: translated checklist and ready-to-send school acknowledgement.",
    habitStrength: "Strong"
  },
  {
    id: "recruiter-message",
    label: "Recruiter Message",
    userMessage:
      "Hi Shivangi, we are hiring for a Growth Associate role. Could you share a short note on why you are interested and any relevant work you have done in product or growth?",
    puchResponse:
      "Here is a warm, natural reply:\n\nHi, thanks for reaching out. I would love to explore the role.\n\nI have worked across product operations, onboarding, customer education, and growth at an AI research startup, where I helped users understand and adopt new AI workflows. I have built onboarding docs, product walkthroughs, templates, feature communication, and adoption systems from scratch.\n\nI am especially interested in roles where I can sit between product, growth, and users, turning product complexity into clear user behavior.\n\nHappy to share more if useful.",
    growthInsight:
      "This is the English confidence gap. Many users know what they want to say but struggle to make it sound polished, confident, and natural.",
    shareOutput: "Shareable: polished message draft the user can copy without editing.",
    habitStrength: "Strong"
  },
  {
    id: "medical-report",
    label: "Medical Report",
    userMessage:
      "Blood Test Report: Vitamin D - 12 ng/mL. Vitamin B12 - 178 pg/mL. HbA1c - 5.8%. LDL Cholesterol - 142 mg/dL. Please correlate clinically.",
    puchResponse:
      "Simple explanation:\n\nA few values may need attention.\n\n1. Vitamin D: 12 ng/mL - usually considered low.\n2. Vitamin B12: 178 pg/mL - often low or borderline.\n3. HbA1c: 5.8% - may fall in prediabetes range.\n4. LDL: 142 mg/dL - higher than ideal for many people.\n\nImportant: I cannot diagnose you, but please discuss this with a doctor.\n\nQuestions to ask:\n- Do I need Vitamin D or B12 supplements?\n- Should I change diet or activity?\n- Do I need a repeat test?\n- Is my HbA1c a concern?",
    growthInsight:
      "Medical confusion has very high anxiety. The right experience is not diagnosis. It is calm explanation, risk framing, and better doctor questions.",
    shareOutput: "Shareable: concise report summary and doctor-question list.",
    habitStrength: "Growing"
  },
  {
    id: "small-business-reply",
    label: "Small Business Customer Reply",
    userMessage:
      "Hi, I liked the bridal makeup package but Rs 18,000 is too high. Can you do Rs 10,000? I have another artist offering that rate.",
    puchResponse:
      "Polite but firm reply:\n\nHi, thank you so much for considering us.\n\nI understand you have another quote, but our bridal package includes skin prep, full bridal makeup, hairstyling, draping, lashes, touch-up support, and premium products. Because of the time and quality involved, we would not be able to do Rs 10,000.\n\nI can offer a customized package at Rs 15,500 if you are comfortable. Happy to share what is included so you can decide.",
    growthInsight:
      "Small business owners run sales, support, marketing, and negotiation from WhatsApp. Puch can become their invisible business assistant.",
    shareOutput: "Shareable: confident response with pricing floor and optional offer.",
    habitStrength: "Strong"
  }
];

export const mechanics: Mechanic[] = [
  {
    title: "Forward-first onboarding",
    copy: "Instead of Ask me anything, onboarding says: Forward one confusing thing you received today."
  },
  {
    title: "Shareable simple version",
    copy: "Every answer creates a clean summary users can forward to family, customers, or friends."
  },
  {
    title: "Language bridge",
    copy: "After each explanation, Puch offers: Want this in Hindi, Tamil, Marathi, or simple English?"
  },
  {
    title: "Use-case memory",
    copy: "Puch learns confusion categories and nudges repeat use across money, family admin, work, health, business, and student life."
  }
];

export const experiments: Experiment[] = [
  {
    title: "Forward one confusing thing",
    activationCta: "Send Puch one message you pretended to understand.",
    mechanic: "Single-step activation challenge inside onboarding.",
    goal: "First forwarded message",
    metric: "Activation rate"
  },
  {
    title: "Explain this to my parents",
    activationCta: "Offer Hindi, regional language, and simple version after every explanation.",
    mechanic: "Language conversion + sharing prompt directly after value moment.",
    goal: "Sharing plus language conversion",
    metric: "Share rate"
  },
  {
    title: "Things I sent to Puch",
    activationCta: "Things I sent to Puch instead of pretending I understood them.",
    mechanic: "Creator-led content series using real-life confusing messages.",
    goal: "Cultural relevance plus UGC",
    metric: "Saves, shares, forwarded examples"
  }
];

export const metricGroups: MetricGroup[] = [
  {
    stage: "Activation",
    metrics: [
      "First forwarded message",
      "Time to first useful answer",
      "First next-action generated"
    ]
  },
  {
    stage: "Retention",
    metrics: [
      "Repeat forwards per week",
      "Repeat usage by category",
      "Language conversion usage"
    ]
  },
  {
    stage: "Distribution",
    metrics: [
      "Share rate of simplified outputs",
      "New users from forwarded summaries",
      "Use cases that create referrals"
    ]
  },
  {
    stage: "Trust",
    metrics: [
      "Uncertainty flags shown before sensitive advice",
      "Helpful rating after financial/medical cases",
      "Safe-rewrite adoption for sensitive replies"
    ]
  }
];

export const heroSignals: HeroSignal[] = [
  {
    label: "Trigger",
    value: "Forward It To Puch",
    note: "Narrower than ask me anything"
  },
  {
    label: "Moment",
    value: "< 30 sec clarity",
    note: "Urgent message to useful action"
  },
  {
    label: "Loop",
    value: "Output as distribution",
    note: "Shared summaries pull in new users"
  }
];

export const artifactChips: ArtifactChip[] = [
  {
    label: "Incoming",
    copy: "Received confusing bank SMS"
  },
  {
    label: "Puch action",
    copy: "Simple version + next step"
  },
  {
    label: "Share loop",
    copy: "Forwarded summary to family"
  }
];

export const confusionSeeds: ConfusionSeed[] = [
  {
    id: "seed-1",
    label: "Bank alert",
    excerpt: "FIN CHG + GST charged. Minimum due in 2 days.",
    emotion: "Anxiety",
    demoId: "bank-sms",
    top: "7%",
    left: "6%",
    rotate: -4
  },
  {
    id: "seed-2",
    label: "School notice",
    excerpt: "Submit contribution before deadline for participation.",
    emotion: "Mild panic",
    demoId: "school-circular",
    top: "22%",
    left: "54%",
    rotate: 3
  },
  {
    id: "seed-3",
    label: "Recruiter DM",
    excerpt: "Can you share a short note on why this role?",
    emotion: "Self-doubt",
    demoId: "recruiter-message",
    top: "42%",
    left: "18%",
    rotate: -2
  },
  {
    id: "seed-4",
    label: "Report values",
    excerpt: "Vitamin D low, LDL high. Please correlate clinically.",
    emotion: "Fear",
    demoId: "medical-report",
    top: "56%",
    left: "58%",
    rotate: 4
  },
  {
    id: "seed-5",
    label: "Customer quote",
    excerpt: "Can you match Rs 10,000? Another artist is cheaper.",
    emotion: "Pressure",
    demoId: "small-business-reply",
    top: "72%",
    left: "35%",
    rotate: -3
  }
];

export const edgeCases: EdgeCase[] = [
  {
    risk: "Wrong or risky interpretation",
    whatCouldBreak: "User takes action on financial or medical text without verification.",
    puchGuardrail: "Flag uncertainty + ask one clarifying question + push official source check.",
    habitProtection: "Trust stays intact because Puch is explicit about confidence."
  },
  {
    risk: "Over-automation of sensitive replies",
    whatCouldBreak: "User sends message tone that is too direct for social context.",
    puchGuardrail: "Offer 3 tone variants: polite, neutral, firm before copy.",
    habitProtection: "User feels in control, not replaced."
  },
  {
    risk: "Forward fatigue",
    whatCouldBreak: "Users stop forwarding if outputs feel repetitive.",
    puchGuardrail: "Remember category + personalize output format by prior choices.",
    habitProtection: "Each response feels faster and more familiar over time."
  },
  {
    risk: "Language mismatch",
    whatCouldBreak: "Family recipient does not understand English summary.",
    puchGuardrail: "Auto-prompt language switch after every explanation.",
    habitProtection: "Share output remains useful across family and work contexts."
  }
];
