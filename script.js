// select all calculator buttons
let buttons = document.querySelectorAll(".btn");
let number = document.getElementsByClassName("number");
let answer = document.getElementsByClassName("answer");
let div = document.getElementsByClassName("div");
let mul = document.getElementsByClassName("mul");
let plus = document.getElementsByClassName("plus");
let count = 0;

// string that stores the expression
let expression = "";
let ans = "";
number[0].innerHTML = expression;
answer[0].innerHTML = ans;
// add click event to every button
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {

        // when "=" is pressed
        if (e.target.innerHTML == "=") {
            try {

                let finalExpression = expression
                    .replace(/÷/g, "/")
                    .replace(/x/g, "*")
                    .replace(/%/g, "*0.01");

                ans = eval(finalExpression);



                answer[0].innerHTML = ans;
                answer[0].classList.remove("animate");
                void answer[0].offsetWidth; // forces reflow (restart animation)
                answer[0].classList.add("animate");
            }
            catch {
                number[0].innerHTML = "Error";
                expression = "";
            }
        }

        // when "AC" is pressed (clear)
        else if (e.target.innerHTML == "AC") {
            expression = "";
            ans = "";
            number[0].innerHTML = expression;
            answer[0].innerHTML = ans;
            count=0;
        }

        else if (e.target.innerHTML == "C") {
            expression = expression.slice(0, -1);
            number[0].innerHTML = expression;
            count=count-1;
        }

        // numbers and operators
        else {
            count++;
            console.log(count);
            if(count<=18)
            {
                expression += e.target.innerHTML;
                number[0].innerHTML = expression;
            }

        }
    });
});
