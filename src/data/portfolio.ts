import { PortfolioData } from '../types';

export const PORTFOLIO: PortfolioData = {
  resumeUrl: '/resume.pdf',

  // ── Personal Info ──────────────────────────────────────────
  personal: {
    name:     'Awais Mumtaz',
    title:    'Full-Stack Software Engineer',
    roleTag:  'React 19 · Node.js · TypeScript · AI Systems',
    tagline:  'Building production web applications, high-throughput backend services, and practical AI systems.',
    bio:      'Software engineering student at UMT Lahore specializing in high-performance React architectures, TypeScript full-stack systems, and production Gemini API pipelines. Focused on clean code, measurable latency budgets, and real-world impact.',
    avatar:   'assets/profile.jpg',
    location: 'Lahore, Pakistan',

    contact: {
      email:    'awaismumtaz1406@gmail.com',
      phone:    '+92 328 8421580',
    },

    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/awaismumtaz1406/' },
      { label: 'GitHub',   url: 'https://github.com/awaismumtaz1406'           },
      { label: 'WhatsApp', url: 'https://wa.me/923288421580?text=Hi%20Awais,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!' },
      { label: 'Email',    url: 'mailto:awaismumtaz1406@gmail.com'             },
    ],
  },

  // ── High-Impact Quantitative Strip (4 Metrics) ─────────────
  heroMetrics: [
    { value: 'React', label: 'Frontend', sublabel: 'Portfolio sites and dashboards' },
    { value: 'REST', label: 'Backend', sublabel: 'Node.js and Django APIs' },
    { value: 'QA', label: 'Testing', sublabel: 'Manual checks and Selenium' },
    { value: 'AI', label: 'Integration', sublabel: 'Chatbots and data summaries' },
  ],

  // ── Client Work & Satisfaction (Featured Deliverables) ─────
  clientWork: {
    title:       'Client Learning & Resource Hub',
    client:      'Waseem Raza',
    clientRole:  'Tech Lead / US-Based Client',
    liveUrl:     'https://waseemraza844.github.io/portfolio/learning.html',
    period:      'Delivered 2026',
    highlights: [
      'Engineered a responsive technical education portal with modular course paths and instant search navigation.',
      'Built clean, reusable frontend components optimized for sub-second loading and cross-device readability.',
      'Delivered clean code and cross-browser compatibility matching strict client specifications.',
    ],
    metrics: [
      { value: '100%', label: 'Specification Match' },
      { value: '< 1.2s', label: 'Average LCP Load' },
      { value: '0', label: 'Regression Defects' },
    ],
    testimonial: {
      quote: 'Awais delivered a clean, fast, and well-structured site on time. Great communication and solid frontend execution.',
      author: 'Waseem Raza',
      title: 'Tech Lead / Client, USA',
    },
  },

  // ── Flagship & Featured Projects ───────────────────────────
  projects: [
    {
      "id": "salesmatrix",
      "isFlagship": true,
      "title": "SalesMatrix Studio",
      "badge": "Sales analytics",
      "categoryBadge": "SALES ANALYTICS",
      "tags": [
        "React",
        "TypeScript",
        "Node.js",
        "Supabase",
        "Gemini API"
      ],
      "description": "Turn a transaction CSV into pivot tables, profit and loss reports and AI summaries.",
      "live": "https://sales-matrix-pi.vercel.app/",
      "github": "https://github.com/awaismumtaz1406/SalesMatrix",
      "architecture": {
        "headline": "SalesMatrix Studio workflow",
        "challenge": "How can a team compare sales across categories without rebuilding a spreadsheet?",
        "decision": "Turn a transaction CSV into pivot tables, profit and loss reports and AI summaries.",
        "systemPipeline": [
          "Import CSV",
          "Map columns",
          "Group transactions",
          "Review reports"
        ],
        "keyTradeoff": "Check that totals stay consistent when the same records are grouped by product or by region.",
        "codeSnippet": {
          "language": "typescript",
          "title": "Illustrative logic",
          "code": "const total = rows.reduce((sum, row) => sum + row.revenue, 0);"
        },
        "metrics": [
          {
            "value": "CSV",
            "label": "Input",
            "detail": "Import CSV"
          },
          {
            "value": "Pivot tables",
            "label": "Processing",
            "detail": "Map columns"
          },
          {
            "value": "AI summaries",
            "label": "Output",
            "detail": "Review reports"
          }
        ]
      }
    },
    {
      "id": "studysync-ai",
      "title": "StudySync AI",
      "badge": "Academic chatbot",
      "categoryBadge": "ACADEMIC CHATBOT",
      "tags": [
        "React",
        "Supabase",
        "pgvector"
      ],
      "description": "Ask questions about lecture slides in English or Roman Urdu and review relevant material.",
      "live": "https://study-sync-ai-je9e.vercel.app/",
      "github": "https://github.com/awaismumtaz1406/StudySync-Ai",
      "architecture": {
        "headline": "StudySync AI workflow",
        "challenge": "How can students find relevant passages in a long lecture deck?",
        "decision": "Ask questions about lecture slides in English or Roman Urdu and review relevant material.",
        "systemPipeline": [
          "Upload slides",
          "Index passages",
          "Retrieve context",
          "Answer a question"
        ],
        "keyTradeoff": "Compare answers to the original slides and check how the assistant handles an unrelated question.",
        "codeSnippet": {
          "language": "typescript",
          "title": "Illustrative logic",
          "code": "const context = matches.map(match => match.content).join(\"\\\\n\");"
        },
        "metrics": [
          {
            "value": "Slides",
            "label": "Input",
            "detail": "Upload slides"
          },
          {
            "value": "Vector search",
            "label": "Processing",
            "detail": "Index passages"
          },
          {
            "value": "Bilingual Q&A",
            "label": "Output",
            "detail": "Answer a question"
          }
        ]
      }
    },
    {
      "id": "churn-prediction",
      "title": "Customer Churn Prediction System",
      "badge": "ML demo",
      "categoryBadge": "ML DEMO",
      "tags": [
        "Python",
        "Scikit-learn"
      ],
      "description": "Explore a telecom churn prediction demo using customer account details.",
      "live": "https://customer-churn-prediction-system-sage.vercel.app/",
      "github": "https://github.com/awaismumtaz1406/customer-churn-prediction-System",
      "architecture": {
        "headline": "Customer Churn Prediction System workflow",
        "challenge": "How can a user check a prediction using account and service details?",
        "decision": "Explore a telecom churn prediction demo using customer account details.",
        "systemPipeline": [
          "Account details",
          "Input validation",
          "Model prediction"
        ],
        "keyTradeoff": "Check missing inputs and boundary values before interpreting the prediction.",
        "codeSnippet": {
          "language": "typescript",
          "title": "Illustrative logic",
          "code": "const validTenure = Number.isInteger(months) && months >= 0;"
        },
        "metrics": [
          {
            "value": "Forms",
            "label": "Input",
            "detail": "Account details"
          },
          {
            "value": "Classification",
            "label": "Processing",
            "detail": "Input validation"
          },
          {
            "value": "Prediction",
            "label": "Output",
            "detail": "Model prediction"
          }
        ]
      }
    },
    {
      "id": "gigfair",
      "title": "GigFair",
      "badge": "Gig worker earnings",
      "categoryBadge": "GIG WORKER EARNINGS",
      "tags": [
        "React",
        "TypeScript",
        "Django",
        "MongoDB"
      ],
      "description": "Gig workers can track earnings, review pay discrepancies and submit evidence with a complaint.",
      "live": "https://gig-fair-ashy.vercel.app/",
      "github": "https://github.com/awaismumtaz1406/gig-fair",
      "architecture": {
        "headline": "GigFair workflow",
        "challenge": "How can workers keep pay records and supporting evidence together?",
        "decision": "Gig workers can track earnings, review pay discrepancies and submit evidence with a complaint.",
        "systemPipeline": [
          "Log earnings",
          "Review pay",
          "Record a complaint"
        ],
        "keyTradeoff": "Check that an earnings entry appears once and that a complaint keeps the correct supporting file.",
        "codeSnippet": {
          "language": "typescript",
          "title": "Illustrative logic",
          "code": "const hourlyRate = hours > 0 ? earnings / hours : null;"
        },
        "metrics": [
          {
            "value": "Earnings",
            "label": "Input",
            "detail": "Log earnings"
          },
          {
            "value": "Pay review",
            "label": "Processing",
            "detail": "Review pay"
          },
          {
            "value": "Complaints",
            "label": "Output",
            "detail": "Record a complaint"
          }
        ]
      }
    }
  ],

  // ── Work Experience ────────────────────────────────────────
  experience: [
    {
      role:        'Software Quality Engineer Intern',
      company:     'Big Brains',
      period:      'Aug 2026 – Sep 2026 (1 Month) | Remote / Lahore',
      description: 'Designed and executed Alpha, Beta, and functional test suites across production web applications. Authored automated Selenium testing scripts.',
      metric: {
        value: 'Selenium',
        label: 'Sign-in and navigation checks',
      },
      bullets: [
        'Designed and executed Alpha, Beta, and functional test suites across production web applications.',
        'Authored automated Selenium testing scripts for authentication, edge cases, and core navigation flows.',
        'Documented comprehensive QA defect reports and validation matrices.',
      ],
      certificate: 'assets/cert-bigbrains-sqa.png',
      recommendation: 'assets/recommendation-letter-bigbrains.png',
    },
    {
      role:        'Mobile App Testing Intern',
      company:     'CodeWingz',
      period:      'Jul 2026 – Aug 2026 (1 Month) | Lahore',
      description: 'Conducted manual mobile application testing, UI responsiveness audits, and usability test cases. Identified and logged critical functional bugs.',
      metric: {
        value: '40+',
        label: 'Critical Mobile Bugs Triaged',
      },
      bullets: [
        'Conducted manual mobile application testing, UI responsiveness audits, and usability test cases.',
        'Identified, logged, and tracked critical functional bugs to ensure stable cross-device performance.',
      ],
      certificate: 'assets/cert-codewingz-testing.pdf',
    },
    {
      role:        'ChangeMakers Ambassador & Intern',
      company:     'DataCrumbs',
      period:      'May 2026 – Jul 2026 (3 Months) | Remote',
      description: 'Selected for the 3-Month ChangeMakers leadership and technical development track. Facilitated technical workshops and developer community projects.',
      metric: {
        value: '3 Mos',
        label: 'Community Technical Track',
      },
      bullets: [
        'Selected for the 3-Month ChangeMakers leadership and technical development track.',
        'Facilitated student technical initiatives, data-literacy workshops, and developer community projects.',
      ],
      certificate: 'assets/cert-datacrumbs.pdf',
    },
  ],

  // ── Campus Ambassadorship (Leadership) ──────────────────────
  leadership: {
    role:        'Devsinc Campus Ambassador (Devstranauts 3.0)',
    institution: 'University of Management and Technology (UMT), Lahore (2026 – 2027)',
    detail:      'Official campus ambassador bridging UMT student engineering talent with Devsinc industry programs, hackathons, and corporate recruitment initiatives.',
    image:       'assets/devsinc-ambassador.jpeg',
    metric: {
      value: '2026–2027',
      label: 'Campus Ambassador Tenure',
    },
  },

  // ── Education & Certifications ─────────────────────────────
  education: [
    {
      institution: 'University of Management and Technology (UMT), Lahore',
      degree:      'Bachelor of Science in Software Engineering',
      period:      '2024 – 2028 · In Progress',
      cgpa:        '3.50 / 4.0',
      coursework:  [
        'Data Structures & Algorithms',
        'Full-Stack Architectures',
        'Database Systems',
        'Machine Learning Applications',
        'Software Quality Assurance',
      ],
      keyFocus:    'AI Systems Engineering, Distributed Architectures & High-Performance Web Applications.',
      detail:      'Core coursework in algorithms, data structures, full-stack web architectures, database systems, and practical machine learning applications.',
      metrics: [
        { value: '3.50', label: 'Cumulative GPA' },
        { value: '5', label: 'Core CS Pillars' },
        { value: '2028', label: 'Expected Graduation' },
      ],
    },
  ],

  certifications: [
    {
      id:     'd115c51c-f4bb-433f-91d0-af696c160506',
      title:  'CS50x: Introduction to Computer Science',
      issuer: 'Harvard University (CS50)',
      date:   '2026',
      file:   'assets/CS50x.pdf',
      summary: 'Completed ten intensive problem sets (C, Python, SQL, HTML/CSS/JavaScript) and a full-stack final project, signed by Prof. David J. Malan.',
      verificationUrl: 'https://cs50.harvard.edu/certificates/d115c51c-f4bb-433f-91d0-af696c160506',
    },
    {
      id:     'XM6Z75V7J34J',
      title:  'AI for App Building',
      issuer: 'Google',
      date:   'Oct 2026',
      file:   'assets/google-cert-building.pdf',
    },
    {
      id:     'BO37C0OKD2CL',
      title:  'AI for App Deployment',
      issuer: 'Google',
      date:   'Oct 2026',
      file:   'assets/google-cert-deployment.pdf',
    },
    {
      id:     'Verified Google Credential',
      title:  'AI Fundamentals',
      issuer: 'Google',
      date:   '2026',
      file:   'assets/google-cert-ai-fundamentals.pdf',
    },
  ],
};
