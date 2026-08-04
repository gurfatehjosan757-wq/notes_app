import React, { useState } from 'react'

const App = () => {
  
const [Title, setTitle] = useState("");
const [Details, setDetails] = useState("");

const [Task, setTask] = useState([]);

  const submitHandler=(e)=>{
    e.preventDefault()
    
    const copyTask=[...Task]
    copyTask.push({Title,Details})
    
    setTask(copyTask)
    
    
    

    setTitle("")
    setDetails("")

  }
  
  const delete_handler=(idx)=>{
    const copyTask=[...Task]
    copyTask.splice(idx,1)

    setTask(copyTask)

  }
  
  
  
  
  return (
   <div className="h-screen w-full bg-black text-white">
  <form
    onSubmit={(e)=>{
      submitHandler(e)
    }}
    className="flex flex-col  lg:flex-row h-full gap-4 px-10 py-0"
  >
    
   
    <div className="w-full lg:w-1/2 items-start flex flex-col p-10 gap-4">
    <h1 className='text-2xl font-bold'>Add Notes</h1>
     
     {/* First Input */}
      <input
        type="text"
        placeholder="Enter Task Heading"
        className="px-5 py-2 border-2 rounded-2xl"
        value={Title}

        onChange={(e)=>{
          setTitle(e.target.value)
          
        }}
      />
      

       {/* second  Input */}
      <textarea
        placeholder="Enter Details"
        className="px-5 py-2 h-20 border-2 rounded-2xl"
        value={Details}

        onChange={(e)=>{
          setDetails(e.target.value)
          
        }}
      />

      <button type='submit' className="bg-white active:scale-95 text-black font-bold px-5 py-2 rounded-2xl">
        ADD NOTE
      </button>
    </div>

   
    <div className="w-full lg:w-1/2 lg:border-l-2 border-t-2 p-10 ">
    <h1 className='text-2xl font-bold'>Recent Notes</h1>
    <div className='flex flex-wrap gap-5 mt-5 h-full overflow-auto'>
      {Task.map(function(elem,idx){
        return <div key={idx} className=" flex justify-between flex-col relative w-40 h-40 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/010/793/873/original/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] text-black p-4 rounded-2xl">
          <div>

            <h3 className='text-xl font-bold'>{elem.Title}</h3>
          <p className='font-medium text-gray-700 mt-5 leading-tight'>{elem.Details}</p>


          </div>
          <button onClick={()=>{delete_handler(idx)}} type="button" className='w-full bg-red-500 rounded-l text-white font-medium  '>Delete</button>
        </div>
      })}
        
      
     
    </div>
    </div>
  </form>
</div>

  )
}

export default App
