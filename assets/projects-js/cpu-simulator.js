const WIDTH = 600;
const HEIGHT = 600;
const CPW = WIDTH / 2;
const CPH = HEIGHT / 2;

let pins = [];
let pinStates = {};
let instruction = 0;
let X = 0;
let Y = 0;

let pendingLoad = null;
let memory = new Array(20).fill(0);


function setup() {
    var canvas = createCanvas(WIDTH, HEIGHT);
    canvas.parent("cpu-simulator-canvas")
    rectMode(CENTER);
    textAlign(CENTER, CENTER);

    let canvasX = canvas.position().x;
    let canvasY = canvas.position().y;

    // DBus buttons
    for (let i = 0; i < 8; i++) {
        let x = canvasX + CPW + 60 - i * 20;
        let y = canvasY + CPH + 100;

        let btn = createButton("0");
        btn.parent("cpu-simulator-canvas");
        btn.position(x, y);
        btn.size(20, 20);

        btn.mousePressed(() => togglePin("DB" + i, btn));
        pinStates["DB" + i] = 0;
    }

    // ABus buttons
    for (let i = 0; i < 8; i++) {
        let x = canvasX + CPW + 60 - i * 20;
        let y = canvasY + CPH - 110;

        let btn = createButton("0");
        btn.parent("cpu-simulator-canvas");
        btn.position(x, y);
        btn.size(20, 20);

        btn.mousePressed(() => togglePin("AB" + i, btn));

        pinStates["AB" + i] = 0;
    }

    let clockBtn = createButton("CLK");
    clockBtn.position(canvasX + CPW - 200, canvasY + CPH - 12.5);
    clockBtn.parent("cpu-simulator-canvas");
    clockBtn.size(60, 25);

    clockBtn.mousePressed(() => clock_p());
}


function togglePin(bit, btn) {
    pinStates[bit] = pinStates[bit] === 0 ? 1 : 0;

    btn.html(pinStates[bit]);

    console.log(bit + " = " + pinStates[bit]);
}

function decode(cmd) {
    switch (cmd) {
        case 0x81: return "ADD";
        case 0x42: return "SUB";
        case 0x24: return "MUL";
        case 0x18: return "DIV";

        case 0xFF: return "LDX";
        case 0xFE: return "LDY";
        case 0xFD: return "STX";
        case 0xFC: return "STY";

        default: return "INVALID";
    }
}

function readBus() {
    let value = 0;

    for (let i = 0; i < 8; i++) {
        value |= pinStates["DB" + i] << i;
    }

    return value;
}

function readAddressBus() {
    let value = 0;

    for (let i = 0; i < 8; i++) {
        value |= pinStates["AB" + i] << i;
    }

    return value;
}

function clock_p() {

    let data = readBus();
    let address = readAddressBus();

    if (pendingLoad !== null) {

        if (pendingLoad === "X") X = data;
        if (pendingLoad === "Y") Y = data;

        console.log("LOADED:", pendingLoad, data);

        pendingLoad = null;
        return;
    }

    let command = decode(data);

    switch (command) {

        case "ADD":
            X = (X + Y) & 0xFF;
            break;

        case "SUB":
            X = (X - Y) & 0xFF;
            break;

        case "MUL":
            X = (X * Y) & 0xFF;
            break;

        case "DIV":
            X = Y !== 0 ? Math.floor(X / Y) & 0xFF : 0;
            break;

        case "LDX":
        case "LDY":

            if (address < 20) {
                if (command === "LDX") X = memory[address];
                else Y = memory[address];
            }
            else {
                pendingLoad = command === "LDX" ? "X" : "Y";
                console.log("WAITING FOR DATA:", pendingLoad);
            }

            break;
        case "STX":
            if (address < 20) memory[address] = X;
            break;

        case "STY":
            if (address < 20) memory[address] = Y;
            break;

        default:
            console.log("INVALID COMMAND:", data);
            return;
    }

    console.log("COMMAND:", command);
    console.log("X:", X);
    console.log("Y:", Y);
}
function draw() {
    strokeWeight(1);
    background(255);

    rect(CPW, CPH, 200, 100);
    text("CPU 8-BIT", CPW, CPH);

    strokeWeight(2);

    // DBus PINS
    for (let i = 0; i < 8; i++) {
        line(CPW + 70 - i * 20, CPH + 50,
            CPW + 70 - i * 20, CPH + 100);
    }

    // ABus PINS
    for (let i = 0; i < 8; i++) {
        line(CPW + 70 - i * 20, CPH - 50,
            CPW + 70 - i * 20, CPH - 100);
    }

    line(CPW - 100, CPH, CPW - 150, CPH);

    textAlign(CENTER, CENTER);
    textSize(14);

    text("X: 0x" + X.toString(16).toUpperCase().padStart(2, "0"),
        CPW, CPH - 165);

    text("Y: 0x" + Y.toString(16).toUpperCase().padStart(2, "0"),
        CPW, CPH - 145);

    textAlign(LEFT, CENTER);
    textSize(12);

    text("MEMORY (20 BYTE)", 20, 20);

    for (let i = 0; i < 20; i++) {
        text(
            "0x" + i.toString(16).toUpperCase().padStart(2, "0")
            + " : 0x"
            + memory[i].toString(16).toUpperCase().padStart(2, "0"),
            20,
            40 + i * 18
        );
    }

    textAlign(LEFT, CENTER);
    textSize(12);

    text("INSTRUCTIONS", 440, 30);

    let instructions = [
        "10000001 ADD",
        "01000010 SUB",
        "00100100 MUL",
        "00011000 DIV",
        "11111111 LDX",
        "11111110 LDY",
        "11111101 STX",
        "11111100 STY"
    ];

    for (let i = 0; i < instructions.length; i++) {
        text(instructions[i], 440, 55 + i * 17);
    }

    textSize(10);
    text("NOTES", 430, 210);
    text("1. Math operations use X and Y.", 430, 230);
    text("2. LDX / LDY:", 430, 248);
    text("   ABus < 20: Load from RAM.", 430, 263);
    text("   ABus >= 20: Manual input.", 430, 278);
    text("   1st CLK: Send LDX / LDY.", 430, 293);
    text("   2nd CLK: Set DBus data and CLK.", 430, 308);

    textAlign(CENTER, CENTER);

    textAlign(LEFT, CENTER);
    textSize(12);

    text("ASCII DISPLAY (LAST 10 BYTES)", 20, 400);

    for (let i = 10; i < 20; i++) {

        let value = memory[i];

        let char = (value >= 32 && value <= 126)
            ? String.fromCharCode(value)
            : ".";

        text(
            "0x" + i.toString(16).toUpperCase().padStart(2, "0")
            + "  " + char,
            20,
            425 + (i - 10) * 16
        );
    }

    textAlign(CENTER, CENTER);
}