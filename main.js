const messages = [
  "오늘도 잘 버텨준 나, 정말 고마워요.",
  "지금 이 순간 이렇게 있는 것만으로도 충분히 잘하고 있어요.",
  "조금 느려도 괜찮아요. 중요한 건 멈추지 않는 마음이에요.",
  "지쳤다면, 잠깐 앉아서 숨 한번 고르고 가요.",
  "완벽하지 않아도 돼요. 우리는 원래 그러니까요.",
  "화이팅, 복혜빈. 그리고 이 글을 보고 있는 당신도요."
];

const bubbleMessages = [
  "오늘 하루, 스스로에게 조금만 더 다정하게 대해줘요.",
  "힘들면 잠깐 누워서 하늘 보는 것도 괜찮아요.",
  "괜찮다고 말해줄 사람이 없다면, 몽글이가 말해줄게요.",
  "지금까지 잘 해왔어요. 앞으로도 그럴 거예요."
];

const cheerBtn = document.getElementById("cheerBtn");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
const speechBubble = document.getElementById("speechBubble");

function showRandomToast() {
  const msg = messages[Math.floor(Math.random() * messages.length)];
  toastText.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function changeBubble() {
  const msg = bubbleMessages[Math.floor(Math.random() * bubbleMessages.length)];
  speechBubble.innerHTML = msg.replace(/\n/g, "<br />");
}

if (cheerBtn) {
  cheerBtn.addEventListener("click", () => {
    showRandomToast();
    changeBubble();
  });
}

window.addEventListener("load", () => {
  setTimeout(showRandomToast, 900);
});

// 네비게이션 부드러운 스크롤
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-target");
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    navLinks.forEach((b) => b.classList.remove("highlight"));
    btn.classList.add("highlight");
  });
});

