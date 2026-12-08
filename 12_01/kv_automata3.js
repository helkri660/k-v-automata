function rendeles() {

    // Értékek beolvasása
    let italKod = document.getElementById("ital").value;
    let meret = document.getElementById("meret").value;
    let egyenleg = Number(document.getElementById("egyenlegbe").value);

    let ar = 0;

    // Ital kiválasztása
    switch (italKod) {
        case "K1":
            document.getElementById("italki").innerHTML =
                "Választott ital: Espresso";
            ar = 450;
            break;

        case "K2":
            document.getElementById("italki").innerHTML =
                "Választott ital: Cappuccino";
            ar = 650;
            break;

        case "T1":
            document.getElementById("italki").innerHTML =
                "Választott ital: Zöld tea";
            ar = 400;
            break;

        default:
            alert("Érvénytelen italkód!");
            return;
    }

    // Méret kiválasztása
    switch (meret) {
        case "S":
            document.getElementById("meretki").innerHTML =
                "Méret: Kicsi";
            break;

        case "M":
            document.getElementById("meretki").innerHTML =
                "Méret: Közepes";
            ar += 150;
            break;

        case "L":
            document.getElementById("meretki").innerHTML =
                "Méret: Nagy";
            ar += 300;
            break;

        default:
            document.getElementById("meretki").innerHTML =
                "Méret: Ismeretlen";
    }

    // Fizetendő összeg kiírása
    document.getElementById("fizetendo").innerHTML =
        "Fizetendő összeg: " + ar + " Ft";

    // Fizetés
    if (egyenleg >= ar) {

        egyenleg -= ar;

        // Új egyenleg visszaírása az inputba
        document.getElementById("egyenlegbe").value = egyenleg;

        document.getElementById("megjegyzes").innerHTML =
            "Sikeres rendelés! Maradék egyenleg: " +
            egyenleg + " Ft";

    } else {

        document.getElementById("megjegyzes").innerHTML =
            "Nincs elég egyenleged! Hiányzik: " +
            (ar - egyenleg) +
            " Ft";

    }
}
