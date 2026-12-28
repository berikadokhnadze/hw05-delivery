// პროგრამა ითვლის მიტანის ფასს.
// წესები: 5 ლარი საბაზისო; 5 კმ-ზე მეტზე +1 ლარი/კმ; 100 ლარზე მეტზე უფასო; წევრს -50%.

// data
let order = 40;
let km = 7;
let isMember = true;

// calculation
let fee = 5;
if (km > 5) {
  fee = fee + (km - 5);
}

// decision
if (order >= 100) {
  fee = 0;
} else if (isMember) {
  fee = fee / 2;
}

// result
console.log(`შეკვეთა: ${order} ლარი, მიტანა: ${fee} ლარი, სულ: ${order + fee} ლარი`);