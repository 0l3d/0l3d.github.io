var G = 0.01

function setup() {
  var canvas = createCanvas(400, 400);
  canvas.parent("gravity-simulation-canvas");
}

var planet = {
  x: 300,
  y: 100,
  mass: 10,
  vx: 0,
  vy: -Math.sqrt(G * 10000 / 100)
};

var planet2 = {
  x: 50,
  y: 100,
  mass: 160,
  vx: 0,
  vy: -Math.sqrt(G * 10000 / 100)
};

var star = {
  x: 200,
  y: 200,
  mass: 50000,
  vx: 0,
  vy: 0
};

function applyGravity(obja, objb) {
    var dx = obja.x - objb.x;
    var dy = obja.y - objb.y;

    var sdst = dx * dx + dy * dy
    if (sdst === 0) return;
    var dst = Math.sqrt(sdst);

    var force = (obja.mass * objb.mass) / sdst * G;

    var ux = dx / dst;
    var uy = dy / dst;

    var fx = force * ux;
    var fy = force * uy;

    obja.vx -= fx / obja.mass;
    obja.vy -= fy / obja.mass;

    objb.vx += fx / objb.mass;
    objb.vy += fy / objb.mass;
}

function pointxy(obj) {
  strokeWeight(8)
  point(obj.x, obj.y);
}

function draw() {
  background(220);
  pointxy(planet);
  pointxy(planet2);
  pointxy(star);
  applyGravity(planet, star);
  applyGravity(planet, planet2);
  applyGravity(planet2, star);

  planet.x += planet.vx;
  planet.y += planet.vy;

  planet2.x += planet2.vx;
  planet2.y += planet2.vy;

  star.x += star.vx;
  star.y += star.vy;
}