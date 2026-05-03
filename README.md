# Glimpse

Glimpse is a minimalist React application that replicates the core horizontal viewing experience of story-based social media platforms. Built completely without external component libraries, it leverages pure vanilla CSS and standard React hooks to deliver a clean, responsive, and robust user interface.

## Features

- **Story Viewer**: A mobile-optimized modal that automatically advances between image stories every five seconds.
- **Manual Navigation**: Built-in screen tap zones for manually skipping forward and backward through a user's story sequence.
- **Dynamic State Tracking**: Automatically monitors viewed stories. Once a user's total story queue has been viewed, their avatar border updates visually and they are shifted to the end of the horizontal reel.
- **Theme Support**: Integrated dark and light mode. Users can toggle the aesthetic instantly through native CSS variables without reloading.
- **Simulated Feed Layout**: Features a continuous vertical scroll of mocked user posts beneath the story bar.
- **Testing Suite**: Includes unit tests built on Vitest and React Testing Library to ensure component reliability.

## Technology Stack

- React.js
- Vite
- Vanilla CSS
- Vitest

## Getting Started

To run the project locally, clone the repository and execute the following commands:

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

To run the unit tests, use the test script:

```bash
npx vitest run
```
