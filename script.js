document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ELEMENT
    ========================= */

    const helpList =
        document.getElementById("helpList");

    const helpSection =
        document.querySelector(".help-section");

    const contactCard =
        document.querySelector(".contact-card");


    /* =========================
       DETAIL PAGES
    ========================= */

    const pages = {

        "login-security":
            document.getElementById("loginSecurityPage"),

        "payment":
            document.getElementById("paymentPage"),

        "order-problem":
            document.getElementById("orderProblemPage"),

        "promo":
            document.getElementById("promoPage")

    };


    /* =========================
       BACK BUTTONS
    ========================= */

    const backButtons =
        document.querySelectorAll(".detail-back");


    /* =========================
       KLIK PILIHAN BANTUAN
    ========================= */

    helpList.addEventListener("click", (event) => {

        const item =
            event.target.closest(".help-item");

        if (!item) return;


        const id =
            item.dataset.id;


        /* =========================
           PENGEMBALIAN LIMIT
           BENAR-BENAR KE HTML LAIN
        ========================= */

        if (id === "limit-return") {

            window.location.href =
                "pengembalian.html";

            return;
        }


        /* =========================
           DETAIL DI INDEX.HTML
        ========================= */

        if (pages[id]) {

            openDetail(pages[id]);

        }

    });


    /* =========================
       OPEN DETAIL
    ========================= */

    function openDetail(page) {

        /*
        Sembunyikan halaman utama
        */

        helpSection.hidden = true;

        contactCard.hidden = true;


        /*
        Sembunyikan semua detail
        */

        Object.values(pages).forEach((detail) => {

            if (detail) {
                detail.hidden = true;
            }

        });


        /*
        Tampilkan detail yang dipilih
        */

        page.hidden = false;


        /*
        Scroll ke atas
        */

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* =========================
       BACK BUTTON
    ========================= */

    backButtons.forEach((button) => {

        button.addEventListener("click", () => {

            /*
            Sembunyikan semua detail
            */

            Object.values(pages).forEach((detail) => {

                if (detail) {
                    detail.hidden = true;
                }

            });


            /*
            Tampilkan kembali halaman utama
            */

            helpSection.hidden = false;

            contactCard.hidden = false;


            /*
            Scroll ke atas
            */

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });


});
