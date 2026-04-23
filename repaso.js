function mostrar(opcion) {
    switch(opcion){
        case 1:
            ejercicioUno();
            break;
        case 2:
            ejercicioDos();
            break;
        case 3:
            ejercicioTres();
            break;
        case 4:
            mostrarMensaje1();
            break;
        case 5:
            mostrarMensaje2();
            break;
        case 6:
            mostrarMensaje3();
            break;
        case 7:
            mostrarMensaje4();
            break;
        case 8:
            imprimirTabla3();
            break;
        default:
            break;
    }
}

function ejercicioUno(){
    for(let i = 5; i <= 5; i++)
        console.log(i);
}

function ejercicioDos(){
    for(let i = 100; i <= 1000; i+= 100)
        console.log(i);
}

function ejercicioTres(){
    for(let i = 1000; i >= 800; i-= 100)
        console.log(i);
}

function mostrarMensaje1(){
    for(let i = 5; i < 8; i++)
        console.log("Hola mundo")
}

function mostrarMensaje2(){
    for(let i = 10; i >= 8; i--)
        console.log("Chao mundo")
}

function mostrarMensaje3(){
    for(let i = 0; i < 3; i++)
        console.log("Buen dia mundo")
}

function mostrarMensaje4(){
    for(let i = 8; i > 5; i--)
        console.log("Buenas noches mundo")
}

function imprimirTabla3(){
    for(let i = 1; i <= 10; i++)
        console.log("3x" + i + "=" + (3*i))
}