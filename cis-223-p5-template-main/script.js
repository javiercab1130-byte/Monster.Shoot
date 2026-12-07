

//PART OF TOPDOWN SHOOTER CODE WAS USED by Caleb Foss
//CODE CAN BE FOUND IN CANVAS MODULES


//timer
let timer = 60; 
let starting;


// PART OF ORIGINAL CODE
class Player {
    constructor(xPos, yPos) {
        // Player position via X-axis and Y-axis
        this.position = {
            x: xPos,
            y: yPos
        };
        // Direction player is facing in degrees
        this.angleDegrees = 0;

        this.health = 100; //health of player

        // Circle size in diameter
        this.size = 30;
        this.PlayerMovementRadius = {
            width: 500,
            height: 500
        }



        this.moveSpeed = 5.6;

        // Velocity of player on X-axis and Y-axis
        this.velocity = {
            x: 0,
            y: 0
        };

        this.keyMap = {
            up: "w",
            down: "s",
            left: "a",
            right: "d"
        };

        // Create a set for held keys
        // in temporary constant
        const keysHeld = new Set();

        // Add pressed key to set
        document.addEventListener("keydown", function (evt) {
            keysHeld.add(evt.key);
        });

        // Remove pressed key to set
        document.addEventListener("keyup", function (evt) {
            keysHeld.delete(evt.key);
        });

        // Store set in this object
        this.keysHeld = keysHeld;

        
    }
    
    update(){
        this.velocity.x = 0;
        this.velocity.y = 0;

        // Change velocity based on WASD keys down
        if (this.keysHeld.has(this.keyMap.up)){
            this.velocity.y += -this.moveSpeed;
        } 
        if (this.keysHeld.has(this.keyMap.down)){
            this.velocity.y += this.moveSpeed;
        }
        if (this.keysHeld.has(this.keyMap.right)){
            this.velocity.x += this.moveSpeed;
        }
        if (this.keysHeld.has(this.keyMap.left)){
            this.velocity.x += -this.moveSpeed;
        }
        

       
    

        // Move position based on velocity
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;

        //arena hit box
        let radius = this.size / 2;

        
        if (this.position.x - radius < 50) {
        this.position.x = 50 + radius;
        }

        
        if (this.position.x + radius > 450) {
        this.position.x = 450 - radius;
        }

        
        if (this.position.y - radius < 200) {
        this.position.y = 200 + radius;
        }

        
        if (this.position.y + radius > 440) {
        this.position.y = 440 - radius;
        }

       
    }
    
    render() {
        // Save current transformation
        push();
        // Move origin to position
        translate(this.position.x, this.position.y);
        
        // Rotate coordinates
        rotate(this.angleDegrees);
        //area for player movement
             
        // Draw player
        circle(0, 0, this.size);

        // Draw border around player
        stroke("white");
        
        // Restore transformation (so that other things are not rotated)
        pop();
        

    } 
}
class Monster {
    constructor(x, y) {
        //where the monster is placed
        this.x = x;
        this.y = y;
        
    }

    render() {
        push();
        translate(this.x, this.y);

        fill("black");
        circle(0, 0, 200);

        fill("white");
        arc(0, 50, 120, 60, 0, 180);

      
        stroke("black");
        line(-25, 45, -25, 85);
        line(0, 45, 0, 85);
        line(25, 45, 25, 85);

        fill("white");
        ellipse(0, 0, 150, 80);

        fill("black");
        circle(0, 0, 50);

        fill("maroon");
        circle(0, 0, 40);

        fill("red");
        circle(0, 0, 30);

        fill("black");
        ellipse(0, 0, 12, 19);

        pop();
        
    }
}

class MonsterProjectile {
    constructor(x, y) {
        //where the projectile is placed
        this.x = x;
        this.y = y;

        //speed and size of projectile
        this.speed = 5;
        this.radius = 5;
    }

    update(player) {
        let x = player.position.x - this.x;
        let y = player.position.y - this.y;
        let dist = Math.hypot(x, y);

        //tracks the player
        if (dist > 0) {
            this.x += (x / dist) * this.speed;
            this.y += (y / dist) * this.speed;
        }
    }

    render() {
        fill("white");
        noStroke();
        circle(this.x, this.y, this.radius * 2);
    }
    checkCollision(player) {
    let x = player.position.x - this.x;
    let y = player.position.y - this.y;

    let distance = Math.hypot(x, y);

    if (distance < player.size / 2 + this.radius) {
        player.health -= 25;

        // Move projectile back to its starting position
        this.x = 250;
        this.y = 100;
    }
}
}

//makes the player appear   || PART OF ORIGINAL CODE
const playerObj = new Player(250, 280); 
//makes monster appear
const monsterObj = new Monster(250, 100);
//makes projectile appear
const projectileObj = new MonsterProjectile(250, 100);

function setup() {
    createCanvas(500, 500);
    angleMode(DEGREES);

    //timer
    starting = millis(); 
   
}

function draw() {
    background("black");

    //draws the arena.
    noFill();
    stroke("white");
    strokeWeight(2);
    rect(50, 200, 400, 240);

    //renders the monster and projectile

    monsterObj.render();

    projectileObj.update(playerObj);

    projectileObj.checkCollision(playerObj);

    projectileObj.render(); 

    //Makes the plauyer appear.
    playerObj.update();
    playerObj.render();


    //timer
    timer = 60 - Math.floor((millis() - starting) / 1000);

    timer = Math.max(0, timer);

    fill("white");
    textSize(20);
    text("Time: " + timer, 350, 30);

    //shows the health
    fill("white");
    textSize(20);
    text("HP: " + playerObj.health, 50, 30);

    //if health is 0, player loses
   if (playerObj.health <= 0) {
    alert("Game over!");

    
}

// player wins if timer is 0
else if (timer <= 0) {
    alert("You survived! You win!");
}
}
