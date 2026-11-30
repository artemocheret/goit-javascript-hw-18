// READ
export const getAllStudents = async () => {
  const url = "http://localhost:5000/students";
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Помилка при отриманні усіх студентів: ${response.statusText}`);
  }
  return await response.json();
};

// DELETE
export const deleteStudent = async (id) => {
  const url = `http://localhost:5000/students/${id}`;
  const response = await fetch(url, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }
  return await response.json();
};

// CREATE
export const createStudent = async (student) => {
  const url = "http://localhost:5000/students";
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }
  return await response.json();
};

// UPDATE
export const updateStudent = async (id, student) => {
  const url = `http://localhost:5000/students/${id}`;
  const response = await fetch(url, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }
  return await response.json();
};