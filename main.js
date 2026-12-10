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

for (let y = 0; y < map.length; y++) {
    const row = map[y];
    console.log(row);
}