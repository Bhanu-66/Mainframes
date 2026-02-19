const arr=[1,"Bhanu",2,"Ajay",3,"Baji"];
document.getElementById("arrays").innerHTML=arr;
arr.push(4,"Naidu");
arr.push(5,"Bro")
arr.splice(7,3)

document.getElementById("arrays").innerHTML = arr;
document.getElementById("arrays").innerHTML +="<br>"+"Length is:"+ arr.length;

//Reverse an array

const a=[5,4,3,2,1]
a.reverse()
document.getElementById("arr").innerHTML=a;



