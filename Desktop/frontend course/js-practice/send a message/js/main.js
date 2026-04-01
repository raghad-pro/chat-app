let input =document.querySelector("input")
let btn=document.querySelector("a")
let box=document.querySelector(".box")
let toast=document.getElementById("toast")
function handleSendMessage(){
  if(input.value.trim()===""){
        toast.classList.add("show")
        setTimeout(()=>{
            toast.classList.remove("show")
        },2000)
        
    }else{
   let p=document.createElement("p")
   p.textContent=input.value
   input.value=""
   let delBtn=document.createElement("a")
   delBtn.textContent="delete"
   delBtn.classList.add("delBtn")
   p.appendChild(delBtn)
   box.appendChild(p)
   p.onclick=()=>{
 p.classList.toggle("active")
   }
delBtn.onclick = (event) => {
            event.stopPropagation(); 
            p.remove();
        };
    }
}
btn.addEventListener("click",(e)=>{
     e.preventDefault();
     handleSendMessage()
})
input.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
    e.preventDefault()
    handleSendMessage()
    }
})