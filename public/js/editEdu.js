const plus = document.getElementById("plus");
plus.addEventListener("click",addInEdu);

const minus = document.getElementById("minus");
minus.addEventListener("click",deleteFromEdu);

const eduTable = document.getElementById("eduBody");
let idx = eduTable.rows.length;

const len = document.getElementById("len");
len.value = idx +1;
// console.log(len)
// console.log(len.valueAsNumber);

function addInEdu() {
    console.log("row adding")
    const newRow = eduTable.insertRow(idx);
    idx++;
    const cell1 = newRow.insertCell(0);
    cell1.innerHTML = idx;

    const cell2 = newRow.insertCell(1);
    cell2.innerHTML = `<input type='text' name='course${idx}' id='course${idx}'></input>`

    const cell3 = newRow.insertCell(2);
    cell3.innerHTML = `<input type='text' name='pyear${idx}' id='pyear${idx}'></input>`;

    const cell4 = newRow.insertCell(3);
    cell4.innerHTML = `<input type='text' name='uniboard${idx}' id='uniboard${idx}'></input>`;

    const cell5 = newRow.insertCell(4);
    cell5.innerHTML = `<input type='text' name='result${idx}' id='result${idx}'></input>`

    len.value = idx;
    console.log(len.value);
}

function deleteFromEdu(){
    if(idx > 0){

    idx--;
    eduTable.deleteRow(idx);
    } 

    len.value = idx;
    console.log(len.value)
}