

// 1. GET HTML ELEMENTS

const employeeForm = document.getElementById("employeeForm");

const employeeId = document.getElementById("employeeId");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const mobile = document.getElementById("mobile");
const dob = document.getElementById("dob");

const department = document.getElementById("department");
const designation = document.getElementById("designation");
const joiningDate = document.getElementById("joiningDate");
const employmentType = document.getElementById("employmentType");

const address = document.getElementById("address");

const country = document.getElementById("country");
const state = document.getElementById("state");
const city = document.getElementById("city");

const profilePicture = document.getElementById("profilePicture");
const resume = document.getElementById("resume");

const imagePreview = document.getElementById("imagePreview");
const imagePreviewContainer =
    document.getElementById("imagePreviewContainer");

const resumePreview = document.getElementById("resumePreview");
const resumeName = document.getElementById("resumeName");

const successMessage = document.getElementById("successMessage");

const employeePreviewSection =
    document.getElementById("employeePreviewSection");

const employeeDetails =
    document.getElementById("employeeDetails");

let profileImageURL = null;



// 2. DEPARTMENT AND DESIGNATION DATA


const departmentData = {

    IT: [
        "Software Developer",
        "Web Developer",
        "Frontend Developer",
        "Backend Developer",
        "Database Administrator"
    ],

    HR: [
        "HR Manager",
        "HR Executive",
        "Recruiter",
        "HR Assistant"
    ],

    Finance: [
        "Accountant",
        "Finance Manager",
        "Financial Analyst"
    ],

    Marketing: [
        "Marketing Manager",
        "Digital Marketing Executive",
        "SEO Specialist"
    ],

    Sales: [
        "Sales Manager",
        "Sales Executive",
        "Business Development Executive"
    ]

};



// 3. DYNAMIC DESIGNATION DROPDOWN


department.addEventListener("change", function () {

    const selectedDepartment = department.value;

    designation.innerHTML =
        '<option value="">Select Designation</option>';

    if (selectedDepartment && departmentData[selectedDepartment]) {

        departmentData[selectedDepartment].forEach(function (job) {

            const option = document.createElement("option");

            option.value = job;
            option.textContent = job;

            designation.appendChild(option);

        });

        designation.disabled = false;

    } else {

        designation.disabled = true;

        designation.innerHTML =
            '<option value="">Select Department First</option>';

    }

    clearError("department");
    clearError("designation");

});



// 4. COUNTRY, STATE AND CITY DATA


const locationData = {

    India: {

        "Andhra Pradesh": [
            "Tirupati",
            "Vijayawada",
            "Visakhapatnam"
        ],

        "Tamil Nadu": [
            "Chennai",
            "Coimbatore",
            "Madurai"
        ],

        "Telangana": [
            "Hyderabad",
            "Warangal"
        ],

        "Karnataka": [
            "Bangalore",
            "Mysore",
            "Mangalore"
        ]

    },

    USA: {

        "California": [
            "Los Angeles",
            "San Francisco",
            "San Diego"
        ],

        "Texas": [
            "Houston",
            "Dallas",
            "Austin"
        ]

    },

    UK: {

        "England": [
            "London",
            "Manchester",
            "Liverpool"
        ],

        "Scotland": [
            "Glasgow",
            "Edinburgh"
        ]

    }

};



// 5. COUNTRY DROPDOWN


country.addEventListener("change", function () {

    const selectedCountry = country.value;

    state.innerHTML =
        '<option value="">Select State</option>';

    city.innerHTML =
        '<option value="">Select State First</option>';

    state.disabled = true;
    city.disabled = true;

    if (selectedCountry && locationData[selectedCountry]) {

        Object.keys(locationData[selectedCountry]).forEach(
            function (stateName) {

                const option = document.createElement("option");

                option.value = stateName;
                option.textContent = stateName;

                state.appendChild(option);

            }
        );

        state.disabled = false;

    }

    clearError("country");
    clearError("state");
    clearError("city");

});



// 6. STATE DROPDOWN


state.addEventListener("change", function () {

    const selectedCountry = country.value;
    const selectedState = state.value;

    city.innerHTML =
        '<option value="">Select City</option>';

    city.disabled = true;

    if (
        selectedCountry &&
        selectedState &&
        locationData[selectedCountry][selectedState]
    ) {

        locationData[selectedCountry][selectedState].forEach(
            function (cityName) {

                const option = document.createElement("option");

                option.value = cityName;
                option.textContent = cityName;

                city.appendChild(option);

            }
        );

        city.disabled = false;

    }

    clearError("state");
    clearError("city");

});



// 7. ERROR MESSAGE FUNCTIONS


function showError(fieldId, message) {

    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + "Error");

    if (error) {
        error.textContent = message;
    }

    if (field) {
        field.classList.add("invalid");
        field.setAttribute("aria-invalid", "true");
    }

}


function clearError(fieldId) {

    const field = document.getElementById(fieldId);
    const error = document.getElementById(fieldId + "Error");

    if (error) {
        error.textContent = "";
    }

    if (field) {
        field.classList.remove("invalid");
        field.removeAttribute("aria-invalid");
    }

}



// 8. VALIDATE DATE OF BIRTH


function calculateAge(dateOfBirth) {

    const birthDate = new Date(dateOfBirth + "T00:00:00");

    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
        today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (
            monthDifference === 0 &&
            today.getDate() < birthDate.getDate()
        )
    ) {

        age--;

    }

    return age;

}



// 9. MAIN FORM VALIDATION


function validateForm() {

    let isValid = true;

    // Employee ID

    const idValue = employeeId.value.trim();

    if (!/^[A-Za-z0-9-]{3,20}$/.test(idValue)) {

        showError(
            "employeeId",
            "Enter a valid Employee ID (3-20 letters or numbers)."
        );

        isValid = false;

    } else {

        clearError("employeeId");

    }


    // Full Name

    const nameValue = fullName.value.trim();

    if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(nameValue)) {

        showError(
            "fullName",
            "Enter a valid full name (minimum 2 characters)."
        );

        isValid = false;

    } else {

        clearError("fullName");

    }


    // Email

    const emailValue = email.value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {

        showError(
            "email",
            "Please enter a valid email address."
        );

        isValid = false;

    } else {

        clearError("email");

    }


    // Mobile Number

    const mobileValue = mobile.value.trim();

    const mobilePattern =
        /^(?:\+91[-\s]?)?[6-9]\d{9}$/;

    if (!mobilePattern.test(mobileValue)) {

        showError(
            "mobile",
            "Enter a valid 10-digit Indian mobile number."
        );

        isValid = false;

    } else {

        clearError("mobile");

    }


    // Date of Birth

    if (!dob.value) {

        showError("dob", "Date of birth is required.");

        isValid = false;

    } else if (new Date(dob.value + "T00:00:00") > new Date()) {

        showError("dob", "Date of birth cannot be in the future.");

        isValid = false;

    } else if (calculateAge(dob.value) < 18) {

        showError("dob", "Employee must be at least 18 years old.");

        isValid = false;

    } else {

        clearError("dob");

    }


    // Gender

    const selectedGender =
        document.querySelector('input[name="gender"]:checked');

    if (!selectedGender) {

        document.getElementById("genderError").textContent =
            "Please select your gender.";

        isValid = false;

    } else {

        document.getElementById("genderError").textContent = "";

    }


    // Department

    if (!department.value) {

        showError("department", "Please select a department.");

        isValid = false;

    } else {

        clearError("department");

    }


    // Designation

    if (!designation.value) {

        showError("designation", "Please select a designation.");

        isValid = false;

    } else {

        clearError("designation");

    }


    // Joining Date

    if (!joiningDate.value) {

        showError(
            "joiningDate",
            "Date of joining is required."
        );

        isValid = false;

    } else if (
        dob.value &&
        joiningDate.value < dob.value
    ) {

        showError(
            "joiningDate",
            "Joining date cannot be earlier than date of birth."
        );

        isValid = false;

    } else {

        clearError("joiningDate");

    }


    // Employment Type

    if (!employmentType.value) {

        showError(
            "employmentType",
            "Please select employment type."
        );

        isValid = false;

    } else {

        clearError("employmentType");

    }


    // Technical Skills

    const selectedSkills =
        document.querySelectorAll(
            'input[name="skills"]:checked'
        );

    if (selectedSkills.length === 0) {

        document.getElementById("skillsError").textContent =
            "Please select at least one technical skill.";

        isValid = false;

    } else {

        document.getElementById("skillsError").textContent = "";

    }


    // Address

    if (address.value.trim().length < 10) {

        showError(
            "address",
            "Please enter a complete address (minimum 10 characters)."
        );

        isValid = false;

    } else {

        clearError("address");

    }


    // Country

    if (!country.value) {

        showError("country", "Please select a country.");

        isValid = false;

    } else {

        clearError("country");

    }


    // State

    if (!state.value) {

        showError("state", "Please select a state.");

        isValid = false;

    } else {

        clearError("state");

    }


    // City

    if (!city.value) {

        showError("city", "Please select a city.");

        isValid = false;

    } else {

        clearError("city");

    }


    // Profile Picture

    const imageFile = profilePicture.files[0];

    if (!imageFile) {

        showError(
            "profilePicture",
            "Please upload a profile picture."
        );

        isValid = false;

    } else {

        const allowedImageTypes = [
            "image/jpeg",
            "image/png"
        ];

        if (!allowedImageTypes.includes(imageFile.type)) {

            showError(
                "profilePicture",
                "Only JPG and PNG images are allowed."
            );

            isValid = false;

        } else if (imageFile.size > 2 * 1024 * 1024) {

            showError(
                "profilePicture",
                "Profile picture must be less than or equal to 2 MB."
            );

            isValid = false;

        } else {

            clearError("profilePicture");

        }

    }


    // Resume

    const resumeFile = resume.files[0];

    if (!resumeFile) {

        showError("resume", "Please upload your resume.");

        isValid = false;

    } else {

        const isPDF =
            resumeFile.type === "application/pdf" &&
            resumeFile.name.toLowerCase().endsWith(".pdf");

        if (!isPDF) {

            showError(
                "resume",
                "Only PDF files are allowed."
            );

            isValid = false;

        } else if (resumeFile.size > 5 * 1024 * 1024) {

            showError(
                "resume",
                "Resume must be less than or equal to 5 MB."
            );

            isValid = false;

        } else {

            clearError("resume");

        }

    }

    return isValid;

}



// 10. PROFILE PICTURE PREVIEW


profilePicture.addEventListener("change", function () {

    const file = profilePicture.files[0];

    if (!file) {
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {

        showError(
            "profilePicture",
            "Only JPG and PNG images are allowed."
        );

        profilePicture.value = "";
        imagePreviewContainer.hidden = true;

        return;

    }

    if (file.size > 2 * 1024 * 1024) {

        showError(
            "profilePicture",
            "Image size should not exceed 2 MB."
        );

        profilePicture.value = "";
        imagePreviewContainer.hidden = true;

        return;

    }

    clearError("profilePicture");

    if (profileImageURL) {
        URL.revokeObjectURL(profileImageURL);
    }

    profileImageURL = URL.createObjectURL(file);

    imagePreview.src = profileImageURL;

    imagePreviewContainer.hidden = false;

});



// 11. REMOVE PROFILE PICTURE


document.getElementById("removeImage")
    .addEventListener("click", function () {

        profilePicture.value = "";

        imagePreview.removeAttribute("src");

        imagePreviewContainer.hidden = true;

        if (profileImageURL) {

            URL.revokeObjectURL(profileImageURL);

            profileImageURL = null;

        }

        clearError("profilePicture");

    });



// 12. RESUME PREVIEW AND VALIDATION


resume.addEventListener("change", function () {

    const file = resume.files[0];

    if (!file) {
        return;
    }

    const isPDF =
        file.type === "application/pdf" &&
        file.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {

        showError("resume", "Please upload a PDF file.");

        resume.value = "";
        resumePreview.hidden = true;

        return;

    }

    if (file.size > 5 * 1024 * 1024) {

        showError(
            "resume",
            "Resume size must not exceed 5 MB."
        );

        resume.value = "";
        resumePreview.hidden = true;

        return;

    }

    clearError("resume");

    resumeName.textContent = file.name;

    resumePreview.hidden = false;

});



// 13. REMOVE RESUME


document.getElementById("removeResume")
    .addEventListener("click", function () {

        resume.value = "";

        resumePreview.hidden = true;

        resumeName.textContent = "";

        clearError("resume");

    });



// 14. SAVE EMPLOYEE DETAILS TO LOCAL STORAGE


function saveEmployee(employee) {

    try {

        const savedEmployees =
            JSON.parse(
                localStorage.getItem("employees") || "[]"
            );

        savedEmployees.push(employee);

        localStorage.setItem(
            "employees",
            JSON.stringify(savedEmployees)
        );

        return true;

    } catch (error) {

        console.error("Local Storage error:", error);

        return false;

    }

}



// 15. DISPLAY EMPLOYEE DETAILS


function displayEmployee(employee) {

    employeeDetails.innerHTML = "";

    if (profileImageURL) {

        const image = document.createElement("img");

        image.src = profileImageURL;

        image.alt = "Employee Profile";

        image.className = "employee-profile";

        employeeDetails.appendChild(image);

    }

    const details = [
        ["Employee ID", employee.employeeId],
        ["Full Name", employee.fullName],
        ["Email", employee.email],
        ["Mobile", employee.mobile],
        ["Date of Birth", employee.dob],
        ["Gender", employee.gender],
        ["Department", employee.department],
        ["Designation", employee.designation],
        ["Date of Joining", employee.joiningDate],
        ["Employment Type", employee.employmentType],
        ["Technical Skills", employee.skills.join(", ")],
        ["Address", employee.address],
        ["Country", employee.country],
        ["State", employee.state],
        ["City", employee.city],
        ["Profile Picture", employee.profilePictureName],
        ["Resume", employee.resumeName]
    ];

    details.forEach(function (item) {

        const div = document.createElement("div");

        div.className = "detail-item";

        const label = document.createElement("strong");

        label.textContent = item[0];

        const value = document.createElement("span");

        value.textContent = item[1];

        div.appendChild(label);

        div.appendChild(value);

        employeeDetails.appendChild(div);

    });

    employeePreviewSection.hidden = false;

}



// 16. FORM SUBMISSION


employeeForm.addEventListener("submit", function (event) {

    event.preventDefault();

    successMessage.textContent = "";

    employeePreviewSection.hidden = true;

    // Validate all fields first

    if (!validateForm()) {

        const firstInvalid =
            employeeForm.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return;

    }

    // Check duplicate Employee ID

    const savedEmployees =
        JSON.parse(
            localStorage.getItem("employees") || "[]"
        );

    const duplicate = savedEmployees.some(
        function (employee) {

            return employee.employeeId.toLowerCase() ===
                employeeId.value.trim().toLowerCase();

        }
    );

    if (duplicate) {

        showError(
            "employeeId",
            "This Employee ID is already registered."
        );

        employeeId.focus();

        return;

    }

    // Collect selected skills

    const selectedSkills = Array.from(
        document.querySelectorAll(
            'input[name="skills"]:checked'
        )
    ).map(function (skill) {

        return skill.value;

    });

    // Collect gender

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    ).value;

    // Create employee object

    const employee = {

        employeeId: employeeId.value.trim(),

        fullName: fullName.value.trim(),

        email: email.value.trim(),

        mobile: mobile.value.trim(),

        dob: dob.value,

        gender: gender,

        department: department.value,

        designation: designation.value,

        joiningDate: joiningDate.value,

        employmentType: employmentType.value,

        skills: selectedSkills,

        address: address.value.trim(),

        country: country.value,

        state: state.value,

        city: city.value,

        profilePictureName:
            profilePicture.files[0].name,

        resumeName:
            resume.files[0].name,

        registeredAt: new Date().toISOString()

    };

    // Save employee information

    const isSaved = saveEmployee(employee);

    if (!isSaved) {

        successMessage.textContent =
            "Unable to save details. Please check browser storage.";

        successMessage.style.color = "#dc2626";

        return;

    }

    // Display preview

    displayEmployee(employee);

    successMessage.textContent =
        "Employee registered successfully!";

    successMessage.style.color = "#15803d";

});



// 17. RESET FORM


employeeForm.addEventListener("reset", function () {

    setTimeout(function () {

        // Clear all error messages

        document.querySelectorAll(".error").forEach(
            function (error) {

                error.textContent = "";

            }
        );

        document.querySelectorAll(".invalid").forEach(
            function (field) {

                field.classList.remove("invalid");

                field.removeAttribute("aria-invalid");

            }
        );

        // Reset dynamic designation

        designation.innerHTML =
            '<option value="">Select Department First</option>';

        designation.disabled = true;

        // Reset location dropdowns

        state.innerHTML =
            '<option value="">Select Country First</option>';

        city.innerHTML =
            '<option value="">Select State First</option>';

        state.disabled = true;

        city.disabled = true;

        // Remove image preview

        imagePreviewContainer.hidden = true;

        imagePreview.removeAttribute("src");

        if (profileImageURL) {

            URL.revokeObjectURL(profileImageURL);

            profileImageURL = null;

        }

        // Remove resume preview

        resumePreview.hidden = true;

        resumeName.textContent = "";

        // Hide previous preview

        employeePreviewSection.hidden = true;

        employeeDetails.innerHTML = "";

        successMessage.textContent = "";

    }, 0);

});



// 18. PRINT EMPLOYEE DETAILS


document.getElementById("printButton")
    .addEventListener("click", function () {

        window.print();

    });



// 19. LIVE ERROR CLEARING


const inputFields = [
    employeeId,
    fullName,
    email,
    mobile,
    dob,
    joiningDate,
    address
];

inputFields.forEach(function (field) {

    field.addEventListener("input", function () {

        clearError(field.id);

    });

});

[employmentType, department, designation, country, state, city]
    .forEach(function (field) {

        field.addEventListener("change", function () {

            clearError(field.id);

        });

    });

document.querySelectorAll('input[name="gender"]').forEach(
    function (radio) {

        radio.addEventListener("change", function () {

            document.getElementById("genderError").textContent = "";

        });

    }
);

document.querySelectorAll('input[name="skills"]').forEach(
    function (checkbox) {

        checkbox.addEventListener("change", function () {

            document.getElementById("skillsError").textContent = "";

        });

    }
);
