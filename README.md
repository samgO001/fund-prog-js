# Calculadora de Propinas - Lab 8

## Descripción del Proyecto

Este proyecto implementa una calculadora de propinas en JavaScript que permite calcular automáticamente la propina del 15% sobre el monto total de una cuenta de restaurante.

## Funcionalidades

- **Cálculo automático de propina**: Aplica un 15% fijo sobre el monto de la cuenta
- **Interfaz de línea de comandos**: Interactiva y fácil de usar
- **Validación de entrada**: Verifica que los valores ingresados sean válidos
- **Cálculo del total**: Muestra el desglose completo (cuenta + propina = total)

## Estructura del Proyecto

```
fund-prog-js/
├── Index.js          # Archivo principal con la lógica de la calculadora
├── package.json      # Configuración del proyecto Node.js
├── README.md         # Este archivo de documentación
└── .git/            # Repositorio Git
```

## Requisitos del Sistema

- **Node.js**: Versión 14.0.0 o superior
- **Sistema Operativo**: Windows, macOS o Linux

## Instalación y Uso

### 1. Clonar el Repositorio
```bash
git clone https://github.com/samg0001/fund-prog-js.git
cd fund-prog-js
```

### 2. Ejecutar la Aplicación
```bash
# Opción 1: Usando npm
npm start

# Opción 2: Usando Node.js directamente
node Index.js
```

### 3. Seguir las Instrucciones
- Ingresar el monto total de la cuenta cuando se solicite
- La aplicación calculará automáticamente la propina del 15%
- Se mostrará un resumen completo con todos los cálculos

## Ejemplo de Uso

```
=== CALCULADORA DE PROPINAS ===
Porcentaje de propina fijo: 15%
Ingrese el monto total de la cuenta: $100

=== RESUMEN ===
Monto de la cuenta: $100.00
Porcentaje de propina: 15%
Propina: $15.00
TOTAL A PAGAR: $115.00
```

## Estructura del Código

### Función Principal: `calculateTip(billAmount, tipPercentage)`

**Parámetros:**
- `billAmount` (Number): Monto total de la cuenta
- `tipPercentage` (Number): Porcentaje de propina a aplicar

**Retorna:**
- El valor calculado de la propina como número

**Características:**
- Valida que ambos parámetros sean números positivos
- Calcula la propina usando la fórmula: `(billAmount * tipPercentage) / 100`
- Maneja errores de entrada de manera elegante

### Función de Interfaz: `main()`

- Crea una interfaz de línea de comandos interactiva
- Solicita al usuario el monto de la cuenta
- Valida la entrada del usuario
- Muestra el resultado formateado
- Cierra la interfaz apropiadamente

## Rama de Desarrollo

Este proyecto está desarrollado en la rama `feature/operadores-calcula-propina` que implementa:

- Función de cálculo de propinas
- Interfaz de usuario en terminal
- Validación de entrada
- Manejo de errores
- Documentación completa

## Commits Realizados

1. **Commit inicial**: Configuración del repositorio Git
2. **Commit de funcionalidad**: Implementación de la calculadora de propinas
3. **Commit de documentación**: Agregado package.json y README.md

## Tecnologías Utilizadas

- **JavaScript**: Lenguaje de programación principal
- **Node.js**: Entorno de ejecución
- **Git**: Control de versiones
- **Readline**: Módulo nativo para interfaz de línea de comandos

## Autor

Desarrollado como parte del Lab 8 de Fundamentos de Programación JavaScript.

## Licencia

Este proyecto está bajo la Licencia MIT.

## Contribuciones

Para contribuir al proyecto:

1. Hacer fork del repositorio
2. Crear una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Hacer commit de tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Hacer push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir un Pull Request

## Historial de Versiones

- **v1.0.0**: Implementación inicial de la calculadora de propinas
  - Función de cálculo básica
  - Interfaz de línea de comandos
  - Validación de entrada
  - Documentación completa
