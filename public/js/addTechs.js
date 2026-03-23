const ttable = document.getElementById("ttable");
let techs = ["php","mysql","node","dotnet","js"];
let tidx = 0;
let len = document.getElementById("len");
techs.forEach(tech => {
    const newRow = ttable.insertRow(tidx);
    tidx++;

    const cell1 = newRow.insertCell(0);
    cell1.innerHTML = `<label for='${tech}'>${tech}</label>`

    const cell2 = newRow.insertCell(1);
    cell2.innerHTML = `<input type='radio' name='${tech}' id='${tech}beg' value='beginer'></input><label for='${tech}beg'>beginer</label>`

    const cell3 = newRow.insertCell(2);
    cell3.innerHTML = `<input type='radio' name='${tech}' id='${tech}mid' value='intermediate'></input><label for='${tech}mid'>Mideator</label>`

    const cell4 = newRow.insertCell(3);
    cell4.innerHTML = `<input type='radio' name='${tech}' id='${tech}exp' value='expert'></input><label for='${tech}exp'>expert</label>`

    len.value = tidx;
})