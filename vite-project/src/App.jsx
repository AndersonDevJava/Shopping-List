import './index.css'
import ButtonsFather from './component/buttons.jsx'
import DivListFather from './component/divList.jsx'

function ShoppingList(){

  function handleSubmit(event){
    event.preventDefault()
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
          <div>
            <DivListFather cor="bg-blue-200"/>
          </div>
          <div id="">
            <DivListFather id="InteractionList" height={"h-fit"} cor="bg-blue-200"/>
          </div>
        </div>
      </form>

    </div>
    </>
  )
}
export default ShoppingList