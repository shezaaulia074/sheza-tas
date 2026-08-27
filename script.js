function beli(namaProduk) {

    let nomorWhatsApp = "6281234567890";

    let pesan =
        "Halo, saya ingin membeli " + namaProduk;

    let link =
        "https://wa.me/" +
        nomorWhatsApp +
        "?text=" +
        encodeURIComponent(pesan);

    window.open(link, "_blank");
}