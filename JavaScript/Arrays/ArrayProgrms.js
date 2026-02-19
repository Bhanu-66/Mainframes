// //Check whether a number ends with prime number in an array
// let arr=[17,22,11,10,9,13];
// let res=[];
// for(var i=0;i<arr.length;i++){
//   if(arr[i]%10===2 || arr[i]%10===3|| arr[i]%10===5|| arr[i]%10===7){
//       res.push(arr[i])
//   }
// }
// console.log(res);








//Check whether  a number is prime number or not

let array=[1,2,3,4,5,6,7,8,9,10]
let newarray=[];
for(let i=0;i<array.length;i++){
	if(Checkprime(array[i])){
		newarray.push(array[i])
	}
}
function Checkprime(a){
	if(a==0||a==1) return false
	for(let i=2;i<=Math.sqrt(a);i++){
		if(a%i===0){
			return false
		}
		
	}
	return true
}
console.log(newarray);
