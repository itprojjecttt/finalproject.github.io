const form=document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(e){

    e.preventDefault();

    let name=document.getElementById("name").value;

    let email=document.getElementById("email").value;

    if(name.length<3){

        alert("Name Too Short");

        return;

    }

    if(!email.includes("@")){

        alert("Invalid Email");

        return;

    }

    alert("Message Sent Successfully");

});

}