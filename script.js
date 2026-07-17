let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let list = document.querySelector("#list");

btn.addEventListener("click", () => {

    let task = input.value;

    
    if (task === "") {
        return;
    }

    
    let li = document.createElement("li");
    li.textContent = task;

    
    let doneBtn = document.createElement("button");
    doneBtn.textContent = "✓";
    doneBtn.classList.add("done-btn");

    
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    
    li.append(doneBtn);
    li.append(deleteBtn);

    
    list.append(li);

    
    input.value = "";

    
    doneBtn.addEventListener("click", () => {
        li.classList.toggle("done");
    });

    
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

});