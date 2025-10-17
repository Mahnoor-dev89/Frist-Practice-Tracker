
function addTask() {
  var taskInput = document.getElementById("taskInput");
  var taskList = document.getElementById("taskList");

  if (!taskInput.value || taskInput.value.replace(/^\s+|\s+$/g, "") === "") {
    return;
  }

  // Create list item
  var li = document.createElement("li");

  // Checkbox
  var checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.onchange = updateProgress;

  // Label
  var label = document.createElement("label");
  label.appendChild(document.createTextNode(taskInput.value));

  // Delete button
  var deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "✖";
  deleteBtn.onclick = function () {
    if (li.parentNode) {
      li.parentNode.removeChild(li);
    }
    updateProgress();
  };

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = "";
  updateProgress();
}

function updateProgress() {
  var tasks = document.querySelectorAll("#taskList input[type='checkbox']");
  var completed = document.querySelectorAll("#taskList input[type='checkbox']:checked");

  var percent = tasks.length > 0 ? Math.round((completed.length / tasks.length) * 100) : 0;

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").innerHTML = percent + "% Completed";
}
