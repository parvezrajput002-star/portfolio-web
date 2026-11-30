const openFormBtn = document.querySelector(".submit-btn");
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault()

    const formdata = new FormData(contactForm)
    const submitbtn = document.querySelector("button[type='submit']")

    submitbtn.textContent = "sending..."


    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "post",
            body: formdata
        })

        const answer = await response.json()

        if (answer.success) {
            alert("Your Form has been Submitted !")
            contactForm.reset()
        } else {
            alert(`Error ${answer.message}`)
        }
    }
    catch (error) {
        alert(error)
    }
    finally {
        submitbtn.textContent = "send message"
    }


})