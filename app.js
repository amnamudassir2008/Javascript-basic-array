// Students name
document.writeln(`<h2> Problem 1 </h2><br>`);
let studentsname = [" Amna ", " Saadiya ", " Kashaf ", " Laiba ", " Eman " ];
document.writeln(`${studentsname} <br>`);

// Using push for add new student at the end
document.writeln(`<h2> Problem 2 </h2><br>`);
studentsname.push("Ramla");
document.writeln(`${studentsname}<br>`);

// Using Pop for remove the last student
document.writeln(`<h2> Problem 3 </h2><br>`);
studentsname.pop();
document.writeln(`${studentsname}<br>`);

// Using unshift
document.writeln(`<h2> Problem 4 </h2><br>`);
studentsname.unshift("Fatima");
document.writeln(`${studentsname}<br>`);

// Using shift
document.writeln(`<h2> Problem 5  </h2><br>`);
studentsname.shift();
document.writeln(`${studentsname}<br>`);

// Final Answer
document.writeln(`<h2> Problem  6 </h2><br>`);
document.writeln(`${studentsname}<br>`);



