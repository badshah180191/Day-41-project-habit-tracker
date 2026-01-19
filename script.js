const habitInput = document.getElementById("habitInput");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitList = document.getElementById("habitList");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

let habits = JSON.parse(localStorage.getItem("habits")) || [];


function renderHabits() {
  habitList.innerHTML = "";

  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    if (habit.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = habit.name;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = habit.completed;
    checkbox.addEventListener("change", () => {
      habit.completed = checkbox.checked;
      saveHabits();
      renderHabits();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      habits.splice(index, 1);
      saveHabits();
      renderHabits();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    habitList.appendChild(li);
  });

  updateProgress();
}

// Update progress
function updateProgress() {
  const total = habits.length;
  const completed = habits.filter(h => h.completed).length;
  progressText.textContent = `${completed} of ${total} completed`;

  const percent = total === 0 ? 0 : (completed / total) * 100;
  progressFill.style.width = percent + "%";
}


function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}


addHabitBtn.addEventListener("click", () => {
  const habitName = habitInput.value.trim();
  if (habitName === "") return;

  habits.push({ name: habitName, completed: false });
  habitInput.value = "";
  saveHabits();
  renderHabits();
});

renderHabits();
