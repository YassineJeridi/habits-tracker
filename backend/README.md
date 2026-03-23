# Habit Tracker Backend

## Setup
1. Install dependencies: `npm install`
2. Create a MongoDB database
3. Update .env file with your MongoDB URL
4. Start the server: `npm start` or `npm run dev` for development

## API Endpoints
- GET /api/habits - Get all habits
- POST /api/habits - Create new habit (requires secret)
- DELETE /api/habits/:id - Remove habit (requires secret)
- POST /api/habits/:id/day - Update day status (requires secret)

Secret code: 230204