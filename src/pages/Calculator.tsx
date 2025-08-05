import React, { useRef, useState } from 'react'
import type { ICalculator } from '../interfaces/ICalculator'
import { evaluate } from 'mathjs'

export default function Calculator() {

const buttons: ICalculator[] = [
    {
    type: "clear",
    content: "CE",
    bgColor: "bg-yellow-100"
    },
     {
    type: "delete",
    content: "back",
    bgColor: "bg-yellow-100"
    },
     {
    type: "operator",
    content: "/",
    bgColor: "bg-purple-400"
    },
     {
    type: "operator",
    content: "*",
bgColor: "bg-purple-400"
    },
     {
    type: "number",
    content: "7"
    },
     {
    type: "number",
    content: "8"
    },
     {
    type: "number",
    content: "9"
    },
     {
    type: "operator",
    content: "-",
    bgColor: "bg-purple-400"
    },
     {
    type: "number",
    content: "4"
    
    },
     {
    type: "number",
    content: "5"
    },
     {
    type: "number",
    content: "6"
    },
     {
    type: "operator",
    content: "+",
    bgColor: "bg-purple-400"
    },
     {
    type: "number",
    content: "1"
    },
     {
    type: "number",
    content: "2"
    },
     {
    type: "number",
    content: "3"
    },
     {
    type: "result",
    content: "=",
    position: 'row-start-4 row-end-6 col-start-4 flex items-center',
    bgColor: "bg-purple-400"
    },
     {
    type: "number",
    content: "0",
    position: 'row-start-5 col-end-3 col-start-1 flex justify-center'
    },
     {
    type: "number",
    content: "."
    }
]

//Calc Funktion

//use States
const [calculation, setCalculation] = useState<string>("")
const [result, setResult] = useState<string>("")
const [isResultDisplayed, setIsResultDisplayed] = useState<boolean>(false)



//Klick-Funktion für alle Buttons
const handleClick = (buttonValue: string, buttonType: string) => {
//hier werden alle Tasten außer "delete" und "result" in den String, der die Rechnung zeigt, aufgenommen
if (buttonType !== "delete" ) {
    setCalculation(prev => prev + buttonValue)
}

//nächster Schritt: String als Rechnung ausführen lassen
//Ergebnis in State speicehrn und im Ergebnisfeld ausspucken
//mit Mathe Library
if (buttonType === "result") {
    setResult(evaluate(calculation))
    setIsResultDisplayed(true)
}

if (buttonType === "delete") {
    setCalculation(prev => prev.slice(0, -1))
}

if (buttonType === "clear") {
    setCalculation("")
    setResult("")
}

// //dann noch mit altem ergebnis weiterrechnen!!!!
// if (isResultDisplayed) {
//     if (buttonType === "number") {
//         setCalculation(buttonValue)

//     }
// }
}

console.log(calculation)

  return (
    <section className='h-[calc(100vh-80px)] w-calc[100vw-10px] flex justify-center items-center'>
    <article className='calc w-5/6 h-4/5 bg-gray-100 p-2 rounded-2xl'>
        <div className='calc__result h-1/3 pb-10 flex flex-col'>
        <p className='flex justify-end items-end pt-5'>{calculation}</p>
            <p className='calc__result__written flex justify-end items-end  h-full text-3xl'>{result}</p>
        </div>
        <div className='calc__numbers grid grid-cols-4 grid-rows-5 gap-2 h-2/3'>
            {buttons.map((button, index)=> (
                <div  onClick={()=>handleClick(button.content, button.type)} key={index} className={`${button.position} ${button.bgColor} rounded-full bg-purple-300 flex justify-center items-center`}>{button.content}</div>
            ))}

        </div>
    </article>
    </section>
  )
}
