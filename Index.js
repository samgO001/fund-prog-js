// Función para calcular la propina
function calculateTip(billAmount, tipPercentage) {
    if (billAmount < 0 || tipPercentage < 0) {
        return "Error: Los valores deben ser positivos";
    }
    
    const tipAmount = (billAmount * tipPercentage) / 100;
    return tipAmount;
}

// Función principal que se ejecuta en la terminal
function main() {
    const readline = require('readline');
    
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    console.log("=== CALCULADORA DE PROPINAS ===");
    console.log("Porcentaje de propina fijo: 15%");
    
    rl.question('Ingrese el monto total de la cuenta: $', (billAmount) => {
        const amount = parseFloat(billAmount);
        
        if (isNaN(amount) || amount < 0) {
            console.log("Error: Por favor ingrese un monto válido");
            rl.close();
            return;
        }
        
        const tipPercentage = 15; // Porcentaje fijo del 15%
        const tipAmount = calculateTip(amount, tipPercentage);
        const totalAmount = amount + tipAmount;
        
        console.log("\n=== RESUMEN ===");
        console.log(`Monto de la cuenta: $${amount.toFixed(2)}`);
        console.log(`Porcentaje de propina: ${tipPercentage}%`);
        console.log(`Propina: $${tipAmount.toFixed(2)}`);
        console.log(`TOTAL A PAGAR: $${totalAmount.toFixed(2)}`);
        
        rl.close();
    });
}

// Ejecutar la función principal si el archivo se ejecuta directamente
if (require.main === module) {
    main();
}

module.exports = { calculateTip };
