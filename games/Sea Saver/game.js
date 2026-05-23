// Suzdavame promenlivi
//let fX, fY;
//let bX, bY, bX1, bY1, bX2, bY2, bX3, bY3;
let tX1,tX2,tX3,tX4,tX5,tX6,tY1,tY2,tY3,tY4,tY5,tY6,tochki,play;
let bubbles = [];
let points = 0;
let lives = 5;
let gameRunning = true;
function init() 
{
    // Kodut tuk se izpulnqva vednuj v nachaloto
	play=0;
	bubbles = [];
    points = 0;
    lives = 5;
    gameRunning = true;
	tX1=Math.random() * (740 - 0) + 0;
	tX2=Math.random() * (740 - 0) + 0;
	tX3=Math.random() * (740 - 0) + 0;
	tX4=Math.random() * (740 - 0) + 0;
	tX5=Math.random() * (740 - 0) + 0;
	tX6=Math.random() * (740 - 0) + 0;
	tY1=-30;
	tY2=-130;
	tY3=-230;
	tY4=-330;
	tY5=-430;
	tY6=-530;
	tochki=0;
}
	function drawText(text, x, y, color = "white", font = "20px Arial") {
		context.font = font;
		context.fillStyle = color;
		context.fillText(text, x, y);
	}
function update()
 {
    // Kodut tuk se izpulnqva (okolo) 100 puti v sekunda
	if(gameRunning==true){
	   if(play==1){
	tY1=tY1+2;
	tY2=tY2+2;
	tY3=tY3+2;
	tY4=tY4+2;
	tY5=tY5+2;
	tY6=tY6+2;
	
	if(mouseY > tY1){
		if(mouseX > tX1){
			if(mouseY < tY1+60){
				if(mouseX < tX1+60){
				tochki=tochki+1;
				console.log(tochki);
				tY1=-30;
				tX1=Math. random() * (740 - 0) + 0;
				}
			}
		}
	}
	if(mouseY > tY2){
		if(mouseX > tX2){
			if(mouseY < tY2+60){
				if(mouseX < tX2+60){
				tochki=tochki+1;
				console.log(tochki);
				tY2=-130;
				tX2=Math. random() * (740 - 0) + 0;
				}
			}
		}
	}
	if(mouseY > tY3){
		if(mouseX > tX3){
			if(mouseY < tY3+60){
				if(mouseX < tX3+60){
				tochki=tochki+1;
				console.log(tochki);
				tY3=-230;
				tX3=Math. random() * (740 - 0) + 0;
				}
			}
		}
	}
	if(mouseY > tY4){
		if(mouseX > tX4){
			if(mouseY < tY4+60){
				if(mouseX < tX4+60){
				tochki=tochki+1;
				console.log(tochki);
				tY4=-330;
				tX4=Math. random() * (740 - 0) + 0;
				}
			}
		}
	}
	if(mouseY > tY5){
		if(mouseX > tX5){
			if(mouseY < tY5+60){
				if(mouseX < tX5+60){
				tochki=tochki+1;
				console.log(tochki);
				tY5=-430;
				tX5=Math. random() * (740 - 0) + 0;
				}
			}
		}
	}
	if(mouseY > tY6){
		if(mouseX > tX6){
			if(mouseY < tY6+60){
				if(mouseX < tX6+60){
				tochki=tochki+1;
				console.log(tochki);
				tY6=-530;
				tX6=Math. random() * (740 - 0) + 0;
				}
			}
		}
	}
	if(tY1>=420){
		tY1=-30;
		lives=lives-1;
	}
	if(tY2>=420){
		tY2=-130;
		lives=lives-1;
	}
	if(tY3>=420){
		tY3=-230;
		lives=lives-1;
	}
	if(tY4>=420){
		tY4=-330;
		lives=lives-1;
	}
	if(tY5>=420){
		tY5=-430;
		lives=lives-1;
	}
	if(tY6>=420){
		tY6=-530;
		lives=lives-1;
	}

	} 
	if(lives<=0){
		gameRunning=false;
		play=2;
	}
	}
}
function draw() 
{
    // Tuk naprogramirai kakvo da se risuva
	if(play==0){
		drawImage(waterstart,0,0,800,600);
	}
	if(play==2){
		drawImage(waterend,0,0,800,600);
	}
	if(play==1){
    drawImage(water, 0, 0, 800, 600);
	}
	if(play==1){
		if(lives>=1){
		drawImage(heartSmall,755,0,30,30);
	}
	if(lives>=2){
		drawImage(heartSmall,710,0,30,30);
	}
	if(lives>=3){
		drawImage(heartSmall,665,0,30,30);
	}
	if(lives>=4){
		drawImage(heartSmall,620,0,30,30);
	}
	if(lives>=5){
		drawImage(heartSmall,620,0,30,30);
	}
	drawImage(trash, tX1, tY1, 60, 60);
	drawImage(trash, tX2, tY2, 60, 60);
	drawImage(trash, tX3, tY3, 60, 60);
	drawImage(trash, tX4, tY4, 60, 60);
	drawImage(trash, tX5, tY5, 60, 60);
	drawImage(trash, tX6, tY6, 60, 60);
	}
	
}
function mouseup() 
{
    console.log("Mouse clicked at", mouseX, mouseY);
}

function keyup(key) 
{
    console.log("Pressed", key);
	if(key==13){
		if(play==0){
			play=1;
		}
	}
}
