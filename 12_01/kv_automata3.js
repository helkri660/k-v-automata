//kv 2 átalakítása html kommtamibilis verzióvá

function rendeles(){
    //változok értékének megadása
    let italKod = document.getElementById("ital").value;
    let meret = document.getElementById("meret").value;
    let egyenleg = document.getElementById("egyenleg").value;
    let ar = 0;

    switch (italKod) {
        case "K1":
            document.getElementById("italki").innerHTML = "Választott ital: Espresso";
            ar = 450;
            break;

        case "K2":
            document.getElementById("italki").innerHTML = "Választott ital: Cappuccino";
            ar = 650;
            break;

        case "T1":
            document.getElementById("italki").innerHTML = "Választott ital: Zöld tea";
            ar = 400;
            break;

       default:
        alert("Érvénytelen italkód!");  //mivel ki lehet választani mit kérsz ezért ez soha nem fut le de bent hagyom
        ar = 0; 
    }

    if (ar > 0){
        switch (meret){
            case "S":               
            case "kicsi":           
                break;

            case "M":
            case "kozepes":
                ar += 150;
                break;

            case "L":
            case "nagy":
                ar += 300;
                break;

            default:
                document.getElementById("megjegyzes").innerHTML = "Ismeretlen méret, alapértelmezett (S) mérettel számolunk.";
               
        }
    }

    document.getElementById("fizetendo").innerHTML = "fizetendő összeg:",ar,"ft";

    if (ar < egyenleg || ar == egyenleg) {
        egyenleg -= ar;
        document.getElementById("egyenleg") = egyenleg;
    } 
    else{
        document.getElementById("megjegyzes").innerHTML = "Nincs elég egyenleged!",ar - egyenleg," ft hiányzik!";
    }

}