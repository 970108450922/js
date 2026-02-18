






let payment = JSON.parse(localStorage.getItem("payment")) || []
const name = document.getElementById("name")
const summa = document.getElementById("summa")
const btn = document.getElementById("btn")
const end = document.getElementById("end")
const all = document.getElementById("all")

function ok() {
    localStorage.setItem("payment", JSON.stringify(payment))
}
function render() {
    all.innerHTML = ""
    end.innerHTML = ""
    let sum = 0
    for (let i = 0; i < payment.length; i++){
        sum += Number(payment[i].summa)
        let div = document.createElement("div")
        div.classList.add("div")
        div.innerHTML = payment[i].name + " - " + payment[i].summa + " тенге " +
        "<button onclick='del(" + i + ")'>Delete</button>"
        end.appendChild(div)
    }
    all.innerHTML = "конечная сумма: " + sum + " тенге"
}
function addpayment(){
    if (name.value == "" || summa.value == ""){
        alert("напиши")
        return
    }
    let newpayment = {
        name: name.value,
        summa: summa.value
    }
    payment.push(newpayment)
    ok()
    render()

    name.value = ""
    summa.value = ""
}
function del(index){
    payment.splice(index, 1)
    ok()
    render()
}
btn.addEventListener("click", addpayment)
render()