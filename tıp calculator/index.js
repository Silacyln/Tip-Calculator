const btn=document.getElementById("calculate");
const billinput=document.getElementById("bill");
const tipinput=document.getElementById("tip");
const total=document.getElementById("total");


function calculatetotal(){
  const valuebill=billinput.value;
  const tipvalue=tipinput.value;
  const totalValue=valuebill*(1+tipvalue/100);
  total.innerText=totalValue.toFixed(2);

}


btn.addEventListener("click",calculatetotal);