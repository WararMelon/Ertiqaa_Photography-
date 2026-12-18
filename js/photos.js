const form = document.getElementById("photos");
const size = form.elements.size;
const price = form.elements.price;
const total = document.getElementById("total");

size.onchange = function () {
  price.value = size.value;
};

form.onsubmit = function (event) {
  event.preventDefault();
  const count = Number(form.elements.count.value);
  const cost = count * Number(price.value);
  total.value = "المجموع " + cost.toLocaleString("en-US") + " دينار";
};

form.oninput = function () {
  total.value = "";
};
