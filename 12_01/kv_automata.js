let italKod = "K2";

// 1. Add meg a vizsgált változót a zárójelben:
switch (italKod) {
  case "K1":
    // 2. Írd ki a konzolra az Espresso nevét és árát:
    console.log("Espresso - 450 Ft");
    // Zárd le az ágat, hogy ne fusson tovább:
    break;

  // 3. Készítsd el a "K2" (Cappuccino - 650 Ft) és a "T1" (Zöld tea - 400 Ft) ágakat:
  case "K2":
    console.log("Cappuccino - 650 Ft");
    break;

  case "T1":
    console.log("Zöld tea - 400 Ft");
    break;

  // 4. Ha egyik fenti kód sem egyezik, ez az ág fusson le:
  default:
    console.log("Érvénytelen italkód!");
    
}




// a switch az olyan mint egy else if es elágazás de sokszor jobban használható 
// ha a date egyenlő a case utáni számmal akkor fut le

/*
let day;
let date = 2;
 
switch (date) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case  6:
    day = "Saturday";
}
 */


//breake:
/*
When JavaScript reaches a break keyword, it breaks out of the switch block.

This will stop the execution inside the switch block.

No more statements in the switch block will be executed.

It is not necessary to break the last case. The switch ends (breaks) there anyway.

The break keyword is crucial for preventing a "fall-through."

Without break, the code will continue to execute the next case blocks (and the default block if present) 
even if their values do not match the expression.
*/


//default olyan mint az else ha semmi se egyezik akkor fut le
//case és default után : kell rakni