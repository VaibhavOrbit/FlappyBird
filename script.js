async function main(){
    const canvas = document.getElementById("gameCanvas"); 
    const ctx = canvas.getContext("2d");
    let y = 0;
    let  yVelocity = 0; 
    let yAcc = 9.8;

    const bird = new Image(); 
    bird.src = "bird.png";
    let pipes = []
    

    function addPipes() { 
        let topHeight =  Math.floor(Math.random() * 300) + 50    //range betewwm   50 <  X < 300 
        let gapHeight =  150; 
        let bottomY   =  topHeight + gapHeight; 


        pipes.push({
            x: canvas.width,
            topHeight,
            bottomY
        })


    }
    addPipes(); 

   
 
    document.onkeydown = function(){
        yVelocity = -30; 
    }

    
    while(true){

        yVelocity += 0.33 * yAcc; 
        y += yVelocity * 0.33; 

        if(y>canvas.height - 100){
             y = 0,
             yVelocity = 0
        }

        ctx.clearRect(0,0, canvas.width, canvas.height);  //review thi: 
        
        ctx.drawImage(bird, 10, y, 100, 100);


        for(let i = 0; i<pipes.length; i++){
            const p = pipes[i]; 
            ctx.fillRect(p.x-100, 0, 100, p.topHeight)
            ctx.fillRect(p.x-100, p.bottomY, 100 , canvas.height - p.bottomY); 
            p.x -= 2; 
         
        
            
        }

        if (pipes[pipes.length - 1].x < canvas.width - 300) {
            addPipes();
        }; 

        
        await new Promise(r => setTimeout(r, 33));
    }
    
}

main();

