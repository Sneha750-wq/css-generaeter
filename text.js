let input1 = document.getElementById("size")
let input4=document.getElementById("Right")
let input2 = document.getElementById("Left")
let input3 = document.getElementById("Blur")
let input5 = document.getElementById("Opacity")
let input6 = document.getElementById("Color")
let text = document.getElementById("heading")
let box2=document.getElementById("box4")
let button=document.getElementById("code")




input1.addEventListener("input", () => {
    text.style.fontSize=`${input1.value}px`;
     box2.innerText = `box {
  font-size: ${input1.value}px;
}`;
})

input4.addEventListener("input", () => {
    text.style.textShadow = `${input4.value}px ${input2.value}px ${input3.value}px  black`;
    box2.innerText = `box {
      font-size: ${input1.value}px;
  text-shadow: ${input1.value}px ${input2.value}px ${input3.value}px ${input4.value}px black;
}`;


})

input2.addEventListener("input", () => {
    text.style.textShadow = `${input4.value}px ${input2.value}px ${input3.value}px  black`;
    box2.innerText = `box {
      font-size: ${input1.value}px;
  text-shadow: ${input1.value}px ${input2.value}px ${input3.value}px ${input4.value}px black;
}`;
})

input3.addEventListener("input", () => {
    text.style.textShadow = `${input4.value}px ${input2.value}px ${input3.value}px black`;
    box2.innerText = `box {
      font-size: ${input1.value}px;
  text-shadow: ${input1.value}px ${input2.value}px ${input3.value}px ${input4.value}px black;
}`;
})

input5.addEventListener("input", () => {
    opacity = input5.value / 100;
    text.style.textShadow = `${input4.value}px ${input2.value}px ${input3.value}px rgba(0, 0, 0, ${opacity})`;
    box2.innerText = `box {
      font-size: ${input1.value}px;
  text-shadow: ${input1.value}px ${input2.value}px ${input3.value}px ${input4.value}px rgba(0, 0, 0, ${opacity});
}`;

})

input6.addEventListener("input", () => {
    const g = parseInt(input6.value.substring(3, 5), 16);
    const r = parseInt(input6.value.substring(1, 3), 16);
    const b = parseInt(input6.value.substring(5, 7), 16);
    text.style.textShadow = `${input4.value}px ${input2.value}px ${input3.value}px rgba(${r}, ${g}, ${b}, ${opacity})`;
    box2.innerText = `box {
      font-size: ${input1.value}px;
  text-shadow: ${input1.value}px ${input2.value}px ${input3.value}px ${input4.value}px rgba(${r}, ${g}, ${b}, ${opacity});
}`;

})

button.addEventListener("click", () => {
    navigator.clipboard.writeText(box2.innerText)
        .then(() => {
            alert("Copied to clipboard!");
        })
        .catch(err => {
            console.error("Failed to copy:", err);
        });
});
