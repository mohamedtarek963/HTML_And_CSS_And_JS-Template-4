const Calculator = document.querySelector('.Calculator');
const displayArea = document.getElementById("display_area");

Calculator.addEventListener('click',function(e){
if(e.target.nodeName == "BUTTON"){
switch(e.target.textContent){
    case "C":
        clear();
        break;
    case "Del":
        deleteOneValue();
        break;
    case "=":
        evaluate();
        break;
        default:
            addtodisplayarea(e.target.textContent);
}
}
})
function clear(){
    displayArea.textContent = "";
}



function addtodisplayarea(value){
displayArea.textContent += value;
}


function deleteOneValue() {
    let currentContent = displayArea.textContent;
    displayArea.textContent = currentContent.substring(0, currentContent.length - 1);
}


function evaluate(){
    try {
let Calculation = eval(displayArea.textContent);
displayArea.textContent = Calculation;
    } catch(error){
        displayArea.textContent = "Invalid Operation";
        console.error(error);
    }
}