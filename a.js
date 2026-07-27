const hearts = document.querySelectorAll(".heart");

hearts.forEach(heart => {

    heart.addEventListener("click", () => {

        heart.textContent = "💝";

        let finished = true;

        hearts.forEach(h => {
            if(h.textContent !== "💝"){
                finished = false;
            }
        });

        if(finished){
            window.location.href = "m.html";
        }

    });

});