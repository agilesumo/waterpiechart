const WASH_MACHINE_PERCENT = 11;
const SHOWER_PERCENT = 14;
const TUB_PERCENT = 15;
const TOILET_PERCENT = 28;
const TAP_PERCENT = 32;

let labels = [
  WASH_MACHINE_PERCENT + "%",
  SHOWER_PERCENT + "%",
  TUB_PERCENT + "%",
  TOILET_PERCENT + "%",
  TAP_PERCENT + "%",
]; // Labels for each slice

let angles = [
  WASH_MACHINE_PERCENT,
  SHOWER_PERCENT,
  TUB_PERCENT,
  TOILET_PERCENT,
  TAP_PERCENT,
]; // Percentages for each slice

let colors = ["#fa6666", "#c1f28d", "#7499f7", "#f2e68d", "#d58df2"]; // Colors for each slice
let diameter = 320; // Diameter of the pie chart

function setup() {
  createCanvas(512, 512);
  noLoop();
}

function draw() {
  //background(220);
  //Light Silver background
  background(217, 217, 217);
  let lastAngle = 0;
  for (let i = 0; i < angles.length; i++) {
    let angle = map(angles[i], 0, 100, 0, TWO_PI); // Convert the percentage to an angle
    fill(colors[i]);
    stroke(1);
    strokeWeight(1);
    arc(
      width / 2,
      height / 2,
      diameter,
      diameter,
      lastAngle,
      lastAngle + angle,
      PIE
    );
    let labelX = width / 2 + cos(lastAngle + angle / 2) * (diameter / 4);
    let labelY = height / 2 + sin(lastAngle + angle / 2) * (diameter / 4);
    textAlign(CENTER, CENTER);
    fill(0);
    textSize(16);
    text(labels[i], labelX, labelY);
    lastAngle += angle;
  }
  textSize(14);
  textAlign(CENTER);

  text("Household Water Usage", 256, 40);
  fill(colors[4]);
  square(20, 475, 20);
  fill(0);
  text("Tap", 60, 485);

  fill(colors[3]);
  square(90, 475, 20);
  fill(0);
  text("Toilet", 140, 485);

  fill(colors[2]);
  square(175, 475, 20);
  fill(0);
  text("Bath", 225, 485);

  fill(colors[1]);
  square(260, 475, 20);
  fill(0);
  text("Shower", 310, 485);

  fill(colors[0]);
  square(360, 475, 20);
  fill(0);
  text("Washing Machine", 445, 485);
}
