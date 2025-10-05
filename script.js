let toggle = 1;
let buttonclicked = () => {
    if(toggle == 1) {
        console.log("clicked 1!!! ");
        document.getElementById("btn").innerText = "Light";
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        toggle = 2;
    }

    else{
        console.log("clicked 2!!!")
        document.getElementById("btn").innerText = "Dark";
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black"; 
        toggle = 1;
    }
}