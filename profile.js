let userProfile = {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "Admin",
    status: "Active",
    photo: "https://via.placeholder.com/120"
};

document.getElementById("profile-name").value = userProfile.name;
document.getElementById("profile-email").value = userProfile.email;
document.getElementById("profile-role").value = userProfile.role;
document.getElementById("profile-status").value = userProfile.status;
document.getElementById("profile-img").src = userProfile.photo;

// Upload Photo
document.getElementById("upload-btn").addEventListener("click", () => {
    document.getElementById("profile-upload").click();
});

document.getElementById("profile-upload").addEventListener("change", (event) => {
    const file = event.target.files[0];
    const imgUrl = URL.createObjectURL(file);
    document.getElementById("profile-img").src = imgUrl;
});

// Save Changes
document.getElementById("save-profile").addEventListener("click", () => {
    userProfile.name = document.getElementById("profile-name").value;
    userProfile.email = document.getElementById("profile-email").value;

    showToast("Profile Updated Successfully! 🎉");
});

document.addEventListener("DOMContentLoaded", () => {
  const uploadBtn = document.getElementById("upload-btn");
  const fileInput = document.getElementById("profile-upload");
  const profileImg = document.getElementById("profile-img");

  if (!uploadBtn || !fileInput || !profileImg) {
    console.error("One or more profile elements missing: upload-btn, profile-upload, profile-img");
    return;
  }

  // open native file picker
  uploadBtn.addEventListener("click", () => {
    fileInput.click();
  });

  // preview selected image
  fileInput.addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    // optional: validate file type/size
    const allowed = /^image\//;
    if (!allowed.test(file.type)) {
      alert("Please choose an image file (jpg, png, ...).");
      fileInput.value = "";
      return;
    }
    const url = URL.createObjectURL(file);
    profileImg.src = url;
  });
});


