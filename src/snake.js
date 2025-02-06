var canvas = document.getElementById("canvas"),
  canvasLeft = canvas.offsetLeft + canvas.clientLeft,
  canvasTop= canvas.offsetTop + canvas.clientTop;
var ctx = canvas.getContext("2d");
let dx = 40; //width of block
let dy = 40; //height of block
let width = canvas.width; //width of game area
let height = canvas.height - 60; //height of game area
var mx = 0; //which way its going horizontally
var my = 0; //which way its going vertically
var px = dx*3; //x position of snake head
var py = dy; //y position of snake head
var ax = Math.floor(Math.random() * (width/dx)) * dx; //x pos pof apple
var ay = Math.floor(Math.random() * (height/dy)) * dy; //y pos of apple
var tail = 3; //length of snek
var score = 0; //current score
var orientation = 1; //which way is the snek travelling
var snake = []; //keeps track of all segments of snek

//get the snek and apple pics
var snek_pic = new Image();
snek_pic.src = "pics/sneks.png";

var game_over = new Image();
game_over.src = "pics/game_over.png";

//initailizes the starting pos of snek
snake[0] = [];
snake[0] = {x: px, y: py, d:orientation};
snake[1] = [];
snake[1] = {x: px - dx, y: py, d:orientation};
snake[2] = [];
snake[2] = {x: px - 2*dx, y: py, d:orientation};
// are you currently playing?
var play = false;
//@source stack overflow for this so that you don't scroll with arrows
canvas.tabIndex = 1;
// snake[1] = {x: px-dx, y:py-dy, d:orientation};
//frame updates every 125 ms
var interval = setInterval(draw, 125);

//Event Listeners
document.addEventListener("keydown", keyDownFunc, false);
document.addEventListener("click", onClickFunc, false);

//I feel like the function names are self explanitory
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawBackground();

  moveSnek();
  drawSnek();
  drawApple();
  drawScore();
  checkSnek();
  //gameOver();

  ctx.strokeStyle = "black";
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, width, height);
}

function drawApple() {
  //if happens when an apple is eaten yay
  if (px === ax && py == ay) {
    ax = Math.floor(Math.random() * (width/dx)) * dx;
    ay = Math.floor(Math.random() * (height/dy)) * dy;
    tail= tail + 1;
    score++;
  }
  ctx.drawImage(snek_pic, 200, 400, 100, 100, ax, ay, dx, dy);


}

function drawScore() {
  //idk how to get other fonts, i wanted comic sans
  // font-family: "Comic Sans MS", "Comic Sans", cursive;
  ctx.font = "italic 25px Comic Sans MS";
  ctx.fillStyle = "black";
  ctx.fillText("Score: " + score, dx, width + dy);
}

function drawSnek() {
  for (var i = 0; i < snake.length; i++) {
    var sy = snake[i].d;
    var sx = 0;
    //this is for head
    if (i === 0 ) {
      sx = 0;
    }
    //this is for tail
    else if(i === tail - 1) {
      sy = snake[i-1].d;
      sx = 200;
    }
    //this is for body
    else if(i > 0) {
      //this if handles turns
      if(sy != snake[i-1].d) {
        var dir = snake[i-1].d;
        if((sy == 0 && dir == 3) || (sy == 2 && dir == 1)) {
          sx = 0;
          sy = 4;
        } else if ((sy == 1 && dir == 3) || (sy == 2 && dir == 0)) {
          sx = 100;
          sy = 4;
        } else if ((sy == 3 && dir == 1) || (sy == 0 && dir == 2)) {
          sx = 0;
          sy = 5;
        } else if ((sy == 3 && dir == 0) || (sy == 1 && dir == 2)) {
          sx = 100;
          sy = 5;
        }
      }
      else {
          sx = 100;
      }
    }
    if (snake[i].y < height) {
      ctx.drawImage(snek_pic, sx, sy * 100, 100, 100, snake[i].x, snake[i].y , dx, dy);
    }
  }
}

function moveSnek() {
  px = px + mx;
  py = py + my;

  //these if else cases handle if you go off the map(canvas)
  // if (px >= width) {
  //   px = 0;
  // }
  // else if (px < 0) {
  //   px = width - dx;
  // }
  // if (py >= height) {
  //   py = 0;
  // }
  // else if (py < 0) {
  //   py = height - dx;
  // }
  //adds a segment to the front of the snek variable only if you are playing
  if (play) {
    snake.unshift({x: px, y: py, d:orientation});
  }
  //snek can only be so long based on your score
  if (snake.length > tail) {
    snake.pop();
  }

}
//did the snek hit itself?
function checkSnek() {
  for (var i = 1; i < snake.length; i++) {
    if (px === snake[i].x && py === snake[i].y && play) {
      //RIP
      gameOver();
    }
  }
  if (px >= width || px < 0 || py >= height || py < 0) {
    gameOver();
  }
}

function gameOver() {
  clearInterval(interval);
  //alert("GAME OVER");
  //document.location.reload();
  play = false;
  // ctx.font = "italic 40px Georgia";
  // var length = ctx.measureText("GAME OVER");
  // ctx.fillText("GAME OVER", (width/2) - 100, (height/2));
  ctx.drawImage(game_over, width/2 - 200, height/2 - 30, 400, 60);
  //find width of text
  text = "Reset";
  ctx.font = "25px Georgia";
  textWidth = Math.ceil(ctx.measureText(text).width);
  //make rectangle for reset button
  ctx.beginPath();
  ctx.rect(width/2 - 25, height/2 + 40, textWidth + 10,  35);
  ctx.fillStyle = "#cccccc";
  ctx.fill();
  ctx.closePath();

  ctx.fillStyle = "black";
  ctx.fillText(text, width/2 - 20, height/2 + 65);



}

//hamdles keyboard input
function keyDownFunc(e) {
  play = true;
  if (e.key === "ArrowLeft" && snake[0].d != 1) {
    mx = -dx;
    my = 0;
    orientation = 0;

    //this just prevents scrolling when you use arrow keys
    e.preventDefault();
  }
  if (e.key === "ArrowRight" && snake[0].d != 0) {
    mx = dx;
    my = 0;
    orientation = 1;
    e.preventDefault();
  }
  if (e.key === "ArrowUp" && snake[0].d != 3) {
    my = -dy;
    mx = 0;
    orientation = 2;
    e.preventDefault();
  }

  if (e.key === "ArrowDown" && snake[0].d != 2) {
    my = dy;
    mx = 0;
    orientation = 3;
    e.preventDefault();
  }

}

function onClickFunc(e) {
  if (true) {
    let x = e.pageX - canvasLeft, y = e.pageY - canvasTop,
      left = width/2 - 25,
      right = left + textWidth + 10,
      up = height/2 + 40,
      down = up + 35;
    if(x >= left-10 && x <= right-10 && y >= up && y <= down) {

        play = true;
        document.location.reload();
    }
  }
}


function drawBackground() {
  for(var i = 0; i < width/dx/2; i ++) {
    for(var j = 0; j < height/dy/2; j++) {

      ctx.beginPath();
      ctx.rect(i*2*dx, j*2*dy, dx, dy);
      ctx.fillStyle = "#0066FF";
      ctx.fill();
      ctx.closePath();

      ctx.beginPath();
      ctx.fillStyle = "#99ccff";
      ctx.fillRect((i*2 + 1)*dx, j*2*dy, dx, dy);
      ctx.closePath();

      if((j*2 + 1)*dy < height){
        ctx.beginPath();
        ctx.rect(i*2*dx, (j*2 + 1)*dy, dx, dy);
        ctx.fillStyle = "#6699ff";
        ctx.fill();
        ctx.closePath();
      }


    }
  }
}
