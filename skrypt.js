function oblicz() {
    let paliwo = document.getElementById('paliwo').value;
    let ilosc = document.getElementById('ilosc').value;
    let wartosc = 0;
    
    if(paliwo == 1) 
    {
        wartosc = ilosc * 4;
    }
    else if(paliwo == 2) 
    {
        wartosc = ilosc * 3.5;
    }
    document.getElementById('cenapaliwa').innerHTML = "koszt paliwa: " + wartosc + " zł";
}