const form = document.querySelector(".student-form form");
const tableBody = document.querySelector(".student-records tbody");

let studentId = 2;

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#studentName").value;
    const branch = document.querySelector("#branch").value;
    const year = document.querySelector("#year").value;
    const email = document.querySelector("#email").value;

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${studentId}</td>
        <td>${name}</td>
        <td>${branch}</td>
        <td>${year}</td>
        <td>${email}</td>
        <td>
            <button>Edit</button>
            <button>Delete</button>
        </td>
    `;

    tableBody.appendChild(newRow);

    studentId++;

    form.reset();
});