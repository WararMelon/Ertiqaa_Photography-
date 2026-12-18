const form = document.getElementById("contact");

form.onsubmit = function (event) {
  event.preventDefault();

  const sender = form.elements.sender.value.trim();
  const email = form.elements.email.value.trim();
  const subject = form.elements.subject.value.trim();
  const message = form.elements.message.value.trim();

  if (!sender || !subject || !message) {
    alert("اكتب الاسم والموضوع والرسالة قبل المتابعة");
    return;
  }

  const text = subject + "\n" + message + "\n\n" + sender + "\n" + email;
  window.location.href = "https://t.me/MJ6WM?text=" + encodeURIComponent(text);
};
