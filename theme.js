function darkMode(){

    document.body.classList.toggle("dark");

    localStorage.setItem("theme",document.body.className);

}

window.onload=function(){

    let savedTheme=localStorage.getItem("theme");

    if(savedTheme){

        document.body.className=savedTheme;

    }

}