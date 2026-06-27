const displayExpr = document.getElementById("expression");
const displayRes = document.getElementById("result");
const historyList = document.getElementById("historyList");

let currentInput = "";

let history = JSON.parse(localStorage.getItem("calc_history")) || [];


function toggleTeamModal(isOpen) {
    const modal = document.getElementById('teamModal');
    if (isOpen) {
        modal.classList.add('active');
    } else {
        modal.classList.remove('active');
    }
}


window.addEventListener('click', function(event) {
    const modal = document.getElementById('teamModal');
    if (event.target === modal) {
        modal.classList.remove('active');
    }
});


updateHistoryDOM();
function input(value) {
  currentInput += value;
  displayExpr.innerText = currentInput;
}

function inputFunc(funcName) {
  if (funcName === "sqrt") {
    currentInput += "Math.sqrt(";
  } else if (funcName === "sin") {
    currentInput += "Math.sin(";
  } else if (funcName === "cos") {
    currentInput += "Math.cos(";
  } else if (funcName === "tan") {
    currentInput += "Math.tan(";
  } else if (funcName === "log") {
    currentInput += "Math.log10(";
  } else if (funcName === "ln") {
    currentInput += "Math.log(";
  }
  displayExpr.innerText = currentInput;
}

function clearAll() {
  currentInput = "";
  displayExpr.innerText = "";
  displayRes.innerText = "0";
}

function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  displayExpr.innerText = currentInput || "";
  if (!currentInput) {
    displayRes.innerText = "0";
  }
}

function calculate() {
  try {
    if (!currentInput) return;

    let result = eval(currentInput);

    if (!isFinite(result)) {
      throw new Error("Invalid Output");
    }

    if (result % 1 !== 0) {
      result = parseFloat(result.toFixed(8));
    }

    displayRes.innerText = result;

    saveToHistory(currentInput, result);

    currentInput = result.toString();
  } catch (error) {
    displayRes.innerText = "Error";
  }
}

function saveToHistory(expr, res) {
  let formattedExpr = expr
    .replace(/Math\.sqrt/g, "√")
    .replace(/Math\.sin/g, "sin")
    .replace(/Math\.cos/g, "cos")
    .replace(/Math\.tan/g, "tan")
    .replace(/Math\.log10/g, "log")
    .replace(/Math\.log/g, "ln")
    .replace(/\*\*/g, "^");

  const historyItem = { expression: formattedExpr, result: res };

  history.unshift(historyItem);

  if (history.length > 20) {
    history.pop();
  }

  localStorage.setItem("calc_history", JSON.stringify(history));
  updateHistoryDOM();
}

function updateHistoryDOM() {
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML =
      '<div style="color:#666; text-align:center; margin-top:20px;">No history yet</div>';
    return;
  }

  history.forEach((item) => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
            <div class="hist-expr">${item.expression}</div>
            <div class="hist-res">${item.result}</div>
        `;

    div.onclick = () => {
      currentInput = item.result.toString();
      displayExpr.innerText = item.expression;
      displayRes.innerText = item.result;
    };

    historyList.appendChild(div);
  });
}

function clearHistory() {
  history = [];
  localStorage.removeItem("calc_history");
  updateHistoryDOM();
}
