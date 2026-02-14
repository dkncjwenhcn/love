let opened = 0
let current = 1

document.querySelectorAll(".box").forEach(box=>{

box.addEventListener("click",()=>{

let id = box.dataset.id
let text = document.getElementById("t"+id)

if(!text.classList.contains("show")){
text.classList.add("show")
opened++
}

})

})

function check(num,answer){

let input = document.getElementById("r"+num).value.toString().toLowerCase().trim()

if(input == answer){

document.querySelector('[data-r="'+num+'"]').classList.remove("active")

current++

let next = document.querySelector('[data-r="'+current+'"]')

if(next){
next.classList.add("active")
}else{
document.getElementById("finalBtn").style.display="block"
}

alert("Correcto 💖")

}else{

alert("Intenta otra vez amor 💭")

}

}

function showFinal(){
document.getElementById("final").style.display="flex"
}
