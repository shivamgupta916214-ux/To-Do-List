let inp=document.querySelector("input");
let ol=document.querySelector("ol");
let btn=document.querySelector("button");


btn.addEventListener("click",function(){
    let item=document.createElement("li");
    item.innerText=inp.value;
    ol.appendChild(item);
    inp.value="";
    let delBtn=document.createElement("button");
    delBtn.innerText="Delete Task";
    delBtn.classList.add("delete");
    item.appendChild(delBtn);
});
ol.addEventListener("click",function(event){
    if(event.target.nodeName=="BUTTON");
    let listItem= event.target.parentElement;
    listItem.remove();
    console.log("delete");
}
);


