//Alterning array-->Modifying it content like inserting updating deleting the data
//push
let a=[1,2,3,4,5];
let b=a.push(10,20,30);//Appending the elements ton the last position
console.log(a);
let c=a.pop();//It removes the last postion of index value
console.log(a);
let d=a.shift();//It removes the first positional element
console.log(d);
console.log(a);
let e=a.unshift(66);//Element is added at first position
console.log(a);

console.log(a.sort());
console.log(a.splice(1,4));//Removes the elements from one position anotgher position

console.log(a.fill(10));//Fills the 

// let p=[1,5,6,3,2];
// p.sort()
// console.log(p)
let j=[1,2,3,4,5,6]
console.log(j.reverse());
console.log(j.copyWithin(4,1,3));//
//create  a new array methods
//slice(),concat(),flat(),spread of()
let z=[1,2,3,4,5,6,7]
console.log(z.slice(1,5));
let v=[8,9,10]
console.log(z.concat(v));
let arr=[0,[5,9],3,[78],10]
console.log(arr.flat());
console.log(...[arr.indexOf(3)]);







