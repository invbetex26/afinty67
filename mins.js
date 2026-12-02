document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        if (img.getAttribute('id') === 'idscore') return;

        const src = img.getAttribute('src') || '';
        if (!src) return;
        // No tocar data URI, URLs absolutas ni rutas ya locales
        if (
            src.startsWith('/static/seeker/') ||
            src.startsWith('data:') ||
            src.startsWith('http://') ||
            src.startsWith('https://') ||
            src.startsWith('//')
        ) {
            return;
        }

        img.setAttribute('src', '/static/seeker/' + src);
    });
});





async function actualizarSaldo() {
    // const spinner = document.querySelector(".fa-arrows-spin");
    // const notification = document.getElementById("credit-notification");

    try {
        // spinner.classList.add("fa-spin");
        const response = await fetch("/updatecrs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
        });
        if (!response.ok) throw new Error("Error al obtener el saldo actualizado");

        const data = await response.json();

        // if (data.status !== "success") throw new Error(data.message);
        // let saldo = parseFloat(data.saldo).toFixed(2);
        // document.getElementById("user-saldo").innerText = `$ ${saldo}`;
        // if ("Bonus" in data) {
        //     notification.style.display = "flex";
        //     let bonus = parseFloat(data.Bonus).toFixed(2);
        //     const saldobn = document.querySelector(".cantdidbonus");
        //     saldobn.innerText = bonus;
        // }
    } catch (error) {
        console.error("Error al actualizar el saldo:", error);
    } finally {
        // spinner.classList.remove("fa-spin");
    }
}

setInterval(actualizarSaldo, 600000);