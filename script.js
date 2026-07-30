const serverIp = "soulless.bubbablaze.com";
const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2200);
}

async function copyIp() {
  try {
    await navigator.clipboard.writeText(serverIp);
    showToast("Server IP copied.");
  } catch {
    showToast(serverIp);
  }
}

document.querySelectorAll("[data-copy-ip]").forEach((button) => {
  button.addEventListener("click", copyIp);
});
