let arr=[123,22,44,89,90]
let brr=[]
for(let i=0;i<arr.length;i++){
  if(ispy(arr[i])){
	brr.push(arr[i])
  }
}
function ispy(a){
	let prod=1;
	let sum=0;
	while(a!=0){
		let rem=a%10;
		prod=prod*rem
		sum=sum+rem;
		a=Math.floor(a/10)
	}
	return sum==prod
}
console.log(brr);
