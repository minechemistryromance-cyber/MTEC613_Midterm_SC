// this project depicts my mental states lmfao
// im calm, and then IM NOT



let thoughts = [];
let stressLevel = 0; // 0 = calm, 1 = chaotic
let numThoughts = 60;

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100);
  noStroke();

  // --- louisa said no for loops so here we copy and paste... ---
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
  thoughts.push(makeThought());
}

// generate random shapes, color(hue, sat bri), speed, angel

function makeThought() {
  return {
    x: random(width),
    y: random(height),
    px: 0,
    py: 0,
    size: random(20, 80),
    speed: random(0.5, 3),
    angle: random(TWO_PI),
    shapeType: random(["circle", "triangle", "square"]),
    calmHue: random([160, 180, 200, 210, 230]),
    calmSat: random(40, 70),
    calmBri: random(80, 100),
    chaosHue: random([0, 350, 355, 360]),
    chaosSat: random(85, 100),
    chaosBri: random(40, 90)
  };
}


function draw() {
  if (stressLevel == 0) {
    background(210, 30, 90, 20); // calm blue haze
  } else {
    fill(0, 0, 0, 15);
    rect(0, 0, width, height);
  }

  for (let t of thoughts) {
    drawThought(t);
  }
}

function drawThought(t) {
  push();
  translate(t.x, t.y);

  // if mouse pressed
  // turn into CHAOS MODE
  if (stressLevel == 0) {
    noStroke();
    fill(t.calmHue, t.calmSat, t.calmBri, 60 + 20 * sin(frameCount * 0.02));
    ellipse(0, 0, t.size);
    t.x += sin(frameCount * 0.005 + t.speed) * 0.5;
    t.y += cos(frameCount * 0.004 + t.speed) * 0.5;
  } else {
    strokeWeight(random(0.5, 2));
    if (random() < 0.15) {
      stroke(0, 0, 100, random(10, 30));
    } else if (random() < 0.2) {
      stroke(0, 0, 0, random(70, 100));
    } else {
      stroke(t.chaosHue, t.chaosSat, t.chaosBri, random(80, 100));
    }
    line(t.px, t.py, t.x, t.y);

    fill(t.chaosHue, t.chaosSat, t.chaosBri, random(60, 100));
    rotate(t.angle + frameCount * 0.25);

    if (t.shapeType === "triangle") {
      triangle(-t.size / 2, t.size / 2, 0, -t.size / 2, t.size / 2, t.size / 2);
    } else if (t.shapeType === "square") {
      rectMode(CENTER);
      rect(0, 0, t.size);
    } else {
      ellipse(0, 0, t.size);
    }

    t.px = t.x;
    t.py = t.y;
    t.x += random(-10, 10);
    t.y += random(-10, 10);
  }

  pop();

  if (t.x > width) t.x = 0;
  if (t.x < 0) t.x = width;
  if (t.y > height) t.y = 0;
  if (t.y < 0) t.y = height;
}

function mousePressed() {
  stressLevel = 1 - stressLevel;
}
