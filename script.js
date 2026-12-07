let val = document.querySelector(".val");

let buttons = document.querySelectorAll("button");

let currentValue = "";

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    let value = button.innerText;

    // AC Button
    if (value === "AC") {
      currentValue = "";
      val.innerText = "";
    }

    // Cut Button
    else if (value === "Cut") {
      currentValue = currentValue.slice(0, -1);
      val.innerText = currentValue;
    }

    // Bracket Button
    else if (value === "()") {
      let open = (currentValue.match(/\(/g) || []).length;
      let close = (currentValue.match(/\)/g) || []).length;

      let last = currentValue.slice(-1);

      if (open === close || ["+", "-", "*", "/", "("].includes(last)) {
        if (/[0-9)]/.test(last)) {
          currentValue += "*";
        }

        currentValue += "(";
      } else if (open > close && /[0-9)]/.test(last)) {
        currentValue += ")";
      }

      val.innerText = currentValue;
    }

    // Percentage Button
    else if (value === "%") {
      try {
        let expression = currentValue.replace(/x/g, "*");

        let result = eval(expression);

        if (!Number.isFinite(result)) {
          throw new Error("Invalid calculation");
        }

        currentValue = (result / 100).toString();
        val.innerText = currentValue;
      } catch {
        val.innerText = "Error";
        currentValue = "";
      }
    }

    // Decimal Button
    else if (value === ".") {
      let lastNumber = currentValue.split(/[+\-*/()]/).pop();

      if (!lastNumber.includes(".")) {
        currentValue += ".";
        val.innerText = currentValue;
      }
    }

    // Equal Button
    else if (value === "=") {
      try {
        let expression = currentValue.replace(/x/g, "*");

        let result = eval(expression);

        // Check division by zero and invalid results
        if (!Number.isFinite(result)) {
          throw new Error("Invalid calculation");
        }

        val.innerText = result;

        currentValue = result.toString();
      } catch {
        val.innerText = "Error";
        currentValue = "";
      }
    }

    // Number and Operators
    else {
      if (val.innerText === "Error") {
        currentValue = "";
      }

      currentValue += value;
      val.innerText = currentValue;
    }
  });
});
