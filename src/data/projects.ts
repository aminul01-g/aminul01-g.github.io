import type { Project } from './projects.d';

export const projects: Project[] = [
  {
    title: 'RAG Chatbot',
    description:
      'A high-performance RAG chatbot built with LangGraph, Groq, and Pinecone. Features an intelligent router that proactively switches between document retrieval and Tavily web search, providing comprehensive answers via a modern Streamlit interface. Includes execution tracing and is Docker-ready for easy deployment.',
    contribution:
      'LangGraph router choosing between Pinecone document retrieval and Tavily web search; FastAPI backend, Streamlit UI and execution tracing.',
    tags: ['Ai', 'Llm', 'Rag', 'Agentic Workflow'],
    technologies: ['Python', 'LangGraph', 'Pinecone', 'Groq', 'Streamlit', 'Docker'],
    github: 'https://github.com/aminul01-g/groq-langgraph-rag',
    slug: 'groq-langgraph-rag',
    thumbnail: '\ud83e\udd16',
    demoUrl: undefined,
    featured: true,
    date: '2025-12-25',
    role: 'AI Engineer',
    caseStudy: {
      problem:
        'Enterprise users struggle to find specific information within large internal document repositories, and traditional keyword search often fails to capture semantic meaning or context.',
      solution:
        'Architected a RAG pipeline using LangGraph for orchestration and Pinecone for vector storage. Implemented a hybrid search router that dynamically delegates between document retrieval and Tavily web search based on query complexity.',
      impact:
        'Compared retrieval quality against a keyword-based baseline and added multi-turn conversations with context spread across domains.',
    },
  },
  {
    title: 'Krishi Bondhu',
    description:
      'KrishiBondhu \u2013 AI-Powered Farmer Assistant built during BUBT Tech Fusion Fest 2025 Hackathon, organized by BASIS Student Forum BUBT. Complete project source code included.',
    contribution:
      'Bengali CrewAI chat alongside deterministic feature endpoints for crop disease, irrigation, prices and yield; React/Vite PWA and FastAPI backend.',
    tags: ['Web App', 'Agriculture', 'React', 'Ai'],
    technologies: ['React', 'Node.js', 'Express', 'TailwindCSS', 'MongoDB', 'Framer Motion'],
    github: 'https://github.com/aminul01-g/krishi-bondhu',
    slug: 'krishi-bondhu',
    thumbnail: '\ud83c\udf3e',
    demoUrl: 'https://huggingface.co/spaces/aminul01-hg/KrishiBondhu',
    featured: true,
    date: '2025-11-17',
    role: 'Full Stack Developer',
    caseStudy: {
      problem:
        'Farmers lack access to real-time, localized agricultural advice, leading to suboptimal crop yield and poor disease management in crops.',
      solution:
        'Developed an AI-powered farmer assistant web app integrating LLMs for contextual advice, disease detection models, and a responsive React frontend.',
      impact:
        'Won recognition at BUBT Tech Fusion Fest 2025. Empowered early testers with instant actionable farming advice and high-accuracy disease diagnostics from crop images.',
    },
  },
  {
    title: 'University Management System',
    description:
      'This is a group project  for Advance programming (CSE341) course on University Management System (UMS) \u2014 a console-based Java application that efficiently manages students, teachers, and courses.',
    tags: ['Software Engineering', 'Java', 'Sql'],
    technologies: ['Java', 'Swing', 'MySQL', 'JDBC'],
    github: 'https://github.com/aminul01-g/University-Management-System',
    slug: 'university-management-system',
    thumbnail: '\ud83c\udf93',
    demoUrl: undefined,
    featured: false,
    date: '2025-11-08',
    role: 'Backend Developer',
    caseStudy: {
      problem:
        'Manual university administration processes were time-consuming and prone to errors, making it difficult to track students, courses, and grades efficiently.',
      solution:
        'Built a robust console-based Java application with a structured MySQL database using JDBC, supporting CRUD operations for students, teachers, and courses.',
      impact:
        'Streamlined university record management by removing data duplication and simplifying queries.',
    },
  },
  {
    title: 'Multi-Tool Medical AI',
    description:
      'A multi-tool AI agent built with LangChain and OpenAI that answers data-specific queries from medical datasets (Heart Disease, Cancer, Diabetes) and retrieves general medical knowledge via web search.',
    tags: ['Ai', 'Agents', 'Langchain'],
    technologies: ['Python', 'LangChain', 'OpenAI', 'Pandas'],
    github: undefined,
    slug: 'multi-tool-medical-ai',
    thumbnail: '\ud83e\ude7a',
    demoUrl: undefined,
    featured: false,
    date: '2025-09-21',
    role: 'AI Engineer',
  },
  {
    title: 'Stress Level Detection',
    description:
      'The Stress Level Detection System is a machine learning-powered web application that helps users monitor and analyze their stress levels.',
    tags: ['Ml', 'Healthcare', 'Analytics'],
    technologies: ['Jupyter Notebook'],
    github: 'https://github.com/aminul01-g/Stress-Level-Detection-System',
    slug: 'stress-level-detection-system',
    thumbnail: '/images/projects/stress-detection-home.webp',
    demoUrl: undefined,
    featured: false,
    date: '2025-09-10',
    role: 'Data Scientist',
  },
  {
    title: 'LinkedIn Post Generator',
    description:
      'simple, easy-to-understand AI-powered LinkedIn post generator that helps create professional posts from your ideas',
    tags: ['Ai', 'Nlp', 'Genai'],
    technologies: ['Python'],
    github: 'https://github.com/aminul01-g/LinkedinPostGenerator',
    slug: 'linkedinpostgenerator',
    thumbnail: '\u270d\ufe0f',
    demoUrl: undefined,
    featured: false,
    date: '2025-09-09',
    role: 'Developer',
  },
  {
    title: 'QA Transformers Finetune',
    description:
      'Fine-tuning a pre-trained BERT model on the SQuAD v1.1 dataset for Question Answering tasks using Hugging Face Transformers. Includes dataset preprocessing, model training, evaluation, and testing on custom questions.',
    tags: ['Nlp', 'Transformers', 'Qa'],
    technologies: ['Jupyter Notebook'],
    github: 'https://github.com/aminul01-g/qa-transformers-finetune',
    slug: 'qa-transformers-finetune',
    thumbnail: '\ud83d\udd27',
    demoUrl: undefined,
    featured: false,
    date: '2025-09-01',
    role: 'ML Engineer',
  },
  {
    title: 'IMDB Sentiment Analysis',
    description:
      'NLP, Sentiment-Analysis, IMDB, Machine-Learning, Deep-Learning, BERT, Word2Vec, TF-IDF, Python',
    tags: ['Nlp', 'Sentiment', 'Deep Learning'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/IMDB-Sentiment-Analysis',
    slug: 'imdb-sentiment-analysis',
    thumbnail: '\ud83c\udfac',
    demoUrl: undefined,
    featured: false,
    date: '2025-08-27',
    role: 'ML Engineer',
  },
  {
    title: 'Next Word Prediction',
    description:
      'Implements a word-level LSTM model in PyTorch for next word prediction using NLP techniques. Includes data preprocessing, custom dataset creation, model training, and inference on real-world text.',
    tags: ['Nlp', 'Lstm', 'Prediction'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/Next_Word_Prediction-LSTM',
    slug: 'next_word_prediction-lstm',
    thumbnail: '\ud83d\udcdd',
    demoUrl: undefined,
    featured: false,
    date: '2025-08-08',
    role: 'ML Engineer',
  },
  {
    title: 'People Flow Tracker',
    description:
      'An AI-powered people flow tracking system using YOLOv8 and ByteTrack to count entries/exits and visualize motion intensity via real-time heatmaps. Includes full Python/Colab pipeline, annotated video output, and final heatmap generation for video surveillance and smart analytics applications.',
    tags: ['Computer Vision', 'Yolo', 'Tracking'],
    technologies: ['Jupyter Notebook'],
    github: 'https://github.com/aminul01-g/people-flow-tracker-yolov8',
    slug: 'people-flow-tracker-yolov8',
    thumbnail: '/images/projects/people-flow-heatmap.webp',
    demoUrl: undefined,
    featured: false,
    date: '2025-08-05',
    role: 'CV Engineer',
  },
  {
    title: 'QA Prediction RNN',
    description:
      'This project implements a simple Recurrent Neural Network (RNN) based question answering model using PyTorch. The model is trained on a small dataset of unique question-answer pairs to demonstrate the basic principles of building a sequence-to-sequence model for this task.',
    tags: ['Nlp', 'Rnn', 'Qa'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/Question_Answer_prediction-RNN',
    slug: 'question_answer_prediction-rnn',
    thumbnail: '\u2753',
    demoUrl: undefined,
    featured: false,
    date: '2025-08-03',
    role: 'ML Engineer',
  },
  {
    title: 'Fashion Mnist Nn Vs Cnn',
    description:
      'A comparative study of Neural Networks and Convolutional Neural Networks on the Fashion MNIST dataset using PyTorch.',
    tags: ['Jupyter Notebook'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/fashion-mnist-nn-vs-cnn',
    slug: 'fashion-mnist-nn-vs-cnn',
    thumbnail: '\ud83d\udcbb',
    demoUrl: undefined,
    featured: false,
    date: '2025-07-26',
    role: 'Developer',
  },
  {
    title: 'Digit Classifier',
    description:
      'This repository contains code for classifying with high accuracy  handwritten digits from the MNIST dataset using a simple feedforward neural network implemented in PyTorch.',
    tags: ['Computer Vision', 'Classification', 'Neural Networks'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/Digit_Classification-acc-98.43',
    slug: 'digit_classification-acc-98.43',
    thumbnail: '\ud83d\udd22',
    demoUrl: undefined,
    featured: false,
    date: '2025-07-17',
    role: 'ML Engineer',
  },
  {
    title: 'Clothing Classifier',
    description:
      'A deep learning model (ANN) trained on the Fashion MNIST dataset using PyTorch. This project demonstrates how to train, save, and deploy a neural network to classify clothing items like shirts, sneakers, trousers, and more.',
    tags: ['Computer Vision', 'Fashion', 'Cnn'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/07_DeepLearning/clothing-classifier',
    slug: 'clothing-classifier',
    thumbnail: '\ud83d\udc55',
    demoUrl: undefined,
    featured: false,
    date: '2025-07-17',
    role: 'ML Engineer',
  },
  {
    title: 'Clustering Iris Dataset',
    description:
      "Unsupervised Clustering on Iris Dataset using K-Means, Hierarchical, and DBSCAN with EDA & Evaluation This project applies three unsupervised clustering algorithms to the Iris dataset and visualizes the results using PCA, dendrograms, and DBSCAN's density estimation. Evaluation includes confusion matrix and Adjusted Rand Index.",
    tags: ['Jupyter Notebook'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/06_MachineLearning/Clustering_Iris_Dataset',
    slug: 'clustering_iris_dataset',
    thumbnail: '\ud83d\udcbb',
    demoUrl: undefined,
    featured: false,
    date: '2025-07-14',
    role: 'Developer',
  },
  {
    title: 'Personality Detection',
    description:
      'I built a predictive model to classify people as Extroverts or Introverts based on behavioral features like energy level, emotional stability, and openness.  \ud83d\udcda Used a psychological dataset and trained models like Logistic Regression, Decision Tree, and Naive Bayes.',
    tags: ['Ml', 'Nlp', 'Classification'],
    technologies: ['Jupyter Notebook'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/06_MachineLearning/Personality_Detection-Extrovert_vs_Introvert',
    slug: 'personality_detection-extrovert_vs_introvert',
    thumbnail: '\ud83c\udfad',
    demoUrl: undefined,
    featured: false,
    date: '2025-07-10',
    role: 'ML Researcher',
  },
  {
    title: 'Diabetes Detection AI',
    description:
      'This project uses machine learning algorithms to predict whether a person is diabetic based on medical diagnostic measurements. It is built using Python and trained on the Pima Indians Diabetes Dataset from the UCI Machine Learning Repository.',
    tags: ['Healthcare', 'Ml', 'Python'],
    technologies: ['Python', 'scikit-learn', 'Flask', 'Docker'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/06_MachineLearning/Diabetes-Detection-System',
    slug: 'diabetes-detection-system',
    thumbnail: '\ud83c\udfe5',
    demoUrl: undefined,
    featured: false,
    date: '2025-07-05',
    role: 'ML Engineer',
  },
  {
    title: 'AI Study Assistant API',
    description:
      'A desktop AI Study Assistant built with Python/Tkinter and powered by Google Gemini to help students manage tasks, track study time, and generate quizzes.',
    tags: ['Ai', 'Education', 'Api'],
    technologies: ['Python'],
    github: 'https://github.com/aminul01-g/ai_study_assistent_with-API-',
    slug: 'ai_study_assistent_with-api-',
    thumbnail: '\ud83d\udcd6',
    demoUrl: undefined,
    featured: false,
    date: '2025-06-14',
    role: 'Full Stack Developer',
  },
  {
    title: 'Ames Housing Prediction',
    description:
      'This project demonstrates a full machine learning pipeline for predicting house prices using a simulated version of the Ames Housing dataset.',
    tags: ['Data Science', 'Regression', 'Python'],
    technologies: ['Python', 'pandas', 'numpy', 'scikit-learn', 'Matplotlib'],
    github:
      'https://github.com/aminul01-g/my-learning-hub/tree/main/06_MachineLearning/Predictive-Modeling-of-Ames-Housing-Data',
    slug: 'predictive-modeling-of-ames-housing-data',
    thumbnail: '\ud83c\udfe0',
    demoUrl: undefined,
    featured: false,
    date: '2025-06-14',
    role: 'Data Scientist',
  },
  {
    title: 'Cpp',
    description:
      'A comprehensive collection of my personal C++ and C code. This repository serves as a practical guide and learning resource, covering everything from fundamental algorithms and data structures to advanced programming patterns and competitive problem-solving.',
    tags: ['C++'],
    technologies: ['C++'],
    github: 'https://github.com/aminul01-g/CPP',
    slug: 'cpp',
    thumbnail: '\ud83d\udcbb',
    demoUrl: undefined,
    featured: false,
    date: '2025-05-17',
    role: 'Developer',
  },
  {
    title: 'My Learning Hub',
    description:
      '\ud83d\udcd8 A curated collection of notes, code, and resources documenting my AI/ML learning journey \u2014 covering Python, data science, machine learning, deep learning, gen-ai, agentic-ai, deployment, and beyond.',
    tags: ['Python'],
    technologies: ['Python'],
    github: 'https://github.com/aminul01-g/my-learning-hub',
    slug: 'my-learning-hub',
    thumbnail: '\ud83d\udcbb',
    demoUrl: undefined,
    featured: false,
    date: '2025-05-15',
    role: 'Developer',
  },
  {
    title: 'IntelliReview',
    description: 'Code review is slow and inconsistent when it relies only on static rules.',
    contribution:
      'AST scanning for CWE patterns, complexity and duplication combined with Groq and Gemini fix agents; FastAPI backend, React SPA, JWT/API-key auth and YAML rules.',
    results: 'Repository documents a 46-test pytest suite, currently passing.',
    tags: ['Code Review', 'DevTools', 'LLM'],
    technologies: ['Python', 'TypeScript', 'FastAPI', 'React'],
    github: 'https://github.com/aminul01-g/IntelliReview',
    slug: 'intellireview',
    thumbnail: undefined,
    demoUrl: 'https://huggingface.co/spaces/aminul01-hg/IntelliReview',
    featured: true,
    updatedAt: '2026-11-30',
  },
  {
    title: 'SPECTOR Showcase',
    description:
      'Agentic systems need tool composition without unchecked model output reaching execution.',
    contribution:
      'Policy-governed capability composition with structural plan validation; Python v0.2.0 with REST API, TUI and web UI.',
    tags: ['Agentic AI', 'Policy', 'Python'],
    technologies: ['Python', 'FastAPI', 'LLM'],
    github: 'https://github.com/aminul01-g/spector-showcase',
    slug: 'spector-showcase',
    thumbnail: undefined,
    demoUrl: undefined,
    featured: true,
    updatedAt: '2026-11-26',
  },
  {
    title: 'Smart Air Guardian',
    description:
      'Air-quality hardware usually reports raw sensor values rather than an interpretable index.',
    contribution:
      'EPA AQI from PM2.5, CO, temperature and humidity; three scikit-learn models embedded as C++ edge inference with a Firebase-backed PWA dashboard.',
    tags: ['IoT', 'Edge ML', 'PWA'],
    technologies: ['C++', 'Python', 'Firebase', 'React'],
    github: 'https://github.com/aminul01-g/Smart_Air_Guardian',
    slug: 'smart-air-guardian',
    thumbnail: undefined,
    demoUrl: undefined,
    featured: true,
    updatedAt: '2026-11-26',
  },
  {
    title: 'Voice-Controlled Robot',
    description:
      'Hands-free control of a physical robot needs speech recognition and a safe command bridge.',
    tags: ['Robotics', 'IoT', 'Speech'],
    technologies: ['Python', 'Arduino', 'Flask', 'Groq'],
    github: 'https://github.com/aminul01-g/IOT_Robot',
    slug: 'voice-controlled-robot',
    thumbnail: undefined,
    demoUrl: undefined,
    featured: false,
    updatedAt: '2026-11-26',
  },
  {
    title: 'Liver Cirrhosis Classification',
    description: 'Small medical datasets invite optimistic results when leakage is not checked.',
    tags: ['Machine Learning', 'Healthcare', 'Evaluation'],
    technologies: ['Python', 'scikit-learn', 'Jupyter'],
    github: 'https://github.com/aminul01-g/liver-cirrhosis-ml-classification',
    slug: 'liver-cirrhosis-ml-classification',
    thumbnail: undefined,
    demoUrl: undefined,
    featured: false,
    updatedAt: '2026-11-26',
  },
];
