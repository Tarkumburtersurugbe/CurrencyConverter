const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const result = document.getElementById("result");

// Currency list
const currencies = ["USD", "NGN", "EUR", "GBP", "JPY", "CAD", "AUD"];

// Populate dropdowns
currencies.forEach(currency => {
  let option1 = document.createElement("option");
  let option2 = document.createElement("option");

  option1.value = option2.value = currency;
  option1.text = option2.text = currency;

  fromCurrency.add(option1);
  toCurrency.add(option2);
});

// Default selections
fromCurrency.value = "USD";
toCurrency.value = "NGN";

async function convertCurrency() {
  const amount = document.getElementById("amount").value;

  if (amount === "" || amount <= 0) {
    result.innerText = "Enter a valid amount";
    return;
  }

  const from = fromCurrency.value;
  const to = toCurrency.value;

  try {
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await res.json();

    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    result.innerText = `${amount} ${from} = ${converted} ${to}`;
  } catch (error) {
    result.innerText = "Error fetching exchange rate";
  }
}