const $ = (id) => document.getElementById(id);
const NAME = "정세현"; // 주인공 이름은 고정
let count = 0;

function say(text) {
  $("line").textContent = text;
}

$("start").addEventListener("click", () => {
  count = 0;
  $("teacher").style.left = "75%";
  $("moves").hidden = false;
  $("start").hidden = true;
  say(`${NAME}: "선생님 몰래 한 번만 춰 볼까?" 춤을 골라 보자!`);
});

document.querySelectorAll("[data-move]").forEach((button) => {
  button.addEventListener("click", () => {
    const student = $("student");
    student.className = "person";
    void student.offsetWidth; // 같은 춤도 다시 움직이게 함
    student.classList.add(button.dataset.move);
    count++;

    if (count === 1) {
      say("성공! 선생님은 아직 칠판을 보고 계신다.");
    } else if (count === 2) {
      $("teacher").style.left = "55%";
      say("친구들이 킥킥 웃는다. 선생님이 뒤를 돌아보신다…");
    } else {
      $("teacher").style.left = "32%";
      $("moves").hidden = true;
      say(`선생님: "${NAME}! 춤은 쉬는 시간에 추자. 자리에 앉으렴." ${NAME}: "네…"`);
      $("start").textContent = "다시 하기";
      $("start").hidden = false;
    }
  });
});
