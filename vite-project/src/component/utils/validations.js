export function validateDataInput(productName, productDescription, mensage){

    const msg = document.getElementById("exibirMensagem")

    if(!productName.trim() || !productDescription.trim()){
        msg.innerText = "Campos vazios!"
        return false
    }

    msg.innerText = "Enviado..."
    return true
}