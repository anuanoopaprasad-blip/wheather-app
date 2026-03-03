alert("js is connected");

  let span = document.createElement("span");
span.textContent = taskText;
span.onclick = () => span.classList.toggle("done");

let btn = document.createElement("button");
btn.textContent = "X";
btn.onclick = () => li.remove();

li.appendChild(span);
li.appendChild(btn);
document.getElementById("taskList")




