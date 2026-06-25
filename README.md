# 📄 Resume Analyzer

A full-stack Resume Analyzer built using the **MERN Stack** that helps job seekers evaluate their resumes against specific job roles. 
The application extracts technical skills from uploaded resumes, compares them with required skills, and provides a compatibility score along with personalized 
suggestions for improvement.

---

## 🚀 Features

- Upload resumes in PDF format
- Extract technical skills from resumes
- Analyze resumes for different job roles
- Resume match score generation
- Personalized improvement suggestions
- Fast and responsive user interface
- Secure backend APIs

---

##  Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Other Tools
- PDF Parser
- Git & GitHub
- VS Code

---

## Project Structure

```
Resume-Analyzer/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/yash-srivastava27/Resume-Analyser.git
```

### Move into the project

```bash
cd Resume-Analyser
```

### Install frontend dependencies

```bash
cd client
npm install
```

### Install backend dependencies

```bash
cd ../server
npm install
```

---

##  Running the Project

### Start Backend

```bash
npm start
```

or

```bash
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

---

## How It Works

1. User uploads a resume.
2. Resume text is extracted from the PDF.
3. User selects a target job role.
4. The application identifies technical skills present in the resume.
5. Extracted skills are compared against required job-role skills.
6. A resume score is generated.
7. Suggestions are provided to improve the resume.

---

## 📸 Screenshots

### Home Page

_Add a screenshot here_

### Resume Upload

_Add a screenshot here_

### Analysis Result

_Add a screenshot here_

---

##  Future Enhancements

- AI-powered resume feedback
- ATS compatibility score
- Grammar and formatting analysis
- Resume keyword optimization
- Cover letter analysis
- Multiple resume templates
- Authentication and user dashboard
- Resume history tracking

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Added new feature"
```

4. Push the branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

