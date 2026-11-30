import {
  getAllStudents,
  deleteStudent,
  createStudent,
  updateStudent,
} from "./api.js";

const container = document.querySelector("[data-tbody]");
const getStudentsBtn = document.querySelector("#get-students-btn");
const createStudentForm = document.querySelector("#add-student-form");

const createMarkup = (students) => {
  return students
    .map(
      (student) => `
        <tr data-id="${student.id}">
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>Вік: ${student.age}</td>
          <td>Курс: ${student.course}</td>
          <td>Навички: ${student.skills}</td>
          <td>Email: ${student.email}</td>
          <td>Статус: ${student.isEnrolled ? "Записаний" : "Не записаний"}</td>
          <td>
            <button data-action="delete">Видалити</button>
            <button data-action="edit">Редагувати</button>
          </td>
        </tr>
      `,
    )
    .join("");
};

const renderStudents = async () => {
  try {
    const data = await getAllStudents();
    container.innerHTML = createMarkup(data);
  } catch (err) {
    console.log(err);
  }
};

renderStudents();

getStudentsBtn.addEventListener("click", renderStudents);

createStudentForm.addEventListener("submit", async (e, student) => {
  e.preventDefault();

  const newStudent = {
    name: student.name,
    age: student.age,
    course: student.course,
    skills: student.skills,
    email: student.email,
    isEnrolled: student.isEnrolled,
  };

  try {
    await createStudent(newStudent);
    createStudentForm.reset();
    renderStudents();
  } catch (err) {
    console.error("Помилка при додаванні студента:", err);
  }
});

container.addEventListener("click", async (e) => {
  const target = e.target;
  const studentCard = target.closest("[data-id]");

  if (!studentCard) return;

  const studentId = studentCard.dataset.id;

  if (target.dataset.action === "delete") {
    try {
      await deleteStudent(studentId);
      studentCard.remove();
    } catch (err) {
      console.error("Помилка при видаленні:", err);
    }
  }

  if (target.dataset.action === "edit") {
    const newName = prompt("Введіть нове ім'я студента:");
    if (!newName) return;

    try {
      await updateStudent(studentId, { name: newName });
      renderStudents();
    } catch (err) {
      console.error("Помилка при оновленні:", err);
    }
  }
});
