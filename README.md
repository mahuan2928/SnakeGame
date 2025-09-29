# Snake Game

A classic Snake game built with HTML5 Canvas and JavaScript.

## Features
- Score tracking
- Increasing difficulty as score increases
- Responsive controls
- Simple and clean UI

## Game Logic
### Snake Movement
- The snake moves continuously in the current direction (right by default)
- Arrow keys change direction (up/down/left/right)
- Cannot reverse direction (can't go directly opposite current direction)

### Food Generation
- Food appears at random grid positions
- Guaranteed not to spawn on the snake's body
- When eaten, new food is generated

### Collision Detection
- Game ends if snake hits wall or itself
- Wall collision detected when head goes outside canvas bounds
- Self-collision detected when head touches any body segment

### Scoring System
- Each food eaten increases score by 10 points
- Game speed increases slightly with each food eaten (minimum speed limit)
- Score displayed in real-time above the game canvas

## Installation
1. Clone this repository
2. Open `index.html` in your browser

## How to Play
- Use arrow keys to control the snake
- Eat the red food to grow longer and increase your score
- Avoid hitting the walls or yourself

## Controls
- **Arrow Up**: Move up
- **Arrow Down**: Move down
- **Arrow Left**: Move left
- **Arrow Right**: Move right

## Running the Game
You can either:
1. Simply open `index.html` in your browser
2. Or run a local server (e.g. `python3 -m http.server 8000`)

Enjoy the game!