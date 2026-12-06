function getElement(id) {
  const element = document.getElementById(id);
  return element;
}

const date=new Date().toLocaleTimeString()

getElement("button").addEventListener('click',function(event){
    if(event.target.className.includes('clickbtn')){
    const    buttons=event.target;
             const button = event.target;
      const servicetitle =
        buttons.parentNode.parentNode.children[1].children[0].innerText;
      const servicenumber = buttons.parentNode.parentNode.children[2].innerText;
    

  const coins=getElement("coin").innerText
    if(coins<10){
        alert("coin not enough")
    return
    }
        const result =Number(coins)-10;
getElement("coin").innerText=result;

      const maindiv = getElement("smallcard");
      const newdiv = document.createElement("div");
      newdiv.innerHTML = `
<div class=" flex justify-between px-4 py-2 items-center bg-[#FAFAFA] my-4">
                                <div class="">
                                    <p>${servicetitle}</p>
                                    <p>${servicenumber}</p>
                                </div>
                                <p>${date}</p>
                            </div>
        `;
        maindiv.appendChild(newdiv)

      

        
    }
})

// clear button  

getElement("clear").addEventListener('click',function(){
    const maindiv = getElement("smallcard");
    maindiv.innerHTML=""
})

// heart

getElement("button").addEventListener('click',function(event){
    if(event.target.className.includes('fa-regular')){
        const heart=getElement("heart").innerText
        heartCount=Number(heart)+1;
        getElement("heart").innerText=heartCount;
    }})
    // copy
    
   
getElement("button").addEventListener('click',function(event){
if(event.target.className.includes("copybtn")) {
    const copy=getElement("copy").innerText;
    const copyCouont=Number(copy)+1;
    getElement("copy").innerText=copyCouont;
}   
})