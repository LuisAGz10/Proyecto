console.log('-------------------- Actividad 11 - Promise -------------------);');

// 1. Se crea la promesa que se resolverá con éxito
const myPromise = new Promise<number>((resolve, _reject) => {
    setTimeout(() => {
        resolve(100);
    }, 2000); 
});

myPromise
    .then((myMoney) => {
        // Esta parte se ejecuta porque la promesa se cumplió
        console.log(`Tengo mi dinero ${myMoney}`);
    })
    .catch((reason) => {
        // Esta parte se ignora
        console.warn(reason);
    })
    .finally(() => {
        // Esto se ejecuta siempre, al final de todo
        console.log('Pues a seguir con mi vida');
    });