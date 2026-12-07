const checkboxes = document.querySelectorAll(".done");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const resetButton = document.getElementById("resetButton");

function updateProgress() {
  const completed = document.querySelectorAll(".done:checked").length;
  const total = checkboxes.length;

  progressText.textContent = `${completed} / ${total} kỹ năng hoàn thành`;
  progressBar.style.width = `${(completed / total) * 100}%`;
}

checkboxes.forEach(function (checkbox) {
  checkbox.addEventListener("change", updateProgress);
});

resetButton.addEventListener("click", function () {
  checkboxes.forEach(function (checkbox) {
    checkbox.checked = false;
  });

  updateProgress();
});

updateProgress();
