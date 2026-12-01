function DivListFather({cor, id, height, children, gapFirstDiv}){
    return(
        <div id={id} className={`${cor} ${height} ${gapFirstDiv} overflow-hidden p-4 font-semibold h-[62vh] w-[40vw] rounded-md shadow-[5px_5px_8px_3px_rgba(0,0,0,0.5)]`}>
            {children}
        </div>
    )
}

export default DivListFather