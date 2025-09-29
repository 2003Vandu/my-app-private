import { useState } from "react";
import React from "react";


const TextForm = (props) => {

    const [text,setText]= useState('Enter a text now');
    
    const handleUpclick = ()=>{

        console.log("uppercase was clicked");
        setText(text.toUpperCase());
        props.showalert("uppercase convert","success");

    }
     const onChangeHandle = (event )=>{

        console.log("on change");
        setText(event.target.value);

    }
    const lowercasehandler=()=>{
      console.log("lower case clicked ");
      setText(text.toLowerCase());

    }
    const onclickClean=()=>{
        console.log("clean is click ")
        setText("")
    }
    
  return (
   <>
    <div className="container"  style={{Color:props.mode==='dark'?'white':'gray'}}>
        <h1>
            {props.heading}
        </h1>
     
      <div className="mb-3 my-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label"> Example textarea </label>
        
        <textarea className="form-control" id="exampleFormControlTextarea1"  style={{backgroundColor:props.mode==='dark'?'gray':'white' ,Color:props.mode==='dark'?'white':'gray'}} rows="8" 
        value={text} onChange={onChangeHandle}/>

        <button className="btn btn-primary my-3" onClick={handleUpclick}>convert upper case</button>
        <button className="btn btn-primary mx-2" onClick={onclickClean}>clear</button>
         <button className="btn btn-primary" onClick={lowercasehandler}>convert lower case</button>
      </div>
    </div>

    <div className="container my-2" style={{Color:props.mode==='dark'?'white':'gray'}}>

      <h1> Your text Summery </h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} minutes to read</p>
      <h2>preview</h2>
      <p>{text}</p>
    </div>
   </>
  );
};

export default TextForm;
