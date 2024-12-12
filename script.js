 
 const TextBt = document.getElementById("TextBt");
  TextBt.addEventListener("click", myFunction);
 function myFunction() {
  document.getElementById("ColorTitle").innerHTML = "Nuovo Testo!"; }
  

  const ColorBt = document.getElementById("ClassBt");
   ColorBt.addEventListener("click", myFunction2);
  function myFunction2() {
   document.getElementById("ColorTitle").classList.add("New_Class");
}

const RemoveBt = document.getElementById("RemoveBt");
RemoveBt.addEventListener("click", myFunction3);
function myFunction3() {
  const colorTitle = document.getElementById("ColorTitle");
    colorTitle.classList.remove("New_Class");
    document.getElementById("ColorTitle").innerHTML = "Compito Professor Danilo"; 
   
}


 
 

 






