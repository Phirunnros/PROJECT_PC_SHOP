const titles = document.querySelectorAll(".card h3");

    titles.forEach(title => {

    const fullText = title.innerText;
    const shortText = fullText.substring(0, 60) + "...";

    title.innerText = shortText;

    const btn = document.createElement("button");
    btn.innerText = "Show More";
    btn.style.marginTop = "10px";

    let expanded = false;

    btn.addEventListener("click", () => {

        if(expanded){
            title.innerText = shortText;
            btn.innerText = "Show More";
        }else{
            title.innerText = fullText;
            btn.innerText = "Show Less";
        }

        expanded = !expanded;
    });

    title.after(btn);

});