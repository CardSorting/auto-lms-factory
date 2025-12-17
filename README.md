# 🎓 Auto LMS Factory

**Auto LMS Factory** is an intelligent, AI-powered Learning Management System generator. It leverages Google's Gemini 3 Flash Preview connection to instantly build complete, multi-module educational courses from a simple topic and target audience prompt.

> **Teach anything, to anyone, instantly.**

![Project Status](https://img.shields.io/badge/Status-Active-emerald)
![Tech Stack](https://img.shields.io/badge/Stack-React%20•%20TypeScript%20•%20Vite%20•%20Tailwind-blue)
![AI Power](https://img.shields.io/badge/AI-Gemini%203%20Flash%20Preview-purple)

## ✨ Key Features

-   **🚀 Instant Curriculum Design**: Generates a structured course outline with modules, lessons, and metadata based on your topic and audience.
-   **🏢 Multi-Course Dashboard**: Manage a library of generated courses. Switching between topics is seamless.
-   **💾 Persistent Storage**: All your courses and progress are saved locally in your browser, so you never lose your learning empire.
-   **🎓 Premium Presentation**: Coursera-inspired Course Overviews with instructor bios, learning outcomes, and prerequisites.
-   **📚 Content Generation**: Writes comprehensive, engaging educational content for every lesson in Markdown format.
-   **🎙️ Neural Audio Narrations**: Synthesized high-fidelity speech (TTS) for every lesson using Gemini's advanced audio capabilities.
-   **🎨 AI Visual Aids**: Auto-generates "Kawaii Educational Art" style infographics and visual summaries for each lesson.
-   **🧠 Knowledge Checks**: Automatically creates quiz questions to test learner understanding at the end of lessons.
-   **💎 Glassmorphism UI**: A stunning, modern, dark-mode interface with ambient lighting and smooth animations.

## 🛠️ Technology Stack

-   **Frontend**: React 18, TypeScript, Vite
-   **Styling**: Tailwind CSS, Vanilla CSS (for custom animations/glassmorphism)
-   **Icons**: Lucide React
-   **AI/LLM**: Google Generative AI SDK (Gemini 3 Flash Preview)
-   **Audio**: Web Audio API (PCM decoding and playback)

## 📂 Project Structure

The project follows a modular Service-Hook-Component architecture:

```
src/
├── components/          # UI Components
│   ├── features/        # Smart feature components (Dashboard, Player, etc.)
│   ├── layout/          # Layout components (Sidebar)
│   └── ui/              # Reusable primitives (Button, Card, Input)
├── hooks/               # Custom React Hooks
│   ├── useAudioPlayer.ts   # Audio context & playback logic
│   └── useCourseManager.ts # core course state & generation logic
├── services/            # External services & Logic
│   ├── geminiService.ts    # Google GenAI interactions
│   └── mappers/            # Data transformation layers
├── utils/               # Helpers (Audio decoding, etc.)
└── types.ts             # Shared Type definitions
```

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   Waitlist access or API Key for **Google Gemini 3 Flash Preview** model.

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/auto-lms-factory.git
    cd auto-lms-factory
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

4.  **Open the App**
    Visit `http://localhost:5173` (or the port shown in your terminal).

### Usage

1.  **Enter API Key**: On first load, you will be prompted to enter your Google Gemini API Key. This is stored in-memory for the session.
2.  **Create a Course**:
    -   **Topic**: Enter what you want to teach (e.g., "Intro to Astrophysics").
    -   **Audience**: Enter who is learning (e.g., "High School Students").
    -   Click **"Generate Complete Course"**.
3.  **Explore Modules**: Use the Sidebar to navigate through the generated curriculum.
4.  **Generate Lessons**: Click the "Wand" icon on a lesson (or "Auto-Generate Course") to create the content, audio, and images for that specific lesson.
5.  **Learn**: Click on a ready lesson to read, listen, and view the materials.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
