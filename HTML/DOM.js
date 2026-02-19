/*const para=document.getElementById("para");
console.log(para,para?.value);
const nextera=document.getElementsByClassName("para1")
console.log(nextera);*/

document.body.innerHTML="<p>This is Table</p>";
const table=document.createElement("table");
document.body.parentElement(table);
console.log(table);

const th=document.createElement("th");
document.body.appendChild(th);
th.textContent="Name ID Course"
console.log(th);

const tr=document.createElement("tr");
document.body.appendChild(tr);
tr.textContent+="Bhanu 266 FullStack"

tr.textContent+="Ajay 221 FullStack"


tr.textContent+="Baji 220 FullStack"
console.log(tr);





