console.log("*********** Level 1 ***************");
// Level one : Bitwise Operations

function bitwiseAND(a, b) {
  return (a & b).toString(2);
}

function bitwiseOR(a, b) {
  return (a | b).toString(2);
}

function bitwiseXOR(a, b) {
  return (a ^ b).toString(2);
}

console.log(" AND : ", bitwiseAND(6, 23)); // 110
console.log(" OR : ", bitwiseOR(6, 23)); // 10111
console.log(" XOR : ", bitwiseXOR(6, 23)); // 10001

/* in the second we just remove toString function and change the values to 7 , 12 
    the output : 4,15,11
    function bitwiseAND(a, b) {
        return a & b; 
    }
    output : 4
*/

console.log("*********** Level 2 ***************");

// Level 2 : A Redundant Function

function redundant(str) {
  return function () {
    return console.log(str);
  };
}

const f1 = redundant("apple");
const f2 = redundant("pear");
const f3 = redundant("");
console.log(typeof f1); // function
f1(); // apple
f2(); // pear
f3(); // ""

console.log("*********** Level 3 ***************");

// Get note distribution

const students = [
  {
    name: "Steve",
    notes: [5, 5, 3, -1, 6],
  },
  {
    name: "Jhon",
    notes: [3, 2, 5, 0, -3],
  },
];

function getNotesDistribution(students) {
  return students
    .flatMap((student) => student.notes)
    .filter((note) => note >= 1 && note <= 5)
    .reduce((acc, note) => {
      acc[note] = (acc[note] || 0) + 1;
      return acc;
    }, {});
}
const res = getNotesDistribution(students);

console.log(res);
