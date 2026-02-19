//No size is declared here
var a=[1,2,3,4,5,6]
let b=a.find(x=>x>4)//It uses the find the element position and it will give the result
console.log(b);
let c=a.indexOf(5);//It will give -1 when you give null value
console.log(c);
let e=a.includes(4)//It returna a boolena value
console.log(e);
let f=a.findIndex(x=>x==5);//It will give index value 
console.log(f);
console.log(a);
