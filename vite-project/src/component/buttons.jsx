function ButtonsFather({text, cor, weight, height, sizeText, children, onClick}){
    const color = {
        Viewlist: "bg-green-100",
        EditList: "bg-yellow-200",
        submit: "bg-orange-300",
        submitGray: "bg-gray-300"
    }

    return(
        <button onClick={onClick} className={` ${color[cor]} ${sizeText} ${weight} ${height} flex gap-2 justify-center items-center mx-auto p-1 text-sm font-semibold rounded-md w-[7vw] h-[5vh] shadow-[5px_5px_8px_3px_rgba(0,0,0,0.5)]
        transition-transform duration-200 active:translate-y-1 active:scale-95 
        hover:bg-gray-500 hover:shadow-[5px_5px_8px_3px_rgba(13,12,18.5)] 
        hover:border-1 border-gray-900
        hover:text-white
        `}>
            {text}
            {children}
        </button>
    )
}

export default ButtonsFather