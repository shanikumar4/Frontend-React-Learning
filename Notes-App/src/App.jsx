import  { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task];
    copyTask.push({
      title,
      details
    })
    setTask(copyTask)
    settitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }


  return (
    <div className='h-screen lg:flex bg-black text-white '>



      <form onSubmit={(e) => void submitHandler(e)}
        className='flex    gap-4  lg:w-1/2 items-start p-10  flex-col' >
        <h1 className='text-4xl font-bold'>Add Notes</h1>
        {/* pahla input for heading */}
        <input
          type="text" placeholder='Enter Task Heading'
          className='px-5 w-full py-2 outline-none border-2 rounded font-medium '
          value={title}
          onChange={(e) => {
            settitle(e.target.value);
          }}
        />

        {/* Detailed vala input */}
        <textarea
          type="text" placeholder='Write Details'
          className='px-5 w-full h-32 py-2 outline-none border-2 rounded font-medium'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />

        <button className='bg-white active:scale-95 text-black w-full px-5 py-2 rounded outline-none font-medium'>Add Note</button>
      </form>

      <div className=' lg:w-1/2 p-10 lg:border-l-2 '>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>

        <div className='flex  flex-wrap justify-start items-start gap-5 h-[90% mt-5 overflow-auto' >
          {task.map(function (elem, idx) {
            return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 rounded-2xl bg-cover  bg-[url("https://cdn.pixabay.com/photo/2013/07/13/11/55/notes-158958_1280.png")] text-black pt-9 px-4 pb-4 '>

              <div>
                <h3 className='leading-tight text-xl font-bold '>{elem.title}</h3>
                <p className='mt-4 leading-tight text-xs font-semibold text-gray-500'>
                  {elem.details}
                </p>
              </div>
              <button onClick={() => {
                deleteNote(idx);
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white py-1 text-xs rounded font-bold'>delete</button>
            </div>;
          })}

        </div>

      </div>

    </div>
  )
}

export default App