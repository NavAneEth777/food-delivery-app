// For now, simple interactivity (Step 2 UI demo)
document.getElementById("payBtn").addEventListener("click", () => {
  const paymentType = document.getElementById("paymentType").value;

  // Just a placeholder text for UI demonstration
  let message = "";
  switch (paymentType) {
    case "UPI": message = "✅ You selected UPI payment."; break;
    case "Wallet": message = "✅ You selected Wallet payment."; break;
    case "COD": message = "✅ Cash on Delivery chosen."; break;
    case "CreditCard": message = "✅ You selected Credit Card payment."; break;
    default: message = "❌ Invalid selection.";
  }

  document.getElementById("result").innerText = message;
});
