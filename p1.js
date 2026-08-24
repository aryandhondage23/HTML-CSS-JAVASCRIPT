let myColors = document.getElementById("Circle");
console.log(myColors);

function cc() {
    if (myColors.style.backgroundColor == "green") {
    myColors.style.backgroundColor = "yellow";
    } else if (myColors.style.backgroundColor == "yellow") {
    myColors.style.backgroundColor = "white";
    } else if (myColors.style.backgroundColor == "white") {
        myColors.style.backgroundColor = "red";
    }else if (myColors.style.backgroundColor == "red") {
        myColors.style.backgroundColor = "black";
    }else
        {myColors.style.backgroundColor = "green";
    }
}
