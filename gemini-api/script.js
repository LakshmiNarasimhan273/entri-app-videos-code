document.addEventListener("DOMContentLoaded", () => {
    const API_KEY = "AIzaSyCAODyRwE6eQyt99hgl4CTIlNYEWJ7GPDg";

    const button = document.getElementById("askGemini");

    button.addEventListener("click", async () => {
        const input = document.getElementById("userInput").value;
        const resultDiv = document.getElementById("result");

        if(!input){
            resultDiv.innerHTML = 
            `
            <div class="alert alert-info text-center fw-bold">Please Enter Some Topic</div>
            `
            return;
        }
    })
})