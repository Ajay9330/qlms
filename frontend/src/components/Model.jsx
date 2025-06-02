export const Model=({children,close})=>{

    return(
        <>  
            <div className='fixed max-w-screen max-h-screen h-full w-full overflow-hidden
<<<<<<< HEAD
             bg-black/95 left-0 bg-opacity-75 top-0 flex flex-col items-center justify-center'>
=======
             bg-base-300 left-0 bg-opacity-75 top-0 flex flex-col items-center justify-center'>
>>>>>>> 7511e192d31bd9eecd8a83e4f82854c72f2a8ad0
                
                <div style={{animation:'zoomout', animationDuration:'.3s'}} className='md:max-h-[95%] overflow-hidden h-full w-full flex-1  md:max-w-[95%] text-white  '>
                    <span onClickCapture={()=>{close(false);}} className='  relative top-3 right-3 float-right   '><button className="active:scale-100 btn font-black scale-125 transition-all material-symbols-outlined btn-circle">cancel</button></span>
                    {children}
                </div>                
            </div>
           
        </>
    );
}