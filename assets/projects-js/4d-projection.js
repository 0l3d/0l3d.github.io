var HEIGHT = 400;
var WIDTH = 400;
const FPS = 60;
var dz = 1;
var dw = 1.5;

function setup() {
  var canvas = createCanvas(WIDTH, HEIGHT);
  canvas.parent("projection4d-canvas");
}

function calc({x, y}) {
  return {
    x: (x + 1) / 2 * WIDTH,
    y: (1 - y) / 2 * HEIGHT
  }
}

function p3d({x, y, z}) {
  return {
    x: x/z,
    y: y/z
  }
}

function p4d({x, y, z, w}) {
  return {
    x: x/w,
    y: y/w,
    z: z/w
  }
}

function rotatexz({x, y, z}, angle) {
  var cosan = Math.cos(angle);
  var sinan = Math.sin(angle);
  return {
    x: x * cosan - z * sinan,
    y,
    z: x * sinan + z * cosan
  }
}

function rotatexw({x, y, z, w}, angle) {
  var cosan = Math.cos(angle);
  var sinan = Math.sin(angle);
  return {
    x: x * cosan - w * sinan,
    y,
    z,
    w: x * sinan + w * cosan
  }
}

function transz({x, y, z}, dz) {
  return {
    x,
    y,
    z: z + dz
  };
}

function transw({x, y, z, w}, dw) {
  return { 
    x, 
    y, 
    z, 
    w: w + dw 
  };
}

var vertexes = [
  {x:  0.25, y:  0.25, z:  0.25, w:  0.25},
  {x: -0.25, y:  0.25, z:  0.25, w:  0.25},
  {x: -0.25, y: -0.25, z:  0.25, w:  0.25},
  {x:  0.25, y: -0.25, z:  0.25, w:  0.25},

  {x:  0.25, y:  0.25, z: -0.25, w:  0.25},
  {x: -0.25, y:  0.25, z: -0.25, w:  0.25},
  {x: -0.25, y: -0.25, z: -0.25, w:  0.25},
  {x:  0.25, y: -0.25, z: -0.25, w:  0.25},
  
  {x:  0.25, y:  0.25, z:  0.25, w: -0.25},
  {x: -0.25, y:  0.25, z:  0.25, w: -0.25},
  {x: -0.25, y: -0.25, z:  0.25, w: -0.25},
  {x:  0.25, y: -0.25, z:  0.25, w: -0.25},

  {x:  0.25, y:  0.25, z: -0.25, w: -0.25},
  {x: -0.25, y:  0.25, z: -0.25, w: -0.25},
  {x: -0.25, y: -0.25, z: -0.25, w: -0.25},
  {x:  0.25, y: -0.25, z: -0.25, w: -0.25}
];

var faces = [

  [0,1], [1,2], [2,3], [3,0],
  [4,5], [5,6], [6,7], [7,4],
  [0,4], [1,5], [2,6], [3,7],

  [8,9], [9,10], [10,11], [11,8],
  [12,13], [13,14], [14,15], [15,12],
  [8,12], [9,13], [10,14], [11,15],

  [0,8], [1,9], [2,10], [3,11],
  [4,12], [5,13], [6,14], [7,15]
];

function pointxy({x, y}) {
  point(x, y)
}

function linexy(a, b) {
  line(a.x, a.y, b.x, b.y);
}

var angle = 0

function draw() {
  const dt = 1/FPS;
  angle += Math.PI*dt;
  background(220);
  strokeWeight(2);
  stroke('blue');
  for (const vx of vertexes) {
    pointxy(calc(p3d(transz(p4d(transw(rotatexw(vx, angle), dw)), dz))))
  }
  for (const f of faces) {
    for (let i = 0; i < f.length; i++) {
      const a = vertexes[f[i]];
      const b = vertexes[f[(i + 1)%f.length]];
      linexy(
         calc(p3d(transz(p4d(transw(rotatexw(a, angle), dw)), dz))),
         calc(p3d(transz(p4d(transw(rotatexw(b, angle), dw)), dz)))
      )
    }
  }
}
