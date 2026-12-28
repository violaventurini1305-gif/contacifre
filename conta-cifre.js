function contaCifre(numero) {
  if (!Number.isInteger(numero) || numero <= 0) {
    console.log('Inserisci un numero intero positivo');
  } else if (numero > 9999) {
    console.log('Numero troppo grande');
  } else {
    let cifre = String(numero).length;

    if (cifre === 1) {
      console.log('1 cifra');
    } else {
      console.log(`${cifre} cifre`);
    }
  }
}

contaCifre(9);
contaCifre(99);
contaCifre(12000);
