let input=document.querySelectorAll("input");
let pass=document.querySelector(".password");
let gmail=document.querySelector(".gmail");
let gmailcheck=document.querySelector(".gmailcheck");
let passcheck=document.querySelector(".passcheck");

let inputData;

let submit=document.querySelector(".submit");
submit.addEventListener("click",function(elem){
    elem.preventDefault();
    let passRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let checkPAss=pass.value;
    if(!(passRegex.test(checkPAss))){
        passcheck.style.display="inline";

        passcheck.textContent="Your password doesnt meet requirement";
        
    }
    
    let gmailRegex=/^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    let gmailCheck=gmail.value;
    if(!(gmailRegex.test(gmailCheck))){
         gmailcheck.style.display="inline";

        gmailcheck.textContent="Your gmail doesnt meet requirement";
        
    }
    

   
    
})