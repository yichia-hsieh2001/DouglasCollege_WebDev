const quantityInput = document.getElementById("quantity");
const orderForm = document.getElementById("order-form");
const inquiryForm = document.getElementById("inquiry-form");

function updateTotal() {
  const quantity = Number(quantityInput.value);
  const total = document.getElementById("total");
  if (quantity >= 1 && quantity <= 9 && quantity % 1 === 0) {
    total.textContent = money(record.price * quantity);
  } else {
    total.textContent = "—";
  }
}

function showReceipt(title, summary, message) {
  orderForm.hidden = true;
  inquiryForm.hidden = true;
  document.getElementById("result").textContent = title;
  document.getElementById("summary").textContent =
    record.artist +
    " — " +
    record.title +
    " (" +
    record.edition +
    ")\n" +
    summary;
  document.getElementById("status").textContent = message;
  const receipt = document.getElementById("receipt");
  receipt.hidden = false;
  receipt.focus();
}

function submitOrder(event) {
  event.preventDefault(); // Keep the demo on this page.
  const total = document.getElementById("total").textContent;
  showReceipt(
    "Demo order complete",
    "Quantity: " + quantityInput.value + " · Total: " + total,
    "No payment was taken.",
  );
}

function submitInquiry(event) {
  event.preventDefault();
  const field = document.getElementById("question");
  const question = field.value.trim();
  if (question === "") {
    document.getElementById("error").textContent = "Please enter a question.";
    field.focus();
    return;
  }
  showReceipt("Demo inquiry complete", question, "No message was sent.");
}

if (record === null) {
  document.getElementById("missing").hidden = false;
} else {
  showRecord();
  document.getElementById("request").hidden = false;
  const back = document.getElementById("return");
  back.href = "record.html?id=" + record.id;
  back.textContent = "Back to " + record.title;
  if (parameters.get("mode") === "inquiry") {
    document.getElementById("heading").textContent = "Ask about this record";
    inquiryForm.hidden = false;
    inquiryForm.addEventListener("submit", submitInquiry);
  } else {
    document.getElementById("heading").textContent = "Demo order";
    orderForm.hidden = false;
    updateTotal();
    quantityInput.addEventListener("input", updateTotal);
    orderForm.addEventListener("submit", submitOrder);
  }
}
