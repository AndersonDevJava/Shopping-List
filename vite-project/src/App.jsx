import './index.css'
import ButtonsFather from './component/buttons.jsx'
import DivListFather from './component/divList.jsx'
import InputFtaher from './component/inputs.jsx'
import { useState } from 'react'
import { validateDataInput } from './component/utils/validations.js'


function ShoppingList(){

  const [animateSubmit, setAnimateSubmit] = useState(false)
  const [nomeProduct, setnomeProduct] = useState("")
  const [descriptProduct, setdescriptProduct] = useState("")
  const [showMensage, setShowMensage] = useState(false)
  const [colorMensage, setColorMensage] = useState("")

  function handleSubmit(event){
    event.preventDefault()
  }

  function bollRotate(){
    return animateSubmit && (
        <span className={` animate-spin h-4 w-4 border-2 rounded-full border-t-transparent `}></span>
    )
  }

  function handleValidation(){
    setShowMensage(true)

    const res = validateDataInput(nomeProduct, descriptProduct)

    setColorMensage(
      res ? "bg-green-200 border-2 border-green-200" : "bg-red-200 border-2 border-red-200"
    )

    if(res){ 
      setAnimateSubmit(true)
      return bollRotate()
  }else{
    return "❗"
  }
}

  setTimeout(() => {
    setShowMensage(false)
  }, 6000)

  return(
    <>
    <div className='overflow-hidden h-[100vh]'>

      {/**Botões de listagem e edição da lista */}
      <div className='p-2 flex justify-between itens-center mt-2'>
        <div className='flex gap-2'> 
          <ButtonsFather text="View List" cor="Viewlist"/>
          <ButtonsFather text="Edit List" cor="EditList"/>
        </div>


        {/**Campo de mensagem */}
        <div 
        id="exibirMensagem" 
        setTimeout
        className={`${showMensage ? "block" : "hidden"} ${colorMensage}
        h-[7vh] p-2 rounded-sm shadow-[5px_5px_8px_3px_rgba(0,0,0,0.5)]`}
        >
          <span className=''>Mensagem de Erro</span>
        </div>
      </div>

      <h1 className='font-joalheria mt-10 text-semibold text-white text-center text-5xl font-bold'>Shopping List</h1>


      <form onSubmit={handleSubmit}>

        <div className='p-20 flex justify-around itens-center'>
          {/**Modificação do primeiro bloco ESQUERDA*/}
          <div className=''>
            <DivListFather cor="bg-blue-200" gapFirstDiv="gap-2 grid">
              <InputFtaher onChange={(event) => setnomeProduct(event.target.value)} value={nomeProduct} text="Product Name" placeholder="Insert the name product"/>
              <InputFtaher onChange={(event) => setdescriptProduct(event.target.value)} value={descriptProduct} text="Descript product" placeholder="Insert Product description" div="resize-none"/>

              <ButtonsFather
              onClick={handleValidation}
              text="Submit" 
              cor={animateSubmit ? "submitGray" : "submit"}
              sizeText="text-xl" 
              weight="w-[20vw]"
              height="h-[6vh]"
              type="submit"
              >
              {bollRotate()}
              </ButtonsFather>
            </DivListFather>
          </div>

          {/**Modificação do Segundo bloco DIREITA */}
          <div id="">
            <DivListFather id="InteractionList" height={"h-fit"} cor="bg-blue-200">
            </DivListFather>
          </div>

        </div>
      </form>

    </div>
    </>
  )
}
export default ShoppingList