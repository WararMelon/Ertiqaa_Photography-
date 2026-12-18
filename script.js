const form = document.getElementById("calculator");
const total = document.getElementById("total");

function dinar(amount) {
  return amount.toLocaleString("en-US") + " دينار";
}

form.onsubmit = function (event) {
  event.preventDefault();

  const pages = Number(form.elements.pages.value);
  const copies = Number(form.elements.copies.value);
  const sides = Number(form.elements.sides.value);
  const price = Number(form.elements.price.value);
  const binding = Number(form.elements.binding.value) * copies;
  const paid = form.elements.paid.value;

  // كل نسخة تبدي بورقة جديدة حتى لو عدد الصفحات فردي
  const sheets = Math.ceil(pages / sides) * copies;
  const printing = pages * copies * price;
  const cost = printing + binding;

  let bill = "عدد الأوراق " + sheets;
  if (binding > 0) {
    bill += "\nالطباعة " + dinar(printing);
    bill += "\nالتجليد " + dinar(binding);
  }
  bill += "\nالمجموع " + dinar(cost);

  if (paid !== "") {
    const change = Number(paid) - cost;
    if (change > 0) {
      bill += "\nالباقي إلك " + dinar(change);
    } else if (change < 0) {
      bill += "\nبعد عليك " + dinar(-change);
    } else {
      bill += "\nالحساب كامل";
    }
  }

  total.value = bill;
};

form.oninput = function () {
  total.value = "";
};
