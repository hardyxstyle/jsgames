// Suzdavame promenlivi
let noteX, noteY, paddleX, paddleY,staroPaddleY;
let skorostNota = 2;
let tochki = 0;
function init() {
    // Kodut tuk se izpulnqva vednuj v nachaloto
    noteX = 800;
    noteY = 0;
    paddleX = 0;
    paddleY = 0;
}
function update() {
    noteX = noteX - skorostNota;
    if (noteX < 0){
        if (noteY >= paddleY){
           if(noteY <= paddleY){
            tochki = tochki +1;
                console.log(tochki);
           }
           else {
            skorostNota = skorostNota - 1;
            console.log("izpusna notata");
           }
        }
        if (skorostNota <=10){
            skorostNota += 1;
        }
        
        noteX = 800;
        if (noteY <=0){
            noteY = 300;
        }
        else{
            noteY = 0;
        }
    }

   

}
function draw() {
    // Tuk naprogramirai kakvo da se risuva
    drawImage(backCactus, 0, 0, 800, 600);
    drawImage(note, noteX, noteY, 70, 300);
    drawImage(paddle, paddleX, paddleY, 20,300);
}
function mouseup() {
    // Pri klik s lqv buton - pokaji koordinatite na mishkata
    console.log("Mouse clicked at", mouseX, mouseY);
    
    
}
function keyup(key) {
    // Pechatai koda na natisnatiq klavish
    console.log("Pressed", key);
   staroPaddleY = paddleY;
    if (staroPaddleY >= 300)
    {
        paddleY = 0;
        
    }
    if (staroPaddleY <= 0){
        paddleY = 300;
    }
}

