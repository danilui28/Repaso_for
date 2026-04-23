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
        default:
            break;
    }
}

function ejercicioUno(){
    for(let i = 1; i <= 5; i++)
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