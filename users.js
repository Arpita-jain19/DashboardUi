let users = [
    { name: "Rahul Sharma", email: "rahul@gmail.com", status: "Active" },
    { name: "Priya Verma", email: "priya@gmail.com", status: "Inactive" },
    { name: "Aditya Singh", email: "aditya@gmail.com", status: "Active" },
];

let currentPage = 1;
const rowsPerPage = 5;

// Table body reference
const tbody = document.getElementById("users-table");

// Add User Modal
const addUserBtn = document.getElementById("add-user-btn");
const userModal = document.getElementById("userModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const saveBtn = document.getElementById("saveBtn");

// Edit User Modal
const editModal = document.getElementById("edit-modal");
const closeEditModal = document.getElementById("close-edit-modal");
const updateUserBtn = document.getElementById("update-user");

let editIndex = null;

// Load table data
function loadUsers() {
    tbody.innerHTML = "";

    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    const paginatedUsers = users.slice(start, end);

    paginatedUsers.forEach((user, index) => {
        const row = `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.status}</td>
                <td>
                    <button class="add-btn small-btn" onclick="editUser(${start + index})">Edit</button>
                    <button class="cancel-btn small-btn" onclick="deleteUser(${start + index})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    renderPaginationButtons();
}


function renderPaginationButtons() {
    const pageNumbers = document.getElementById("pageNumbers");
    pageNumbers.innerHTML = "";

    let totalPages = Math.ceil(users.length / rowsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.innerHTML += `<button class="page-btn" onclick="goToPage(${i})">${i}</button>`;
    }
}

// SEARCH FUNCTIONALITY
const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value)
    );

    renderFilteredUsers(filteredUsers);
});

loadUsers();
function renderFilteredUsers(filteredList) {
    tbody.innerHTML = "";
    filteredList.forEach((user, index) => {
        const row = `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.status}</td>
                <td>
                    <button class="add-btn small-btn" onclick="editUser(${index})">Edit</button>
                    <button class="cancel-btn small-btn" onclick="deleteUser(${index})">Delete</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}




// Add new user
saveBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    users.push({ name, email, status: "Active" });
    loadUsers();
    userModal.style.display = "none";
    showToast("User Added Successfully! 🎉");
});


// Open Add Modal
addUserBtn.addEventListener("click", () => {
    userModal.style.display = "flex";
});

// Close Add Modal
closeModalBtn.addEventListener("click", () => {
    userModal.style.display = "none";
});


// Edit user
function editUser(index) {
    editIndex = index;
    document.getElementById("edit-name").value = users[index].name;
    document.getElementById("edit-email").value = users[index].email;
    document.getElementById("edit-status").value = users[index].status;

    editModal.style.display = "flex";
}

// Update user
updateUserBtn.addEventListener("click", () => {
    users[editIndex].name = document.getElementById("edit-name").value;
    users[editIndex].email = document.getElementById("edit-email").value;
    users[editIndex].status = document.getElementById("edit-status").value;

    loadUsers();
    editModal.style.display = "none";
    showToast("User Updated Successfully ✨");
});


// Close Edit Modal
closeEditModal.addEventListener("click", () => {
    editModal.style.display = "none";
});


// Delete user
function deleteUser(index) {
    users.splice(index, 1);
    loadUsers();
     showToast("User Deleted Successfully ❌");
} 


// Close modals if clicked outside
window.addEventListener("click", (e) => {
    if (e.target === userModal) {
        userModal.style.display = "none";
    }
    if (e.target === editModal) {
        editModal.style.display = "none";
    }
});

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 3000);
}

document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        loadUsers();
    }
});

document.getElementById("nextBtn").addEventListener("click", () => {
    const totalPages = Math.ceil(users.length / rowsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        loadUsers();
    }
});

function goToPage(page) {
    currentPage = page;
    loadUsers();
}
loadUsers();

document.getElementById("exportBtn").addEventListener("click", () => {
    exportCSV();
});

function exportCSV() {
    let csv = "Name,Email,Status\n";

    users.forEach(user => {
        csv += `${user.name},${user.email},${user.status}\n`;
    });

    // Create Blob
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    // Download link
    const link = document.createElement("a");
    link.href = url;
    link.download = "users-data.csv";
    link.click();

    showToast("CSV Export Successful 📥");
}

