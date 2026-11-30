/* ==========================================================================
   Charmine Yang — Portfolio (React Router version)
   src/data.js
   --------------------------------------------------------------------------
   ALL the site content lives here, separate from the JSX components.
   To add a project or event, add one object to `items`:
     id     -> used in the URL: #/projects/<id>
     type   -> 'project' | 'contributed' | 'attended' (which tab it shows in)
     thumb  -> card image, images -> detail page gallery, text -> paragraphs
   (In a Vite project this file would end with `export { profile, ... }`.)
   ========================================================================== */

const profile = {
  "name": "Charmine Yang",
  "photo": "images/profile.jpeg",
  "resume": "assets/resume.pdf",
  "email": "yangkaijing2408@gmail.com",
  "linkedin": "http://linkedin.com/in/charmine-yang-963b0b335",
  "intro": "I am a cybersecurity enthusiast with a deep-seated passion for networking, Python, and database security. I am a highly driven learner who is constantly seeking to expand my technical repertoire to stay ahead of the evolving threat landscape. Currently seeking to leverage skills to protect and empower the community.",
  "typedWords": [
    "cybersecurity.",
    "networking.",
    "Python.",
    "database security."
  ]
};

const experience = [
  {
    "title": "Community Volunteer",
    "org": "SG Cyber Safe Youth Network",
    "logo": "images/logo-sg-cyber-safe.png",
    "date": "Jul 2025 - Present",
    "points": [
      "Guided seniors through cyber hygiene quizzes and games at public events to promote digital safety awareness.",
      "Simplified complex security concepts using bilingual analogies to bridge the digital literacy gap for diverse age groups."
    ]
  },
  {
    "title": "Sentinel Programme Member",
    "org": "Digital and Intelligence Service (DIS)",
    "logo": "images/logo-dis-sentinel.png",
    "date": "May 2025 - Present",
    "points": [
      "Completed Saturday sessions in Python and Enterprise Networking to build infrastructure security foundations.",
      "Collaborated with students from various institutions and DIS representatives to build industry connections.",
      "Participated in CSIT x Sentinel Work Experience Programme",
      "Obtained Champion in the Poly/ITE category for Sentinel Challenge @ Brainhack 2026"
    ]
  },
  {
    "title": "Cybersecurity & Digital Forensics student",
    "org": "Nanyang Polytechnic",
    "logo": "images/logo-nyp.png",
    "date": "Apr 2025 - Present",
    "points": [
      "cGPA: 3.85/4.00",
      "Recipient of Director's List AY25/26 Semester 1 & 2",
      "NYP AI Vice-President",
      "Subcommittee Member of NYP Infosec SIG, School of Information Technology Club",
      "Currently training to qualify for Cybersecurity Worldskills 2027"
    ]
  },
  {
    "title": "Student",
    "org": "Bartley Secondary School",
    "logo": "images/logo-bartley.jpg",
    "date": "Jan 2021 - Nov 2024",
    "points": [
      "Ranked top in Science and A-Math and earned ICAS Science Merit",
      "Maintained consistent academic excellence from 2021 to 2024",
      "Earned NUS Illustratum Merit and completed a 4-week Arduino Python internship.",
      "Received MOE EAGLES and Character Awards as a Student Councillor"
    ]
  }
];

const awards = [
  {
    "heading": "Academic Awards",
    "items": [
      "Director's List - AY25/26 Sem 1",
      "Top Student in Additional Mathematics",
      "MOE Edusave Scholarship 2024",
      "MOE Edusave Scholarship 2023",
      "MOE Edusave Scholarship 2022",
      "MOE Edusave Scholarship 2021",
      "MOE Good Progress Award 2020"
    ]
  },
  {
    "heading": "Character Awards",
    "items": [
      "Bartley Student Council - Cert. of Appreciation",
      "MOE Edusave Award for Achievement, Good Leadership and Service (EAGLES) 2024",
      "MOE Edusave Character Award 2024"
    ]
  },
  {
    "heading": "External Awards",
    "items": [
      "Sentinel Challenge @ Brainhack 2026 - Champion for Poly/ITE category",
      "Singapore Cybersecurity Camp 2025 - Cert. of Participation",
      "NUS Illustratum Physics Competition - Cert. of Merit",
      "Singapore Youth Festival Guzheng 2021",
      "Singapore Youth Festival Guzheng 2023",
      "ICAS Assessments Science 2022",
      "ICAS Assessments Science 2021",
      "ICAS Assessments Science 2021",
      "Young Engineer Award by SP@Engineering"
    ]
  }
];

const itemTypes = [
  { key: 'project', label: 'Projects' },
  { key: 'contributed', label: 'Events Contributed' },
  { key: 'attended', label: 'Events Attended' }
];

const items = [
  {
    "id": "proj-villagelink",
    "type": "project",
    "title": "VillageLink Web Application",
    "thumb": "images/proj-villagelink.png",
    "tags": [
      "Python",
      "Web Application"
    ],
    "images": [],
    "text": []
  },
  {
    "id": "proj-threat-intel-visualisation",
    "type": "project",
    "title": "Threat Intelligence Visualisation",
    "thumb": "images/proj-threat-intel-visualisation.jpeg",
    "tags": [
      "Cybersecurity",
      "Data Visualization"
    ],
    "images": [
      "images/details/proj-threat-intel-visualisation-1.png",
      "images/details/proj-threat-intel-visualisation-2.jpeg",
      "images/details/proj-threat-intel-visualisation-3.jpeg"
    ],
    "text": [
      "This page provides a macro-view of the threat landscape, using Ribbon Charts and Bubble Maps to track the financial impact of attack vectors across global industries over time . It enables data-driven decisions regarding regional cybersecurity insurance and resource allocation.",
      "This diagnostic dashboard ranks assets by Weighted Asset Risk and uses Scatter Plots to isolate high-severity outliers. A Decomposition Tree allows technical managers to drill down into \"Ignored\" incidents to justify immediate firewall policy changes."
    ]
  },
  {
    "id": "proj-ai-phishing-scc2025",
    "type": "project",
    "title": "AI-Augmented Phishing Framework SCC 2025",
    "thumb": "images/proj-ai-phishing-scc2025.jpeg",
    "tags": [
      "Cybersecurity"
    ],
    "images": [
      "images/details/proj-ai-phishing-scc2025-1.jpeg",
      "images/details/proj-ai-phishing-scc2025-2.jpeg",
      "images/details/proj-ai-phishing-scc2025-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "proj-ux-design",
    "type": "project",
    "title": "UX Design in Web Development",
    "thumb": null,
    "tags": [
      "Web Application"
    ],
    "images": [],
    "text": []
  },
  {
    "id": "proj-nus-illustratum",
    "type": "project",
    "title": "NUS Illustratum Physics Competition",
    "thumb": "images/proj-nus-illustratum.jpeg",
    "tags": [
      "Physics"
    ],
    "images": [
      "images/details/proj-nus-illustratum.jpeg"
    ],
    "text": []
  },
  {
    "id": "proj-eng-business-internship",
    "type": "project",
    "title": "Engineering w Business Internship @ NYP 2023",
    "thumb": "images/proj-eng-business-internship.jpeg",
    "tags": [
      "Python",
      "Arduino",
      "Physics"
    ],
    "images": [
      "images/details/proj-eng-business-internship-1.jpeg",
      "images/details/proj-eng-business-internship-2.jpeg",
      "images/details/proj-eng-business-internship-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "contrib-csa-volunteer",
    "type": "contributed",
    "title": "CSA Volunteer - SG Cyber Safe Youth Network",
    "thumb": "images/contrib-csa-volunteer.jpeg",
    "tags": [
      "Cybersecurity",
      "Volunteering"
    ],
    "images": [
      "images/details/contrib-csa-volunteer-1.jpeg",
      "images/details/contrib-csa-volunteer-2.jpeg",
      "images/details/contrib-csa-volunteer-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "contrib-sct25-game-facilitator",
    "type": "contributed",
    "title": "Game Facilitator - Social Cohesion Training (SCT '25)",
    "thumb": "images/details/contrib-sct25-game-facilitator-1.jpeg",
    "tags": [
      "SIT Club"
    ],
    "images": [
      "images/details/contrib-sct25-game-facilitator-1.jpeg",
      "images/details/contrib-sct25-game-facilitator-2.jpeg"
    ],
    "text": []
  },
  {
    "id": "contrib-nyp-ai-eae-festival",
    "type": "contributed",
    "title": "NYP AI EAE Festival 2025 + Open House 2026",
    "thumb": "images/contrib-nyp-ai-eae-festival.jpeg",
    "tags": [
      "AI"
    ],
    "images": [
      "images/details/contrib-nyp-ai-eae-festival.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-cyber-sports-day-ctf",
    "type": "attended",
    "title": "Cyber Sports Day CTF",
    "thumb": "images/event-cyber-sports-day-ctf.jpeg",
    "tags": [
      "Cybersecurity",
      "Python",
      "Sentinel Programme",
      "CTF"
    ],
    "images": [
      "images/details/event-cyber-sports-day-ctf-1.jpeg",
      "images/details/event-cyber-sports-day-ctf-2.jpeg",
      "images/details/event-cyber-sports-day-ctf-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-exercise-cyber-star-2025",
    "type": "attended",
    "title": "Exercise Cyber Star 2025 - SANS Learning Journey",
    "thumb": "images/event-exercise-cyber-star-2025.jpeg",
    "tags": [
      "Cybersecurity",
      "CTF"
    ],
    "images": [
      "images/details/event-exercise-cyber-star-2025-1.jpeg",
      "images/details/event-exercise-cyber-star-2025-2.jpeg",
      "images/details/event-exercise-cyber-star-2025-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-aisp-devsecops-sig",
    "type": "attended",
    "title": "AiSP AI + DevSecOps SIG Meeting",
    "thumb": "images/event-aisp-devsecops-sig.jpeg",
    "tags": [
      "Cybersecurity"
    ],
    "images": [
      "images/details/event-aisp-devsecops-sig-1.jpeg",
      "images/details/event-aisp-devsecops-sig-2.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-web-hosting-fundamentals",
    "type": "attended",
    "title": "Web Hosting Fundamentals",
    "thumb": "images/event-web-hosting-fundamentals.png",
    "tags": [
      "Cloud"
    ],
    "images": [
      "images/details/event-web-hosting-fundamentals.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-sg-youth-ai-meetup",
    "type": "attended",
    "title": "SG Youth AI x CYS Monthly AI Meetup",
    "thumb": "images/event-sg-youth-ai-meetup.jpeg",
    "tags": [
      "Web Application"
    ],
    "images": [
      "images/details/event-sg-youth-ai-meetup-1.jpeg",
      "images/details/event-sg-youth-ai-meetup-2.jpeg",
      "images/details/event-sg-youth-ai-meetup-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-cybersecurity-101",
    "type": "attended",
    "title": "Cybersecurity 101 Workshop",
    "thumb": "images/event-cybersecurity-101.jpeg",
    "tags": [
      "Cybersecurity"
    ],
    "images": [
      "images/details/event-cybersecurity-101-1.jpeg",
      "images/details/event-cybersecurity-101-2.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-cloud-quest-tournament",
    "type": "attended",
    "title": "Cloud Quest Tournament",
    "thumb": "images/event-cloud-quest-tournament.jpeg",
    "tags": [
      "Cloud"
    ],
    "images": [
      "images/details/event-cloud-quest-tournament-1.jpeg",
      "images/details/event-cloud-quest-tournament-2.jpeg",
      "images/details/event-cloud-quest-tournament-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-ai-code-of-ancients",
    "type": "attended",
    "title": "AI Code of Ancients",
    "thumb": "images/event-ai-code-of-ancients.jpeg",
    "tags": [
      "AI"
    ],
    "images": [
      "images/details/event-ai-code-of-ancients-1.jpeg",
      "images/details/event-ai-code-of-ancients-2.jpeg",
      "images/details/event-ai-code-of-ancients-3.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-aws-genai-cloudquest",
    "type": "attended",
    "title": "AWS GenAI CloudQuest Tournament",
    "thumb": "images/event-aws-genai-cloudquest.jpeg",
    "tags": [
      "AI",
      "Cloud"
    ],
    "images": [
      "images/details/event-aws-genai-cloudquest.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-nyp-infosec-dec-ctf",
    "type": "attended",
    "title": "NYP Infosec Dec CTF",
    "thumb": "images/event-nyp-infosec-dec-ctf.jpeg",
    "tags": [
      "Cybersecurity",
      "CTF"
    ],
    "images": [
      "images/details/event-nyp-infosec-dec-ctf.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-sitxscs-career-mentoring",
    "type": "attended",
    "title": "SITxSCS Career Mentoring Session",
    "thumb": "images/event-sitxscs-career-mentoring.jpeg",
    "tags": [
      "SIT Club"
    ],
    "images": [
      "images/details/event-sitxscs-career-mentoring-1.jpeg",
      "images/details/event-sitxscs-career-mentoring-2.jpeg"
    ],
    "text": []
  },
  {
    "id": "event-sicw",
    "type": "attended",
    "title": "Singapore International Cybersecurity Week",
    "thumb": "images/event-sicw.jpeg",
    "tags": [
      "Cybersecurity"
    ],
    "images": [
      "images/details/event-sicw-1.jpeg",
      "images/details/event-sicw-2.jpeg",
      "images/details/event-sicw-3.jpeg"
    ],
    "text": []
  }
];
