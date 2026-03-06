
const TRAITS=[
"mysterious",
"golden",
"grounded",
"soft menace",
"main character",
"dangerous calm",
"emotionally expensive",
"chaos with manners",
"quiet power"
]

const traitsDiv=document.getElementById("traits")
let selected=[]

TRAITS.forEach(t=>{
const el=document.createElement("div")
el.className="trait"
el.textContent=t
el.onclick=()=>{
if(selected.includes(t)){
selected=selected.filter(x=>x!==t)
el.classList.remove("selected")
}else{
if(selected.length<3){
selected.push(t)
el.classList.add("selected")
}
}
}
traitsDiv.appendChild(el)
})

document.getElementById("saveCore").onclick=()=>{
localStorage.setItem("core",JSON.stringify(selected))
alert("core vibe saved")
}

document.getElementById("copyLink").onclick=()=>{
const core=localStorage.getItem("core")
if(!core){alert("set core vibe first");return}
const link=location.origin+location.pathname+"?guess="+encodeURIComponent(core)
navigator.clipboard.writeText(link)
alert("challenge link copied")
}

const params=new URLSearchParams(location.search)
if(params.get("guess")){
document.getElementById("revealSection").classList.remove("hidden")
}

document.getElementById("revealBtn").onclick=()=>{
if(navigator.vibrate){navigator.vibrate(50)}
const guess=JSON.parse(params.get("guess"))
localStorage.setItem("lastGuess",JSON.stringify(guess))

document.getElementById("revealSection").classList.add("hidden")
document.getElementById("result").classList.remove("hidden")

const resultList=document.getElementById("resultList")
resultList.innerHTML=""

guess.forEach(t=>{
const div=document.createElement("div")
div.textContent=t
resultList.appendChild(div)
})
}

document.getElementById("shareCardBtn").onclick=()=>{
document.getElementById("sharePreview").classList.remove("hidden")
const shareTraits=document.getElementById("shareTraits")
shareTraits.innerHTML=""
const guess=JSON.parse(localStorage.getItem("lastGuess")||"[]")

guess.forEach(t=>{
const el=document.createElement("div")
el.className="sharetrait"
el.textContent="33% "+t
shareTraits.appendChild(el)
})
}

function closePreview(){
document.getElementById("sharePreview").classList.add("hidden")
}

document.getElementById("downloadCard").onclick=()=>{
alert("Screenshot the card for now.")
}
