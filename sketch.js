let offset = 0;

function setup() {
  let cnv = createCanvas(min(windowWidth - 40, 400), min(windowWidth - 40, 400));
  cnv.parent(document.body);
  colorMode(HSB, 360, 100, 100);
  angleMode(DEGREES);
}

function draw() {
  background(0);
  translate(width / 2, height / 2);

  let rotationPerLoop = 30;
  rotate(offset);

  for (let currentRotation = 0; currentRotation < 360; currentRotation += rotationPerLoop) {
    let hue = (currentRotation + offset * 2) % 360;
    fill(hue, 100, 100);
    circle(min(width,height)*0.375, 0, 50);
    rotate(rotationPerLoop);
  }

  offset += 1;
}

function windowResized() {
  resizeCanvas(min(windowWidth - 40, 400), min(windowWidth - 40, 400));
}
