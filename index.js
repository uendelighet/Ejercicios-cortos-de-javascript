//1. Tipos de Variables (var, let, const)
    //Ejercicio 1.1: Declara una variable nombre con var, asígnale tu nombre y luego reasigna un nuevo nombre. Muestra ambos en consola.
    var nombre 
        nombre = "Coral"; 
        console.log(nombre)
    nombre = "Laura";
    console.log(nombre)

    //Ejercicio 1.2: Intenta hacer lo mismo pero con const y explica por qué falló.
    const nombrin = "coralin"; 
    console.log(nombrin);
    nombrin = "Laurin"; 
    console.log(nombrin);

    //Explicacion: No se puede con const porque no se pueden reasignar ni redeclarar valores

    //Ejercicio 1.3: Declara una variable edad con let dentro de un bloque if (sin que se cumpla la condición) y luego intenta acceder a ella fuera del bloque. Explica el resultado.
    if(false){
        let edad
    }
    console.log(edad)
    //no funciona porque se llama la edad afuera del bloque del if

//2. Tipos de Datos (Primitivos y Complejos)
    //Ejercicio 2.1: Declara una variable para cada uno de los siguientes tipos de datos primitivos: 
    //string, number, boolean, null y undefined. Usa typeof para verificar el tipo de cada una.
    let textin = "holi";
    let numerin = 7;
    let booleanin = true;
    let nullin = null;
    let undefinedin;{
    console.log(typeof(textin))
    console.log(typeof(numerin))
    console.log(typeof(undefinedin))
    console.log(typeof(booleanin))
    console.log(typeof(nullin))}

    //Ejercicio 2.2: Declara un objeto persona con propiedades nombre y edad, y un array hobbies con tres elementos. ¿Qué tipo de dato son el objeto y el array?
    let persona = {
        name: "Coralin",
        age: 23,
    }

    let hobbiesCoralines = ["tocar bateria", "te chai", "FOTOS"];

    console.log(typeof hobbiesCoralines)
    console.log(typeof persona)

//3. Conversión de Tipos (Implícita y Explícita)
    //Ejercicio 3.1 (Implícita):
    //Crea una variable numero1 = 10 (number) y numero2 = "5" (string).
    let numero1 = 10;
    let numero2 = "5";

    //Muestra el resultado de numero1 + numero2. ¿Qué sucedió?
    console.log(numero1+numero2) //el valor de numero2 se añadio como string, y la concatenacion se convirtio en string al ser suma, dio "105"

    //Muestra el resultado de numero1 * numero2. ¿Qué sucedió ahora?
    console.log(numero1*numero2)//el valor de numero 2 que es string se conviertio en numero al ser multiplicacion, dio 50(number)

    //Ejercicio 3.2 (Explícita):
    //Usa String() para convertir el número 25 a un string.
    let num = 25
    let numString = num.toString ()
        console.log(numString);

    //Usa Number() para convertir el string "100" a un número.
    let numm = Number("100")
    console.log(numm)

    //Usa Boolean() para convertir el string vacío "" y el string "hola" a booleanos.
    let vacio = Boolean("");
    let holi = Boolean("hola")

//4. Operadores, Condicionales, Ciclos y Excepciones
    //Ejercicio 4.1: Usa operadores de comparación para verificar si 10 === "10" y 10 == "10". Explica la diferencia.
    let comparacion1 = 10 === "10"
    let comparacion2 = 10 == "10"
    
    console.log(comparacion1)
    console.log(comparacion2)
    
    //Ejercicio 4.2: Crea un if/else que verifique si una variable numero es par o impar. Usa el operador %.
    let numcito = 10
    if (numcito%2 === 0){
         console.log("es par");
    } else {
    console.log("no es par");
    }
    
    //Ejercicio 4.3: Usa un ciclo for para imprimir en la consola los números del 1 al 5.
  
        for (let i = 1; i <= 5; i++) {
            console.log(i);
        }
    
    //Ejercicio 4.4: Usa un bloque try...catch para intentar ejecutar un código que genere un error (throw new Error("Este es un error.")) y captura el error para mostrar un mensaje amigable.
    try {
        throw "Errooooorrrr"; // genera un error
    } catch (error) {
        console.log("Algo salio mal, querido usuario :3" + error);
    }

//5. Funciones y Arrow Functions
    //Ejercicio 5.1: Escribe una función tradicional llamada multiplicar que reciba dos parámetros y retorne su producto. Llama a la función y muestra el resultado.
    function multiplicacionn(a,b){
    return (a*b)} 
    console.log(multiplicacionn(2,5))

    //Ejercicio 5.2: Convierte la función multiplicar del ejercicio anterior en una arrow function de una sola línea.
    const multipliCorta = (a,b) => (a*b)
    console.log(multipliCorta(2,5))
    
    //Ejercicio 5.3: Escribe una arrow function llamada saludar que no reciba parámetros y retorne el texto "¡Hola a todos!".
        let saludar = () => {return "¡Hola a todos!";}
        console.log(saludar())

//6. Scope y Contextos
    //Ejercicio 6.1: Declara una variable global en el ámbito global. Luego, dentro de una función, declara una variable local. Intenta acceder a ambas variables dentro y fuera de la función, y explica qué funciona y qué no.
    let soyGlobal = "Soy global";
    function prueba() {
    let soyLocal = "local";
    console.log(soyGlobal);
    console.log(soyLocal);
    }
    prueba();
    console.log(soyGlobal);

    //Ejercicio 6.2: Crea un objeto coche con una propiedad marca y un método mostrarMarca que use this. Llama al método y explica qué representa this.
    let coche = {
    marca: "Sharpie",
    mostrarMarca: function() {   // <- los paréntesis son obligatorios
        console.log(this.marca); // 'this' = objeto coche
    }
    };

    coche.mostrarMarca(); // imprime "Sharpie"

//7. Arrays
    //Ejercicio 7.1 (Mutables):
    //Crea un array frutas = ["Manzana", "Banana"].
    let frutas = ["Manzana", "Banana"]

    //Usa push() para agregar "Naranja" y pop() para eliminar el último elemento. Muestra el array en cada paso.
    frutas.push("Naranja")
    console.log(frutas)
    frutas.pop()
    console.log(frutas)

    //Ejercicio 7.2 (Inmutables):
    //Crea un array numeros = [1, 2, 3].
    let arrayNum = [1,2,3];

    //Usa map() para crear un nuevo array con cada número multiplicado por 2.
    let arrayMult = arrayNum.map(n => n * 2);
    console.log(arrayMult)
    
    //Usa filter() para crear un nuevo array con solo los números mayores a 1.
    let arrayFilt = arrayNum.filter(n => n>1)
    console.log(arrayFilt)

    //Ejercicio 7.3 (Iteración):
    //Usa forEach() para iterar sobre el array frutas y mostrar cada fruta en la consola.
    frutas.forEach(fruta => {
        console.log(fruta)
    });
    
    //Usa find() para encontrar la fruta que sea "Banana".
    console.log(frutas.find(fruta => fruta === "Banana"));

    //Usa findIndex() para encontrar el índice de la fruta "Manzana".
    console.log(frutas.findIndex(fruta => fruta === "Manzana"))

//8. Objetos y Clases
    //Ejercicio 8.1 (Métodos en Objetos):
    //Crea un objeto libro con propiedades titulo y autor.
    //Añade un método mostrarInfo que use this para imprimir la información del libro.
    let libro = {
    titulo: "Liz Care Lombriz",
    autor: "Florella",    
    mostrarInfo: function() {
        console.log("Título: " + this.titulo + ", Autor: " + this.autor);
    }
    };
    libro.mostrarInfo()    

    //Ejercicio 8.2 (Clases):
    //Crea una clase llamada Animal con un constructor que reciba un nombre.
    class Animal { //clase es para crear una plantillaaa
    constructor(nombre) {
        this.nombre = nombre; // asigna el nombre al objeto creado
    }

    //Agrega un método saludar que retorne un saludo usando el nombre.
    saludar() {
        return "Holi, tú eres " + this.nombre;
    }
    }

    // Crear una instancia de la clase y llamar al método saludar
    let gatoNaranja = new Animal("Gato");
    console.log(gatoNaranja.saludar()); // Holi, tú eres Gato

    //Ejercicio 8.3 (Herencia de Clases):
    //Crea una clase Perro que herede de Animal.
    //Añade una propiedad raza al constructor de Perro y usa super() para llamar al constructor de la clase padre.
    class Perro extends Animal {
        constructor(nombre, raza) {
            super(nombre);       // llama a Animal
            this.raza = raza;    // propiedad específica de Perro
        }

        mostrarRaza() {
            return "Mi raza es " + this.raza;
        }
    }

    //Crea una instancia de Perro y muestra su saludo
    let miPerro = new Perro("Firulais", "Labrador");
    console.log(miPerro.saludar());     
    console.log(miPerro.mostrarRaza()); 

