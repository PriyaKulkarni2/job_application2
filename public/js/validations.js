function validateUserInfo() {
    let isValid = true;
    const fname = document.getElementById("fname").value;

    const errMsg = document.getElementById("err-msg");
    
    if(fname.trim() === ''){
        // nameerror.textContent = "name is empty";
        alert("first name is empty");
        // errMsg.innerHTML = "first name is empty";
        return false;
        
    } else if(!/^[A-Za-z\s]+$/.test(fname)){
        alert("first name can only contain letters and spaces")
        return false;
    }

    //lname is empty
    const lname = document.getElementById("lname").value;
    if(lname.trim() === ''){
        // nameerror.textContent = "name is empty";
        alert("last name is empty")
        return false;
    } 
    else if(!/^[A-Za-z\s]+$/.test(lname)){
        alert("last name can only contain letters and spaces")
        return false;
    }

    //addresses

    const address1 = document.getElementById('address1').value.trim();
    const address2 = document.getElementById('address2').value.trim();
    if (address1 === '' || address2 === '') {
        alert("Both Address fields are required.");
        return false;
    }

    //city
    const city = document.getElementById('city').value.trim();
    if(city === ''){
        alert("city field is required");
        return false;
    }

    //designation
    const designation = document.getElementById('designation').value.trim();
    if(designation === ''){
        alert("designation is required");
        return false;
    }

    //email 
    const email = document.getElementById("email").value;
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!emailPattern.test(email)){
        console.log("email is invalid");
        return false;
    }
    
    //contact
    const contact = document.getElementById("contact").value;
    const contactPattern = /^[0-9]{10}$/
    if(!contactPattern.test(contact)){
        alert("contact no. is invalid or empty");
        return false;
    }

    //gender - radio button
    const genders = document.getElementsByName("gender");
    let isChecked = false;

    for(let i=0; i<genders.length; i++){
        if(genders[i].checked){
            isChecked = true;
            break;
        }
    }

    if(!isChecked){
        alert("gender not seleced");
        return false;
    }

    //zip code
    const zipcode = document.getElementById("zipcode").value;
    const zipPattern = /^[1-9][0-9]{5}$/;
    if(!zipPattern.test(zipcode)){
        alert("zipcode is invalid");
        return false;
    }

    //dob

    const dobInput = document.getElementById("dob");
    const dob = new Date(dobInput.value);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    let monthDiff = today.getMonth() - dob.getMonth();
    if(monthDiff < 0 || (monthDiff == 0 && today.getDate() < dob.getDate())){
        age--;
    }
    console.log(age);
    if(age < 17){
        alert("you are not eligible to apply");
        return false;
    }

    return true;
}

function validateEduDetails(){
    

    const eduBody = document.getElementById("eduBody");
    const courseCount = eduBody.rows.length;

    for(let i=1; i<= courseCount; i++){
        let course = document.getElementById(`course${i}`).value;
        if(course == ''){
            alert(`course at ${i} is empty`);
            return false;
        }

        let pyear = parseInt(document.getElementById(`pyear${i}`).value);
        let tyear = (new Date()).getFullYear();
        console.log(pyear);
        if(isNaN(pyear)){
            alert("passing year is not a number");
            return false;
        }else if(pyear > tyear || pyear < 1950){
            alert(`invalid passing year at ${i}`);
            return false;
        }

        let uniPattern = /^[a-zA-Z0-9\s\-.&']+$/
        const uniboard = document.getElementById(`uniboard${i}`).value;
        if(!uniPattern.test(uniboard)){
            alert(`invalid uni/board name in ${1} row`);
            return false;
        }

        let resultPattern = /^[0-9]+(\.[0-9]+)?$/;
        const result = document.getElementById(`result${i}`).value;
        if(!resultPattern.test(result)){
            alert(`result is not valid at row ${i}`);
            return false;
        }

    }
    
    return true;
}


function validateWorkExp(){

    //company
    const webody = document.getElementById("webody");
    const webodyCount = webody.rows.length;
    let i = 1;
    const lid = document.getElementById("lid").value;
   
    while(i<=lid){
        const field = document.querySelector(`input[name="company${i}"]`);
        
        if(field){

        let companyPattern = /^[A-Za-z0-9\s&.,'-]{2,100}$/
        let company = document.getElementById(`company${i}`).value;
        if(!companyPattern.test(company)){
            alert(`company name is invalid at row ${i}`);
            return false;
        }

        let fdateValue = document.getElementById(`fdate${i}`).value;
        let tdateValue = document.getElementById(`tdate${i}`).value;
        if(fdateValue.trim() === ''){
            alert("Please enter from date");
            return false;
        } else if(tdateValue.trim() === ''){
            alert("Please enter to date");
            return false;
        } else{
            let fdate = new Date(fdateValue);
            let tdate = new Date(tdateValue);
            
            if(fdate >= tdate){
                alert(`invalid from and to date at row ${i}`);
                return false;
            }

        }
        
        
        let packageInput = document.getElementById(`package${i}`).value;
        let package = parseFloat(packageInput);
        if(isNaN(package)){
            alert(`annual package is not a number in row ${i}`);
            return false;
        } else if(package < 0){
            alert(`annual package cannot be negative in row ${i}`);
            return false;
        }

        const rol = document.getElementById(`rol${i}`).value;
        if(rol === ''){
            alert(`Please enter reason to leave at row ${i}`);
            return false;
        }

        const rc = document.getElementById(`rc${i}`).value;
        const rcPattern = /^[0-9]{10}$/
        if(!rcPattern.test(rc)){
            alert(`Please enter valid ref contact no. at row ${i}`);
            return false;
        }

        const rcn = document.getElementById(`rcn${i}`).value;
        const rcnPattern = /^[a-zA-Z\s]+$/
        if(!rcnPattern.test(rcn)){
            alert(`invalid ref. contact name in row ${i}`);
            return false;
        }
       
        }
        i++;
    }
    
    return true;
}

function validatePreferences(){
    
    let selectMultiple = document.getElementById('location');
    let selectedOptions = Array.from(selectMultiple.options).filter(option => option.selected);
    let selectedCount = selectedOptions.length;
    
    if(selectedCount != 3){
        alert("select all 3 options of preffered location");
        return false;    

    }
    const nperiod = parseInt(document.getElementById('nperiod').value);
        if(isNaN(nperiod) || nperiod < 0){
            alert("notice period should be a positive number");
            return false;
        }

        const ectc = parseFloat(document.getElementById("ectc").value);
        if(isNaN(ectc) || ectc < 0){
            alert("expected ctc has to be a positive number");
            return false;
        }

        const cctc = parseFloat(document.getElementById('cctc').value);
        if(isNaN(cctc) || cctc < 0){
            alert("current ctc should be a positive number");
            return false;
        }
    
    return true;
}

function validateEmergencies(){
    
}