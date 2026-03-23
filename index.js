const express = require('express');
const app = express();
const port = 8000;
const path = require("path");

const mysql = require("mysql2/promise");

const host = "localhost";
const user = "root";
const password = "root";
const db_name = "job_application";

let db;
async function connectDB(){
    db =  await mysql.createConnection({
    host: host,
    user: user,
    password: password,
    database: db_name
})
console.log("connected");
}

connectDB();

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.json());
app.use(express.urlencoded({ extended : true}));
app.get("/",(req,res) =>{
    console.log("//");
    res.render("index");
})

app.get("/addUser",(req,res) => {
    res.render("addUser");
})

app.post("/adduser",async (req,res) => {
    
    try{
        const f_name = req.body.fname;
        const lname = req.body.lname;
        const designation = req.body.designation;
        const email = req.body.email.toString();
        const contact = req.body.contact;
        const gender = req.body.gender;
        const rstatus = req.body.rstatus;
        const address1 = req.body.address1;
        const address2 = req.body.address2;
        const city = req.body.city;
        const state = req.body.state;
        const zipcode = req.body.zipcode;
        const dob = req.body.dob;
    
        console.log(dob);
        await db.query('ROLLBACK');
        await db.query('BEGIN');
        
        let [result] = await db.query(`insert into users_info (fname,lname,designation,email,contact,gender,r_status,address1,address2,city,state,zipcode,dob) values ("${f_name}","${lname}","${designation}","${email}","${contact}","${gender}","${rstatus}","${address1}","${address2}","${city}","${state}","${zipcode}","${dob}")`);

        const id = result.insertId;
        res.redirect(`/addEduDetails?id=${id}`);
    } catch(e){
        await db.query('ROLLBACK');
        console.error("error inserting user info",e);
        res.render("addUser",{errorMessage : "error insertig data please try again"});
    }

})



app.get("/addEduDetails",(req,res)=>{
    const s_id = req.query.id;
    console.log(s_id);
    res.render("addEduDetails",{s_id:s_id});
})

app.post("/addUserEdu", async (req,res) => {
    try {
    let len = req.body.len;
    let s_id = req.body.id;
    let count = 0;
    
    for(let i=1; i<=len;i++){
        let course = req.body["course"+i];
        let pyear = req.body["pyear"+i];
        let uniboard = req.body["uniboard"+i];
        let result = req.body["result"+i];
        
        const [rows] = await db.query(`insert into education_details (user_id,course_name,pyear,uni_board,result) values(?,?,?,?,?) `, [s_id, course, pyear, uniboard, result])
        
    }
    
    res.redirect(`/addWorkExp?s_id=${s_id}`);
        
    } catch (e) {
        await db.query('ROLLBACK');
        console.error("error inserting education details",e);
        res.render("addUser",{errorMessage : "error insertig data please try again"});
    }
  
})

//inserting work experience
app.get("/addWorkExp",(req,res)=>{
    const s_id = req.query.s_id;
    console.log("id in get work exp",s_id);
    res.render("addWorkExp",{s_id});
})

app.post("/addWorkExp",async (req,res) => {
    try{
        const s_id = req.body.s_id;
        const tlen = req.body.tlen;
        const lid = req.body.lid;
        console.log(lid);
        if(!s_id || !tlen){
            return res.status(400).send("empty id or table");
        }

        let i=1;
        let j = 1;
        while(i<=lid){
            if(('company'+i) in req.body){
                let company = req.body["company"+i];
                let fdate = req.body["fdate"+i];
                let tdate = req.body["tdate"+i];
                let package = req.body["package"+i];
                let rol = req.body["rol"+i];
                let rc = req.body["rc"+i];
                let rcn = req.body["rcn"+i];

                console.log(company," ",fdate," ",tdate," ",package," ",rol," ",rc," ",rcn);

                const [rows] = await db.query('insert into work_experiences (user_id,company_name,fdate,tdate,package,rol,ref_contact,ref_name) values (?,?,?,?,?,?,?,?)',[s_id,company,fdate,tdate,package,rol,rc,rcn]);

                console.log(rows.insertId);
        
            }
            i++;
        }
        // for(let i=1; i<=tlen; i++){
        //     let company = req.body["company"+i];
        //     let fdate = req.body["fdate"+i];
        //     let tdate = req.body["tdate"+i];
        //     let package = req.body["package"+i];
        //     let rol = req.body["rol"+i];
        //     let rc = req.body["rc"+i];
        //     let rcn = req.body["rcn"+i];

        //     console.log(company," ",fdate," ",tdate," ",package," ",rol," ",rc," ",rcn);

        //     // const [rows] = await db.query('insert into work_experiences (user_id,company_name,fdate,tdate,package,rol,ref_contact,ref_name) values (?,?,?,?,?,?,?,?)',[s_id,company,fdate,tdate,package,rol,rc,rcn]);

        //     // console.log(rows.insertId);
        // }
        res.redirect(`addLanguagesKnown?s_id=${s_id}`);
    } catch(e){
        await db.query('ROLLBACK');
        console.error("error inserting data in woprk exp",e);
        res.render("addUser",{errorMessage : "error insertig data please try again"});
    }
})

app.get("/addLanguagesKnown",(req,res) => {
    const s_id = req.query.s_id;
    console.log("id in get lang"+s_id);
    res.render("addLanguagesKnown",{s_id});
})

app.post("/addLanguagesKnown",async (req,res) => {
    try{
    const s_id = req.body.s_id
    const len = req.body.len;
    let arr = [];
    for(i=1; i<=len; i++){
        let flag = false;
        let subarr = [];
        subarr.push(s_id);
        subarr.push(i);
        if(req.body[i+"read"] === 'on'){
            subarr.push(1);
            flag=true;
        } else{
            subarr.push(0);
        }
        if(req.body[i+"write"] === 'on'){
            subarr.push(1);
            flag=true;
        } else{
            subarr.push(0);
        }
        if(req.body[i+"speak"] === 'on'){
            subarr.push(1);
            flag=true;
        } else{
            subarr.push(0);
        }
        if(flag){
            arr.push(subarr);
        }
        
    }
    
    let data = await db.query('insert into languages_known (user_id, lang_id, can_read, can_write, can_speak) values ?',[arr]);

    res.redirect(`/addTechsKnown?s_id=${s_id}`);
} catch(e){
    await db.query('ROLLBACK');
    console.error("error inserting data in languages knwon",e);
    res.render("addUser",{errorMessage : "error insertig data please try again"});
}

});

app.get("/addTechsKnown",(req,res)=>{
    const s_id = req.query.s_id;
    res.render("addTechsKnown",{s_id});
})

app.post("/addTechsKnown",async(req,res) => {
    try{
        
        let s_id = req.body.s_id;
        let arr = [];
        if("php" in req.body){
            arr.push([s_id,1,req.body.php]);
        }
        if("mysql" in req.body){
            arr.push([s_id,2,req.body.mysql]);
        }
        if("node" in req.body){
            arr.push([s_id,3,req.body.node]);
        }
        if("dotnet" in req.body){
            arr.push([s_id,4,req.body.dotnet]);
        }
        if("js" in req.body){
            arr.push([s_id,5,req.body.js]);
        }
        
        let [result] = await db.query('insert into techs_known (user_id,tech_id,tk_level) values ?',[arr]);
        res.redirect(`/addPreferences?s_id=${s_id}`);
        

    } catch(e){
        await db.query('ROLLBACK');
        console.error("error inserting data in techs known",e);
        res.render("addUser",{errorMessage : "error insertig data please try again"});
    }
})

app.get("/addPreferences",(req,res) => {
    const s_id = req.query.s_id;
    res.render("addPreferences",{s_id});
});

app.post("/addPreferences",async(req,res) => {
    try{
        console.log(req.body.location[1]);
        const s_id = req.body.s_id;
        console.log(s_id)
        const loc1 = req.body.location[0];
        const loc2 = req.body.location[1];
        const loc3 = req.body.location[2];
        const nperiod = req.body.nperiod;
        const ectc = req.body.ectc;
        const cctc = req.body.cctc;
        const dev = req.body.dev;

        let [result] = await db.query('insert into preferences (user_id, ploc1, ploc2, ploc3, n_period, e_ctc, c_ctc, development) values (?,?,?,?,?,?,?,?)',[s_id,loc1,loc2,loc3,nperiod,ectc,cctc,dev])

        db.query("COMMIT");
        console.log(result.affectedRows);

        res.redirect("/viewApplicants");
    } catch(e){
        await db.query('ROLLBACK');
        console.error("error inserting data in preferences",e);
        res.render("addUser",{errorMessage : "error insertig data please try again"});
    }
})

function getCurrentPage(req){
    const page = parseInt(req.query.page);
    return isNaN(page) || page <= 0 ? 1 :page;
}

function getcfp(req){
    const cfp = parseInt(req.query.cfp);
    return isNaN(cfp) || cfp <= 0 ? 1 :cfp;
}

app.get("/viewApplicants", async (req,res) =>{
    try{
        const itemsPerPage = 10; 
        const sinput = req.query.search || '';
        let [result] =  await db.query('select count(user_id) as num from users_info where is_deleted = 0');

            let items = result[0].num; 
            let currentPage = getCurrentPage(req);
            const totalPages = Math.ceil(items/ itemsPerPage);
            const sort = req.query.sort || 'user_id';
            const order = req.query.order || 'asc';
        
            if(currentPage > totalPages){
                currentPage = totalPages;
            }

            const offset = (currentPage * 10) - 10;
            const limit = 10;

            let [results] = await db.query(`SELECT user_id,fname,lname, gender,dob,email,contact,city FROM users_info where is_deleted = 0 and fname like '%${sinput}%' order by ${sort} ${order} limit ${offset},${limit} `);
       

                res.render('viewApplicants', {
                    currentPage,
                    totalPages,
                    results,
                    sort,
                    order,
                    sinput
                });
        } catch(e){
            console.error("error fetching data from user_info",e.stack);
        }
    }
)

app.post("/viewUser",async(req,res) => {
    try{
        const s_id = req.body.s_id;
        console.log(s_id);
        let [users_info] = await db.query('select * from users_info where user_id = ? and is_deleted = 0',[s_id]);

        let [edu] = await db.query('select * from education_details where user_id = ? and is_deleted = 0',[s_id]);

        
        let [work] = await db.query('select * from work_experiences where user_id = ? and is_deleted = 0',[s_id]);

        let [lang] = await db.query('select l.l_name,lk.can_read,lk.can_write, lk.can_speak from languages_known as lk join languages as l on l.lang_id = lk.lang_id where user_id = ? and is_deleted = 0',[s_id]);

        let [tech] = await db.query('select t.tech_name, tk.tk_level from techs_known as tk join technologies as t on tk.tech_id = t.tech_id where user_id = ? and is_deleted = 0',[s_id]);

        let [pref] = await db.query('select ploc1,ploc2,ploc3,n_period,e_ctc,c_ctc,development from preferences where user_id = ? and is_deleted = 0',[s_id]);

        console.log(pref);

        res.render("viewUser",{users_info,edu,work,lang,tech,pref});
    } catch(e){
        console.error("error fetching data",e.stack);
    }
})

app.get("/editUser",(req,res) => {
    const s_id = req.query.s_id;
    res.render("editUser",{s_id});
})

app.post("/editUser",async (req,res) => {
    try{
        const s_id = req.body.s_id;
        console.log(s_id)
        res.render("editUser",{s_id});
    } catch(e){
        console.error("error fetching data to edit",e);
        res.redirect(`/editUser?s_id=${s_id}`);
    }
})

app.get("/editUser/basicInfo",async(req,res) =>{
    try{
        const s_id = req.query.s_id;
        console.log(s_id);

        let [users_info] = await db.query('select * from users_info where user_id = ? and is_deleted = 0',[s_id]);

        let dob = users_info[0].dob;
        dob = dob.toISOString().slice(0,10);
   
        users_info[0].dob = dob;
        res.render("editBasicInfo",{users_info,s_id});

    } catch(e){
        console.error("error fetching data for basic info in edit",e);
        res.render(`/editUser`,{s_id,errorMessage : e.message});
    }
})


app.post("/editUser/basicInfo",async(req,res) => {

    try{
        const s_id = parseInt(req.body.s_id);
        const fname = req.body.fname;
        const lname = req.body.lname;
        const designation = req.body.designation;
        const email = req.body.email.toString();
        const contact = req.body.contact;
        const gender = req.body.gender;
        const rstatus = req.body.rstatus;
        const address1 = req.body.address1;
        const address2 = req.body.address2;
        const city = req.body.city;
        const state = req.body.state;
        const zipcode = req.body.zipcode;
        const dob = req.body.dob.toString();
        console.log(s_id)
        let [result] = 
        await db.query('update users_info set fname = ?, lname = ?, designation = ?, email = ?, contact = ?, gender = ?, r_status = ?,address1 = ?, address2 =?, city = ?, state = ?,zipcode = ?, dob = ? where user_id = ?',[fname,lname,designation,email,contact,gender,rstatus,address1,address2,city,state,zipcode,dob,s_id]);

        res.redirect(`/editUser?s_id=${s_id}`);

    } catch(e){
        console.error("error updating users info",e.stack);
        console.log(e)
    }
})

app.get("/editUser/eduDetails",async(req,res)=>{
    try{
        const s_id = req.query.s_id;
        console.log(s_id);
        let [edu] = await db.query('select * from education_details where user_id = ? and is_deleted = 0',[s_id]);
        console.log(edu);
        
        res.render("editEduDetails",{s_id,edu});
        
    } catch(e){
        console.error("error fetching data for edit edu details",e);
        res.render("editUser",{s_id,errorMessage : "error fetching data of education details"})
    }
})

app.post("/editUser/eduDetails",async(req,res) => {
    try{
        const s_id = req.body.s_id;
        console.log(s_id);
        const len = req.body.len;
        console.log(len);

        await db.query('BEGIN');

        let [result] = await db.query('update education_details set is_deleted = true where user_id = ?',[s_id]);
        console.log(result.affectedRows);

        for(let i=1; i<=len;i++){
        let course = req.body["course"+i];
        let pyear = req.body["pyear"+i];
        let uniboard = req.body["uniboard"+i];
        let result = req.body["result"+i];
       
        
        const [rows] = await db.query(`insert into education_details (user_id,course_name,pyear,uni_board,result) values(?,?,?,?,?) `, [s_id, course, pyear, uniboard, result])
        
        await db.query('COMMIT');

        console.log(rows);
        }

        res.redirect(`/editUser?s_id=${s_id}`);
        
    }catch(e){
        await db.query('ROLLBACK');
        console.log("error updating education details",e);
    }
})

app.get("/editUser/workExp",async(req,res) =>{
    try{
        const s_id = req.query.s_id;
        console.log(s_id);

        const [result] = await db.query('select company_name,fdate,tdate,package,rol,ref_contact,ref_name from work_experiences where user_id = ? and is_deleted = 0',[s_id]);

        console.log(result);

        res.render("editWorkExp",{s_id,result});

    } catch(e){
        console.error("error getting data for work exp in edit",e);
        res.render("editUser",{s_id,errorMessage : "error fetching data of work experience"});
    }
})

app.post("/editUser/workExp",async(req,res) =>{
    try{
        const s_id = req.body.s_id;
        const tlen = req.body.tlen;

        await db.query('BEGIN');

        let [result] = await db.query('update work_experiences set is_deleted = 1 where user_id = ?',[s_id]);

        for(let i=1; i<=tlen; i++){
            let company = req.body["company"+i];
            let fdate = req.body["fdate"+i];
            let tdate = req.body["tdate"+i];
            let package = req.body["package"+i];
            let rol = req.body["rol"+i];
            let rc = req.body["rc"+i];
            let rcn = req.body["rcn"+i];

            const [rows] = await db.query('insert into work_experiences (user_id,company_name,fdate,tdate,package,rol,ref_contact,ref_name) values (?,?,?,?,?,?,?,?)',[s_id,company,fdate,tdate,package,rol,rc,rcn]);


            
        }
        await db.query('COMMIT');
        res.redirect(`/editUser?s_id=${s_id}`);
        
    } catch(e){
        await db.query('ROLLBACK');
        console.error("error updating work experience",e);
    }
})

app.get("/editUser/langKnown",async (req,res) => {
    try{
        const s_id = req.query.s_id;

        let [lang] = await db.query('select l.l_name,lk.can_read,lk.can_write, lk.can_speak from languages_known as lk join languages as l on l.lang_id = lk.lang_id where user_id = ? and is_deleted = 0',[s_id]);
        console.log(lang);

        let [l] = await db.query('select l_name from languages');

        console.log(l)
        res.render("editLangKnown",{s_id,lang,l});
    } catch(e){
        console.error("error fetching data for edit languages",e);
        res.render("editUser",{s_id,errorMessage : "error fetching data of languages"});
    }
})

app.post("/editUser/langKnown",async(req,res) => {
    try{
        const s_id = req.body.s_id;
        const len = req.body.len;

        await db.query('BEGIN');

        let [result] = await db.query('update languages_known set is_deleted = 1 where user_id = ?',[s_id]);

        let arr = [];
        for(i=1; i<=len; i++){
        let flag = false;
        let subarr = [];
        subarr.push(s_id);
        subarr.push(i);
        if(req.body[i+"read"] === 'on'){
            subarr.push(1);
            flag=true;
        } else{
            subarr.push(0);
        }
        if(req.body[i+"write"] === 'on'){
            subarr.push(1);
            flag=true;
        } else{
            subarr.push(0);
        }
        if(req.body[i+"speak"] === 'on'){
            subarr.push(1);
            flag=true;
        } else{
            subarr.push(0);
        }
        if(flag){
            arr.push(subarr);
        }
        
        }
        
        let [data] = await db.query('insert into languages_known (user_id, lang_id, can_read, can_write, can_speak) values ?',[arr]);

        await db.query('COMMIT');
        res.redirect(`/editUser?s_id=${s_id}`);

    } catch(e){
        await db.query('ROLLBACK');
        console.error("error updating languages known",e);
    }
})

app.get("/editUser/techsKnown",async(req,res) => {
    try{
        const s_id = req.query.s_id;

        let [result] = await db.query('select tech_name from technologies');

        res.render("editTechKnown",{result,s_id});
    } catch(e){
        console.error("error fetching data for edit techs",e);
        res.render("editUser",{s_id,errorMessage : "error fetching data of technologies"})
    }
})

app.post("/editUser/techsKnown",async(req,res) => {
    try{
        const s_id = req.body.s_id;
        const len = req.body.len;

        await db.query('BEGIN');
        let [data] = await db.query('update techs_known set is_deleted = 1 where user_id = ?',[s_id]);

        let arr = [];
        if("php" in req.body){
            arr.push([s_id,1,req.body.php]);
        }
        if("mysql" in req.body){
            arr.push([s_id,2,req.body.mysql]);
        }
        if("node" in req.body){
            arr.push([s_id,3,req.body.node]);
        }
        if("dotnet" in req.body){
            arr.push([s_id,4,req.body.dotnet]);
        }
        if("js" in req.body){
            arr.push([s_id,5,req.body.js]);
        }

        console.log(arr)
        
        let [result] = await db.query('insert into techs_known (user_id,tech_id,tk_level) values ?',[arr]);

        await db.query('COMMIT');
        res.redirect(`/editUser?s_id=${s_id}`);

    } catch(e) {
        await db.query('ROLLBACK');
        console.error("error updating techs known",e);
    }
})

app.get("/editUser/preferences",async(req,res) => {
    try{
        const s_id = req.query.s_id;
        let [pref] = await db.query('select ploc1,ploc2,ploc3,n_period,e_ctc,c_ctc,development from preferences where user_id = ?',[s_id]);

        console.log(pref);

        res.render("editPreferences",{s_id,pref});
    } catch(e){
        console.error("error fetching preferences",e);
        res.render("editUser",{s_id,errorMessage : "error fetching data of preferences"});
    }
})

app.post("/editUser/preferences",async(req,res) => {
    try{
        const s_id = req.body.s_id;
        const loc1 = req.body.location[0];
        const loc2 = req.body.location[1];
        const loc3 = req.body.location[2];
        const nperiod = req.body.nperiod;
        const ectc = req.body.ectc;
        const cctc = req.body.cctc;
        const dev = req.body.dev;

        let [result] = await db.query('update preferences set ploc1 = ?, ploc2 = ?, ploc3 = ?, n_period = ?, e_ctc = ?, c_ctc = ?, development = ? where user_id = ?',[loc1,loc2,loc3,nperiod,ectc,cctc,dev,s_id]);

        res.redirect(`/editUser?s_id=${s_id}`);
    } catch(e){
        console.error("error updating data in preferences", e);
    }
})

app.post("/deleteUser",async(req,res) => {
    try{
        const s_id = req.body.s_id;

        await db.query('BEGIN');

        let [user] = await db.query('update users_info set is_deleted = 1 where user_id = ?',[s_id]);

        let [edu] = await db.query('update education_details set is_deleted = 1 where user_id = ?',[s_id]);

        let [work] = await db.query('update work_experiences set is_deleted = 1 where user_id = ?',[s_id]);

        let [lang] = await db.query('update languages_known set is_deleted = 1 where user_id = ?',[s_id]);

        let [tech] = await db.query('update techs_known set is_deleted = 1 where user_id = ?',[s_id]);

        let [pref] = await db.query('update preferences set is_deleted = 1 where user_id = ?',[s_id]);

        // await db.query('delete from education_details where user_id = ?',[s_id]);

        // await db.query('delete from work_experiences where user_id = ?',[s_id]);

        // await db.query('delete from languages_known where user_id = ?',[s_id]);

        // await db.query('delete from techs_known where user_id = ?',[s_id]);

        // await db.query('delete from preferences where user_id = ?',[s_id]);

        // await db.query('delete from users_info where user_id = ?',[s_id]);

        await db.query('COMMIT');
        res.redirect("/viewApplicants");
    } catch(e){
        console.error("error deleteing the user",e);
        await abort.query('ROLLBACK');
    }
})


app.listen(port,(err) => {
    if(err){
        console.log("error connecting with the port");
        return;
    }
    console.log(`server listening on http://localhost:${port}`);
})