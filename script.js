const users = [
  { name: "Arpita", email: "arpita@gmail.com", status: "Active" },
  { name: "Riya", email: "riya22@gmail.com", status: "Inactive" },
  { name: "Shreya", email: "shreya12@gmail.com", status: "Active" }
];

const table = document.querySelector("#user-table");

users.forEach(user => {
  table.innerHTML += `
    <tr>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.status}</td>
    </tr>
  `;
});
