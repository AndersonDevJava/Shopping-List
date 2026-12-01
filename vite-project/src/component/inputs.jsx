function InputFtaher({placeholder, text, id, div = false}){

    const Item = div ? "textarea" : "input"

    return(
        <div>
            <label htmlFor={id} >{text}</label>
            <Item 
            type="text" 
            id={id} 
            placeholder={placeholder} 
            className={`p-2 bg-white rounded-sm border w-full ${div ? 'h-[30vh] resize-none' : 'h-[6vh]'}`}
            />
        </div>
    )
}

export default InputFtaher