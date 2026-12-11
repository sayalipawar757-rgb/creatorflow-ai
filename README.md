CREATORFLOW AI
AI-POWERED CONTENT PLANNING ASSISTANT

Developed By: Sayali Pawar

Project Domain: Artificial Intelligence | Full Stack Development | DevOps

Technology Stack: React.js | FastAPI | Google Gemini AI | Docker | Jenkins | AWS

1. PROJECT OVERVIEW

CreatorFlow AI is an AI-powered content planning assistant designed to help digital content creators generate creative and engaging content ideas.

The application integrates Google Gemini AI with a React.js frontend and FastAPI backend to provide intelligent content suggestions based on user requirements.

Key Features:

AI Content Generation: Generates creative content ideas using Gemini AI.
Platform Selection: Supports platform-specific content planning.
Target Audience: Generates audience-oriented suggestions.
Automated Processing: Uses FastAPI for backend communication.
2. TECHNOLOGY STACK
Technology	Implementation	Purpose
React.js	Frontend	Interactive User Interface
Python	Backend	Application Logic
FastAPI	REST API	Backend Communication
Gemini AI	AI Integration	Content Generation
GitHub	Version Control	Source Code Management
Docker	Containerization	Application Packaging
Jenkins	CI/CD	Build Automation
AWS EC2	Cloud Computing	Application Hosting
3. SYSTEM ARCHITECTURE

Application Workflow:

USER
↓
REACT FRONTEND
↓
FASTAPI BACKEND
↓
GOOGLE GEMINI AI
↓
AI-GENERATED CONTENT IDEAS
↓
REACT FRONTEND

Important: React handles user interactions, FastAPI processes requests, and Gemini AI generates intelligent content suggestions.

4. ARTIFICIAL INTELLIGENCE INTEGRATION

Google Gemini AI is integrated into CreatorFlow AI to generate content ideas based on user-provided information.

Input Parameters:

Topic: Artificial Intelligence
Platform: Instagram
Target Audience: College Students
Number of Ideas: 5

Processing Flow:

User Input → FastAPI → Gemini AI → Generated Response

Key Achievement: Successful integration of Gemini AI with the FastAPI backend for content idea generation.

# 🚀 CreatorFlow AI

### AI-Powered Content Planning Assistant

**Developed by:** Sayali Pawar

CreatorFlow AI is an AI-powered content planning assistant that helps digital content creators generate creative and engaging content ideas using Google Gemini AI.

The application takes user requirements such as topic, social media platform, target audience, and number of ideas to generate personalized content suggestions.

---

## 📌 Project Overview

CreatorFlow AI integrates Artificial Intelligence, Full Stack Development, and DevOps technologies to provide an intelligent content generation platform.

The application uses React.js for the frontend, Python FastAPI for backend services, and Google Gemini AI for content generation.

Docker is used for containerization, Jenkins for CI/CD automation, and AWS EC2 for the target cloud deployment environment.

---

## ✨ Key Features

- **AI Content Generation:** Generates creative content ideas using Google Gemini AI.
- **Platform Selection:** Supports platform-specific content planning.
- **Target Audience:** Generates audience-oriented suggestions.
- **Custom Idea Generation:** Allows users to specify the number of ideas.
- **REST API Integration:** Connects frontend and backend using FastAPI.
- **Docker Containerization:** Packages frontend and backend independently.
- **CI/CD Automation:** Uses Jenkins for automated build and integration.
- **Cloud Deployment:** Designed for hosting on AWS EC2.

---

## 🛠️ Technology Stack

| Technology       | Purpose               |
| ---------------- | --------------------- |
| React.js         | Frontend Development  |
| Python           | Backend Programming   |
| FastAPI          | REST API Development  |
| Google Gemini AI | AI Content Generation |
| Git & GitHub     | Version Control       |
| Docker           | Containerization      |
| Docker Compose   | Container Management  |
| Jenkins          | CI/CD Automation      |
| AWS EC2          | Cloud Infrastructure  |

---

## 🏗️ System Architecture

The application follows a client-server architecture.

```text
              USER
                |
                v
          REACT FRONTEND
                |
                v
          FASTAPI BACKEND
                |
                v
          GOOGLE GEMINI AI
                |
                v
        GENERATED CONTENT
                |
                v
          REACT FRONTEND
```

**Workflow:**

1. User enters content requirements.
2. React sends the request to FastAPI.
3. FastAPI processes the request.
4. Gemini AI generates content ideas.
5. FastAPI returns the generated response.
6. React displays the results.

---

## 🤖 AI Integration

CreatorFlow AI integrates Google Gemini AI to generate intelligent content suggestions.

### Example Input

| Parameter       | Example                 |
| --------------- | ----------------------- |
| Topic           | Artificial Intelligence |
| Platform        | Instagram               |
| Target Audience | College Students        |
| Number of Ideas | 5                       |

### AI Processing Workflow

```text
USER INPUT
    |
    v
FASTAPI BACKEND
    |
    v
PROMPT GENERATION
    |
    v
GOOGLE GEMINI API
    |
    v
AI-GENERATED IDEAS
    |
    v
FRONTEND DISPLAY
```

---

## 🐳 Docker Containerization

Docker is used to package the frontend and backend applications into independent containers.

### Components

- Frontend Dockerfile
- Backend Dockerfile
- Docker Compose Configuration

### Container Architecture

```text
       DOCKER ENVIRONMENT
               |
        +------+------+
        |             |
        v             v
    FRONTEND       BACKEND
    CONTAINER      CONTAINER
    (React.js)     (FastAPI)
```

### Verify Running Containers

```bash
sudo docker ps
```

---

## ⚙️ Jenkins CI/CD Pipeline

Jenkins automates the application's build and integration workflow.

### Pipeline Workflow

```text
       GITHUB REPOSITORY
               |
               v
            JENKINS
               |
               v
        SOURCE CHECKOUT
               |
               v
          BACKEND CHECK
               |
               v
         FRONTEND BUILD
               |
               v
           DOCKER BUILD
               |
               v
         PIPELINE SUCCESS
```

### Implemented Components

- Jenkins Installation
- GitHub Integration
- Jenkinsfile Configuration
- Docker Permission Configuration
- Pipeline Execution

---

## ☁️ AWS Cloud Deployment

Amazon Web Services (AWS) provides the target cloud infrastructure for hosting CreatorFlow AI.

### Deployment Architecture

```text
             INTERNET
                 |
                 v
          AWS EC2 INSTANCE
                 |
                 v
           DOCKER ENGINE
                 |
           +-----+-----+
           |           |
           v           v
        FRONTEND    BACKEND
        CONTAINER   CONTAINER
           |           |
           +-----+-----+
                 |
                 v
          CREATORFLOW AI
```

**Deployment Components:**

- AWS EC2 Instance
- Linux Server
- Docker Environment
- Application Containers
- Jenkins Automated Deployment (where configured)

---

## 💻 Installation and Setup

### Prerequisites

Install the following tools:

- Node.js and npm
- Python 3
- Git
- Docker
- Docker Compose
- Google Gemini API Key

### Step 1: Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd CreatorFlow-AI
```

### Step 2: Backend Setup

```bash
cd backend
```

Create a virtual environment:

```bash
python3 -m venv venv
```

Activate it:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your Gemini API key using an environment variable.

Example:

```bash
export GEMINI_API_KEY="your_api_key"
```

Start the FastAPI server using the actual application entry point:

```bash
uvicorn main:app --reload
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

### Step 4: Docker Execution

From the project root directory:

```bash
sudo docker compose up --build
```

Check running containers:

```bash
sudo docker ps
```

*Note: Update commands and configuration according to the actual project files.*

---

## 🔐 Security Considerations

- Keep API keys confidential.
- Never upload `.env` files containing secrets to GitHub.
- Use environment variables for sensitive configurations.
- Configure appropriate Docker permissions.
- Restrict AWS EC2 security group access.
- Use HTTPS for secure application communication.

---

## 🚀 Future Enhancements

- User authentication and authorization.
- Content calendar management.
- Save and organize generated ideas.
- Multi-language content generation.
- AI-generated captions and hashtags.
- Social media integration.
- Advanced analytics dashboard.
- Automated AWS deployment.

---

## 🎯 Project Highlights

| Component            | Implementation   |
| -------------------- | ---------------- |
| Frontend             | React.js         |
| Backend              | FastAPI          |
| AI Integration       | Google Gemini AI |
| Version Control      | GitHub           |
| Containerization     | Docker           |
| CI/CD                | Jenkins          |
| Cloud Infrastructure | AWS EC2          |

---

##
5. DOCKER CONTAINERIZATION

Docker is used to package the frontend and backend applications into independent containers.

Implemented Components:

Frontend Dockerfile
Backend Dockerfile
Docker Compose Configuration

Container Architecture:

DOCKER ENVIRONMENT

Frontend Container
Backend Container

Verification Command:

sudo docker ps

Key Achievement: Frontend and backend Docker containers successfully executed in the local environment.

6. JENKINS CI/CD PIPELINE

Jenkins automates the application's build and integration workflow.

Implemented Components:

Jenkins Installation
GitHub Integration
Jenkinsfile Configuration
Docker Permission Configuration
Pipeline Execution

CI/CD Workflow:

GITHUB
↓
JENKINS
↓
SOURCE CODE CHECKOUT
↓
BACKEND CHECK
↓
FRONTEND BUILD
↓
DOCKER BUILD
↓
PIPELINE SUCCESS

Key Achievement: JENKINS CI/CD PIPELINE EXECUTED SUCCESSFULLY.

7. AWS CLOUD DEPLOYMENT

Amazon Web Services (AWS) provides the cloud infrastructure for hosting CreatorFlow AI.

Deployment Components:

AWS EC2 Instance
Linux Server
Docker Environment
Application Containers
Jenkins Automated Deployment

Cloud Deployment Architecture:

INTERNET
↓
AWS EC2 INSTANCE
↓
DOCKER ENVIRONMENT
↓
FRONTEND + BACKEND CONTAINERS
↓
CREATORFLOW AI APPLICATION

Key Objective: Deploy the containerized application on AWS EC2 and make it accessible through a secure cloud environment.

8. FINAL PROJECT HIGHLIGHTS
Component	Key Achievement
Frontend	React Application
Backend	FastAPI REST APIs
Artificial Intelligence	Gemini AI Integration
Version Control	GitHub Integration
Containerization	Docker
Automation	Jenkins CI/CD
Cloud Computing	AWS EC2 Deployment
9. CONCLUSION

CreatorFlow AI demonstrates the practical integration of Artificial Intelligence, Full Stack Development, Docker Containerization, CI/CD Automation and Cloud Computing.

The project combines modern technologies to create an intelligent content planning solution and demonstrates the complete software development and deployment workflow.

PROJECT DEVELOPED BY: SAYALI PAWAR
