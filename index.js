// grab the count-el element, store it in a countEl variable
let count = 0
let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
function increment() {
    count +=1
    countEl.textContent= count

    
}

// 1. Create a function, save(), which logs out the count when it's called
function save(){
    console.log(count)
    let newEntry = count + " - "
    saveEl.textContent+= newEntry
    count=0
    countEl.textContent=0
}

