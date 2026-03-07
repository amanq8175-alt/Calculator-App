const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let current = "";
let reset = false;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if(value === "C") {
      current = "";
      display.textContent = "0";
      return;
    }

    if(value === "⌫") {
      current = current.slice(0,-1);
      display.textContent = current || "0";
      return;
    }

    if(value === "=") {
      try {
        current = current.replace(/×/g,"*").replace(/÷/g,"/").replace(/−/g,"-");
        current = eval(current).toString();
        display.textContent = current;
        reset = true;
      } catch {
        display.textContent = "Error";
        current = "";
      }
      return;
    }

    if(reset){
      current = "";
      reset = false;
    }

    current += value;
    display.textContent = current;
  });
});
