// //Create an array
// let a=[1,2,"Bhanu",66,"Ajay","Baji",null,{},[]]
// console.log(a.length);//length function
//create an array use map function in an array
let z=[5,6,7,8,9];
const prime=n=>{
  if (n<2) return false;
   for(let i=2;i<=Math.sqrt(n);i++){
	if(n%i==0)
	return false
   }
   return true;
}
const result=z.map(prime)
console.log(result);


// //Create an array use filter function
// let n=[1,2,3,4,5];
// const double=n.filter(n=>n%2==0);
// console.log(double);
// let c=[1,2,3,4,5];
// const b=c.reduce((res,val)=>res+val)
// console.log(b);
// const som=c.some(c=>c%2==0);
// console.log(som);




