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
    title: "Field Robotics Engineer",
    company: "AgRobotics",
    location: "Salinas, CA",
    startDate: "July 2026",
    endDate: "November 2026",
    bulletPoints: [
      "Tripled data collection throughput (30 to 100 episodes/hour) in one month through root-cause analysis of recurring failures",
      "Delivered 300,000+ robot learning episodes by running 5 teleoperated robots with a 12-person field team",
      "Cut robot downtime by over 75% by debugging Dockerized ROS 2 on Jetson Orin and fixing ZED camera and servo faults",
      "Kept test sessions out of training data by merging Python PRs for metadata checks, session filtering and port configs",
      "Defined per-episode quality criteria and failure-mode categories so the ML team could filter training data",
    ],
    logo: "/experience/agrobotics.jpg",
  },
  {
    title: "Data Collection Engineer",
    company: "AgRobotics",
    location: "Salinas, CA",
    startDate: "April 2026",
    endDate: "July 2026",
    bulletPoints: [
      "Operated teleoperated robots in the field to collect robot learning data",
      "Troubleshot hardware and software issues on-site alongside engineers; promoted after 3 months",
    ],
    logo: "/experience/agrobotics.jpg",
  },
  {
    title: "Student Assistant",
    company: "Computing Talent Initiative",
    location: "Remote",
    startDate: "June 2025",
    endDate: "June 2026",
    bulletPoints: [
      "Automated attendance reporting with a tested FastAPI endpoint that syncs PostgreSQL records to Google Sheets",
      "Blocked script and SQL injection in student submissions by writing input sanitization for CTI's backend",
      "Supported students asynchronously, helping them debug code and stay on track",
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
      "Raised ROUGE-1 from 0.11 to 0.32 by fine-tuning a Longformer Encoder-Decoder (LED) model on 1,500 arXiv papers in PyTorch",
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
