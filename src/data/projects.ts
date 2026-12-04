import { Link } from "./experience";

export type projectDict = {
  title: string;
  // One line on who did what, so team projects are honest.
  role: string;
  description: string;
  // The headline number a recruiter should remember.
  highlight: { value: string; label: string };
  tags: string[];
  links: Link[];
  // Optional: cards without an image get a dark cover with the highlight.
  image?: string;
};

export const projects: projectDict[] = [
  {
    title: "ResearchBuddy",
    role: "Team of 2 · lead contributor",
    description:
      "AI summarizer for arXiv papers. Fine-tuned a Longformer (LED) transformer on scholarly articles, built a pipeline that pulls PDFs and LaTeX from arXiv's S3 bulk storage, and served summaries through a Flask API.",
    highlight: { value: "2.8×", label: "ROUGE-1 vs. the pretrained model" },
    tags: ["PyTorch", "Hugging Face", "NLP", "Flask", "AWS S3"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/esu-skoopin/research-buddy",
      },
    ],
    image: "/projects/research-buddy.png",
  },
  {
    title: "CAPTCHA Solver",
    role: "Team of 4 · built the best-performing model",
    description:
      "Computer vision model that reads noisy 5-character CAPTCHAs. Fine-tuned VGG16 with data augmentation and five classification heads, one per character.",
    highlight: {
      value: "52%",
      label: "per-character validation accuracy (baseline 19%)",
    },
    tags: ["TensorFlow", "Keras", "Computer Vision", "Transfer Learning"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sezavala/Machine-Learning-CAPTCHA-Solver",
      },
    ],
    image: "/projects/captcha-accuracy.png",
  },
  {
    title: "GaelCraves",
    role: "Team of 4 · lead contributor",
    description:
      "Food-ordering platform built for a small local restaurant. A Dockerized Spring Boot API with JWT and OAuth login, Stripe payments and PostgreSQL, deployed to Heroku, plus a React Native mobile app with ordering and admin tools.",
    highlight: {
      value: "160+",
      label: "commits across the API and mobile app",
    },
    tags: ["Java", "Spring Boot", "PostgreSQL", "React Native", "Stripe"],
    links: [
      {
        label: "Backend",
        href: "https://github.com/DanielSolano1/GaelCraves_Backend",
      },
      {
        label: "Mobile app",
        href: "https://github.com/sezavala/GaelCraves_Frontend",
      },
    ],
  },
];
