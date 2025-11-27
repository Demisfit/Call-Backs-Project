/*******************************************************************************
Write a function `minValueCallback` that accepts an array and an optional callback as arguments.
If a callback is not passed in, then the function should return the smallest
value in the array. If a callback is passed in, then the function should return
the result of the smallest value being passed into the given callback.

Examples:
console.log(minValueCallback([64, 25, 49, 9, 100]));             // 9
console.log(minValueCallback([64, 25, 49, 9, 100], Math.sqrt));  // 3

*******************************************************************************/

let minValueCallback = function(array, cb) {
    if (cb === undefined) {
        let min = array.reduce(function (acc, el) {
  if (acc < el) {
    return acc;
  } else {
    return el;
  }
});
return min;
    }
    let callBackMin = array.reduce(function(acc, el){
        let col = cb(el)
        if(acc < col) {
            return acc;
        } else{
            return col;
        }
    })
   return callBackMin;
};






/*****************DO NOT MODIFY ANYTHING UNDER THIS  LINE**********************/
module.exports = minValueCallback;
