var btn = document.querySelector("button")
var a = document.querySelector("#a")
var b = document.querySelector("#b")
var c = document.querySelector("#c")
var d = document.querySelector("#d")
var box = document.querySelector(".box")
var h2 = document.querySelector("h2")
var body = document.querySelector("body")
// var clr = ["red", "green", "pink","orange", "yellow","darkred","cyan","teal", "black", "indigo","maroon", "magenta","ten"]

var imgs = ["https://images.unsplash.com/photo-1489189642444-0709966aec44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJlZCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D","https://images.unsplash.com/photo-1687197180710-b2b9484a3c5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJsdWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww","https://plus.unsplash.com/premium_photo-1686359754750-05cb4b55f0e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Z3JlZW4lMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww","https://plus.unsplash.com/premium_photo-1686309673175-783dde7f3632?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmxhY2slMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww","https://images.unsplash.com/photo-1607743882420-4412ee605bac?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJsYWNrJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D","https://images.unsplash.com/photo-1503455637927-730bce8583c0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGluayUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D", "https://images.unsplash.com/photo-1635893611478-b4cb29e8ad35?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8b3JlbmdlJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D", "https://images.unsplash.com/photo-1662901580208-cbd0cf89b432?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG9yZW5nZSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D"]

var random = Math.floor(Math.random()*imgs.length)
var count = 0
a.addEventListener("click", function(){
    count = count+1
    h2.innerHTML = `click count : ${count}`
    box.style.backgroundImage = "url('https://images.unsplash.com/photo-1489189642444-0709966aec44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJlZCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D')"
    box.style.backgroundSize = "cover"
    box.style.backgroundPosition = "center"
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1489189642444-0709966aec44?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJlZCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D')"
    
})
b.addEventListener("click", function(){
    count = count+1
    h2.innerHTML = `click count : ${count}`
    box.style.backgroundImage = "url('https://images.unsplash.com/photo-1687197180710-b2b9484a3c5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJsdWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww')"
    box.style.backgroundSize = "cover"
    box.style.backgroundPosition = "center"
    body.style.backgroundImage = "url('https://images.unsplash.com/photo-1687197180710-b2b9484a3c5f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJsdWUlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww')"
 
})
c.addEventListener("click", function(){
    count = count+1
    h2.innerHTML = `click count : ${count}`
    box.style.backgroundImage = "url('https://plus.unsplash.com/premium_photo-1686359754750-05cb4b55f0e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Z3JlZW4lMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww')"
    box.style.backgroundSize = "cover"
    box.style.backgroundPosition = "center"
    body.style.backgroundImage = "url('https://plus.unsplash.com/premium_photo-1686359754750-05cb4b55f0e7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Z3JlZW4lMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww')"
})
d.addEventListener("click", function(){
var random = Math.floor(Math.random()*imgs.length)
    count = count+1
    h2.innerHTML = `click count : ${count}`
    box.style.backgroundImage = `url(${imgs[random]})`
    box.style.backgroundSize = "cover"
    box.style.backgroundPosition = "center"
    body.style.backgroundImage = `url(${imgs[random]})`

})

