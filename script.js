let val = document.querySelector(".val");

let buttons = document.querySelectorAll("button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        val.innerText += button.innerText;

        console.log(button.innerText);

        if(button.innerText==="AC"){
            val.innerText="";
        }if (button.innerText==="Cut") {
            val.innerText-=val.innerText;
        } else {
            
        }

    });

});