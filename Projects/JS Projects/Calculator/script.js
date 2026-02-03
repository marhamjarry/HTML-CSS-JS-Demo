let inputBox = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

let expression = "";

function addNumber(num){
    if(expression === "0"){
        expression = num;
    }else{
        expression += num;
    }
    inputBox.value = expression;
}

function addOperator(op){
    let lastChar = expression.slice(-1);

    if("+-*/%".includes(lastChar)){
        expression = expression.slice(0, -1) + op;
    }else{
        expression += op;
    }    
    inputBox.value = expression;
}

function clearAll(){
    expression = "";
    inputBox.value = "0";
}

function deleteOne(){
    expression = expression.slice(0, -1);
    inputBox.value =  expression || "0";
}

function calculate(){
    try{
        expression = eval(expression).toString();
        inputBox.value = expression;
    }catch{
        inputBox.value = "Error";
        expression = "";
    }
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.innerText;

        if (!isNaN(value) || value === ".") {
            addNumber(value);
        }
        else if ("+-*/%".includes(value)) {
            addOperator(value);
        }
        else if (value === "AC") {
            clearAll();
        }
        else if (value === "Del") {
            deleteOne();
        }
        else if (value === "=") {
            calculate();
        }
    });
});