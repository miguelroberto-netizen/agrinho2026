// Seleciona elementos do DOM
const form = document.getElementById('agroForm');
const resultDiv = document.getElementById('result');

// Função de cálculo
form.addEventListener('submit', function(e) {
   e.preventDefault(); // Evita recarregar a página

   // Pega os valores do formulário
   const area = parseFloat(document.getElementById('area').value);
   const waterPerM2 = parseFloat(document.getElementById('waterPerM2').value);

   if (isNaN(area) || isNaN(waterPerM2)) {
       resultDiv.textContent = "Por favor, insira valores válidos.";
       return;
   }

   // Calcula o consumo total
   const totalWater = area * waterPerM2;

   // Exibe o resultado
   resultDiv.textContent = `Consumo estimado de água: ${totalWater.toFixed(2)} litros`;
});
