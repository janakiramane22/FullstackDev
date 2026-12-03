
let students = JSON.parse(localStorage.getItem("students")) || [];

// HTML elements
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const registerNumber = document.getElementById("registerNumber");
const email = document.getElementById("email");
const department = document.getElementById("department");
const year = document.getElementById("year");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");
const searchInput = document.getElementById("searchInput");
const editId = document.getElementById("editId");
const submitButton = document.getElementById("submitButton");

// SAVE DATA
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// CREATE AND UPDATE
studentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = studentName.value.trim();
    const regNo = registerNumber.value.trim();
    const studentEmail = email.value.trim();
    const studentDepartment = department.value;
    const studentYear = year.value;

    // Check duplicate register number
    const duplicate = students.some(function (student) {
        return student.registerNumber === regNo &&
               student.id !== Number(editId.value);
    });

    if (duplicate) {
        alert("Register number already exists!");
        return;
    }

    // UPDATE
    if (editId.value !== "") {
        const id = Number(editId.value);

        students = students.map(function (student) {
            if (student.id === id) {
                return {
                    ...student,
                    name: name,
                    registerNumber: regNo,
                    email: studentEmail,
                    department: studentDepartment,
                    year: studentYear
                };
            }

            return student;
        });

        alert("Student updated successfully!");
    }

    // CREATE
    else {
        const newStudent = {
            id: Date.now(),
            name: name,
            registerNumber: regNo,
            email: studentEmail,
            department: studentDepartment,
            year: studentYear
        };

        students.push(newStudent);

        alert("Student registered successfully!");
    }

    saveStudents();
    displayStudents();

    studentForm.reset();
    editId.value = "";
    submitButton.textContent = "Register Student";
});

// READ
function displayStudents() {
    studentList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function (student) {
        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.registerNumber.toLowerCase().includes(searchValue) ||
            student.department.toLowerCase().includes(searchValue)
        );
    });

    filteredStudents.forEach(function (student) {
        const row = document.createElement("tr");

        // Create table cells safely
        const values = [
            student.name,
            student.registerNumber,
            student.email,
            student.department,
            student.year
        ];

        values.forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Actions cell
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function () {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        studentList.appendChild(row);
    });

    studentCount.textContent =
        "Total Students: " + students.length;
}

// EDIT
function editStudent(id) {
    const student = students.find(function (student) {
        return student.id === id;
    });

    if (!student) return;

    studentName.value = student.name;
    registerNumber.value = student.registerNumber;
    email.value = student.email;
    department.value = student.department;
    year.value = student.year;

    editId.value = student.id;

    submitButton.textContent = "Update Student";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// DELETE
function deleteStudent(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(function (student) {
        return student.id !== id;
    });

    saveStudents();
    displayStudents();

    alert("Student deleted successfully!");
}

// SEARCH
searchInput.addEventListener("input", displayStudents);

// Initial display
displayStudents();
