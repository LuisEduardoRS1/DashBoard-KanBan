const form = document.getElementById("loginForm");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    console.log(email, senha);
    try {
        const resposta = await fetch(form.action, {
            method: "POST",
            headers: {
                "Content-type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                email: email,
                senha: senha
            })
        })

        if (resposta.ok) {
            const destino = await resposta.text();
            window.location.href = destino;
            return;
        }

        if (!resposta.ok) {
            throw new Error("Erro ao realizar login.");
        }
    } catch (erro) {
        window.alert("Erro no login, verifique usuário e senha");
    }
}); 