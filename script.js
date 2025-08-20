function sendMail(){

    let parms = {

        name : document.getElementaryById("name").value,
        email : document.getElementaryById("email").value,
        subject : document.getElementaryById("subject").value,
        message : document.getElementaryById("message").value,
    }

    emailjs.send("service_ehjj8fm","")
}