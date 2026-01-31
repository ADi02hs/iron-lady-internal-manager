# Iron Lady Internal Enrollment Manager

## Problem Solved
Iron Lady receives a high volume of learner applications for various programs. Manually tracking these applications in spreadsheets or emails is inefficient, error-prone, and makes it difficult to prioritize high-quality leads. 

This tool provides a centralized, automated dashboard for the internal team to manage the end-to-end application lifecycle, from initial submission to enrollment.

## How it helps Iron Lady internal workflow
- **Efficiency**: Reduces manual data entry and provides a clear overview of all applicants.
- **Prioritization**: Automatically scores leads based on their experience and goals, allowing the enrollment team to focus on "High Potential" candidates first.
- **Workflow Tracking**: Clearly visible status badges (New, Contacted, Enrolled, Rejected) help the team track where each applicant is in the pipeline.
- **Centralized Data**: All applications are stored locally (via localStorage), ensuring an easy-to-use experience without complex database overhead for internal demos.

## CRUD Features
- **Create**: Add new learner applications with details like Name, Email, Program Interest, Experience Level, and Primary Goal.
- **Read**: View all applications in a clean, sortable table format. Detailed view available by clicking any row.
- **Update**: Edit existing application details and update their enrollment status.
- **Delete**: Remove applications from the system with a confirmation prompt.

## Where AI is used
The tool includes a simulated AI logic in `lib/ai-lead-scoring.ts`. When an application is created or updated, the system:
1. **Generates a Lead Score (0–100)**: Analyzes the combination of experience level, program interest, and the depth of the learner's primary goal.
2. **Assigns a Priority Tag**: Based on the lead score, applicants are categorized as *High Potential*, *Medium*, or *Low* priority.

*Example logic: A 'Senior' applicant interested in 'Leadership' with a well-defined goal will receive a significantly higher score than a 'Student' with a vague goal.*

## How to run the project

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the app**:
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack
- **Next.js**: Framework for the dashboard.
- **TypeScript**: Ensuring type safety across the application.
- **Vanilla CSS Modules**: Custom, professional UI without external libraries.
- **React State / LocalStorage**: For data management and persistence.
