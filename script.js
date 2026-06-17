const advice = document.getElementById("advice");
const id = document.getElementById("id")
const btn = document.getElementById("btn");

async function getAdvice(){
    btn.disabled = true;
    try{
        const response = await fetch("https://api.adviceslip.com/advice?t=" + Date.now());
    const data = await response.json();
    id.textContent = data.slip.id;
    advice.textContent = `"${data.slip.advice}"`
    }
    catch(error){
        advice.textContent= "Something went wrong.Try again"
    }
    btn.disabled = false;

}
btn.addEventListener("click",getAdvice);

window.addEventListener('load', function() {
      setTimeout(function() {
        const hintCard = document.createElement('div');
        hintCard.className = 'hint-card';
        hintCard.innerHTML = '<p> Click the dice button to get more quotes</p>';
        document.body.appendChild(hintCard);
        setTimeout(function() {
          hintCard.remove();
        }, 3000);
      }, 1000);
    });