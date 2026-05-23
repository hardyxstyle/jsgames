// Suzdavame promenlivi
let brrX, brrY, brrX1, brrY1, brrX2, brrY2, brrX3, brrY3, fX, fY, bX, bY, bX1, bY1, bX2, bY2, bX3, bY3,stopit;
let jivoti,score,pochni,skorost,x,y;
function drawText(text,x,y,color ="white", font="20px Arial" ){
	context.font = font;
	context.fillStyle = color;
	context.fillText(bachka,100,50);
}
function init() 
{
    // Kodut tuk se izpulnqva vednuj v nachaloto
    fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;//барел 1
	brrY = 340;
	brrX1 = 405;//барел2
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	stopit=0;
	jivoti = 3;
	start=0;
	score=0;
	pochni=0;
	skorost=0;
}
function update()
 {
    // Kodut tuk se izpulnqva (okolo) 100 puti v sekunda
	if(pochni==1){
		stopit=0;
	}
   if(start==0){
	   stopit=2
   }
   if(start<0){
	   stop;
   }
   if(stopit==0){
   bX = bX - 1.5;
   brrX = brrX - 1.5;
   bX1 = bX1 - 1.5;
   brrX1 = brrX1 - 1.5;
   bX2 = bX2 - 1.5;
   brrX2 = brrX2 - 1.5;
   brrX3 = brrX3 - 1.5;
   bX3 = bX3 - 1.5;
   fY = fY + 1;
   }
   if(stopit==0){
   if(skorost=1){
	bX = bX + 1;
	brrX = brrX + 1;
	bX1 = bX1 + 1;
	brrX1 = brrX1 + 1;
	bX2 = bX2 + 1;
	brrX2 = brrX2 + 1;
	brrX3 = brrX3 + 1;
	bX3 = bX3 + 1;
   }
}
   if(jivoti==0){
	   stopit=1;
   }
    if (fY + 80 > 600){
	   fY= 520; 
	}
	if (fY < 0){
        fY = 0;
	}
	 if(areColliding(fX,fY, 40, 40,brrX, brrY, 40, 260)){
        jivoti=jivoti-1;
    fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
	  }
	  
	  if(areColliding(fX,fY, 40, 40,bX, bY, 40, 180)){
        jivoti=jivoti-1;
    fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
	  }
	 if(areColliding(fX,fY, 40, 40,brrX1, brrY1, 40, 150)){
        jivoti=jivoti-1;
    fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 870;
	bY3 = 260;
	brrX3 = 870;
	brrY3 = 0;
	skorost=1
	  }

	 if(areColliding(fX,fY, 40, 40,bX1, bY1, 40, 290)){
         jivoti=jivoti-1;
	fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
	  }
		   
	 if(areColliding(fX,fY, 40, 40,bX2, bY2, 40, 320)){
         jivoti=jivoti-1;
	fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
	  }
			   
	 if(areColliding(fX,fY, 40, 40,brrX2, brrY2, 40, 120)){
         jivoti=jivoti-1;
	fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
		   
	 }
   if(areColliding(fX,fY, 40, 40,bX3, bY3, 40, 340)){
        jivoti=jivoti-1;
	fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
				  
	 }
	 if(areColliding(fX,fY, 40, 40,brrX3, brrY3, 40, 100)){
         jivoti=jivoti-1;
	fX = 100;
    fY = 200;
	bX = 230;
	bY = 0;
	brrX = 230;
	brrY = 340;
	brrX1 = 405;
	brrY1 = 0;
	bX1 = 405;
	bY1 = 310;
	bX2 = 610;
	bY2 = 0;
	brrX2 = 610;
	brrY2 = 480;
	bX3 = 840;
	bY3 = 260;
	brrX3 = 840;
	brrY3 = 0;
	skorost=1
	 }
   if(bX == -40)
   {
	   score=score+1;
	   bX = 800;
   }
   if(brrX == -40)
   {
	   score=score+1;
	   brrX = 800;
   }
   if(bX1 == -40)
   {
	   score=score+1;
	   bX1 = 800;
   }
   if(brrX1 == -40)
   {
	   score=score+1;
	   brrX1 = 800;
   }
   if(bX2 == -40)
   {
	   score=score+1;
	   bX2 = 800;
   }
   if(brrX2 == -40)
   {
	   score=score+1;
	   brrX2 = 800;
   }
   if(bX3 == -40)
   {  
	score=score+1;
	bX3 = 800;
   }
   if(brrX3 == -40)
   {
	   if(jivoti<3){
		   jivoti=jivoti+1;
	   }
	   brrX3 = 800;
	   
   }
}

function draw() 
{
    // Tuk naprogramirai kakvo da se risuva

    drawImage(back, 0, 0, 800, 600);
	drawImage(fish, fX, fY, 60, 70);
	drawImage(box, bX, bY, 40, 180);
	drawImage(barrelRed, brrX, brrY, 40, 260);
	drawImage(barrelRed, brrX1, brrY1, 40, 150);
	drawImage(box, bX1, bY1, 40, 290);
	drawImage(box, bX2, bY2, 40, 320);
	drawImage(barrelRed, brrX2, brrY2, 40, 120);
	drawImage(barrelRed, brrX3, brrY3, 40, 100);
	drawImage(box, bX3, bY3, 40, 340);
if(stopit==1){
	drawImage(backWavesEnd,0,0,800,600);
} 
if(stopit==2){
  drawImage(backWaves,0,0,800,800);
    }
	if(stopit==0 || stopit==3){
		if(jivoti>=1)
		drawImage(heartSmall,755,0,30,30);
	}
	if(stopit==0 || stopit==3){
		if(jivoti>=2)
		drawImage(heartSmall,710,0,30,30);
	}
	if(stopit==0 || stopit==3){
		if(jivoti==3)
		drawImage(heartSmall,665,0,30,30);
	}
}
function mouseup() 
{
    // Pri klik s lqv buton - pokaji koordinatite na mishkata
    console.log("Mouse clicked at", mouseX, mouseY);
}
function keyup(key) {
    // Pechatai koda na natisnatiq klavish
    console.log("Pressed", key);
	if(key == 32)
	{
	   fY = fY - 60;
   }
    if(key==13){
		if(start==0){
    stopit=0;
}
	start=start+1;
  }
}
