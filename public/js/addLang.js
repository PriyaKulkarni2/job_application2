
const ltable = document.getElementById("ltable");
let languages = ["hindi","Gujarati","English"];
const len = document.getElementById("len");
let lidx = 0
languages.forEach(language => {
    const newRow = ltable.insertRow(lidx);
    lidx++;

    console.log(language);
    const cell1 = newRow.insertCell(0);
    cell1.innerHTML = `<label for='${language}'>${language}</label>`

    const cell2 = newRow.insertCell(1);
    cell2.innerHTML = `<input type='checkbox' name='${lidx}read' id='${language}read'></input><label for='${language}read'>read</label>`

    const cell3 = newRow.insertCell(2);
    cell3.innerHTML = `<input type='checkbox' name='${lidx}write' id='${language}write'></input><label for='${language}write'>write</label>`

    const cell4 = newRow.insertCell(3);
    cell4.innerHTML = `<input type='checkbox' name='${lidx}speak' id='${language}speak'></input><label for='${language}speak'>speak</label>`

    len.value = lidx;

});

