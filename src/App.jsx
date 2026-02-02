import { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";

function App() {
  const [bookmarks, setBookmarks] = useState([
    {
      _id: 1,
      title: "Youtube",
      link: "https://youtube.com",
      isCompleted: false
    },
    {
      _id: 2,
      title: "Google",
      link: "https://google.com",
      isCompleted: false
    },
  ])

  function handleOnChange(_id) {
    setBookmarks((prev) => prev.filter((element) => element._id === _id ? { ...element, isCompleted: true } : element))
  }

  useEffect(() => {
    console.log(bookmarks);
  })

  return (
    <>
      <div className='border border-black w-[90%] sm:w-1/2 mx-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-3 flex flex-col gap-6 rounded-md min-h-1/2'>
        <h1 className='text-2xl uppercase text-blue-500 font-bold'>Book Marks</h1>
        <div className='w-full'>
          <div>
            <div className='px-3 py-2 my-2 flex justify-end rounded-md bg-gray-300'>
              <button onClick={() => setBookmarks(prev => prev.filter((element) => element.isCompleted !== true))}>
                <MdDelete className='text-red-600 text-lg cursor-pointer' />
              </button>
            </div>
          </div>
          <ul className='flex flex-col gap-3'>
            {
              bookmarks.map(({ _id, link, title, isCompleted }) => {
                return (<li key={_id} className='flex gap-5 items-center hover:text-blue-500'>
                  <div>
                    <input type="checkbox" id={_id} onChange={() => setBookmarks((prev) => prev.filter((element) => element._id === _id ? { ...element, isCompleted: true } : element))} />
                  </div>
                  <div className='mb-1'>
                    <a href={link} target='_Blank'>{title}</a>
                  </div>
                </li>)
              })
            }
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
