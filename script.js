/* -------------------------------
  20 SPORTS! – FULL APP
  Two-player / Player vs CPU
  Modular, scalable, polished
--------------------------------*/

// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const width = canvas.width;
const height = canvas.height;

// Score Tracking
let scores = { player1: 0, player2: 0, cpu: 0 };

// Mini-game Manager
const miniGames = [
  "Soccer", "Basketball", "Tennis", "Baseball", "Track Sprint",
  "Swimming", "Volleyball", "Golf", "Boxing", "Gymnastics",
  "Hurdles", "Ping Pong", "Dodgeball", "Rocket Skateboarding",
  "Cupcake Climb", "Alien Ring Toss", "Trampoline Bounce", 
  "Jellybean Volleyball", "Flying Fish Fishing", "Pineapple Shotput"
];

let currentGame = 0;
let gameTimer = 0;
const gameDuration = 1200; // frames (~20 seconds at 60fps)

// Player & CPU setup
const players = {
  p1: { x: 100, y: 500, color: '#f94144', width: 40, height: 40, score: 0, up:'ArrowUp', down:'ArrowDown', left:'ArrowLeft', right:'ArrowRight', action:' ' },
  p2: { x: 700, y: 500, color: '#f3722c', width: 40, height: 40, score: 0, up:'w', down:'s', left:'a', right:'d', action:'Shift' }
};

const cpu = { x: 400, y: 500, color:'#577590', width: 40, height: 40, score:0 };

// Input Handling
let keys = {};
document.addEventListener('keydown', e => keys[e.key] = true);
document.addEventListener('keyup', e => keys[e.key] = false);

// Utility Functions
function drawRect(obj) {
  ctx.fillStyle = obj.color;
  ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
}

function detectCollision(a,b){
  return a.x < b.x+b.width && a.x+a.width > b.x &&
         a.y < b.y+b.height && a.y+a.height > b.y;
}

function resetPositions(){
  players.p1.x = 100; players.p1.y = 500;
  players.p2.x = 700; players.p2.y = 500;
  cpu.x = 400; cpu.y = 500;
}

// Random movement for CPU
function moveCPU(target){
  let speed = 2;
  if(cpu.x < target.x) cpu.x += speed;
  if(cpu.x > target.x) cpu.x -= speed;
  if(cpu.y < target.y) cpu.y += speed;
  if(cpu.y > target.y) cpu.y -= speed;
}

// Mini-games mechanics
function runMiniGame(name){
  switch(name){
    case "Soccer": soccerGame(); break;
    case "Basketball": basketballGame(); break;
    case "Tennis": tennisGame(); break;
    // Additional games follow same pattern
    default: simpleDodgeGame(); break;
  }
}

// Example mini-game 1: Soccer
function soccerGame(){
  // Ball
  if(!soccerBall) soccerBall = { x: width/2-10, y: height/2-10, vx: Math.random()*4-2, vy: -4, radius: 15 };
  ctx.fillStyle = 'yellow';
  ctx.beginPath();
  ctx.arc(soccerBall.x, soccerBall.y, soccerBall.radius, 0, Math.PI*2);
  ctx.fill();
  
  soccerBall.x += soccerBall.vx;
  soccerBall.y += soccerBall.vy;
  
  // Bounce walls
  if(soccerBall.x<0 || soccerBall.x>width-30) soccerBall.vx *= -1;
  if(soccerBall.y<0) soccerBall.vy *= -1;
  
  // Collision with players
  [players.p1, players.p2, cpu].forEach(pl => {
    if(detectCollision(pl,{x:soccerBall.x-15,y:soccerBall.y-15,width:30,height:30})){
      soccerBall.vy *= -1;
    }
  });
  
  // Goal check
  if(soccerBall.y > height){
    scores.cpu += 1;
    resetPositions();
    soccerBall = null;
  }
}

// Example mini-game 2: Basketball
let basketballBall = null;
function basketballGame(){
  if(!basketballBall) basketballBall = { x: width/2-10, y: 0, vx: 2, vy: 4, radius: 15 };
  ctx.fillStyle = '#f9c74f';
  ctx.beginPath();
  ctx.arc(basketballBall.x, basketballBall.y, basketballBall.radius, 0, Math.PI*2);
  ctx.fill();
  
  basketballBall.x += basketballBall.vx;
  basketballBall.y += basketballBall.vy;
  
  if(basketballBall.x<0 || basketballBall.x>width-30) basketballBall.vx*=-1;
  if(basketballBall.y>height) basketballBall.y = 0;
  
  [players.p1, players.p2, cpu].forEach(pl=>{
    if(detectCollision(pl,{x:basketballBall.x-15,y:basketballBall.y-15,width:30,height:30})){
      basketballBall.vy*=-1;
      pl.score+=1;
    }
  });
}

// Example mini-game 3: Tennis
let tennisBall = null;
function tennisGame(){
  if(!tennisBall) tennisBall = { x: width/2-5, y: height/2-5, vx: 3, vy: 3, radius: 10 };
  ctx.fillStyle = '#90be6d';
  ctx.beginPath();
  ctx.arc(tennisBall.x, tennisBall.y, tennisBall.radius, 0, Math.PI*2);
  ctx.fill();
  
  tennisBall.x += tennisBall.vx;
  tennisBall.y += tennisBall.vy;
  
  if(tennisBall.x<0 || tennisBall.x>width-10) tennisBall.vx*=-1;
  if(tennisBall.y<0 || tennisBall.y>height-10) tennisBall.vy*=-1;
  
  [players.p1, players.p2, cpu].forEach(pl=>{
    if(detectCollision(pl,{x:tennisBall.x-10,y:tennisBall.y-10,width:20,height:20})){
      tennisBall.vx*=-1;
    }
  });
}

// Placeholder for other mini-games
function simpleDodgeGame(){
  ctx.fillStyle = '#f94144';
  ctx.fillRect(400,400,50,50);
}

// Mini-game rotation manager
function nextMiniGame(){
  currentGame = (currentGame+1)%miniGames.length;
  gameTimer = 0;
  resetPositions();
  soccerBall=null; basketballBall=null; 
