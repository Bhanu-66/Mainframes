
browse()
function browse(){
	console.log("DOM has a reflection");
}
console.log(browse());
const a=function bring(){
	console.log("JavaScript has a virtual dom");
}
a()

function factorial(n){
	if(n==0)
		return 1;
	else
		return n*factorial(n-1);
}

console.log(factorial(5));

function fib(n){
	if(n==0)
		return 0;
	else if(n==1){
		return 1;
	}else{
		return fib(n-1)+fib(n-2);
	}
}
function fibseries(n){
	let a=[];
	for(let i=0;i<n;i++){
	 a.push(fib(i))
	}
	return a;
}
console.log(fibseries(5));
