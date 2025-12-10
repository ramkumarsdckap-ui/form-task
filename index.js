document.querySelector("#form").addEventListener("submit", btn);

function btn(event) {
  event.preventDefault();

  let inputElements = document.querySelectorAll("input");
  let formGroups = document.querySelectorAll(".formGrp");
  let isValidForm = true;

  inputElements.forEach((element) => {
    let parent = element.parentElement;
    parent.classList.remove("required", "success");
    let errorMessageElement =
      parent.querySelector(".error-msg") || parent.querySelector("p");
    if (errorMessageElement) {
      errorMessageElement.innerText = "";
    }

    if (element.value.trim() === "") {
      parent.classList.add("required");
      if (errorMessageElement)
        errorMessageElement.innerText = "This field is required.";
      isValidForm = false;
    } else {
      parent.classList.add("success");
    }

    if (element.classList.contains("Email") && element.value.trim() !== "") {
      let mail = element.value;
      if (!mail.includes("@") || !mail.includes(".")) {
        parent.classList.add("required");
        parent.classList.remove("success");
        if (errorMessageElement)
          errorMessageElement.innerText =
            'Enter the email properly using "@" and "."';
        isValidForm = false;
      }
    }

    if (element.classList.contains("Retype") && element.value.trim() !== "") {
      const password = document.querySelector(".PassWord").value;
      if (password !== element.value) {
        parent.classList.add("required");
        parent.classList.remove("success");
        if (errorMessageElement)
          errorMessageElement.innerText = "Passwords do not match";
        isValidForm = false;
      }
    }
  });

  if (isValidForm) {
    alert("Your Form Submitted Successfully ");

    inputElements.forEach((element) => {
      element.value = "";
    });
    formGroups.forEach((element) => {
      element.classList.remove("success");
    });
  }
}