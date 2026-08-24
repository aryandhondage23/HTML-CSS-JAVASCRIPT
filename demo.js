let line = document.getElementById("id");
console.log(line);


function hello(){
   line.style.color= "aqua";
   line.textContent = "java script is really tricky";
}

let btn = document.querySelector("button");
console.log(btn);
btn.addEventListener("click",()=>{

    if(document.querySelector("h1").style.color == "black",
    document.querySelector("h1").textContent == "Now i know dom manipulation"){
        document.querySelector("h1").style.color = "aqua";
        document.querySelector("h1").textContent = "java script is really tricky";
    }
        else{
            document.querySelector("h1").style.color = "black";
            document.querySelector("h1").textContent = "Now i know dom manipulation";
        }
})

