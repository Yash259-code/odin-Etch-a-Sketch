const container = document.querySelector(".container");
const button = document.querySelector("button");

function addColor(e){
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    e.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

function newGrid(){
    const input = prompt("Enter the number of squares per side for new grid: ")
    if(input === null)
        return;
    const number = Number(input);
    if(!Number.isInteger(number) || number < 0 || number > 100){
        alert("Invalid input! Enter a whole number between 1 and 100")
        return;
    }
    container.replaceChildren();
    createGrid(number);
}

function createGrid(num){
    for(let i = 0; i < num; i++){
        const row = document.createElement("div");
        row.classList.add("row");
        for(let j = 0; j < num; j++){
            const box = document.createElement("div");
            box.classList.add("box");
            box.addEventListener("mouseenter", addColor);
            row.appendChild(box);
        }
        container.appendChild(row);
    }
}

button.addEventListener("click", newGrid);
createGrid(16);