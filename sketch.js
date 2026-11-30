let offset = 0;

function setup() {
  const canvas = createCanvas(400, 300);
  canvas.parent('art');
  colorMode(HSB, 360, 100, 100);
  angleMode(DEGREES);
}

function draw() {
  background(250, 15, 15);
  translate(width / 2, height / 2);
  rotate(offset);
  for (let currentRotation = 0; currentRotation < 360; currentRotation += 30) {
    const hue = (currentRotation + offset * 2) % 360;
    fill(hue, 75, 100);
    noStroke();
    circle(100, 0, 34);
    rotate(30);
  }
  offset += 1;
}
