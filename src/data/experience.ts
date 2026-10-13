export type Link = {
  label: string;
  href: string;
};

export type jobDict = {
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  bulletPoints: string[];
  // Optional fields (the ?): jobs without them still type-check.
  logo?: string;
  links?: Link[];
};

export const jobs: jobDict[] = [
  {
    title: "Data Operations Supervisor",
    company: "Agrobotics",
    location: "Salinas, CA",
    startDate: "July 2026",
    endDate: "Present",
    bulletPoints: [
      "Lead a team of data operators in the field",
      "Develop and implement data collection protocols",
      "Collaborate with engineers to improve data quality",
    ],
    logo: "/experience/agrobotics.jpg",
  },
  {
    title: "Data Collection Engineer",
    company: "Agrobotics",
    location: "Salinas, CA",
    startDate: "April 2026",
    endDate: "July 2026",
    bulletPoints: [
      "Teleoperated robotic arms with GELLO leader-follower rigs to record demonstration episodes for imitation learning",
      "Resolved recording failures and hardware faults in the field, working in the production robotics codebase and ROS-based tooling",
    ],
    logo: "/experience/agrobotics.jpg",
  },
  {
    title: "Student Assistant / Software Engineer",
    company: "Computing Talent Initiative",
    location: "Remote",
    startDate: "June 2025",
    endDate: "Present",
    bulletPoints: [
      "Support students asynchronously, helping them debug code and stay on track with their learning goals",
      "Contribute to CTI-sys, CTI's backend data processing system, including a sanitization function that guards against malicious input",
    ],
    logo: "/experience/cti.png",
  },
  {
    title: "Software Engineer",
    company: "Computing Talent Initiative",
    location: "Remote",
    startDate: "February 2025",
    endDate: "June 2025",
    bulletPoints: [
      "Designed an AI grading pipeline that gives rubric-aligned feedback on ~100 students' blog posts about their CodeDay open-source experience",
      "Cut feedback turnaround from weeks to about 10 minutes for a small staff",
    ],
    logo: "/experience/cti.png",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sezavala/GenAI-Feedback-Tool",
      },
    ],
  },
  {
    title: "Open-Source Software Engineer Intern",
    company: "CodeDay × EBSCO",
    location: "Remote",
    startDate: "October 2024",
    endDate: "November 2024",
    bulletPoints: [
      "Built an AI summarizer for arXiv papers by fine-tuning a Longformer Encoder-Decoder (LED) model on 1,500 scholarly articles",
      "Built a pandoc preprocessing pipeline over arXiv's S3 bulk data and a Flask API that summarizes a paper from its URL",
    ],
    logo: "/experience/ebsco.jpg",
    links: [
      {
        label: "Write-up",
        href: "https://www.linkedin.com/pulse/developing-ai-summarizer-scholarly-articles-sergio-zavala-2xgpc/",
      },
    ],
  },
  {
    title: "Open-Source Software Engineer Intern",
    company: "CodeDay × Oppia",
    location: "Remote",
    startDate: "June 2024",
    endDate: "August 2024",
    bulletPoints: [
      "Fixed bugs on Oppia, an open-source learning platform with 1M+ users, in a team of three mentored by a UnitedHealth engineer",
      "Restored music playback in lessons and prevented duplicate tags using Angular and JavaScript",
    ],
    logo: "/experience/oppia.jpg",
    links: [
      {
        label: "Write-up",
        href: "https://www.linkedin.com/pulse/contributing-open-source-right-way-sergio-zavala-dd9dc/",
      },
    ],
  },
  {
    title: "Open-Source Software Engineer Intern",
    company: "CodeDay × Open Energy Dashboard",
    location: "Remote",
    startDate: "January 2024",
    endDate: "February 2024",
    bulletPoints: [
      "Contributed to OED, an open-source energy dashboard with 10k+ users, in a team of two mentored by a Hubtel engineer",
      "Wrote a Mocha/Chai test that checks reading accuracy between a React component and the PostgreSQL database",
    ],
    logo: "/experience/oed.jpg",
    links: [
      {
        label: "Merged PR",
        href: "https://github.com/OpenEnergyDashboard/OED/pull/1122",
      },
      {
        label: "Write-up",
        href: "https://www.linkedin.com/pulse/delving-large-codebase-open-energy-dashboard-sergio-zavala-wun2c/",
      },
    ],
  },
];
