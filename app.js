
const btn = document.querySelector(".generate-btn");
const boxes = document.querySelectorAll(".color-box");


function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function showCopySuccess(copyIcon) {
  copyIcon.classList.remove("far", "fa-copy");
  copyIcon.classList.add("fas", "fa-check");
  copyIcon.style.color = "#17bc45af";

  
  setTimeout(() => {
    copyIcon.classList.remove("fas", "fa-check");
    copyIcon.classList.add("far", "fa-copy");
    copyIcon.style.color = ""; 
  }, 700);  //0.7 sec
}


function generateColors() {
  boxes.forEach((box) => {
    const color = getRandomColor();
    const boxColor = box.querySelector(".color");
    const hexText = box.querySelector(".hex-value");
    const copyIcon = box.querySelector(".copy-btn");

    boxColor.style.backgroundColor = color;
    hexText.textContent = color;

    
    box.onclick = () => {
      navigator.clipboard.writeText(color).then(() => {
        showCopySuccess(copyIcon);
      });
    };
  });
}

btn.addEventListener("click", generateColors);

generateColors();  // even we refresh it generate colors 