console.log("mäng algas");

const playerName = "peeter";

console.log(playerName);

let playerX = 2;
let playerY = 1;

console.log(playerName + " on asukohal x= " + playerX + " y= " + playerY);

const row = "#,,,#,T##,,"
const length = row.length;

console.log("Rea pikkus on " + length);

const map = [
    "###########",
    "#,,,,#,,,##",
    "#,##,,,#,T#",
    "#,#,,,##.##",
    "#,,,#,,,,##",
    "###########",
]


const board = document.getElementById("board");
board.style.gridTemplateColumns = `repeat(${map[0].length}, 50px)`;
for (let y = 0; y < map.length; y++) {
    let row = map[y];
    console.log(row);

    for (let x = 0; x < row.length; x++) {
        let tile = row[x]; 
        const cell = document.createElement("div");
        cell.className = "cell";
            
        if (tile === "#") {
            cell.classList.add("wall");
        }
    
    if (tile === "T") {
        cell.textContent = "💰";
    }
    if (x === playerX && y === playerY) {
        cell.textContent = "🤪";
    }
    board.appendChild(cell);
}
}