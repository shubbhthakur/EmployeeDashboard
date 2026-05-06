const API_URL = "https://jsonplaceholder.typicode.com/users";
const employeeTable = document.getElementById('employeeTable');
const employeeForm = document.getElementById('employeeForm');
const submitBtn = document.getElementById('submitBtn');
const formTitle = document.getElementById('formTitle');

//GET-Fetch Users
async function fetchEmployees() {

    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        displayEmployees(data);
    } catch (error) {

        console.error("Fetch Error:", error);
    }
}

function displayEmployees(users) {
  
    employeeTable.innerHTML = users.map(user => `

        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.company ? user.company.name : 'N/A'}</td>
            <td>
                <button class="btn btn-sm btn-warning me-1" onclick="editUser(${user.id}, '${user.name}', '${user.email}')">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">Delete</button>
            </td>
        </tr>

    `).join('');
}

//POST & PUT

employeeForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('employeeId').value;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const userData = { name, email };

    try {
        const method = id ? 'PUT' : 'POST';
        const url = id ? `${API_URL}/${id}` : API_URL;

        const response = await fetch(url, {
            method: method,
            body: JSON.stringify(userData),
            headers: { 'Content-type': 'application/json' }
        });

        if (response.ok) {
            alert(id ? "User updated!" : "User added!");
            resetForm();
            fetchEmployees();
        }
    } catch (err) {
        alert("Error saving data");
    }
});

//Edit
function editUser(id, name, email) {
    formTitle.innerText = "Update Employee";
    submitBtn.innerText = "Update";
    document.getElementById('employeeId').value = id;
    document.getElementById('name').value = name;
    document.getElementById('email').value = email;
}

//Delete
async function deleteUser(id) {
    if (confirm("Delete this user?")) {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        alert("User deleted!");
        fetchEmployees();
    }
}

function resetForm() {
    employeeForm.reset();
    document.getElementById('employeeId').value = '';
    formTitle.innerText = "Add New Employee";
    submitBtn.innerText = "Submit";
}

fetchEmployees();