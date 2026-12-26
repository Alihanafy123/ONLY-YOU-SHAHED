const photoFiles = [
  "assets/memory-1.jpg","assets/memory-2.png","assets/memory-3.jpg",
  "assets/memory-4.jpg","assets/memory-5.jpg","assets/memory-6.jpg",
  "assets/memory-7.jpg","assets/memory-8.jpg"
];
const gallery = document.getElementById("gallery");
photoFiles.forEach((src, i) => {
  const card = document.createElement("button");
  card.className = "photo";
  card.type = "button";
  card.innerHTML = `<img src="${src}" alt="ذكرى ${i+1}" loading="lazy">`;
  card.addEventListener("click", () => {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightbox").classList.add("open");
  });
  gallery.appendChild(card);
});
const closeLightbox = () => document.getElementById("lightbox").classList.remove("open");
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("lightbox").addEventListener("click", e => { if(e.target.id==="lightbox") closeLightbox(); });
document.getElementById("startBtn").addEventListener("click", () => document.getElementById("letter").scrollIntoView({behavior:"smooth"}));
document.getElementById("envelope").addEventListener("click", () => {
  document.getElementById("surpriseMessage").hidden = false;
  document.getElementById("envelope").classList.add("opened");
  document.getElementById("surpriseMessage").scrollIntoView({behavior:"smooth",block:"center"});
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if(entry.isIntersecting){ entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
/* Add an audio file named music.mp3 in the project root if you want background music. */
const music = document.getElementById("bgMusic");
music.src = "music.mp3";
document.getElementById("musicToggle").addEventListener("click", async () => {
  const btn = document.getElementById("musicToggle");
  if (music.paused) {
    try { await music.play(); btn.innerHTML = "♫ <span>إيقاف الموسيقى</span>"; }
    catch { btn.innerHTML = "♫ <span>أضيفي ملف music.mp3</span>"; }
  } else { music.pause(); btn.innerHTML = "♫ <span>الموسيقى</span>"; }
});