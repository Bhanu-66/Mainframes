let arr=[1,1,5,5,3,3,4,4]

for(let i=0;i<arr.length;i++){
	let count=0;
 for(let j=0;j<arr.length;j++){
  if(arr[i]==arr[j] && i>j){
	break;
}
  if(arr[i]==arr[j]){
	count++;
	if(count===2){
	console.log("One pair: "+arr[i]);
	count=0;
	}
	}
  }
}

