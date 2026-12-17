const WIDTH = 400;
const HEIGHT = 400;
var zoom = 1;
var centerX = 0;
var centerY = 0;

function setup() {
    var canvas = createCanvas(WIDTH, HEIGHT);
	canvas.parent("mandelbrot-canvas");
	noLoop();
}

var iteration = 0;

function draw() {
    background(220);
    for (var h = 0; h < HEIGHT; h++) {
        for (var w = 0; w < WIDTH; w++) {
            var a = centerX - (3/(2*zoom)) + w / WIDTH * (3 / zoom);
            var b = centerY - (3/(2*zoom)) + h / HEIGHT * (3 / zoom);
            iteration = 0;
            const max_iteration = 1500;
            var x = 0;
            var y = 0;
            while (x * x + y * y <= (2 * 2) && iteration < max_iteration) {
                var tempx = x * x - y * y + a;
                y = 2 * x * y + b;
                x = tempx;
                iteration++;
            }
            stroke(iteration % 255);
            point(w, h);
        }
    }
    zoom *= 1.01;
}
