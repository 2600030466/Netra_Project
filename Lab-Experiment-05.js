const enrollments = [
    {
        studentName: "Arun",
        rollNumber: "101",
        courseName: "JavaScript",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Priya",
        rollNumber: "102",
        courseName: "React JS",
        department: "CSE",
        status: "Enrolled"
    },
    {
        studentName: "Kumar",
        rollNumber: "103",
        courseName: "JavaScript",
        department: "CSE",
        status: "Pending"
    },
    {
        studentName: "Divya",
        rollNumber: "104",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    },
    {
        studentName: "Ravi",
        rollNumber: "105",
        courseName: "Python",
        department: "IT",
        status: "Enrolled"
    }
];

const departmentSelect =
    document.getElementById("department");

const studentRecords =
    document.getElementById("studentRecords");

const courseStudents =
    document.getElementById("courseStudents");

const enrollmentCount =
    document.getElementById("enrollmentCount");


function displayEnrollments() {

    const selectedDepartment = departmentSelect.value;

    // filter() method
    const filteredStudents =
        selectedDepartment === "All"
        ? enrollments
        : enrollments.filter(student =>
            student.department === selectedDepartment
        );

    // Display student records
    let tableHTML = `
        <table>
            <tr>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Course</th>
                <th>Department</th>
                <th>Status</th>
            </tr>
    `;

    filteredStudents.forEach(student => {
        tableHTML += `
            <tr>
                <td>${student.studentName}</td>
                <td>${student.rollNumber}</td>
                <td>${student.courseName}</td>
                <td>${student.department}</td>
                <td>${student.status}</td>
            </tr>
        `;
    });

    tableHTML += "</table>";

    studentRecords.innerHTML = tableHTML;


    // map() method
    const javaScriptNames = filteredStudents
        .filter(student =>
            student.courseName === "JavaScript"
        )
        .map(student => student.studentName);

    courseStudents.textContent =
        javaScriptNames.length > 0
        ? javaScriptNames.join(", ")
        : "No students found";


    // reduce() method
    const totalEnrolled = filteredStudents.reduce(
        (count, student) => {
            return count +
                (student.courseName === "JavaScript" &&
                 student.status === "Enrolled" ? 1 : 0);
        },
        0
    );

    enrollmentCount.textContent = totalEnrolled;
}


// Dropdown change event
departmentSelect.addEventListener(
    "change",
    displayEnrollments
);


// Initial display
displayEnrollments();