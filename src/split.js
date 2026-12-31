// Chia tiền cơm một ngày: mỗi người trả tiền món của mình cộng phần phí ship.
const { sameName } = require('./names');

function splitBill(orders, shipFee) {
  const people = [];
  for (const o of orders) {
    const p = people.find((x) => sameName(x.name, o.name));
    if (p) p.food += o.price;
    else people.push({ name: o.name.trim(), food: o.price });
  }
  const shipEach = people.length > 0 ? shipFee / people.length : 0;
  return people.map((p) => ({ name: p.name, amount: Math.ceil((p.food + shipEach) / 1000) * 1000 }));
}

module.exports = { splitBill };
