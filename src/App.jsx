import { nanoid } from 'nanoid';
import { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";
import { IoMdClose } from "react-icons/io";

function App() {
  const [bookmarks, setBookmarks] = useState([])
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');

  function handleOnChange(_id) {
    setBookmarks((prev) => prev.map((element) => {
      if (element._id === _id) {
        return { ...element, isChecked: !element.isChecked };
      }
      return element;
    }))
  }

  function handleDeleteSingleItem(element_id) {
    setBookmarks((prev) => prev.filter(({ _id }) => _id !== element_id))
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !url) return;

    setBookmarks((prev) => [...prev, {
      _id: nanoid(6),
      title: title,
      link: !url.startsWith('https://') ? `https://${url}` : url,
      isChecked: false
    }])

    setTitle('');
    setUrl('');
  }

  useEffect(() => {
    document.body.classList.add('bg-gray-900')
  })


  return (
    <>
      <div className='border border-white bg-white shadow-2xs hover:scale-105 transition-all ease-in-out duration-300 shadow-white w-[90%] sm:w-1/2 mx-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-3 flex flex-col gap-6 rounded-md min-h-1/2 max-h-100 overflow-y-auto items-center sm:items-start'>
        <h1 className='text-2xl uppercase text-blue-500 font-bold'>Book Marks</h1>
        <div className='w-full flex flex-col gap-3'>
          <form className='border-b border-gray-500 pb-6 items-center sm:justify-start flex flex-col sm:flex-row gap-2' onSubmit={handleSubmit}>
            <div className='w-[80%] sm:1/2 flex flex-col sm:flex-row gap-2'>
              <input type="text" className='border px-1 py-1 outline-none rounded-md w-full placeholder:text-gray-600' placeholder='Enter title here...' value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className='w-[80%] sm:1/2 flex flex-col sm:flex-row gap-2'>
              <input type="text" className='border px-1 py-1 outline-none rounded-md w-full placeholder:text-gray-600' placeholder='Enter url...' value={url} onChange={(e) => setUrl(e.target.value)} />
            </div>
            <button type='submit' className='bg-blue-600 w-[80%] sm:w-fit flex items-center gap-1 justify-end py-1.5 flex-row-reverse px-3 rounded-md uppercase text-white font-bold cursor-pointer active:scale-95 transition-all ease-in-out duration-150' >Add <IoIosAdd className='text-2xl' /> </button>
          </form>
          {
            !bookmarks.length && <p className='text-xl text-center text-gray-600 capitalize'>
              📭 No Bookmarks yet
            </p>
          }
          {
            bookmarks.some((bookmark) => bookmark.isChecked) && <div className='px-3 py-2 my-2 flex justify-between rounded-md bg-gray-300'>
              <button className='font-bold text-green-500 text-sm flex items-center gap-3 cursor-pointer'>
                <IoMdClose className='text-xl' onClick={() => setBookmarks(prev => prev.map((bookmark) => ({ ...bookmark, isChecked: false })))} />
                <span className='uppercase'>Selected ({bookmarks.filter(element => element.isChecked === true).length})</span>
              </button>
              <button onClick={() => setBookmarks(prev => prev.filter((element) => element.isChecked !== true))}>
                <MdDelete className='text-red-600 text-lg cursor-pointer' />
              </button>
            </div>
          }
          <ul className='flex flex-col gap-3'>
            {
              bookmarks.map(({ _id, link, title, isChecked }) => {
                return (<li key={_id} className='flex justify-between hover:border cursor-pointer transition-all ease-in-out duration-200 items-center py-1 rounded-md px-2'>
                  <div className='flex gap-5 items-center hover:text-blue-500 justify-center'>
                    <div>
                      <input type="checkbox" id={_id} onChange={() => handleOnChange(_id)} checked={isChecked} />
                    </div>
                    <div className='mb-1'>
                      <a href={link} target='_Blank'>{title}</a>
                    </div>
                  </div>
                  <button onClick={() => handleDeleteSingleItem(_id)}>
                    <MdDelete className='text-red-600 cursor-pointer' />
                  </button>
                </li>)
              })
            }
          </ul>
        </div>
      </div >
    </>
  )
}

export default App
