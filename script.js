var taskName = document.querySelector("#taskName");
var btn = document.querySelector("#btn");
var taskList = document.querySelector("#task-list");

btn.addEventListener("click", () => {
    let temp = taskName.value;

    if (temp) {
        let pEle = document.createElement("p");
        pEle.innerText = temp;

        pEle.addEventListener("click", () => {
            pEle.classList.toggle("completed");
        });
        taskName.value = "";
        taskList.appendChild(pEle);
    }
});