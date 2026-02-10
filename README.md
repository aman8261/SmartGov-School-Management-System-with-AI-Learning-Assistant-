# SmartGov Plus - School Management System 🎓

SmartGov Plus is a comprehensive school management platform designed to streamline administrative tasks, teacher workflows, and student engagement. It features a modern, responsive UI built with React and Vite, powered by Firebase for authentication and Supabase for data management.

## 🚀 Key Features

### 👤 User Roles & Authentication
- **Secure Authentication**: Powered by Firebase Auth.
- **Admin Dashboard**: Manage students, teachers, documents, and school events.
- **Teacher Dashboard**: Manage classes, attendance, marks, and homework.
- **Student Portal**: Access schedules, results, and resources (planned).

### 🏫 School Management
- **Teacher Management**: Add/Edit teachers with salary and subject details.
- **Student Management**: Add/Edit students with PRN, fees, and class assignment.
- **Real-time Stats**: Live counts of students and teachers from Supabase.
- **Find Teacher**: Quick search by ID (e.g., TCH-001) or name.

### 📚 Academic Tools
- **Class Manager**: Teachers can manage attendance and marks.
- **AI Topic Summary**: Built-in tool to generate study summaries, bullet points, and video links for any topic (Powered by Wikipedia API).
- **Homework Assignment**: Digital assignment tracking.

### 💬 Communication
- **Parent Chat**: Integrated messaging interface for teachers to communicate with parents.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TailwindCSS
- **Authentication**: Firebase Auth
- **Database**: Supabase (PostgreSQL)
- **State Management**: React Context API
- **Routing**: React Router DOM (v6)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **External API**: Wikipedia API (for educational summaries)

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Firebase Project
- Supabase Project

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aman8261/SmartGov-School-Management-System-with-AI-Learning-Assistant-.git
   cd smartgov-plus
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (or update `src/firebase/config.js` and `src/supabase/config.js` directly for development):

   **Firebase Config:**
   ```javascript
   // src/firebase/config.js
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT_ID.appspot.com",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

   **Supabase Config:**
   ```javascript
   // src/supabase/config.js
   const supabaseUrl = 'YOUR_SUPABASE_URL';
   const supabaseKey = 'YOUR_SUPABASE_ANON_KEY';
   ```

4. **Database Setup (Supabase):**
   Run the following SQL in your Supabase SQL Editor to create tables:

   ```sql
   -- Teachers Table
   CREATE TABLE teachers (
       teacher_id TEXT PRIMARY KEY,
       name TEXT,
       email TEXT,
       subject TEXT,
       class_assign TEXT,
       annual_salary DECIMAL,
       school_id TEXT
   );

   -- Students Table
   CREATE TABLE students (
       prn TEXT PRIMARY KEY,
       name TEXT,
       dob DATE,
       gender TEXT,
       class TEXT,
       address TEXT,
       fees DECIMAL,
       attendance INTEGER DEFAULT 0,
       school_id TEXT
   );
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

## 📸 Screenshots

*(Add screenshots of your Dashboard, Teacher Panel, and AI Tools here)*

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
