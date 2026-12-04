export interface SeminarSpeaker {
  _id: string;
  name: string;
  role: string;
  affiliation: string;
  talkTitle: string;
  abstract?: string;
  bio?: string;
  track?: string;
  order: number;
  imageUrl?: string;
}

export interface SeminarCommitteeMember {
  _id: string;
  name: string;
  role: string;
  designation: string;
  section: "Patron" | "Chairperson" | "Coordinator" | "Student Coordinators" | "Advisory";
  category: "Local Organizing Committee" | "Central Advisory Committee";
  email?: string;
  phone?: string;
  order: number;
  imageUrl?: string;
}

export interface SeminarSession {
  sessionNumber: string;
  time: string;
  moduleTitle: string;
  topics: string;
  isLab?: boolean;
  isCeremony?: boolean;
}

export interface SeminarDaySchedule {
  day: number;
  dateLabel: string;
  weekday: string;
  theme: string;
  sessions: SeminarSession[];
}

export const SEMINAR_INFO = {
  shortTitle: "AI/ML & Quantum Tech for Antenna/RF",
  badgeLabel: "5-Day Hybrid Seminar • ECE Dept, NIT Rourkela",
  headlinePrefix: "A 5-Day Seminar",
  fullTitle:
    "Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design",
  mode: "Hybrid Mode",
  dates: "22nd – 26th January, 2027",
  datesShort: "JAN 22–26, 2027",
  registrationDeadline: "January 15, 2027",
  department: "Department of Electronics and Communication Engineering",
  lab: "Computational Electromagnetics (CEM) Lab",
  institute: "National Institute of Technology Rourkela",
  address: "Rourkela-769008, Odisha, India",
  technicalSponsor: "IEEE Rourkela Subsection",
  registrationUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfJT4jDrrbNeREQrHaoOu80iKuqRmXUmlGSLgkYxu7bkQthKQ/viewform",
  seminarWebsite: "https://project-wsai.vercel.app/",
  brochurePdfUrl: "/Seminar_Brochure.pdf",
  contactPhone: "+91-661-246-2470",
  contactEmail: "ghosals@nitrkl.ac.in",
  secondaryEmail: "programstcfdp@gmail.com",
  links: {
    nitrkl: "https://www.nitrkl.ac.in/",
    eceDept: "https://www.nitrkl.ac.in/EC/",
  },
  aboutCourse: [
    'The 5-day seminar on "Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design" is designed to provide an in-depth understanding of the conventional and emerging machine learning and quantum electromagnetic techniques used to attack various engineering challenges, ranging from the forward and inverse design of antenna and RF structures, quantum dot antenna arrays, quantum Rydberg receiver design, quantum sensing, photonics, physics informed machine learning in electromagnetics and next-generation wireless communication technologies.',
    "The program is being offered following several years of academic and industrial research expertise from the current and past group members of the Computational Electromagnetics Lab, ECE Department, NIT Rourkela, with hands-on simulation demonstrations provided by experienced academic researchers and industry experts.",
  ],
  targetAudience:
    "UG/PG/MS/Ph.D. students/ research scholars, staff/faculty members, and industry professionals interested in learning emerging AI/ML and quantum computing methods.",
  certificateNote:
    "Certificates will be provided to the registered participants upon successfully completing the course.",
  highlights: [
    "Introduction to Advanced AI/ML Techniques",
    "Introduction to Quantum Computing",
    "Introduction to Quantum Electromagnetics",
    "Quantum Communication and Machine Learning",
    "Edge ML Deployment on Raspberry Pi, Arduino, and ESP-32",
    "Introduction to Quantum Antenna Toolbox",
    "Hands-On Training using Python and Qiskit",
    "Integration of various commercial EM simulators",
  ],
  topics: [
    "Forward and Inverse Design of Antenna & RF Structures",
    "Physics-Informed Machine Learning (PIML) in Electromagnetics",
    "Deep Learning, Generative/Agentic AI & Surrogate Optimization",
    "Quantum Computing Foundations & IBM Qiskit Workflows",
    "Quantum Algorithms (Grover, VQE, QAOA) for Phased-Array Beamforming",
    "Quantum Electromagnetics (QEM) & Lindblad Noise Channels",
    "Quantum Antennas, Quantum Antenna Toolbox & Purcell Enhancement",
    "Quantum Rydberg Atom Receivers, EIT & Autler-Townes Splitting",
    "Quantum Key Distribution (QKD) & Integrated Quantum Photonics",
    "Quantum Machine Learning (QML) in RIS-MIMO & EdgeQML Systems",
    "Edge ML Deployment on Raspberry Pi, Arduino & ESP-32",
    "Integration of Commercial & Open-Source Full-Wave EM Simulators",
  ],
  fees: [
    {
      category: "Student / Technical Staff",
      amount: "Rs. 4000",
      note: "Non-refundable • Including 18% GST",
    },
    {
      category: "Faculty Member",
      amount: "Rs. 5000",
      note: "Non-refundable • Including 18% GST",
    },
    {
      category: "Industry Personnel",
      amount: "Rs. 10000",
      note: "Non-refundable • Including 18% GST",
    },
  ],
  bankDetails: {
    accountName: "Conference, NIT Rourkela",
    accountNumber: "36734418111",
    bankName: "State Bank of India",
    branchName: "NIT Rourkela Campus (2109)",
    ifscCode: "SBIN0002109",
    upiId: "2804180418@sbi",
    merchantName: "Conference, NIT Rourkela",
  },
};

export const SEMINAR_IMPORTANT_DATES = [
  {
    id: 1,
    title: "Registration Open",
    date: new Date("2026-11-20T00:00:00+05:30"),
    displayDate: "Open Now",
    statusOverride: "Active",
  },
  {
    id: 2,
    title: "Registration Deadline",
    date: new Date("2027-01-15T23:59:59+05:30"),
    displayDate: "January 15, 2027",
  },
  {
    id: 3,
    title: "Seminar Inauguration (Day 1)",
    date: new Date("2027-01-22T09:00:00+05:30"),
    displayDate: "Jan 22, 2027 • 09:00 AM",
  },
  {
    id: 4,
    title: "Hands-On Qiskit, QAT & EdgeML Labs",
    date: new Date("2027-01-24T09:30:00+05:30"),
    displayDate: "Jan 22–26, 2027",
  },
  {
    id: 5,
    title: "Valedictory & Certificates",
    date: new Date("2027-01-26T17:15:00+05:30"),
    displayDate: "Jan 26, 2027 • 05:15 PM",
  },
];

export const SEMINAR_SPEAKERS: SeminarSpeaker[] = [
  {
    _id: "spk-1",
    name: "Dr. Neel Kanth Kundu",
    role: "Assistant Professor, IIT Delhi",
    affiliation: "IIT Delhi",
    talkTitle: "AI/ML & Next-Generation Intelligent Wireless & Antenna Systems",
    track: "AI/ML & Next-Gen Wireless Systems",
    abstract:
      "Tentative invited resource session as part of the 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design. Detailed talk title and abstract will be updated soon.",
    bio: "Dr. Neel Kanth Kundu is an Assistant Professor at the Indian Institute of Technology Delhi, contributing research expertise in signal processing, wireless communications, and next-generation antenna systems.",
    order: 1,
  },
  {
    _id: "spk-2",
    name: "Dr. Raktim Haldar",
    role: "Assistant Professor, IIT Bhubaneswar",
    affiliation: "IIT Bhubaneswar",
    talkTitle: "Advanced RF & Microwave Systems with Intelligent Modeling",
    track: "Antenna/RF Design & Optimization",
    abstract:
      "Invited lecture & simulation insight for the 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design. Detailed talk abstract will be updated soon.",
    bio: "Dr. Raktim Haldar is an Assistant Professor at IIT Bhubaneswar, bringing expertise in RF/microwave engineering and advanced electromagnetic design.",
    order: 2,
  },
  {
    _id: "spk-3",
    name: "Dr. Samiran Das",
    role: "Assistant Professor, IISER Bhopal",
    affiliation: "IISER Bhopal",
    talkTitle: "Quantum Systems & Emerging Computational Electromagnetics",
    track: "Quantum Technology & Electromagnetics",
    abstract:
      "Invited lecture & technical session as part of the 5-Day Hybrid Seminar on Recent Advancements in AI/ML and Quantum Technology for Antenna/RF Design. Detailed talk title and abstract will be updated soon.",
    bio: "Dr. Samiran Das is an Assistant Professor at IISER Bhopal. His research and session contribute to the seminar's core focus on quantum methods and electromagnetic engineering.",
    order: 3,
  },
  {
    _id: "spk-4",
    name: "Dr. Monalisa Pal",
    role: "MathWorks India Private Limited",
    affiliation: "MathWorks India Private Limited",
    talkTitle: "AI/ML & Model-Based Simulation Workflows for RF & Antenna Design",
    track: "Industry Simulation & AI/ML Demos",
    abstract:
      "Industry resource session and hands-on simulation demonstration showcasing practical AI/ML and RF design workflows using industrial toolchains.",
    bio: "Dr. Monalisa Pal represents MathWorks India Private Limited, bringing industry expertise in computational workflows, AI/ML modeling, and RF/antenna simulation tools.",
    order: 4,
  },
  {
    _id: "spk-5",
    name: "Dr. Anirban Bhowal",
    role: "Assistant Professor, NIT Rourkela",
    affiliation: "Department of ECE, NIT Rourkela",
    talkTitle: "Next-Generation Wireless Communication & Quantum Links",
    track: "Next-Gen Wireless & Quantum Links",
    abstract:
      "Invited seminar session covering next-generation wireless communication architectures, free-space quantum links, and emerging physical-layer technologies.",
    bio: "Dr. Anirban Bhowal is an Assistant Professor in the Department of Electronics and Communication Engineering at NIT Rourkela.",
    order: 5,
  },
  {
    _id: "spk-6",
    name: "Dr. Sadanand Behera",
    role: "Assistant Professor, NIT Rourkela",
    affiliation: "Department of ECE, NIT Rourkela",
    talkTitle: "Modern Antenna Structures, Inverse Synthesis & EM Workflows",
    track: "Forward & Inverse Antenna Design",
    abstract:
      "Invited seminar session on modern RF/microwave antenna structures, surrogate optimization, and full-wave electromagnetic workflows.",
    bio: "Dr. Sadanand Behera is an Assistant Professor in the Department of Electronics and Communication Engineering at NIT Rourkela.",
    order: 6,
  },
  {
    _id: "spk-7",
    name: "Mr. Sunkara Sai Nithin",
    role: "Engineer, John Deere Technology India",
    affiliation: "John Deere Technology India",
    talkTitle: "Edge ML Deployment on Raspberry Pi, Arduino & ESP-32",
    track: "Edge ML & Embedded RF Systems",
    abstract:
      "Industry expert hands-on simulation and hardware demonstration covering practical Edge ML deployment workflows for embedded platforms.",
    bio: "Mr. Sunkara Sai Nithin is an Engineer at John Deere Technology India and brings industrial embedded AI/ML deployment expertise.",
    order: 7,
  },
  {
    _id: "spk-8",
    name: "Mr. Avula Uttej Kumar",
    role: "Engineer, ICRISAT (International Crops Research Institute for the Semi-Arid Tropics)",
    affiliation: "ICRISAT",
    talkTitle: "Applied AI/ML Pipelines & Sensor-Driven RF Applications",
    track: "Applied AI/ML & Quantum Sensing",
    abstract:
      "Industry expert session and hands-on demonstration on applied machine learning pipelines and sensor integration.",
    bio: "Mr. Avula Uttej Kumar serves as an Engineer at the International Crops Research Institute for the Semi-Arid Tropics (ICRISAT).",
    order: 8,
  },
  {
    _id: "spk-9",
    name: "Dr. Sandip Ghosal",
    role: "Assistant Professor, NIT Rourkela (Coordinator)",
    affiliation: "Computational Electromagnetics Lab, ECE, NIT Rourkela",
    talkTitle: "Quantum Antenna Toolbox, Physics-Informed ML & Qiskit Hands-On",
    track: "Quantum Antenna Toolbox & PIML",
    abstract:
      "Lead coordinator session introducing the Quantum Antenna Toolbox, physics-informed machine learning in electromagnetics, and hands-on training using Python, Qiskit, and commercial EM simulators.",
    bio: "Dr. Sandip Ghosal is an Assistant Professor in the Department of ECE at NIT Rourkela and leads the Computational Electromagnetics (CEM) Lab.",
    order: 9,
  },
];

export const SEMINAR_COMMITTEE: SeminarCommitteeMember[] = [
  {
    _id: "org-patron",
    name: "Prof. K. Umamaheshwar Rao",
    role: "Director",
    designation: "National Institute of Technology, Rourkela",
    section: "Patron",
    category: "Local Organizing Committee",
    order: 1,
  },
  {
    _id: "org-chair",
    name: "Prof. Umesh Chandra Pati",
    role: "HoD, ECE",
    designation: "National Institute of Technology, Rourkela",
    section: "Chairperson",
    category: "Local Organizing Committee",
    order: 2,
  },
  {
    _id: "org-coord",
    name: "Dr. Sandip Ghosal",
    role: "Assistant Professor",
    designation: "Department of ECE, National Institute of Technology, Rourkela",
    section: "Coordinator",
    category: "Local Organizing Committee",
    email: "ghosals@nitrkl.ac.in",
    phone: "+91-661-246-2470",
    order: 3,
  },
  {
    _id: "org-stu-1",
    name: "Mr. Angeru Pavan Kumar",
    role: "Student Coordinator",
    designation: "Department of ECE, NIT Rourkela",
    section: "Student Coordinators",
    category: "Local Organizing Committee",
    email: "225EC8001@nitrkl.ac.in",
    phone: "+91-9100459369",
    order: 4,
  },
  {
    _id: "org-stu-2",
    name: "Mr. G. Bhargava Ramarao",
    role: "Student Coordinator",
    designation: "Department of ECE, NIT Rourkela",
    section: "Student Coordinators",
    category: "Local Organizing Committee",
    email: "225EC8010@nitrkl.ac.in",
    phone: "+91-7680822464",
    order: 5,
  },
  // Tentative Resource Persons & Advisory
  {
    _id: "adv-1",
    name: "Dr. Neel Kanth Kundu",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, IIT Delhi",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 1,
  },
  {
    _id: "adv-2",
    name: "Dr. Raktim Haldar",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, IIT Bhubaneswar",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 2,
  },
  {
    _id: "adv-3",
    name: "Dr. Samiran Das",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, IISER Bhopal",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 3,
  },
  {
    _id: "adv-4",
    name: "Dr. Monalisa Pal",
    role: "Tentative Industry Resource Person",
    designation: "MathWorks India Private Limited",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 4,
  },
  {
    _id: "adv-5",
    name: "Dr. Anirban Bhowal",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, NIT Rourkela",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 5,
  },
  {
    _id: "adv-6",
    name: "Dr. Sadanand Behera",
    role: "Tentative Resource Person",
    designation: "Assistant Professor, NIT Rourkela",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 6,
  },
  {
    _id: "adv-7",
    name: "Mr. Sunkara Sai Nithin",
    role: "Tentative Industry Resource Person",
    designation: "Engineer, John Deere Technology India",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 7,
  },
  {
    _id: "adv-8",
    name: "Mr. Avula Uttej Kumar",
    role: "Tentative Industry Resource Person",
    designation: "Engineer, International Crops Research Institute for the Semi-Arid Tropics (ICRISAT)",
    section: "Advisory",
    category: "Central Advisory Committee",
    order: 8,
  },
];

export const SEMINAR_SCHEDULE: SeminarDaySchedule[] = [
  {
    day: 1,
    dateLabel: "22 January, 2027",
    weekday: "FRIDAY",
    theme: "AI/ML Paradigms, GenAI & EdgeML Deployment for Electromagnetics",
    sessions: [
      {
        sessionNumber: "Session 1",
        time: "09:00 AM – 09:30 AM",
        moduleTitle: "Inauguration Session",
        topics: "Welcoming speech",
        isCeremony: true,
      },
      {
        sessionNumber: "Session 2",
        time: "09:45 AM – 10:45 AM",
        moduleTitle: "AI/ML Paradigms in Electromagnetics",
        topics:
          "Overview of data-driven RF and antenna engineering; forward modeling vs. inverse design; computational bottlenecks and curse of dimensionality in full-wave EM solvers (MoM, FEM, FDTD).",
      },
      {
        sessionNumber: "Session 3",
        time: "11:00 AM – 12:30 PM",
        moduleTitle: "Lab 1: Automation of Full-wave EM/RF Data Generation/Modelling",
        topics:
          "Hands-on demonstration for full-wave EM/RF data generation, data storage, and applying ML models for both forward and inverse antenna design.",
        isLab: true,
      },
      {
        sessionNumber: "Session 4",
        time: "02:00 PM – 03:30 PM",
        moduleTitle: "Lab 2: Generative AI/Agentic Engineering",
        topics: "Introduction to Gen AI and Agentic AI with modelling Examples.",
        isLab: true,
      },
      {
        sessionNumber: "Session 5",
        time: "03:45 PM – 05:15 PM",
        moduleTitle: "Lab 3: Python Based EdgeML deployment",
        topics:
          "Forward and Inverse Antenna design using Python based ML architectures and its deployment in edge device.",
        isLab: true,
      },
    ],
  },
  {
    day: 2,
    dateLabel: "23 January, 2027",
    weekday: "SATURDAY",
    theme: "RF Automation, Classical Optimization & Quantum Computing Foundations",
    sessions: [
      {
        sessionNumber: "Session 6",
        time: "09:30 AM – 11:00 AM",
        moduleTitle: "Lab 4: Open-Source RF Automation & ML Baselines",
        topics: "Automating opensource Antenna/RF simulation workflows;",
        isLab: true,
      },
      {
        sessionNumber: "Session 7",
        time: "11:15 AM – 12:45 PM",
        moduleTitle: "Classical Optimization and Inverse Synthesis",
        topics:
          "Introduction to classical optimization techniques and surrogate models for antenna array design and inverse synthesis. It will also include its application in periodic array like metasurface, FSS design.",
      },
      {
        sessionNumber: "Session 8",
        time: "02:00 PM – 03:30 PM",
        moduleTitle: "Quantum Mechanics Fundamentals for Engineers",
        topics:
          "Wave-particle duality, state vectors and Dirac (bra-ket) notation, superposition, quantum entanglement, Hermitian operators, measurement postulates, and environmental decoherence.",
      },
      {
        sessionNumber: "Session 9",
        time: "03:45 PM – 05:15 PM",
        moduleTitle: "Quantum Computing Foundations",
        topics:
          "Qubits and Bloch sphere visualization; single-qubit gates (Pauli-X/Y/Z, Hadamard, phase gates) and multi-qubit entangling gates (CNOT, CZ); quantum circuit model and universal gate sets.",
      },
    ],
  },
  {
    day: 3,
    dateLabel: "24 January, 2027",
    weekday: "SUNDAY",
    theme: "Quantum Algorithms, Qiskit Hands-On & Quantum Electromagnetics",
    sessions: [
      {
        sessionNumber: "Session 10",
        time: "09:30 AM – 11:00 AM",
        moduleTitle: "Quantum Algorithms for Optimization and Beamforming",
        topics:
          "Grover's search algorithm; Variational Quantum Eigensolver (VQE); Quantum Approximate Optimization Algorithm (QAOA) formulated for discrete phased-array thinning and beamforming.",
      },
      {
        sessionNumber: "Session 11",
        time: "11:15 AM – 12:45 PM",
        moduleTitle: "Lab 5: Hands-on Quantum Programming with Qiskit",
        topics:
          "Setting up IBM Qiskit; constructing and transpiling quantum circuits; running statevector and noisy backend simulations; solving a binary antenna array element-selection problem using QAOA.",
        isLab: true,
      },
      {
        sessionNumber: "Session 12",
        time: "02:00 PM – 03:30 PM",
        moduleTitle: "Foundations of Quantum Electromagnetics (QEM)",
        topics:
          "Canonical quantization of the electromagnetic field; creation and annihilation operators; Fock (number) states, coherent states, and squeezed states; light-matter interaction via the Jaynes-Cummings model.",
      },
      {
        sessionNumber: "Session 14",
        time: "03:45 PM – 05:15 PM",
        moduleTitle: "Quantum Channel Modeling & Noise",
        topics:
          "Open quantum systems and Lindblad master equation; quantum noise channels (depolarizing, amplitude damping, phase damping); thermal photon noise at microwave vs. optical frequencies; quantum channel capacity.",
      },
    ],
  },
  {
    day: 4,
    dateLabel: "25 January, 2027",
    weekday: "MONDAY",
    theme: "Quantum Antennas, Quantum Antenna Toolbox & Rydberg RF Receivers",
    sessions: [
      {
        sessionNumber: "Session 15",
        time: "09:30 AM – 11:00 AM",
        moduleTitle: "Quantum Antennas: Theory & Principles",
        topics:
          "Single-photon emitters; optical and plasmonic nano-antennas coupled to quantum dots and NV centers; Purcell enhancement factor; Rydberg-atom-based RF electric field receivers.",
      },
      {
        sessionNumber: "Session 16",
        time: "11:15 AM – 12:45 PM",
        moduleTitle: "Quantum Antenna Arrays & Beamforming",
        topics:
          "Entangled photon-pair radiation; quantum phased arrays; quantum ghost imaging and quantum illumination principles; achieving sub-Rayleigh angular resolution.",
      },
      {
        sessionNumber: "Session 17",
        time: "02:30 PM – 04:30 PM",
        moduleTitle: "Lab 6: Quantum Antenna Toolbox & Simulators",
        topics:
          "Hands-on simulation using Quantum Antenna Toolbox to model cavity-antenna coupling, Purcell decay rates, and quantum radiation patterns.",
        isLab: true,
      },
      {
        sessionNumber: "Session 18",
        time: "03:45 PM – 05:15 PM",
        moduleTitle: "Lab 7: Simulating Rydberg-receiver based communication channel",
        topics:
          "Simulating Electromagnetically Induced Transparency (EIT) and Autler-Townes splitting for SI-traceable RF field sensing; modeling entangled array factor directivity in Python/MATLAB.",
        isLab: true,
      },
    ],
  },
  {
    day: 5,
    dateLabel: "26 January, 2027",
    weekday: "TUESDAY",
    theme: "Quantum Communication Links, Photonics & Quantum Machine Learning",
    sessions: [
      {
        sessionNumber: "Session 19",
        time: "09:30 AM – 11:00 AM",
        moduleTitle: "Quantum Communication Systems",
        topics:
          "Quantum Key Distribution; coherent microwave-to-optical quantum transduction; free-space satellite-to-ground quantum links; quantum repeaters and entanglement swapping.",
      },
      {
        sessionNumber: "Session 20",
        time: "11:15 AM – 12:45 PM",
        moduleTitle: "End-to-End Quantum Link Modeling",
        topics:
          "Modelling a free-space QKD link incorporating atmospheric attenuation, background noise, and detector dark counts in Qiskit/QAT.",
      },
      {
        sessionNumber: "Session 21",
        time: "02:00 PM – 03:30 PM",
        moduleTitle: "Integrated Quantum Photonics",
        topics:
          "Silicon photonics waveguides, microring resonators, and Mach-Zehnder interferometers; deterministic single-photon sources; Superconducting Nanowire Single-Photon Detectors (SNSPDs).",
      },
      {
        sessionNumber: "Session 22",
        time: "03:45 PM – 05:15 PM",
        moduleTitle: "Lab 8: Quantum Machine Learning",
        topics:
          "Introduction to Quantum Machine Learning, Its application in RIS-MIMO system for target detection in noisy environments; EdgeQML deployment.",
        isLab: true,
      },
      {
        sessionNumber: "Session 23",
        time: "05:15 PM – 06:00 PM",
        moduleTitle: "Valedictory Session",
        topics: "Concluding panel discussion on research roadmaps and funding.",
        isCeremony: true,
      },
    ],
  },
];

export const SEMINAR_GALLERY_IMAGES = [
  "/seminar-anechoic-chamber.jpg",
  "/seminar-antenna-array.jpg",
  "/seminar-quantum-processor.jpg",
  "/seminar-ai-em-lab.jpg",
  "/seminar-edge-ml.jpg",
  "/ece-dept.jpg",
  "/photo1NIT.jpeg",
  "/photo2NIT.jpeg",
  "/photo3NIT.jpeg",
  "/photo5NIT.jpeg",
];
