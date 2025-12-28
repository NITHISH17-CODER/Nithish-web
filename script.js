// subtle interaction (safe)
document.addEventListener("mousemove", e => {
  document.querySelector(".background").style.backgroundPosition =
    `${e.clientX / 40}px ${e.clientY / 40}px`;
});
