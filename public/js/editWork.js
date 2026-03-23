const wplus = document.getElementById("wplus");
wplus.addEventListener("click",addInWe);

const wminus = document.getElementById("wminus");
wminus.addEventListener("click",deleteFromWe);

const webody = document.getElementById("webody");
let weIdx = webody.rows.length; 

const wlen = document.getElementById("tlen");
wlen.value = weIdx;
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

    wlen.value = weIdx;
}

function deleteFromWe(){
    if(weIdx > 1){

    weIdx--;
    webody.deleteRow(weIdx);
    } 
    wlen.value = weIdx;
}