
const views = document.querySelectorAll(".viewUser");
console.log(views);
views.forEach(view => {
        view.addEventListener("click",() => {
        console.log("here1");
        const s_id = document.getElementById("s_id").value;
        console.log("here2")
        location.reload(`/viewUser?s_id=${s_id}`);
        console.log("here3");
    })
});