    export function validateDataInput(productName: string, productDescription: string): Boolean{

        const msg = document.getElementById("exibirMensagem") as HTMLDivElement

        if(!productName.trim() || !productDescription.trim()){
            msg.innerText = "Campos vazios!"
            return false
        }

        msg.innerText = "Enviado..."
        return true
    }