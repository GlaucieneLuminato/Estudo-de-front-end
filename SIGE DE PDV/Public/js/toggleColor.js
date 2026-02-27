// toggleColor.js
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('toggleColor');
    const body = document.body;

    // Pega a cor inicial real do CSS
    const computedStyle = getComputedStyle(body);
    const originalBackground = computedStyle.backgroundColor;
    const originalTextColor = computedStyle.color;

    // Estados: 0 = original, 1 = branco, 2 = preto
    let state = 0;

    toggleButton.addEventListener('click', (event) => {
        event.preventDefault(); // impede que o link recarregue a página

        if(state === 0){
            body.style.backgroundColor = '#ffffff';
            body.style.color = '#000000';
            state = 1;
        } else if(state === 1){
            body.style.backgroundColor = '#000000';
            body.style.color = '#ffffff';
            state = 2;
        } else {
            body.style.backgroundColor = originalBackground;
            body.style.color = originalTextColor;
            state = 0;
        }
    });
});