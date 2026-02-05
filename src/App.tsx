import React from 'react';
import logo from './logo.svg';
import './App.css';
import {ChangeEvent, useEffect, useState} from 'react';
import {Button} from './Button'
const MAX_COUNTER_VALUE = 5
const MIN_COUNTER_VALUE = 0

type CounterType = {
   valueCounter:number,
   setValueCounter: (value:number)=>void,
   setMaxValue: (value:number)=>void,
   maxValue:number
   setMinValue: (value:number)=>void,
   minValue:number,
   disabled: boolean,
   setDisabled: (value:boolean)=>void,
   on:boolean,   
   setOn:(value:boolean)=>void,
   
   
}


const Counter = (props: CounterType) => {

  const  [str, setStr] = useState<string | null>(null)
  const divClassName = (props.valueCounter === props.maxValue) || (str=== "Incorrect value!") ? 'predStyle' : 'pStyle'

/*   const[localMaxValue, setLocalMaxValue] = useState(props.maxValue || MAX_COUNTER_VALUE)
  const[localMinValue, setLocalMinValue] = useState(props.minValue || MIN_COUNTER_VALUE) */

  const incHandler = () => {
    
        if (props.valueCounter < props.maxValue) {
            props.setValueCounter(props.valueCounter + 1)
        }
        
  
    }                                               
    const resetHandler = () => {       
       props.setValueCounter(props.minValue);
    }
  const setHandler = ()=> {

        props.setOn(true)               
        props.setMaxValue(props.maxValue);
        props.setMinValue(props.minValue);
        props.setValueCounter(props.minValue);        
        localStorage.setItem('maxvalue', JSON.stringify(props.maxValue)); 
        localStorage.setItem('minvalue', JSON.stringify(props.minValue));
/* 
        props.setMaxValue(localMaxValue);
        props.setMinValue(localMinValue);
        props.setValueCounter(localMinValue);        
        localStorage.setItem('maxvalue', JSON.stringify(localMaxValue)); 
        localStorage.setItem('minvalue', JSON.stringify(localMinValue)); */
      
  }  

  return(

  <div className='App'>    
    <div className='box'>
      <div className='divStyle'>
        <div className={divClassName}>  {(str ? str : props.valueCounter)} </div>          
      </div>
        <div className='box1'>
          <Button title={"inc"}  onClick={incHandler} disabled={props.maxValue < 0  || props.valueCounter === props.maxValue || props.minValue < 0 ||props.maxValue<=props.minValue} />
          <Button title={"reset"}  onClick={resetHandler}disabled={props.maxValue < 0|| props.minValue <  0 || props.maxValue===props.minValue || props.maxValue<=props.minValue}/> 
          <Button title={"set"}  onClick={setHandler} disabled={props.disabled}/> 
        </div>
    </div>
    </div>
  )
}

const SettingsBlock = (props: CounterType) => {
      

      useEffect(()=>{

        let maxValueAsString = localStorage.getItem('maxvalue')
        
        if (maxValueAsString) {
          let newMaxValue=JSON.parse(maxValueAsString)
         props.setMaxValue(newMaxValue)
        } 
        let minValueAsString = localStorage.getItem('minvalue')
        
        if (minValueAsString) {
          let newMinValue=JSON.parse(minValueAsString)
         props.setMinValue(newMinValue)
        } 


  }, [])
    
    function maxChange(e:ChangeEvent<HTMLInputElement>){
      props.setMaxValue(+e.currentTarget.value)
      if(+e.currentTarget.value>=0 && +e.currentTarget.value > props.minValue)
        {
       
           props.setDisabled(false) 
        }
      else
        {
         
          props.setDisabled(true)
          
        } 
  }

      function minChange(e:ChangeEvent<HTMLInputElement>){
      props.setMinValue(+e.currentTarget.value)
      if(+e.currentTarget.value>=0 && +e.currentTarget.value < props.maxValue )
        {
          
           props.setDisabled(false) 
          
        }
      else
        {
         
          props.setDisabled(true)
        }   
      
  }
  const inputMaxClassName = (props.maxValue < 0) || (props.maxValue<=props.minValue) ? 'err_input_style' : 'input_style1'
  const inputMinClassName = (props.minValue < 0) || (props.maxValue<=props.minValue) ? 'err_input_style' : 'input_style2'
  const setHandler = ()=> {

        props.setOn(false)               
        props.setMaxValue(props.maxValue);
        props.setMinValue(props.minValue);
        props.setValueCounter(props.minValue);        
        localStorage.setItem('maxvalue', JSON.stringify(props.maxValue)); 
        localStorage.setItem('minvalue', JSON.stringify(props.minValue));
/* 
        props.setMaxValue(localMaxValue);
        props.setMinValue(localMinValue);
        props.setValueCounter(localMinValue);        
        localStorage.setItem('maxvalue', JSON.stringify(localMaxValue)); 
        localStorage.setItem('minvalue', JSON.stringify(localMinValue)); */
      
  } 
 
  return(
    <div>
      <div className='box'>
      <div className='divStyle' > 
      <div className='first_div'>
        <h3 className="title">max value</h3>
        <input className={inputMaxClassName} name="input-text1" type="number" value={props.maxValue} onChange={maxChange}/> 
      </div>
        <div className='second_div'>
        <h3 className="title">start value</h3>
        <input  className={inputMinClassName} name="input-text2" type="number"  value={props.minValue} onChange={minChange}/>   

      </div>       
      </div>
      <div className='box1'>             
        {/* <Button title={"set"}  onClick={()=>{props.setOn(false)}} disabled={props.disabled}/>   */}
        <Button title={"set"}  onClick={setHandler} disabled={props.disabled}/>
      </div>   
    </div>

    </div>
  )
}

function App() {
  // const[maxValue, setMaxValue] = useState(+(localstorega.getItem('maxvalue') ?? MAX_COUNTER_VALUE))
  
  const[maxValue, setMaxValue] = useState(MAX_COUNTER_VALUE)
  const[minValue, setMinValue] = useState(MIN_COUNTER_VALUE)
  const[valueCounter, setValueCounter] = useState(MIN_COUNTER_VALUE)
  const[disabled, setDisabled] = useState (false) 
  let [on, setOn] = useState(false)


  // 1. useSTate: local min max value
  // 2. click on set => save to local storage and update global min and max value
  // 3. grab from the counter global min value

  
  return (
    <div className="App">
      {on?      
      <SettingsBlock          
        on={on} 
        setOn={setOn} 
        setMaxValue={setMaxValue}
        maxValue={maxValue}
        setMinValue={setMinValue}
        minValue={minValue}
        setDisabled={setDisabled}
        valueCounter={valueCounter}
        setValueCounter={setValueCounter}
/*         setLocalMaxValue={setLocalMaxValue}
          localMaxValue={localMaxValue}
          setLocalMinValue={setLocalMinValue}
          localMinValue={localMinValue}
          setDisabled={props.setDisabled}
          valueCounter={props.valueCounter}
          setValueCounter={props.setValueCounter} */
        disabled={disabled}   

      
        />
       : <Counter 
       
        on={on} 
        setOn={setOn} 
        valueCounter={valueCounter}
        setValueCounter={setValueCounter} 
        maxValue={maxValue} 
        setMaxValue={setMaxValue} 
        minValue={minValue} 
        setMinValue={setMinValue} 
        disabled={disabled} 
        setDisabled={setDisabled}
      /> } 



    </div>
  );
}

export default App;
