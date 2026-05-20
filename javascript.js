console.log("Personal Website Loaded Successfully");

const button = document.querySelector("button");

if(button){
    button.addEventListener("click", () => {
        alert("Thank you for contacting me!");
    });
}