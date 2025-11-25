const numbers = [5, 2, 9, 1, 7, 3];



const nums = [4, 1, 8, 3, 6, 2];



function getAverage(values) {
let total = 0;


for (let i = 0; i < values.length; i++) {
total += values[i];
}


return total / values.length;
}


const avg = getAverage(nums);
console.log("Průměr:", avg);



const aboveAvg = nums.filter(n => n > avg);
console.log("Nad průměrem:", aboveAvg);



const sorted = aboveAvg.sort((a, b) => a - b);
console.log("Výsledek:", sorted);