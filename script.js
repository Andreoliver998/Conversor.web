// Seletores principais
const convertButton = document.querySelector('.convert-button')   // Botão de conversão
const currencySelect = document.querySelector('.currency-select')      // Seletor de moeda

// Função de conversão
function convertCurrency() {
    // Lê o valor digitado e converte para número (aceitando vírgulas)
    const inputCurrency = parseFloat(        // Substitui pontos por nada e vírgulas por pontos
        document.querySelector('.input-currency').value.replace(/\./g, "").replace(",", ".") // Converte o valor para número de ponto flutuante, ignorando erros de digitação
    )

    const currencyValueToConvert = document.querySelector('.currency-value-to-convert') // Elemento que mostra o valor em reais
    const currencyValueToConverted = document.querySelector('.currency-value') // Elemento que mostra o valor convertido

    const dolarToday = 5.53
    const euroToday = 6.20
    let convertedValue = 0 // Variável para armazenar o valor convertido
    alert("O valor do Dólar hoje é R$ " + dolarToday + "\nO valor do Euro hoje é R$ " + euroToday) 
    

    // Converte conforme a moeda escolhida
    if (currencySelect.value === "dolar") { // Converte para Dólar
        convertedValue = inputCurrency / dolarToday // Formata o valor convertido para moeda americana
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(convertedValue)
    }

    if (currencySelect.value === "euro") {
        convertedValue = inputCurrency / euroToday
        currencyValueToConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(convertedValue)
    }

    // Mostra o valor original em reais
    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputCurrency)
}

// Função para trocar o nome e a imagem da moeda
function changeCurrency() { // Seleciona os elementos do nome e da imagem
    const currencyName = document.getElementById('currency-name') //
    const currencyImage = document.querySelector('.arrow-img') // Troca o nome e a imagem conforme a moeda escolhida

    if (currencySelect.value === 'dolar') { // Atualiza o nome e a imagem para Dólar
        currencyName.innerHTML = "Dólar Americano" // Atualiza o nome para Dólar Americano
        currencyImage.src = "./assets/Dolar.png" // Atualiza a imagem para o ícone do Dólar
    }

    if (currencySelect.value === 'euro') { // Atualiza o nome e a imagem para Euro
        currencyName.innerHTML = "Euro"     // Atualiza o nome para Euro
        currencyImage.src = "./assets/Euro.png" // Atualiza a imagem para o ícone do Euro
    }
}

// Eventos
currencySelect.addEventListener('change', changeCurrency)
convertButton.addEventListener('click', convertCurrency)
