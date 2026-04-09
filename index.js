const boxes = document.querySelectorAll("#boxes")
let winner = false
let board = Array(9).fill(null)
const winCombinationsBoard = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];
const ticToe = (() => {
    let tic = 0
    let toe = 0
    let ticScore = document.querySelector(".tic")
    let toeScore = document.querySelector(".toe")
    let ticMovement = true
//    let toeMovement = false
    const displayUpdate = (box, index) =>{
        if(box.hasChildNodes()) return;

        const symbol = document.createElement("div")
        symbol.className = "symbol"
        if(ticMovement === true){
            const currentSymbol = "X"
            symbol.innerHTML = currentSymbol
            ticMovement = false
            board[index] = currentSymbol
            ticToe.countWinner(currentSymbol)
        }else{
            const currentSymbol = "O"
            symbol.innerHTML = currentSymbol
            ticMovement = true
            board[index] = currentSymbol
            ticToe.countWinner(currentSymbol)
        }
        box.appendChild(symbol)
    }
    const countWinner = (ticOrToe) => {
        const winCheck = winCombinationsBoard.some(([a, b ,c ]) =>
            board[a] === ticOrToe && board[b] === ticOrToe && board[c] === ticOrToe
        )
        if(winCheck){
            winner = true
            if(ticOrToe === "X") return tic++;
            else return toe++
        }else if (board.every(cell => cell !== null)) {
            tic++
            toe++
            winner = true
        }
        ticScore.innerHTML = tic;
        toeScore.innerHTML = toe;
  }
    const reset = () =>{
        board = Array(9).fill(null);
        winner = false;
        ticMovement = true;
        boxes.forEach(box => box.innerHTML = "");
    }
    return { displayUpdate, reset, countWinner }
})()
boxes.forEach((box, index) =>{
    box.addEventListener("click", () =>{
        if(winner){
            ticToe.reset()
            return;
        }
        ticToe.displayUpdate(box, index)
    })
})
