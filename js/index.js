const inputUserName = document.getElementById("username");
const inputPassword = document.getElementById("password");
const button = document.getElementById("submitBtn");
const form = document
    .getElementById("form")
    .addEventListener("submit", handleSubmit);
document.addEventListener("input", inputValid);

button.disabled = true;

function inputValid() {
    const usernameRegex = /^[a-zA-Z0-9_]{2,19}$/;
    const passwordRegex =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*_-])[a-zA-Z\d!@#$%^&*_-]{6,20}$/;

    const isUsernameValid = usernameRegex.test(inputUserName.value);
    const isPasswordValid = passwordRegex.test(inputPassword.value);

    const nameErrorMessege =
        "Используйте только латинские буквы, цифры и нижнее подчеркивание. Минимум 2 символа, максимум 19";
    const passwordErrorMessege =
        "Пароль должен из латинских символов и иметь хотябы одну заглавную букву, одну цифру и один спецсимвол. Минимум 6 символов, максимум 20";

    if (inputUserName.value && !isUsernameValid) {
        showMessage(inputUserName, nameErrorMessege);
    } else {
        clearMessage(inputUserName);
    }

    if (password.value && !isPasswordValid) {
        showMessage(inputPassword, passwordErrorMessege);
    } else {
        clearMessage(inputPassword);
    }

    button.disabled = !(isUsernameValid && isPasswordValid);
}

const messages = {
    succes: "Данные отправлены",
    userExistsError: "Такой пользователь уже существует",
};

function showSendResult(message = messages.succes) {
    const container = document.querySelector(".wrapprer");
    const div = document.createElement("div");
    div.className = "send-messege";
    container.appendChild(div);
    div.textContent = message;
    setTimeout(() => {
        div.remove();
    }, 3000);
}

const usersValue = [{ login: "Anton", password: "243465" }];
const defaultUserValue = { id: "", login: "", password: "" };

function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const newUserData = Object.fromEntries(new FormData(form).entries());

    // const username = newUserData.login; !!!
    // const password = newUserData.password;

    const { username, password } = newUserData;

    // Проверяем, существует ли пользователь
    const userExists = usersValue.some((user) => user.login === username); // true or false
    if (userExists) {
        //Если существует, выводим сообщение и прекращаем выполнение
        showSendResult(messages.userExistsError);
        return;
    }
    // Если не существует, создаем нового пользователя и добавляем в массив
    const newUser = {
        id: Date.now(),
        login: username,
        password: password,
    };
    usersValue.push(newUser);

    console.log("Пользователь добавлен:", newUser);
    console.log("Обновленный массив пользователей:", usersValue);

    localStorage.setItem("users", JSON.stringify(usersValue));

    // Очищаем форму
    form.reset();
    // inputUserName.value = "";
    // inputPassword.value = "";
    button.disabled = true;

    showSendResult();
}

function showMessage(input, message = "Введите корректные данные") {
    const parent = input.parentElement;
    let error = parent.querySelector(".error-message");

    if (!error) {
        error = document.createElement("span");
        error.className = "error-message";
        parent.appendChild(error);
    }
    error.textContent = message;
    input.classList.add("error");
}

//функция очистки сообщени об ошибке
function clearMessage(input) {
    const parent = input.parentElement;
    const error = parent.querySelector(".error-message");

    if (error) {
        parent.removeChild(error);
    }

    input.classList.remove("error");
}
