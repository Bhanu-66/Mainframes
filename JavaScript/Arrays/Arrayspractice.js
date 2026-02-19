// let arr1=[1,2,3,4,5,6,7,8,9,10,11,12]

// const isPrime=num=>{
//    if(num<2) return false
//    for(let i=2;i<=Math.sqrt(num);i++){
// 	if(num%i===0){
// 		return false;
// 	}
//    }
//    return true;
// }
// const arr=arr1.filter(isPrime);
// console.log(arr);
//crerate an array
let arr1=[1,1,2,2,3,3,4,4,5,5,6];
const arr=()=>{
	let result=[];
	for(let i=0;i<=arr1.length;i++){
		if( arr1[i]!=arr[i+1]){
			result.push(arr1[i])
		}
	}
	return result	
}
console.log(arr());

function isSorted(arr) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}
console.log(isSorted([2,1,4,3]));


	