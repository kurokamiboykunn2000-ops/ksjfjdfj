let count = 0;
document.getElementById("likeBtn").onclick = () => {
  document.getElementById("likeCount").textContent = ++count;
};
const main = document.querySelector('main');

document.getElementById('toTop').addEventListener('click', () => {
  main.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});