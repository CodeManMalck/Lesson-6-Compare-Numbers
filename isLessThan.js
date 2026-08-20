// Write a function that returns true if a is less than b
// Example: 4,6 -> true
//         10,9 -> false
export function isLessThan(a, b) {
  
  if (a < b) {

    return true;

  }

  if (a > b) {

    return false;
    
  }

}


// Call the isLessThan function (try doing this yourself!)

console.log(isLessThan(4,7));

// After you've tried your function with different inputs, comment out any
// lines that print to the console in this file and run the tests!

// can you write this function in a single line?

var isLessthan2 = (a,b) => a < b;

console.log(isLessthan2(7,1));