function InputFtaher({placeholder, text, id, div = false, value, onChange}){

    const Item = div ? "textarea" : "input"

    return(
        <div>
            <label htmlFor={id} >{text}</label>
            <Item 
            type="text" 
            id={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder} 
            className={`p-2 bg-white rounded-sm border w-full ${div ? 'h-[30vh] resize-none' : 'h-[6vh]'}`}
            />
        </div>
    )
}

export default InputFtaher