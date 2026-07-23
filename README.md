# Museum Memory

A responsive memory card game built with React for The Odin Project. Players select each artwork only once per round while the cards shuffle after every choice. Repeating an artwork ends the run, while completing a round loads a new collection and keeps the score streak going.

Artwork data and images are provided by the Art Institute of Chicago API.

## Screenshot

![Museum Memory gameplay screen](./screenshots/museum-memory.png)

## Live Demo

[View the live app](https://museum-memory.netlify.app/)

## Features

- Random artwork collections from the Art Institute of Chicago
- Shuffled cards after every selection
- Multiple rounds with continuous scoring
- Persistent best score using `localStorage`
- Round-progress tracking
- Win, loss, loading, and error states
- Retry behavior for failed API requests
- Responsive layout for desktop and mobile
- Keyboard-accessible artwork cards

## Built With

- React
- JavaScript
- CSS
- Vite
- Art Institute of Chicago API

## What I Practiced

- Fetching and normalizing API data
- Managing related state with React hooks
- Loading data with `useEffect`
- Conditional rendering for different game states
- Passing event handlers through components
- Persisting data with `localStorage`
- Creating responsive and accessible UI components
- Handling network and API errors

## Run Locally

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal.

## Acknowledgments

Artwork data and images are provided by the [Art Institute of Chicago](https://www.artic.edu/). Museum Memory is an independent project and is not affiliated with the museum.
