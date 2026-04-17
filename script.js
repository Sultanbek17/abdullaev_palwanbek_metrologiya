function openPage(page)
{
window.location.href = page;
}

let loggedIn = false
let userEmail = ""

function openContact()
{
document.getElementById("contactModal").style.display="flex"
}

function openLogin()
{
document.getElementById("loginModal").style.display="flex"
}

function openFeedback()
{
document.getElementById("feedbackModal").style.display="flex"
}

function closeModal(id)
{
document.getElementById(id).style.display="none"
}



function loginUser()
{

let email = document.getElementById("userEmail").value

if(email.includes("@gmail.com"))
{
loggedIn = true
userEmail = email

document.getElementById("loginMessage").innerText =
"\nRaxmet! Tez arada siz benen baylanısamız."

}
else
{
document.getElementById("loginMessage").innerText =
"\nIltimas durıs Gmail address kiritiń."
}

}



function sendFeedback()
{

let text = document.getElementById("feedbackText").value

if(text.trim() === "")
{
document.getElementById("feedbackMessage").innerText =
"\nIltimas birinshi usınısıńızdı kiritiń."

return
}


document.getElementById("feedbackMessage").innerText =
"\nUsınısıńız ushın raxmet!"

document.getElementById("feedbackText").value = ""

}

function clearFeedbackMessage()
{
document.getElementById("feedbackMessage").innerText = ""
}

function goHome()
{
window.location.href = "index.html"
}