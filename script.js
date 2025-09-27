async function main() {
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d"); 
    let y = 0; 
    let yVelocity = 0; 
    let yAcc = 9.8; 

     const pipes = [];
    const gapHeight = 150;

    
    function addPipes() {
        let topHeight = Math.floor(Math.random() * 300) + 50; 
        let yBottom = topHeight + gapHeight;
    

        pipes.push({
            x: canvas.width, 
            topHeight, 
            yBottom

        })

    }
    addPipes()



  const bird = new Image();
    bird.src = "bird.png"; 
    await new Promise(r => bird.onload = r); 


    document.onkeydown = function () {
        yVelocity = -30;
    }



    while(true) { //infinite loop

        yVelocity += 0.33 * yAcc; 
        y += yVelocity * 0.33;

        if(y > canvas.height - 100) {
            y = 0;
            yVelocity = 0;
        }
        
        
       // Clear screen
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // box
        ctx.drawImage( bird,10, y, 100, 100);

        for(let i = 0; i<pipes.length; i++){
            const p = pipes[i]; 

            

        }






        await new Promise(r => setTimeout(r, 33))

    }
    
}

main()