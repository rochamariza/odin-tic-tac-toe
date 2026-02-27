const boxes = document.querySelectorAll("#boxes")

boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
        const test = document.createElement("div")
        test.className = "test"
        ticToe.displayUpdate(test)
        box.appendChild(test)
    })
})

const ticToe = (() => {
    let tic = 0
    let toe = 0
    let ticMovement = true
//    let toeMovement = false
    const displayUpdate = (object) =>{
        if(ticMovement === true){
            object.innerHTML = "X"
            ticMovement = false
        }else{
            object.innerHTML = "O"
            ticMovement = true
        }
    }
    const count = (object) => object++
    const countWinner = () =>{
        if(tic > toe){
            return tic
        }else{
            return toe
        }
    }
    return { displayUpdate, count, countWinner }
})()