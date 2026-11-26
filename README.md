# Intelligent NLP-Based Resume Screening System

An NLP-powered resume screening application that analyzes candidate resumes against a job description, identifies matching and missing skills, calculates compatibility scores, and ranks candidates.

The project combines a Python-based NLP backend with a React frontend to simplify the initial resume screening process.

## Features

- Upload a job description and multiple candidate resumes.
- Extract text from PDF and DOCX documents.
- Perform text preprocessing using spaCy.
- Generate TF-IDF representations of documents.
- Calculate cosine similarity between resumes and job descriptions.
- Extract skills using Named Entity Recognition (NER) and phrase matching.
- Normalize extracted skills using a predefined synonym dictionary.
- Identify matched and missing skills.
- Calculate weighted skill matching scores.
- Generate final candidate compatibility scores.
- Rank candidates from highest to lowest score.
- Assign match categories to candidates.
- Display screening results through an interactive React interface.

## Technology Stack

**Backend**
- Python
- Flask
- Flask-Cors
- spaCy
- scikit-learn
- pdfplumber
- python-docx

**Frontend**
- React 19
- JavaScript
- Vite 7
- Lucide React
- CSS
- Tailwind CSS dependency

**NLP Techniques**
- Text preprocessing and lemmatization
- TF-IDF vectorization
- Cosine similarity
- Named Entity Recognition
- Phrase-based skill extraction
- Canonical skill mapping
- Weighted scoring

## How It Works

The system follows a sequence of processing steps:

1. **Document Upload:** The user uploads a job description and multiple candidate resumes.
2. **Text Extraction:** The backend extracts text from the uploaded documents.
3. **Text Preprocessing:** Text is cleaned using lowercase conversion, stop-word removal, punctuation removal, and lemmatization.
4. **TF-IDF Vectorization:** The processed documents are converted into numerical representations using TF-IDF.
5. **Similarity Calculation:** Cosine similarity measures the textual similarity between the job description and each resume.
6. **Skill Extraction:** spaCy NER and phrase-based matching identify relevant skills.
7. **Skill Matching:** Extracted skills are mapped to canonical names and compared to identify matched and missing skills.
8. **Score Calculation:** Semantic similarity and weighted skill scores are combined to calculate the final score.
9. **Candidate Ranking:** Candidates are sorted in descending order of their final scores.
10. **Result Display:** The React frontend displays candidate rankings, scores, and skill matching information.

## Scoring System

The application combines semantic similarity and weighted skill matching to calculate an overall candidate score.

Candidates are classified into three categories:

| Final Score | Decision |
|---|---|
| 75 and above | STRONG MATCH |
| 50 to below 75 | PARTIAL MATCH |
| Below 50 | WEAK MATCH |

## Project Structure

```text
resume-screening-system/
│
├── backend/
│   ├── core/
│   ├── data/
│   ├── JDs/
│   ├── nlp/
│   ├── Resumes/
│   ├── utils/
│   ├── app.py
│   ├── main.py
│   ├── requirements.txt
│   └── resume_ranking.csv
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
├── README.md
├── FRONTEND_API_GUIDE.md
└── overview.txt
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Python
- Node.js and npm
- Git (for cloning the repository)

### 1. Clone the Repository

```bash
git clone https://github.com/Ashwinvenu287/resume-screening-system.git
cd resume-screening-system
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the environment in Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Download the spaCy English language model:

```bash
python -m spacy download en_core_web_sm
```

Start the Flask backend:

```bash
python app.py
```

The backend API will run at:

```text
http://localhost:5000
```

You can check whether the backend is running by visiting:

```text
http://localhost:5000/health
```

### 3. Set Up the Frontend

Open a second terminal and navigate to the frontend directory from the project root:

```bash
cd frontend
```

Install the frontend dependencies:

```bash
npm ci
```

Start the Vite development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

Keep both the Flask backend and React development server running while using the application.

## API Endpoints

The Flask backend provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks backend availability |
| POST | `/api/rank` | Uploads and ranks multiple resumes |
| POST | `/api/score-single` | Scores an individual resume |

The frontend communicates with the backend using HTTP requests and JSON responses.

For detailed request formats, response structures, and integration examples, refer to [FRONTEND_API_GUIDE.md](FRONTEND_API_GUIDE.md).

## Sample Output

The project includes a sample CSV file containing resume ranking results.

Example:

| Rank | Candidate | Final Score | Decision |
|---|---|---:|---|
| 1 | Resume 3 | 65.57% | PARTIAL MATCH |
| 2 | Resume 1 | 64.99% | PARTIAL MATCH |
| 3 | Resume 2 | 15.05% | WEAK MATCH |

These are example results included with the project, not results from a newly executed test.

## Limitations

- Skill extraction depends on predefined skill phrases, synonyms, and spaCy entity recognition.
- The quality of extracted text can affect scoring results.
- The system uses TF-IDF and cosine similarity rather than a transformer-based semantic embedding model.
- The scoring weights and decision thresholds are predefined.
- The system is intended as an initial screening and decision-support tool, not a replacement for human recruitment decisions.
- The backend document parser supports PDF and DOCX files. TXT uploads currently shown in the frontend interface are not supported by the backend parser.

## Documentation

- [Frontend API Integration Guide](FRONTEND_API_GUIDE.md) – Explains communication between React and Flask.
- [Project Overview](overview.txt) – Provides a summary of the architecture, technologies, and NLP pipeline.

## Project Status

This project was developed as an academic mini project.

The repository contains the existing frontend and backend implementation, sample data, and setup documentation. End-to-end execution and testing should be verified in the local environment before treating the application as fully tested.

---

**Project:** Intelligent NLP-Based Resume Screening System

**Backend:** Python, Flask, spaCy, scikit-learn

**Frontend:** React, JavaScript, Vite
