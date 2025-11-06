document.addEventListener('DOMContentLoaded', () => {
  const name = prompt("Enter your name:");

  console.log("Student Name:", name);
    alert("Hello! "+name);
  const container = document.getElementById('student-container');

  const welcomeBox = document.createElement('div');
  welcomeBox.className = 'student-box';
  welcomeBox.style.marginBottom = '30px'; 
  const welcomeText = document.createElement('h2');
  welcomeText.textContent = `Welcome to SIT, ${name}!`;

  welcomeBox.appendChild(welcomeText);

  container.insertBefore(welcomeBox, container.firstChild);
});

document.addEventListener('DOMContentLoaded', () => {
  const newName = prompt("Enter new name for Student 1:");

  console.log("Updated Name for Student 1:", newName);

  const studentNameCell = document.getElementById('student1-name');

  if (studentNameCell && newName && newName.trim()) {
    studentNameCell.textContent = newName.trim();
  }
});
