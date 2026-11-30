import { TimelineItem } from '../components/InteractiveTimeline';
import React from 'react';

const glyph = (path: string): React.ReactNode =>
  React.createElement(
    'svg',
    {
      className: 'h-6 w-6',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '2',
      viewBox: '0 0 24 24',
      'aria-hidden': true,
    },
    React.createElement('path', { strokeLinecap: 'round', strokeLinejoin: 'round', d: path })
  );

const code = glyph(
  'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
);
const briefcase = glyph('M3 7h18v13H3zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2');
const book = glyph('M12 4L2 8l10 4 10-4-10-4zM4 11v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5');
const award = glyph('M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.1l5.8-.8L12 3z');
const trophy = glyph(
  'M8 21h8m-4-4v4M7 4h10v5a5 5 0 01-10 0V4zM7 6H4v2a4 4 0 004 4m9-6h3v2a4 4 0 01-4 4'
);

/** Factual roles, education and recognition. No unverified performance claims. */
export const timelineData: TimelineItem[] = [
  {
    id: '1',
    title: 'Independent AI Developer & Researcher',
    subtitle: 'Remote · 01/2024 – Present',
    description:
      'Built and published RAG, computer-vision and NLP systems with FastAPI and Streamlit interfaces, Docker setup and public documentation.',
    date: '2024 – Present',
    type: 'experience',
    icon: code,
    tags: ['LangGraph', 'Pinecone', 'YOLOv8', 'FastAPI', 'Docker'],
  },
  {
    id: '2',
    title: 'Computer Data Analyst Operator',
    subtitle: 'Intelligent Image Management Ltd (IIML) · Dhaka · 06/2024 – 05/2025',
    description:
      'Prepared image datasets and performed statistical analysis for an image-management product; worked with Python and SQL-based data workflows.',
    date: '2024 – 2025',
    type: 'experience',
    icon: briefcase,
    tags: ['Python', 'Pandas', 'SQL', 'Data cleaning'],
  },
  {
    id: '3',
    title: 'BSc Engineering in Computer Science (AI major)',
    subtitle: 'Bangladesh University of Business and Technology · Dhaka',
    description:
      'Coursework in machine learning, deep learning, computer vision, NLP, data structures and database systems; expected completion 2027.',
    date: '2023 – 2027',
    type: 'education',
    icon: book,
    tags: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP'],
  },
  {
    id: '4',
    title: 'Verified certifications',
    subtitle: 'Ostad · IBM · DeepLearning.AI · BUBT',
    description:
      'Five public credentials in AI engineering, machine learning, deep learning, SQL and data analytics. Verification links are on the About page.',
    date: '2025',
    type: 'achievement',
    icon: award,
    tags: ['AI Bootcamp', 'Machine Learning', 'Deep Learning', 'SQL'],
  },
  {
    id: '5',
    title: 'ICPC honorable mention',
    subtitle: 'Asia Dhaka Regional 2023 & 2025 · BIUCPC 2025',
    description:
      'Honorable mention in the ICPC Asia Dhaka Regional in 2023 and 2025, and in the BUBT inter-university programming contest in 2025.',
    date: '2023 – 2025',
    type: 'achievement',
    icon: trophy,
    tags: ['Algorithms', 'Competitive Programming', 'Teamwork'],
  },
  {
    id: '6',
    title: 'Hackathon build — KrishiBondhu',
    subtitle: 'BUBT Tech Fusion Fest 2025',
    description:
      'Built a Bengali farmer-assistant PWA with a FastAPI backend; the source and a running demo are public.',
    date: '2025',
    type: 'achievement',
    icon: award,
    tags: ['React', 'FastAPI', 'CrewAI', 'Computer Vision'],
  },
];
