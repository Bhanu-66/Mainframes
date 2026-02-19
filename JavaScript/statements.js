//statements

//if statements

let x=4;
if(x>=5){
	console.log("x is a grater number");
}

//if-else statement


const a=10;
if(a<=10){
	console.log("this number is grater");
}
else{
	console.log("this number is not grater");
}

//if-elif-else

let b=20;
if(b>20){
	console.log("given number is equal to orginal number");
}
else if(b<20){
	console.log("given number is not equal to orginal number");
}
else{
	console.log("not euqual to number");
}


//switch statement

let day=8;
let dayname;
switch(day){
	case 1:
		dayname="monday";
		break;
	case 2:
		dayname="tuesday";
		break;
	case 3:
		dayname="wendsday";
		break;
	case 4:
		dayname="thursday";
		break;
	case 5:
		dayname="friday";
		break;
	case 6:
		dayname="saturday";
		break;
	case 7:
		dayname="sunday";
		break;
	default:
		dayname="unknown day";
}
console.log(dayname);




