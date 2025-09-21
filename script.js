document.addEventListener('DOMContentLoaded', function() {
    const namesInput = document.getElementById('namesInput');
    const errorMessage = document.getElementById('errorMessage');
    const drawButton = document.getElementById('drawButton');
    const clearButton = document.getElementById('clearButton');
    const resultContainer = document.getElementById('resultContainer');
    const resultElement = document.getElementById('result');
    
    
    namesInput.addEventListener('input', function() {
        const text = namesInput.value;
        // Expresión regular que solo permite letras, espacios y saltos de línea
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s\n]*$/.test(text)) {
            errorMessage.textContent = 'Error: Solo se permiten letras y espacios.';
            // Eliminar el último carácter ingresado si no es válido
            namesInput.value = text.slice(0, -1);
        } else {
            errorMessage.textContent = '';
        }
    });
    
    
    clearButton.addEventListener('click', function() {
        namesInput.value = '';
        errorMessage.textContent = '';
        resultContainer.style.display = 'none';
    });
    
    
    drawButton.addEventListener('click', function() {
        const namesText = namesInput.value.trim();
        
        
        if (!namesText) {
            errorMessage.textContent = 'Error: Debes ingresar al menos un nombre.';
            return;
        }
        
        
        const names = namesText.split('\n')
            .map(name => name.trim())
            .filter(name => name !== '');
        
        
        if (names.length === 0) {
            errorMessage.textContent = 'Error: Debes ingresar al menos un nombre válido.';
            return;
        }
        
        // Ocultar mensaje de error si existe
        errorMessage.textContent = '';
        
        // Realizar el sorteo
        const randomIndex = Math.floor(Math.random() * names.length);
        const selectedName = names[randomIndex];
        
        // Mostrar el resultado con animación
        resultElement.textContent = selectedName;
        resultContainer.style.display = 'block';
        
        // Efecto de confeti
        createConfetti();
    });
    
    // Función para crear efecto de confeti
    function createConfetti() {
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (5 + Math.random() * 10) + 'px';
            confetti.style.height = (5 + Math.random() * 10) + 'px';
            confetti.style.animationDuration = (1 + Math.random() * 3) + 's';
            document.body.appendChild(confetti);
            
            // Eliminar el confeti después de la animación
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }
    }
});