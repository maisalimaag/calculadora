function somar(){ 
    const n1 = Number(document.getElementById("num1").value); 
    const n2 = Number(document.getElementById("num2").value); 
    const soma = n1 + n2; 
    document.getElementById("Resultado").textContent = "A soma é: " + soma; 
}

function subtracao(){ 
    const n1 = Number(document.getElementById("num1").value); 
    const n2 = Number(document.getElementById("num2").value); 
    const subtracao = n1 - n2; 
    document.getElementById("Resultado").textContent = "A subtração é: " + subtracao; 
}

function multiplicacao(){ 
    const n1 = Number(document.getElementById("num1").value); 
    const n2 = Number(document.getElementById("num2").value); 
    const multiplicacao = n1 * n2; 
    document.getElementById("Resultado").textContent = "A multiplicação é: " + multiplicacao; 
}

function divisao(){ 
    const n1 = Number(document.getElementById("num1").value); 
    const n2 = Number(document.getElementById("num2").value); 
    const divisao = n1 / n2; 
    document.getElementById("Resultado").textContent = "A multiplicação é: " + divisao; 
}
