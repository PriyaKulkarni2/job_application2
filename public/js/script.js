const plus = document.getElementById("plus");
plus.addEventListener("click",addInEdu);

const minus = document.getElementById("minus");
minus.addEventListener("click",deleteFromEdu);

const wplus = document.getElementById("wplus");
wplus.addEventListener("click",addInWe);

const wminus = document.getElementById("wminus");
wminus.addEventListener("click",deleteFromWe);

const eduTable = document.getElementById("eduBody");
let idx = eduTable.rows.length;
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
}
addInEdu();
function deleteFromEdu(){
    if(idx > 1){

    idx--;
    eduTable.deleteRow(idx);
    } 
}

const webody = document.getElementById("webody");
let weIdx = webody.rows.length; 
function addInWe(){
    const newRow = webody.insertRow(weIdx);
    weIdx++;

    const cell1 = newRow.insertCell(0);
    cell1.innerHTML = weIdx;

    const cell2 = newRow.insertCell(1);
    cell2.innerHTML = `<input type='text' name='company${weIdx}' id='company${weIdx}'></input>`

    const cell3 = newRow.insertCell(2);
    cell3.innerHTML = `<input type='date' name='fdate${weIdx}' id='fdate${weIdx}'></input>`;

    const cell4 = newRow.insertCell(3);
    cell4.innerHTML = `<input type='date' name='tdate${weIdx}' id='tdate${weIdx}'></input>`;

    const cell5 = newRow.insertCell(4);
    cell5.innerHTML = `<input type='text' name='package${weIdx}' id='package${weIdx}'></input>`

    const cell6 = newRow.insertCell(5);
    cell6.innerHTML = `<textarea name='rol${weIdx}' id='rol${weIdx}'></textarea>`;

    const cell7 = newRow.insertCell(6);
    cell7.innerHTML = `<input type='text' name='rc${weIdx}' id='rc${weIdx}'></input>`;

    const cell8 = newRow.insertCell(7);
    cell8.innerHTML = `<input type='text' name='rcn${weIdx}' id='rcn${weIdx}'></input>`
}

addInWe();

function deleteFromWe(){
    if(weIdx > 1){

    weIdx--;
    webody.deleteRow(weIdx);
    } 
}


const ltable = document.getElementById("ltable");
let languages = ["hindi","English","Gujarati"];
let lidx = 0
languages.forEach(language => {
    const newRow = ltable.insertRow(lidx);
    lidx++;

    console.log(language);
    const cell1 = newRow.insertCell(0);
    cell1.innerHTML = `<label for='${language}'>${language}</label>`

    const cell2 = newRow.insertCell(1);
    cell2.innerHTML = `<input type='checkbox' name='ability' id='${language}read'></input><label for='${language}read'>read</label>`

    const cell3 = newRow.insertCell(2);
    cell3.innerHTML = `<input type='checkbox' name='ability' id='${language}write'></input><label for='${language}write'>write</label>`

    const cell4 = newRow.insertCell(3);
    cell4.innerHTML = `<input type='checkbox' name='ability' id='${language}speak'></input><label for='${language}speak'>speak</label>`

    
});

const ttable = document.getElementById("ttable");
let techs = ["php","mysql","node","dotnet","js"];
let tidx = 0;

techs.forEach(tech => {
    const newRow = ttable.insertRow(tidx);
    tidx++;

    const cell1 = newRow.insertCell(0);
    cell1.innerHTML = `<label for='${tech}'>${tech}</label>`

    const cell2 = newRow.insertCell(1);
    cell2.innerHTML = `<input type='radio' name='level${tech}' id='${tech}beg'></input><label for='${tech}beg'>beginer</label>`

    const cell3 = newRow.insertCell(2);
    cell3.innerHTML = `<input type='radio' name='level${tech}' id='${tech}mid'></input><label for='${tech}mid'>Mideator</label>`

    const cell4 = newRow.insertCell(3);
    cell4.innerHTML = `<input type='radio' name='level${tech}' id='${tech}exp'></input><label for='${tech}exp'>expert</label>`
})