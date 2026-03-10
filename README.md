# DSA Drill

A browser-based DSA (Data Structures & Algorithms) template practice tool. Write algorithm templates from memory, then get AI-powered grading and feedback via the Claude API.

## Features

- **65 algorithm templates** across 23 categories (Arrays, Trees, Graphs, Binary Search, DP, and more)
- **3 languages**: C++, Python, and Java
- **AI grading** with detailed feedback, scoring, and mistake highlighting
- **Formula quizzes** for index math and prefix sums
- **Score history** tracked in browser storage
- **Reference view** to review all templates

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- An [Anthropic API key](https://console.anthropic.com/)

## Setup

1. **Clone the repo**

   ```bash
   git clone <repo-url>
   cd DSA-DRILL
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure your API key**

   ```bash
   cp .env.example .env
   ```

   Open `.env` and replace `your-api-key-here` with your actual Anthropic API key:

   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```

4. **Start the dev server**

   ```bash
   npm run dev
   ```

   Open the URL shown in terminal (usually `http://localhost:5173`).

## Usage

1. Pick a language (C++, Python, or Java) from the sidebar
2. Select a category (Arrays, Trees, Graphs, etc.)
3. Expand a template and write the code from memory
4. Click **grade** to get AI feedback and a score out of 100
5. Check the **Scores** tab to track your progress over time

## Build for Production

```bash
npm run build
npm run preview
```
