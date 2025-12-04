const file = Bun.file("./input")
const text = await file.text();

let currentDial = 50;
let numZeros = 0;

text.split("\n").forEach((line) => {
    const rotatingLeft = line.startsWith("L");
    let num = Number(line.substring(1));

    if (rotatingLeft) {
        currentDial += num;
    } else {
        currentDial -= num;
    }

    currentDial = Math.abs(currentDial);
    if (currentDial > 99) currentDial = 50 + (currentDial % 99);

    console.log(currentDial)

    if (currentDial == 0) {
        numZeros++;
    }
})

console.log(numZeros)
