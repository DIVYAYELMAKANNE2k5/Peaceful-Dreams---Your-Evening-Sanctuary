# Peaceful Dreams - Your Evening Sanctuary

![Peaceful Dreams Banner](src/assets/peaceful-twilight.jpg)

Peaceful Dreams is a calming web application designed to help you wind down your day with personalized bedtime routines. It combines motivational messages, guided breathing exercises, mood tracking, and reflective journaling to promote mindfulness, gratitude, and better sleep. Built with modern React and a serene, twilight-inspired design, this app creates a peaceful digital space for evening reflection.

Take a look at Live Website : https://peaceful-dreams-your-evening-sanctu.vercel.app/

## ✨ Features

- **Personalized Motivational Messages**: Rotating evening affirmations categorized by themes like Gratitude, Peace, Growth, Calm, Hope, and Self-Love. Includes a daily affirmation to repeat before bed.
- **Guided Breathing Rituals**: Interactive breathing exercises with customizable patterns (e.g., 4-7-8 Relaxing Breath, Equal Breathing). Features a visual breathing circle, progress tracking, cycle counters, and total session time.
- **Mood Tracker**: Log your evening mood from options like Joyful, Content, Calm, Neutral, Tired, or Stressed. Track sleep quality from last night and add notes. View weekly summaries, average sleep scores, and recent entries.
- **Reflection Journal**: Write evening reflections with inspiring prompts (e.g., "What am I most grateful for today?"). Save entries with titles, dates, and timestamps. Browse past reflections in read mode, with expand/collapse for longer entries and delete functionality.
- **Ambient Sounds**: Toggle soothing background sounds to enhance relaxation (integrated in the header).
- **Theme Toggle**: Switch between light and dark modes for comfortable viewing at any time.
- **Responsive Design**: Fully mobile-friendly with smooth animations, gradients, and backdrop blurs for a dreamy interface.
- **Local Persistence**: All data (moods, journal entries) is saved locally using browser storage—no accounts required.
- **Tab-Based Navigation**: Easy switching between core features via intuitive tabs.

The app emphasizes privacy (local-only storage) and accessibility, with clear instructions and visual cues for a stress-free experience.

## 🛠 Tech Stack

- **Frontend Framework**: React 18 with TypeScript for type-safe development.
- **Build Tool**: Vite for fast development and production builds.
- **UI Components**: shadcn/ui (built on Radix UI, Tailwind CSS, and Class Variance Authority) for accessible, customizable components like Cards, Buttons, Tabs, Selects, and Textareas.
- **Styling**: Tailwind CSS with custom gradients (e.g., twilight, sunrise themes), animations, and PostCSS for vendor prefixes.
- **Icons**: Lucide React for clean, scalable icons (e.g., Moon, Heart, Star).
- **State Management**: React hooks (useState, useEffect) with localStorage for persistence.
- **Routing**: React Router DOM for page navigation (Index and NotFound pages).
- **Forms & Validation**: React Hook Form with Zod for future extensibility (pre-installed).
- **Charts & Data Viz**: Recharts (available for mood analytics expansions).
- **Other Libraries**:
  - Sonner for toast notifications.
  - Next Themes for theme management.
  - Date-fns for date handling.
  - Embla Carousel for potential sliders.
- **Development Tools**: ESLint for linting, TypeScript for type checking, and Vitest for testing (setup ready).

## 🚀 Installation

1. **Clone the Repository**:
   ```
   git clone <your-repo-url>
   cd dusk-dream-muse-main
   ```

2. **Install Dependencies**:
   This project uses npm (or you can use pnpm/yarn). Run:
   ```
   npm install
   ```

   Note: The project includes a lockfile (`package-lock.json`) for reproducible installs.

3. **Optional: Set Up Environment**:
   No API keys or external services are required—everything runs locally. If extending with backend features, add your `.env` file.

## 📖 Usage

1. **Start the Development Server**:
   ```
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser. The app will hot-reload on changes.

2. **Build for Production**:
   ```
   npm run build
   ```
   Outputs optimized files to the `dist/` directory. Preview with:
   ```
   npm run preview
   ```

3. **Lint the Code**:
   ```
   npm run lint
   ```
   Fixes issues automatically where possible.

### App Flow
- **Home Page (`/`) `**: The main dashboard with tabs for:
  - **Message**: View and cycle through motivational quotes.
  - **Ritual**: Start a breathing session—select a pattern and follow the animated guide.
  - **Mood**: Select your evening mood, rate sleep, add notes, and save. View history below.
  - **Reflect**: Choose a prompt, write in the journal, and save. Switch to read mode to browse entries.
- **Ambient Sounds & Theme**: Always accessible in the header.
- **Not Found (`*`)**: Handles invalid routes gracefully.

Data is automatically saved to your browser's localStorage. Clear it via browser dev tools if needed.

## 📁 Project Structure

```
dusk-dream-muse-main/
├── public/                 # Static assets (favicon, robots.txt)
├── src/
│   ├── assets/             # Images (e.g., peaceful-twilight.jpg for background)
│   ├── components/         # Reusable UI components
│   │   ├── ui/             # shadcn/ui primitives (Button, Card, Tabs, etc.)
│   │   ├── AmbientSounds.tsx
│   │   ├── BreathingRitual.tsx
│   │   ├── MoodTracker.tsx
│   │   ├── MotivationalMessage.tsx
│   │   ├── ReflectionJournal.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/              # Custom hooks (use-mobile, use-toast)
│   ├── lib/                # Utilities (utils.ts for cn() class merger)
│   ├── pages/              # Page components (Index.tsx, NotFound.tsx)
│   ├── App.tsx             # Root app with routing and providers
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── index.html              # App entry template with meta tags
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # Tailwind configuration (custom colors, animations)
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite config
└── README.md               # This file!
```

## 🔧 Customization

- **Add New Motivational Messages**: Edit the `motivationalMessages` array in `MotivationalMessage.tsx`.
- **New Breathing Patterns**: Extend `breathingPatterns` in `BreathingRitual.tsx`.
- **Mood Options**: Update `moodOptions` and `sleepQualityOptions` in `MoodTracker.tsx`.
- **Journal Prompts**: Modify `reflectionPrompts` in `ReflectionJournal.tsx`.
- **Themes**: Adjust Tailwind config for new colors/gradients (e.g., `bg-gradient-twilight`).
- **Ambient Sounds**: Enhance `AmbientSounds.tsx` with more audio files (add to public/).

To add shadcn/ui components:
```
npx shadcn-ui@latest add <component>
```

## 🧪 Testing & Development

- Run tests: `npm test` (Vitest setup available).
- Debug: Use React DevTools and browser console.
- Animations: Custom CSS classes like `animate-breathe`, `animate-fade-in` for smooth transitions.

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repo and create a feature branch (`git checkout -b feature/amazing-feature`).
2. Commit changes (`git commit -m 'Add some amazing feature'`).
3. Push to the branch (`git push origin feature/amazing-feature`).
4. Open a Pull Request.

Focus on accessibility, performance, and serene UX. Tests and docs appreciated!

## 📄 License

This project is open-source under the MIT License. See [LICENSE](LICENSE) for details (add if needed).


Sweet dreams! 🌙✨

