// //Function expression
// /*var a=function () {
// 	console.log("I am bhanu");
// }
// console.log(a());*/
// //Arrow function
// const name=()=>{return "Bhanu"}
// console.log(name());

// const c=(a,b)=>a+b;
// console.log(c(2,2));

// const square =n=>n*n;
// console.log(square(10));

// const sub=(a,b)=>(a-b)
// console.log(sub(20,10));

// const prime=n=>{
// 	for(let i=2;i<=n/2;i++){
// 		if(n%i==0){
// 			console.log("Not prime");
// 			break;
			
// 		}
// 	  console.log("Prime");
// 	  break;
	  
// 	}
// }
// console.log(prime(13));

// //Function declaration
// //function JavaScript(){
// 	console.log("OOPS scripting language");
	
// //}
// //console.log(JavaScript());

// //functional expression
// /*var cristiano=function(){
// 	console.log("hola Cristiano suiii single boy unique")
// }
// cristiano()*/
// //Function declaration lor named function
// (function kubera(){
// 	console.log("National award by the writer sekar kammula");
	
// })();


//reverse a number
//addition of odd digits

const readlineSync= require("readline-sync")
var n = readlineSync.question("Enter an integer: ");
var sum=0
while(n!=0){
	r=n%10;
	if(r%2!=0){
		sum=sum+r
		
	}
	n=Math.floor(n/10)
}
console.log(sum);




