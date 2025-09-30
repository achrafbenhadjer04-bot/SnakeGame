const platBord = document.querySelector(".play-board");
let scoreElement = document.getElementById("score");

let foodX, foodY;
let snakeX = 10, snakeY = 10;
let velocityX = 0, velocityY = 0;
let snakBody = [];
let gameOver = false;
let setIntervalId;
let score = 0;

function changeFoodPosition() {
    //pour change la postion de food             
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;
}

function changeDirection(e) {
    // pour changer la diriction de snake
    if (e.key === "ArrowUp" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    } else if (e.key === "ArrowDown" && velocityY != -1) {
        velocityX = 0;
        velocityY = 1;
    } else if (e.key === "ArrowLeft" && velocityX != 1) {
        velocityX = -1;
        velocityY = 0;
    } else if (e.key === "ArrowRight" && velocityX != -1) {
        velocityX = 1;
        velocityY = 0;
    }
    initGame()
}

//pour monter game over quand sanke دخل في الحيط 
function handleGameOver() {
    //مسح مؤقت و اعادة تحميل الصفحة عند انتهاء اللعبة
    clearInterval(setIntervalId);
    alert("Game Over! Press OK to replay...");
    location.reload();
}

function initGame() {

    if (gameOver) return handleGameOver();

    //pour ajouter le food 
    let htmlMarkup = `<div class="food" style="grid-area : ${foodY} / ${foodX}"></div>`

    //quand snake eat the food 
    if (snakeX === foodX && snakeY === foodY) {
        changeFoodPosition();
        snakBody.push([foodX, foodY]); //pour ajouter plus snake من اجل اطويل ثعبان عند الاكل
        score++; //incremet score by 1 

        scoreElement.innerHTML = `score: ${score}`;
    }


    for (let i = snakBody.length - 1; i > 0; i--) {
        //pour ajouter notre qarer ou sanke  اضافة الاكل الذي اكله الثعبان في الذيله
        snakBody[i] = snakBody[i - 1];
    }

    //تعيين أول عنصر في حسم الثعبان الى موضع الثعبان الحالي
    snakBody[0] = [snakeX, snakeY];

    // pour updating the snake velocity تحديث موضع رأس الثعبان
    snakeX += velocityX;
    snakeY += velocityY;

    //pour le snake out enter le grand-qarer exit "game over" est true
    if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
        gameOver = true;
    }

    for (let i = 0; i < snakBody.length; i++) {
        //poyr ajouter notre qarer le snake
        htmlMarkup += `<div class="head" style="grid-area : ${snakBody[i][1]} / ${snakBody[i][0]}"></div>`

        //عندما الثعبان بطلع فوق بعضو بعض تنتهي اللعبة
        if (i !== 0 && snakBody[0][1] === snakBody[i][1] && snakBody[0][0] === snakBody[i][0]) {
            gameOver = true;
        }
    }

    platBord.innerHTML = htmlMarkup;
}

changeFoodPosition()
setIntervalId = setInterval(initGame, 125);   //pour demenagement le snake من اجل ان يبقا يتحرك الثعبان 
document.addEventListener("keydown", changeDirection);