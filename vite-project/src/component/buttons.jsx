function ButtonsFather({text, cor}){
    const color = {
        Viewlist: "bg-green-100",
        EditList: "bg-yellow-200"
    }

    return(
        <button className={`${color[cor]} p-1 text-sm font-semibold rounded-md w-[8vw] h-[5vh] shadow-[5px_5px_8px_3px_rgba(0,0,0,0.5)]
        transition-transform duration-200 active:translate-y-1 active:scale-95
        `}>
            {text}
        </button>
    )
}

export default ButtonsFather