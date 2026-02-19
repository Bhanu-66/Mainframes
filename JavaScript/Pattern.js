let star = 7;
let space = 0;
var str=""
for (let i = 1; i <= 3; i++) {
  space++;
  star -= 2;
  for (let j = 1; j <= space; j++) {
    str+="  ";
  }

  for (let j = 1; j <= star; j++) { 
	str+=" *";
  }
  str+="\n"
}
  console.log(str);
  
