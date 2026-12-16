var HEIGHT = 400;
var WIDTH = 400;
const FPS = 60;
var dz = 1;

function setup() {
  let canvas = createCanvas(WIDTH, HEIGHT);
  canvas.parent("3dprojection-canvas");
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

function rotatexz({x, y, z}, angle) {
  var cosan = Math.cos(angle);
  var sinan = Math.sin(angle);
  return {
    x: x * cosan - z * sinan,
    y,
    z: x * sinan + z * cosan
  }
}

function transz({x, y, z}, dz) {
  return {
    x,
    y,
    z: z + dz
  };
}

var vertexes = [
  {x: 0.25,  y: 0.25,   z: 0.25   },
  {x: -0.25, y: 0.25,   z: 0.25   },
  {x: -0.25,  y: -0.25,  z: 0.25   },
  {x: 0.25, y: -0.25,  z: 0.25   },
  
  {x: 0.25,  y: 0.25,   z: -0.25  },
  {x: -0.25, y: 0.25,   z: -0.25  },
  {x: -0.25,  y: -0.25,  z: -0.25  },
  {x: 0.25, y: -0.25,  z: -0.25  }
];

var faces = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7]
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
  strokeWeight(8);
  stroke('blue');
  for (const vx of vertexes) {
    pointxy(calc(p3d(transz(rotatexz(vx, angle), dz))))  
  }
  for (const f of faces) {
    for (let i = 0; i < f.length; i++) {
      const a = vertexes[f[i]];
      const b = vertexes[f[(i + 1)%f.length]];
      linexy(
         calc(p3d(transz(rotatexz(a, angle), dz))),
         calc(p3d(transz(rotatexz(b, angle), dz)))  
      )
      
    }
  }
}