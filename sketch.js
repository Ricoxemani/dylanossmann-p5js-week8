let x, y, d, xDir, yDir, speed;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  x = width/2;
  y = height/2;

  xDir = 1;
  yDir = 1;
  d = 30;
  speed = 3;
}

function draw() {
 background(0, 0, 0, 20);

 x += xDir * speed;
 y += yDir * speed;

 if(x > width || x < 0){
  xDir *= -1;
  circles();
 }
 if(y > height || y < 0){
  yDir *= -1;
  circles();
 }

 circle(x, y, d);
}

function circles(){
  for(i = 0; i < 20; i++){
    circle(random(0, width), random(0, height), random(10, 100));
  }
}
