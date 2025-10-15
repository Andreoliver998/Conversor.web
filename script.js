const convertButton = document.querySelector('.convert-button') // seleciona o botão de converter
const currencySelect = document.querySelector('.currency-select') // seleciona o select de moedas
function convertCurrency() { // função para converter a moeda

    const inputCurrency = document.querySelector('.input-currency').value// valor digitado no input
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert')// moeda para converter
    const currencyValueToConverted = document.querySelector('.currency-value')// moeda convertida  

    const dolarToday = 5.53 // valor do dólar hoje
    const euroToday = 6.20 // valor do euro hoje




    const convertedValue = inputCurrency / dolarToday // converte o valor para dólar

    if (currencySelect.value == "Dolar") {
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-US", {  // converte o valor para dólar
            style:
                "currency", currency: "USD"
        }).format(inputCurrency / dolarToday)



    }


    if (currencySelect.value == "Euro") { // converte o valor para euro
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style:
                "currency", currency: "EUR"
        }).format(inputCurrency / euroToday)

    }









    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(inputCurrency) // mostra o valor digitado no input em formato de moeda brasileira (R$)
    alert('O valor convertido com sucesso!') // alerta de sucesso



}

function changeCurrency() {
    const currencyName = document.getElementById('currency-name') // seleciona o elemento que mostra o nome da moeda

    if (currencySelect.value == 'Dolar') {

        currencyName.innerHTML = "Dolar Americano" // muda o nome da moeda para o valor selecionado no select

    }



    if (currencySelect.value == 'euro') { // se o valor selecionado no select for Dolar

        currencyName.innerHTML = "Euro" // muda o nome da moeda para o valor selecionado no select

    }

}

currencySelect.addEventListener('change', changeCurrency) // adiciona um evento de mudança ao select de moedas
convertButton.addEventListener('click', convertCurrency) // adiciona um evento de clique ao botão de converter



