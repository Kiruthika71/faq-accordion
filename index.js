const headers = document.querySelectorAll('.acc-header');

headers.forEach((header) => {
    header.addEventListener("click", () => {
        const accBody = header.nextElementSibling;
        const activeBody = document.querySelector('.acc-body.show');

        if(activeBody && activeBody !== accBody) {
            activeBody.classList.remove('show');
        }

        accBody.classList.toggle('show');
    })
})