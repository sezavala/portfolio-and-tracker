import { Link } from "./experience";

// Types are PascalCase by convention (Job, Link, ResearchProject).
export type ResearchProject = {
  title: string;
  institution: string;
  startDate: string;
  endDate: string;
  researchAreas: string[];
  bulletPoints: string[];
  logo: string;
  links?: Link[];
};

export const researchProjects: ResearchProject[] = [
  {
    title: "NIH NHGRI Undergraduate Researcher",
    institution: "University of California, Santa Cruz",
    startDate: "June 2025",
    endDate: "May 2026",
    researchAreas: ["Pangenomics", "Algorithms", "Bioinformatics"],
    bulletPoints: [
      "Built a Python tool that traverses pangenome graphs to map gene and transcript annotations onto every genome path, removing linear-reference bias",
      "Used interval-tree indexing for fast region lookups, targeting the 462-assembly Human Pangenome Reference Consortium graph",
      "Presented at NHGRI, SACNAS NDiSTEM and the CSUMB Summer Research Symposium",
    ],
    logo: "/experience/ucsc.jpg",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sezavala/Pangenome-Annotation-Toolkit",
      },
    ],
  },
  {
    title: "Undergraduate Researcher",
    institution: "California State University, Monterey Bay",
    startDate: "February 2026",
    endDate: "May 2026",
    researchAreas: ["NLP", "Model evaluation", "RAG"],
    bulletPoints: [
      "Built an NLP pipeline that turns noisy course-evaluation comments into sentiment labels, themes and summaries",
      "Found Llama 3 best for topic labeling (55.6% micro-F1 vs. 35.8% for RoBERTa) by benchmarking 4 models against human labels",
      "Matched human sentiment scores within 1 point on 91.8% of 195 items by prompting Llama 3 with scoring rubrics",
    ],
    logo: "/experience/csumb.jpg",
    links: [
      { label: "GitHub", href: "https://github.com/sezavala/NLP_Course-Evals" },
    ],
  },
];
