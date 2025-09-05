let angleRotate = 0; // rotation angle

function setup() {
  createCanvas(700, 700);
  angleMode(DEGREES);
}

function draw() {
  background(0);
  translate(width / 2, height / 2);

  // Tilt based on mouse Y position
  let tilt = map(mouseY, 0, height, 0.3, 1); 
  scale(0.7, tilt * 0.7)

  // Rotate the whole Pookkalam
  rotate(angleRotate);
  angleRotate += 0.1; // rotation speed
  if (angleRotate >= 360) {
    angleRotate = 0;
  }

  // ---------------- Center Circle ----------------
  fill("#FFD700"); // gold
  noStroke();
  circle(0, 0, 640);

  // ---------------- Layer 1: Orange petals ----------------
  fill("#FF7F00"); // orange
  for (let i = 0; i < 16; i++) {
    push();
    rotate(i * 360 / 16);
    ellipse(0, -90, 50, 120);
    pop();
  }

  // ---------------- Layer 2: Red petals ----------------
  fill("#FF2400"); // bright red
  for (let i = 0; i < 24; i++) {
    push();
    rotate(i * 360 / 24);
    ellipse(0, -150, 40, 100);
    pop();
  }

    // ---------------- Layer 3: Orange petals (was pink) ----------------
 // ---------------- Layer 3: Orange petals (was pink) ----------------
  fill("#FF7F00"); // orange
  for (let i = 0; i < 32; i++) {
    push();
    rotate(i * 360 / 32);
    ellipse(0, -230, 40, 110); // bigger orange layer
    pop();
  }



  // ---------------- Outer White border ----------------
  noFill();
  stroke("white");
  strokeWeight(6);
  circle(0, 0, 640);


// ---------------- Happy Onam Message ----------------
  resetMatrix(); // reset so text is not rotated/tilted
  fill("#FFD700"); // gold text
  textSize(32);
  textAlign(CENTER, CENTER);
  text("🌸 Happy Onam 🌸", width / 2, height - 40);
}
