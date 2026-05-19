const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"]


let passwordOne = document.getElementById("password-one")
let passwordTwo= document.getElementById("password-two")
let passwordLength = 15
let randomOne = 0
let randomTwo = 0
let copiedOne = document.getElementById("copied-one")
let copiedTwo = document.getElementById("copied-two")

function getRandomOne(){
 passwordOne.textContent = " "
  for ( let i = 0; i < passwordLength; i++){
   randomOne = Math.floor( Math.random() * characters.length )
   passwordOne.textContent += characters[randomOne]
  }  
  copiedOne.textContent = " "
}

function getRandomTwo(){
   passwordTwo.textContent = " "
  for ( let i = 0; i < passwordLength; i++){
   randomTwo = Math.floor( Math.random() * characters.length )
   passwordTwo.textContent += characters[randomTwo]
  }
  copiedTwo.textContent = " "  
}


function password(){
  getRandomOne()
  getRandomTwo()  
}


function copyText(element, copiedElement){
  let textToCopy = element.textContent
  navigator.clipboard.writeText(textToCopy)
  copiedElement.textContent = "Copied!"
}

passwordOne.onclick = function(){
  copyText(passwordOne, copiedOne)
}

passwordTwo.onclick = function(){
  copyText(passwordTwo, copiedTwo)
}

