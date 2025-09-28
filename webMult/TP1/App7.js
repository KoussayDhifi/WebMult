const notes = [12, 5, 17, 9, 20];


const avg = notes.reduce ( (sum, num) => sum+num, 0)

notes.sort( (a,b) => b-a);

const filtered = notes.filter((num) => {
    return num >= 10;
});



console.log("avg: " + avg);
console.log("sorted: " + notes);
console.log("filtered: " + filtered);