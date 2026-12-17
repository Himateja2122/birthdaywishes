document.addEventListener("DOMContentLoaded", () => {
  const gift = document.getElementById("gift");
  const videoSection = document.getElementById("surpriseVideo");
  const video = document.getElementById("giftVideo");
  const message = document.getElementById("giftMessage");
  const next = document.getElementById("next");

  if (gift && videoSection && video) {
    gift.addEventListener("click", async () => {
      gift.classList.add("open");
      gift.disabled = true;
      if (message) message.textContent = "A special memory, made just for you ❤️";
      videoSection.classList.remove("hidden");
      if (next) next.classList.remove("hidden");
      videoSection.scrollIntoView({ behavior: "smooth", block: "center" });
      try {
        await video.play();
      } catch (error) {
        // If autoplay is blocked by the browser, the visible player is ready for a tap.
      }
    }, { once: true });
  }
});
