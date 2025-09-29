const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const gridSize = 20;
let score = 0;
let gameSpeed = 150;
let gameLoop;

let snake = [
    {x: 200, y: 200},
    {x: 180, y: 200},
    {x: 160, y: 200}
];

let food = generateFood();
let dx = gridSize; // Movement direction (right by default)
let dy = 0;

function drawSnake() {
    snake.forEach(segment => {
        ctx.fillStyle = 'green';
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
        ctx.strokeStyle = 'darkgreen';
        ctx.strokeRect(segment.x, segment.y, gridSize, gridSize);
    });
}

function drawFood() {
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x, food.y, gridSize, gridSize);
}

function moveSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);

    // Check if snake ate food
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        food = generateFood();
        // Increase speed slightly
        clearInterval(gameLoop);
        gameSpeed = Math.max(gameSpeed - 5, 50);
        gameLoop = setInterval(gameUpdate, gameSpeed);
    } else {
        snake.pop();
    }
}

function generateFood() {
    const x = Math.floor(Math.random() * (canvas.width / gridSize)) * gridSize;
    const y = Math.floor(Math.random() * (canvas.height / gridSize)) * gridSize;
    
    // Make sure food doesn't spawn on snake
    const onSnake = snake.some(segment => segment.x === x && segment.y === y);
    if (onSnake) return generateFood();
    
    return {x, y};
}

function checkCollision() {
    const head = snake[0];
    
    // Wall collision
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        return true;
    }
    
    // Self collision
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    
    return false;
}

function gameUpdate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    moveSnake();
    
    if (checkCollision()) {
        clearInterval(gameLoop);
        alert('Game Over! Your score: ' + score);
        document.location.reload();
        return;
    }
    
    drawFood();
    drawSnake();
}

// Keyboard controls
document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (dy !== gridSize) { // Prevent reversing
                dx = 0;
                dy = -gridSize;
            }
            break;
        case 'ArrowDown':
            if (dy !== -gridSize) {
                dx = 0;
                dy = gridSize;
            }
            break;
        case 'ArrowLeft':
            if (dx !== gridSize) {
                dx = -gridSize;
                dy = 0;
            }
            break;
        case 'ArrowRight':
            if (dx !== -gridSize) {
                dx = gridSize;
                dy = 0;
            }
            break;
    }
});

// Start the game
gameLoop = setInterval(gameUpdate, gameSpeed);