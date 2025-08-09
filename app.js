const number = document.querySelector(".numbers")
const individual = number.querySelectorAll("p")
const pageOne = document.querySelector(".container")
const pageTwo = document.querySelector(".container2")
const selection = document.querySelector(".selection")
const submit = document.querySelector(".sub")

individual.forEach((digit) =>{
    digit.addEventListener("click",(event)=>{
        const dig = digit.textContent
        digit.style.backgroundColor = "white"
        digit.style.color = "black"
        submit.addEventListener("click",(event)=>{
            console.log("submitted")
            pageOne.style.display = "none"
            pageTwo.classList.remove("noDisplay")
            selection.textContent = `You selected ${dig} out of 5`
        })

    })
})