// Variables principales
let saldo = 4000;
let intentos = 0;
const claveCorrecta = "2026";

// Función de inicio de sesión
function iniciarCajero() {
    intentos = 0; // Reiniciar intentos al abrir
    
    while (intentos < 3) {
        let claveIngresada = prompt("Ingrese su clave (4 dígitos):");
        
        if (claveIngresada === claveCorrecta) {
            alert("Bienvenido.");
            menuCajero();
            return; // Termina la función al ingresar
        } else {
            intentos++;
            if (intentos < 3) {
                alert(`Clave incorrecta. Intento ${intentos} de 3.`);
            }
        }
    }
    
    // Si sale del while, es porque llegó a 3 intentos
    alert("Usuario bloqueado por superar el máximo de intentos.");
}

// Función del menú principal
function menuCajero() {
    let salir = false;
    
    while (!salir) {
        let opcion = prompt("Seleccione:\n1. Consultar Saldo\n2. Retirar Saldo\n3. Salir");
        
        if (opcion === "1") {
            alert(`Su saldo actual es: $${saldo}`);
        } 
        else if (opcion === "2") {
            let retiro = parseFloat(prompt("Ingrese monto a retirar:"));
            if (retiro > 0 && retiro <= saldo) {
                saldo -= retiro;
                alert(`Retiro exitoso. Su nuevo saldo es: $${saldo}`);
            } else {
                alert("Monto inválido o saldo insuficiente.");
            }
        } 
        else if (opcion === "3") {
            alert("Gracias por usar el cajero.");
            salir = true;
        } 
        else {
            alert("Opción no válida.");
        }
    }
}
