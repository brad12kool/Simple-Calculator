const Input = document.querySelector("#numbers")

const Result = document.querySelector(".result")

const Add = document.querySelector("#Adds")
const Subtract = document.querySelector("#Subtract")
const Divide = document.querySelector("#Divide")
const Multiply = document.querySelector("#Multiply")

const Clear = document.querySelector("#clear")
const ClearAll = document.querySelector("#history")

let value_1 = null, value_2 = null
let result = 0

Add.addEventListener("click", () => SetOperator("+"))
Subtract.addEventListener("click", () => SetOperator("-"))
Divide.addEventListener("click", () => SetOperator("/"))
Multiply.addEventListener("click", () => SetOperator("*"))


Clear.addEventListener("click", function () {
    Input.value = ''
})

ClearAll.addEventListener("click", function () {
    Input.value = ''
    value_1 = null
    value_2 = null
    result = 0
    Result.textContent = result.toString()
})

function SetOperator(Op){
    if(value_1 === null){
        if(isNaN(value_1)){
            alert("plese input a number")
        }else{
            value_1 = Number(Input.value)
            result = value_1
        }
    }else{
        if(isNaN(value_2)){
            alert("plese input a number")
        }else{
            value_2 = Number(Input.value)
        }
    }
    
    if(value_2 != null && !isNaN(value_2)){
        switch(Op){
            case "+": 
                result = value_1 + value_2
                value_1 = result
                value_2 = null
                break
            case "-": 
                result = value_1 - value_2
                value_1 = result
                value_2 = null
                break
            case "/": 
                result = value_1 / value_2
                value_1 = result
                value_2 = null
                break
            case "*": 
                result = value_1 * value_2
                value_1 = result
                value_2 = null
                break
        }
    }else{
        Input.value = ''
    }

    Result.textContent = result.toString()
}