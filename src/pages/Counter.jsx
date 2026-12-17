import {useState} from 'react'
import Model from '../components/Model'

const Counter = () => {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    setCount(count - 1)
  }

const [isOpen, setIsOpen] = useState(false)

const openModel = () => {
  setIsOpen(!isOpen)
}

  return (
    <>
    <div className="mt-6 flex justify-center">
                <div className="space-y-5 p-8 w-100 flex flex-col justify-center items-center shadow-2xl">
                    <h1>Count {count}</h1>
                    <button
                        onClick={increment}
                        className="bg-green-400 px-4 py-2 cursor-pointer"
                    >
                        Increment
                    </button>
                    <button
                        onClick={decrement}
                        className="bg-red-400 px-4 py-2 cursor-pointer"
                    >
                        Decrement
                    </button>
                </div>
            </div> 

            <div>
                <button onClick={openModel} className="bg-blue-400 px-4 py-2 cursor-pointer mt-4">
                    {isOpen ? 'Hide' : 'Show'}
                </button>
            </div>
            {isOpen && <Model />}
    </>
  )
}

export default Counter