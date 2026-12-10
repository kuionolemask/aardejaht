console.log("mäng algas");

const playerName = "peeter";

console.log(playerName);

let playerX = 2;
let playerY = 0;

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
const cell = document.createElement("div");
cell.className = "cell";
board.appendChild(cell);

for (let y = 0; y < map.length; y++) {
    let row = map[y];
    console.log(row);

    for (let x = 0; x < row.length; x++) {
        let tile = row[x];   
        console.log("x = " + x + " y = " + y + " : " + tile);
    }
}