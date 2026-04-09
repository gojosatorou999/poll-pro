# PollPro: Simple & Beautiful Polling System

PollPro is a modern, premium web-based polling system designed for high engagement and ease of use. It features a sleek glassmorphic UI, real-time vote tracking, and duplicate prevention via local identity simulation.

## Features

- **Premium Design**: Built with a custom design system including glassmorphism, smooth CSS transitions, and an elegant color palette.
- **Poll Creation**: Define your question and add an unlimited number of options (must have at least two).
- **Duplicate Prevention**: Simulates an IP/User ID tracking mechanism using a persistent unique identifier stored in `localStorage`.
- **Real-time Results**: Visual progress bars representing vote counts and percentages.

---

## 🛠️ System Logic

### 1. Poll Creation
When a poll is created, it is stored in the browser's `localStorage` as a JSON object:
```json
{
  "question": "Favorite Fruit?",
  "options": [
    { "id": 0, "text": "Apple", "votes": 0 },
    { "id": 1, "text": "Banana", "votes": 12 }
  ],
  "totalVotes": 12,
  "votesBy": ["user_xyz..."]
}
```

### 2. Voting Logic & Duplicate Prevention
To prevent a user from voting multiple times on the same poll:
- The system generates a unique `userId` for the browser (if one doesn't exist) and stores it in `localStorage`.
- Each poll maintains a `votesBy` array containing the IDs of users who have already cast their vote.
- Before submitting a vote, the controller checks if the `userId` exists in the `votesBy` list. If it does, the vote is rejected, and the user is redirected to the results view.

### 3. Result Calculation
Live results are calculated dynamically using the formula:
- **Percentage**: `(Option Votes / Total Votes) * 100` (rounded to nearest integer).
- **Visuals**: CSS `width` property on a `progress-bar` element is updated based on this percentage to provide a sleek visual representation.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your system.

### Installation
1. Navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

---

## 🏗️ Tech Stack
- **Structure**: Semantic HTML5
- **Logic**: Vanilla JavaScript (ES6+)
- **Styling**: Modern CSS3 (Variables, Flexbox, Transitions)
- **Scaffolding**: [Vite](https://vitejs.dev/)
- **Typography**: Google Fonts (Inter & Outfit)
