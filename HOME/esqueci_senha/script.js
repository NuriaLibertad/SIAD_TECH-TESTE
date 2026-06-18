const resetForm = document.getElementById("resetForm");
const message = document.getElementById("message");

resetForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    message.innerHTML = "";

    if (newPassword.length < 6) {
        message.innerHTML =
            '<span class="error-message">A senha deve ter pelo menos 6 caracteres.</span>';
        return;
    }

    if (newPassword !== confirmPassword) {
        message.innerHTML =
            '<span class="error-message">As senhas não coincidem.</span>';
        return;
    }

    message.innerHTML =
        '<span class="success-message">Senha alterada com sucesso!</span>';

    resetForm.reset();
});

function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    const icon = button.querySelector("i");

    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace(
            "bi-eye-fill",
            "bi-eye-slash-fill"
        );
    } else {
        input.type = "password";
        icon.classList.replace(
            "bi-eye-slash-fill",
            "bi-eye-fill"
        );
    }
}