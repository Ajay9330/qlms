import MDEditor from '@uiw/react-md-editor';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectIsDark } from '../../appstore/slices/uiSlice';
import CodeEditor from '../common/editor/CodeEditor';
import CourseTopicEditor from '../common/CourseTopicEditor';
import { closePopup } from '../../appstore/slices/popupSlice';
export const Model=({children,close})=>{
    const [value, setValue] = useState("**Hello world!!!**");
    const theme = useSelector(selectIsDark);
    const dispatch = useDispatch();
    return(

        <>  
            <div className='fixed z-50 max-w-screen max-h-screen h-full w-full overflow-hidden
             bg-base-300 left-0 bg-opacity-75 top-0 flex flex-col items-center justify-center'  data-color-mode={theme ? 'dark' : 'light'}>
                
                <div style={{animation:'zoomout', animationDuration:'.3s'}} className='overflow-scroll md:max-h-[95%] overflow-hidden h-full w-full flex-1  md:max-w-[95%] text-white  '>
                    <span onClickCapture={()=>{close(false); dispatch(closePopup())}} className='   float-right   '><button className="active:scale-80 btn font-black  transition-all material-symbols-outlined btn-circle">cancel</button></span>
                    {children}
                    {/* <MDEditor
        value={value}
        onChange={setValue}
        height="100%" 
        
      />
      <CodeEditor
      initialTitle="Greeting Function"
      initialLanguage="javascript"
      initialCode={value}
      onSaveSuccess={() => alert("Code saved!")}
    /> */}
    <CourseTopicEditor/>
                </div>                
            </div>
           
        </>
    );
}