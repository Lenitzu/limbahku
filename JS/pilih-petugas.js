const tombolPilih = document.querySelectorAll(".petugas a");

tombolPilih.forEach(function (tombol) {

    tombol.addEventListener("click", function (event) {

        event.preventDefault();

        const namaPetugas = this
            .parentElement
            .querySelector("h3")
            .textContent;

        const konfirmasi = confirm(
            "Apakah Anda yakin memilih " + namaPetugas + "?"
        );

        if (konfirmasi) {
            window.location.href = this.href;
        }

    });

});