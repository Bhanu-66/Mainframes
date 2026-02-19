let a=[153,223,553,994];
let b=[]
for(let i=0;i<a.length;i++){
	
	if(Armstrong(a[i])){//We have to check whether it is armstrong or and i have to iterate every element in array
		b.push(a[i])
		
	}
}
function Armstrong(a){
	let org=a;
	let arm=0;
	
  while(a>0){
	let rem=a%10;
	arm=arm+Math.pow(rem,3)
	a=Math.floor(a/10)
    }
   return arm==org
  }

console.log(b);
