document.addEventListener('DOMContentLoaded', function() {
  const colorBox = document.getElementById('Color-box');
  const changeColorBtn = document.getElementById('change-color-btn');
  console.log(colorBox, changeColorBtn);
});
function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  
  return color;
}
document.addEventListener('DOMContentLoaded', function() {
  const colorBox = document.getElementById('Color-box');
  const changeColorBtn = document.getElementById('change-color-btn');
  changeColorBtn.addEventListener('click', function() {
    const newColor = getRandomColor();  
    colorBox.style.backgroundColor = newColor;  
  });
});  




