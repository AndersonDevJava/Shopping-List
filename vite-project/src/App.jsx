import './index.css'
import ButtonsFather from './component/buttons.jsx'
import DivListFather from './component/divList.jsx'
import InputFtaher from './component/inputs.jsx'
import { useState } from 'react'


function ShoppingList(){

  const [animateSubmit, setAnimateSubmit] = useState(false)

  function handleSubmit(event){
    event.preventDefault()
  }

  function bollRotate(){
    setAnimateSubmit(true)
  }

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
        <div className='bg-red-200 w-[20vw] h-[7vh] p-2 rounded-sm border-3 border-red-400 shadow-[5px_5px_8px_3px_rgba(0,0,0,0.5)] '>
          <span className=''>Mensagem de Erro</span>
        </div>
      </div>
      <h1 className='font-joalheria mt-10 text-semibold text-white text-center text-5xl font-bold'>Shopping List</h1>


      <form onSubmit={handleSubmit}>

        <div className='p-20 flex justify-around itens-center'>
          {/**Modificação do primeiro bloco ESQUERDA*/}
          <div className=''>
            <DivListFather cor="bg-blue-200" gapFirstDiv="gap-2 grid">
              <InputFtaher text="Product Name" placeholder="Insert the name product"/>
              <InputFtaher text="Descript product" placeholder="Insert Product description" div="resize-none"/>

              <ButtonsFather
              onClick={bollRotate} 
              text="Submit" 
              cor={animateSubmit ? "submitGray" : "submit"}
              sizeText="text-xl" 
              weight="w-[20vw]" 
              height="h-[6vh]"
              >
              {animateSubmit && (
                <span className={` animate-spin h-4 w-4 border-2 rounded-full border-t-transparent `}></span>
              )}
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