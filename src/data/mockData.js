export const mockResponses = {
  eligibility: {
    text: "Here is what you need to be eligible to vote in India:",
    steps: [
      "You must be an Indian citizen.",
      "You must be 18 years of age or older on January 1st of the year the electoral roll is revised.",
      "You must be an ordinary resident of the polling area.",
      "You must not be disqualified under any law."
    ]
  },
  registration: {
    text: "Registering to vote is simple! Follow these steps:",
    steps: [
      "Visit the Voter Service Portal (voters.eci.gov.in) or download the Voter Helpline App.",
      "Fill out Form 6 for new voter registration.",
      "Upload a passport size photo and proof of age & address.",
      "Submit the form and track your application status using the reference ID provided."
    ]
  },
  documents: {
    text: "You can use any of the following documents as proof:",
    steps: [
      "Aadhaar Card",
      "PAN Card",
      "Driving License",
      "Indian Passport",
      "Bank/Post Office Passbook with photograph"
    ]
  },
  nota: {
    text: "NOTA stands for 'None Of The Above'.",
    paragraph: "It is an option on the EVM (Electronic Voting Machine) that allows voters to officially register a vote of rejection for all candidates running in that election. Choosing NOTA does not affect the election results, but it shows voter dissatisfaction."
  },
  default: {
    text: "Since I am a demonstration interface, I can currently only answer specific questions. Please try asking me about:",
    steps: [
      "Eligibility rules",
      "Voter Registration",
      "Required Documents",
      "What NOTA means"
    ]
  }
};

export const quizQuestions = [
  {
    question: "What is the minimum voting age in India?",
    options: [
      "16",
      "18",
      "21",
      "25"
    ],
    correctAnswer: 1
  },
  {
    question: "Which form is used for new voter registration?",
    options: [
      "Form 4",
      "Form 6",
      "Form 8",
      "Form 10"
    ],
    correctAnswer: 1
  },
  {
    question: "What does EVM stand for?",
    options: [
      "Electronic Voting Machine",
      "Electoral Vote Monitor",
      "Election Validation Mechanism",
      "Electronic Voter Matrix"
    ],
    correctAnswer: 0
  },
  {
    question: "What does NOTA mean?",
    options: [
      "New Option To All",
      "None Of The Above",
      "No Official Temporary Action",
      "Not On The Agenda"
    ],
    correctAnswer: 1
  },
  {
    question: "Can an NRI (Non-Resident Indian) vote in Indian elections?",
    options: [
      "Yes, online",
      "No",
      "Yes, but they must be physically present at their polling booth",
      "Yes, via postal ballot"
    ],
    correctAnswer: 2
  },
  {
    question: "Which body conducts the elections to the Lok Sabha in India?",
    options: [
      "Supreme Court of India",
      "Parliament",
      "Election Commission of India",
      "President of India"
    ],
    correctAnswer: 2
  },
  {
    question: "What does EPIC stand for in the context of Indian elections?",
    options: [
      "Election Photo Identity Card",
      "Electors Photo Identity Card",
      "Electronic Polling Identity Card",
      "Election Process in India Council"
    ],
    correctAnswer: 1
  },
  {
    question: "Who appoints the Chief Election Commissioner of India?",
    options: [
      "Prime Minister",
      "Chief Justice of India",
      "President of India",
      "Parliament"
    ],
    correctAnswer: 2
  },
  {
    question: "What is the term of office for the Chief Election Commissioner?",
    options: [
      "5 years or up to 65 years of age",
      "6 years or up to 65 years of age",
      "4 years or up to 60 years of age",
      "No fixed term"
    ],
    correctAnswer: 1
  },
  {
    question: "Which article of the Indian Constitution grants the power to the Election Commission?",
    options: [
      "Article 324",
      "Article 370",
      "Article 356",
      "Article 280"
    ],
    correctAnswer: 0
  },
  {
    question: "What does VVPAT stand for?",
    options: [
      "Voter Verifiable Paper Audit Trail",
      "Voting Verification Panel and Tracking",
      "Voter Validation Process and Tracking",
      "Verified Voting Paper Audit Trail"
    ],
    correctAnswer: 0
  },
  {
    question: "When is National Voters' Day celebrated in India?",
    options: [
      "August 15",
      "January 26",
      "January 25",
      "November 26"
    ],
    correctAnswer: 2
  },
  {
    question: "How many members are currently in the Election Commission of India?",
    options: [
      "1 (Only the Chief)",
      "2",
      "3 (1 Chief, 2 Commissioners)",
      "5"
    ],
    correctAnswer: 2
  },
  {
    question: "What is the maximum number of candidates a single EVM ballot unit can accommodate (including NOTA)?",
    options: [
      "16",
      "24",
      "64",
      "100"
    ],
    correctAnswer: 0
  },
  {
    question: "If there are more than 16 candidates in a constituency, what is done?",
    options: [
      "Paper ballots are used",
      "Multiple Ballot Units are connected in parallel",
      "Some candidates are disqualified",
      "The election is postponed"
    ],
    correctAnswer: 1
  },
  {
    question: "What is the purpose of the Model Code of Conduct?",
    options: [
      "To regulate political parties and candidates prior to elections",
      "To govern the voting process inside the booth",
      "To decide the election dates",
      "To count the votes securely"
    ],
    correctAnswer: 0
  },
  {
    question: "When does the Model Code of Conduct come into effect?",
    options: [
      "One month before voting",
      "As soon as the election schedule is announced",
      "On the day of voting",
      "One week before voting"
    ],
    correctAnswer: 1
  },
  {
    question: "Can a person confined in a prison vote in Indian elections?",
    options: [
      "Yes, via postal ballot",
      "Yes, special booths are set up",
      "No",
      "Only if they are awaiting trial"
    ],
    correctAnswer: 2
  },
  {
    question: "Which form is used for deletion or objection in the electoral roll?",
    options: [
      "Form 6",
      "Form 7",
      "Form 8",
      "Form 8A"
    ],
    correctAnswer: 1
  },
  {
    question: "Which form is used for correction of entries in the electoral roll?",
    options: [
      "Form 6",
      "Form 7",
      "Form 8",
      "Form 8A"
    ],
    correctAnswer: 2
  }
];