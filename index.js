var inp = document.getElementById("input");
var task = document.getElementById("add");
task.addEventListener("click", function (a) {
    a.preventDefault();
    console.log(inp.value);
    alert("Successfull");
});



