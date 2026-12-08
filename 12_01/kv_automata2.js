//változok létre hozása
let italKod = "K2";
let meret = "L";
let egyenleg = 1000;
let ar = 0;

switch (italKod) {
    case "K1":
        console.log("Választott ital: Espresso");
        ar = 450;
        break;
    
    case "K2":
        console.log("Választott ital: Cappuccino");
        ar = 650;
        break;

    case "T1":
        console.log("Választott ital: Zöld tea");
        ar = 400;
        break;

   default:
    console.log("Érvénytelen italkód!");
    ar = 0; //mivel az elején megadtam hogy 0 legyen ezért ez ide nem is kéne
}

if (ar > 0){
    switch (meret){
        case "S":               // így kell egybe vonni nem || al és a 2 között nincs break nem bedig a kód után (copilot segítet mert a kód nem működöt megfeleően)
        case "kicsi":           // case "M" || "kozepes": // -> case "M" fut csak le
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
            console.log("Ismeretlen méret, alapértelmezett (S) mérettel számolunk.");
            //ha szépen szeretnénk haladni akkor itt ar +=0 val hiosz az elején is 0 ra állítotuk
    }
}

console.log("fizetendő összeg:",ar,"ft");

if (ar < egyenleg || ar == egyenleg) {
    egyenleg -= ar;
    console.log("maradék egyenleg:",egyenleg,"ft");
} 
else{
    console.log("Nincs elég egyenleged!",ar - egyenleg," ft hiányzik!")
}