import { useState, useRef, useEffect } from 'react';
import Die from './Die';
import { nanoid } from "nanoid";
import "./App.css";
export default function App() {
  const [deci, setDeci] = useState(()=>generateAllNewDice()); 
  const buttonRef = useRef(null);
  //This variable condition checks if all die is held and if all values have the same value
  const gameWon = deci.every(die=>die.isHeld) && deci.every(die=>die.value === deci[0].value);
  useEffect(()=>{
      buttonRef.current.focus();
  },[gameWon])
  const diceElements = deci.map(dieObj=> <Die 
    key={dieObj.id} 
    value={dieObj.value} 
    isHeld={dieObj.isHeld} 
    hold={()=>hold(dieObj.id)}
    />);
  // function generateAllNewDice() {
  //     return new Array(10)
  //           .fill(0)
  //           .map(()=>({
  //             value: Math.ceil(Math.random() * 6),
  //             isHeld: false,
  //             id: nanoid()
  //           }))
  // }
  function generateAllNewDice(){
    const dice = [];
    for(let i = 0; i < 10; i++){
      dice.push({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      })
    }
    return dice;
  }
  //Return all unChecked dies and don't change checked ones.
  function rollDice(){
    //If Game not Won yet
      if(!gameWon){
          setDeci((oldDeci) =>
            oldDeci.map((die) =>
              die.isHeld
                ? die
                : { ...die, value: Math.ceil(Math.random() * 6) },
            ),
          );
      }else{
        //Reset The game codes
        setDeci(generateAllNewDice());
      }
  } 
  // this is for accessing each die and check it if is held or not.
  function hold(id){
      setDeci(oldDeci=>oldDeci.map(die=>
        die.id == id?
          {
            ...die,
            isHeld: !die.isHeld
          }:
          die
        )
      ) 
  }
  return (
    <main>
      <div aria-live='polite'>
          {gameWon && <p>congratulations! you won. press "New game" to start again</p>}
      </div>
      <h1 className='title'>Tenzies Game</h1>
      <p className='instructions'>Roll Untill all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <div className="die-container">
         {diceElements}
      </div>
      <button ref={buttonRef} onClick={rollDice} className='roll-btn'>{gameWon ? "New Game" : "Roll"}</button>
    </main>
  );
}
