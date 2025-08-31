window.onload = function () {
    var input = document.getElementById("inputBox");
    var container = document.getElementById("container");

    container.addEventListener("click", function (e) {
        buttonClick(e.target.id);
    });

    var calc = document.getElementById("ButtonEqual");
    calc.addEventListener("click", calculate);

    var C = document.getElementById("ButtonC");
    C.addEventListener("click", erase);

    function buttonClick(buttonId) {
        if (buttonId && buttonId.startsWith("Button") && buttonId !== "ButtonC" && buttonId !== "ButtonEqual") {
            var button = document.getElementById(buttonId);
            if (button) {
                let s = buttonId.replace("Button", "");

                // Convert IDs to correct symbols
                switch (s) {
                    case "Multiply":
                        s = "*";
                        break;
                    case "Divide":
                        s = "/";
                        break;
                    case "Plus":
                        s = "+";
                        break;
                    case "Minus":
                        s = "-";
                        break;
                    case "Decimal":
                        s = ".";
                        break;
                    case "Open":
                        s = "(";
                        break;
                    case "Close":
                        s = ")";
                        break;
                    case "Percent":
                        s = "%";
                        break;
                }

                entries(s);
            }
        }
    }

    function entries(s) {
        input.value += s;
    }

    function calculate() {
        if (input.value.trim() === "" || input.value === ".") {
            alert("Please enter a valid mathematical expression");
            return;
        }
        try {
            input.value = eval(input.value);
        } catch {
            alert("Invalid Expression");
            input.value = "";
        }
    }

    function erase() {
        input.value = "";
    }
};
