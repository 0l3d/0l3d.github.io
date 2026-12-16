var END = 400
var START = 0
var Y = 200
var TEXT_Y = 190
var t = 0
var speed = 0.005
var direction = 1

function setup() {
  let canvas = createCanvas(END, END);
  canvas.parent("bezier-canvas");
}

var points = [];

// BEZIER CURVE EXAMP
function draw() {
  var Ax = START + 10
  var Ay = Y
  var Bx = END/2
  var By = Y - 50
  var Cx = END - 10
  var Cy = Y
  
  background(220);
  strokeWeight(2);
  stroke('black');
  // x1, y1, x2, y2
  line(0, Ay, Bx, By)
  line(Bx, By, Cx, Cy)
  
  strokeWeight(8);
  stroke('white')
  text("A", Ax, TEXT_Y)
  text("B", Bx, TEXT_Y - 50)
  text("C", Cx, TEXT_Y)
  // D1
  var D1x = (END / 2) / 2
  var D1y = Y - 25
  // D2
  var D2x = END / 2 + ((END / 2) / 2)
  var D2y = Y - 25

  function mc(x, x2, t) {
    return x + (x2 - x) * t
  }

  // MOVEMENT 
  D1x = mc(Ax, Bx, t);
  D1y = mc(Ay, By, t);

  D2x = mc(Bx, Cx, t);
  D2y = mc(By, Cy, t);

  // MOVEMENT

  // D
  var D_pointx = (D1x + D2x) / 2
  var D_pointy = (D1y + D2y) / 2
  
  D_pointx = mc(D1x, D2x, t);
  D_pointy = mc(D1y, D2y, t);

  points.push({
    x: D_pointx,
    y: D_pointy
  });
  
  text("D1", D1x, TEXT_Y - 30)
  text("D2", D2x, TEXT_Y - 30)
  text("D", D_pointx, TEXT_Y - 20)
  stroke('blue');
  // A
  point(Ax, Ay)
  // D1 
  point(D1x, D1y)
  // B
  point(Bx, By)
  // D2
  point(D2x, D2y)
  // C
  point(Cx, Cy)
  // D
  strokeWeight(2);
  stroke('black');
  line(D1x, D1y, D2x, D2y)
  stroke('blue');
  strokeWeight(8);
  point(D_pointx, D_pointy)

  stroke('red');
  strokeWeight(3);

  for (var p of points) {
    point(p.x, p.y);
  }
  
  if (points.length > 100) {
    points.shift();
  }
  
  t += speed * direction;

  if (t >= 1) {
    t = 1;
    direction = -1;
  }

  if (t <= 0) {
    t = 0;
    direction = 1;
  }
}