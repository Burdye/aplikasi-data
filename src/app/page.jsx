"use client"
import React, { useEffect } from 'react'
import Modal from './components/modalNew'
import ModalEdit from './components/modalEdit'
import { useState } from 'react'
import useStore from '@/store/featureStore'
import ModalDelate from './components/modalDelate'

const Page = () => {
  // const [addNew, setAddNew] = useState(false)
  const idEdit = useStore((state) => state.idEdit)
  const setIdEdit = useStore((state) => state.setIdEdit)
  
  const edit = useStore((state) => state.edit)
  const setEdit = useStore((state) => state.setEdit)

  const addNew = useStore((state) => state.addNew)
  const setAddNew = useStore((state) => state.setAddNew)

  const getProduct = useStore((state) => state.getProduct)
  const setProduct = useStore((state) => state.setProduct)

  const isDelate = useStore((state) => state.isDelate)
  const setIsDelate = useStore((state) => state.setIsDelate)

  



  useEffect(() => {
    const getBrand = async () => {
      const res = await fetch('/api/getProduct')
      const data = await res.json()
       setProduct(Array.isArray(data) ? data : [data])
      }
    getBrand()
  }, [setProduct])




  return (
    <div >

        <div className={`${addNew ? 'fixed' : 'hidden'} inset-0 flex justify-center items-center z-50`}>
           <Modal />
        </div>
        <div className={`${edit ? 'fixed' : 'hidden'} inset-0 flex justify-center items-center z-50`}>
           <ModalEdit />
        </div>
        <div className={`${isDelate ? 'fixed' : 'hidden'} z-50  inset-0`}>
          <ModalDelate />
        </div>


      <div className={`h-screen p-8 ${addNew ? 'blur-xs' : ''} ${edit ? 'blur-xs' : ''} ${isDelate ? 'blur-xs' : ''} z-10 `}>
          <div className='w-full h-full'>
            {/* bagian  add items */}
            <button  onClick={() => setAddNew(!addNew)} className='flex  justify-center h-12 w-28 rounded-md bg-slate-200 items-center'>
              <h1 className='font-bold'>ADD NEWS</h1>
            </button>

            {/* bagian utama */}
            <div className='w-full h-full flex flex-col  '>
              {/* bagian judul */}
             <div className='flex  font-bold xwx m-4'>
                  <div className='w-12'>#</div>
                  <div className='flex-1 text-center'>Product Name</div>
                  <div className='w-62 text-center'>Price</div>
                  <div className='w-62 text-center'>Brand</div>
                  <div className='w-72 text-center'>Actions</div>
                </div>

               <hr className='opacity-20 -mt-2' />
                {/* bagian content */}
                  {getProduct.map((item, index) => (
                    <div key={index}>
                      <hr className='opacity-10' />
                    <div key={index} className='flex  font-bold m-4'>
                            
                        
                      <div className='w-12 opacity-50'>{index + 1}</div>
                      <div className='flex-1 text-center -mt-1 opacity-50 '>{item.name}</div>
                      <div className='w-62 text-center -mt-1 opacity-50'>{item.price}</div>
                      <div className='w-62 text-center -mt-1 opacity-50'>{item.brand}</div>
                      <div className='w-72 flex gap-2 -mt-1 justify-center'>
                         
                        <button onClick={() => (setEdit(true), setIdEdit(item.id))} className='w-18 h-8 bg-green-400  hover:bg-green-600 rounded-md'>
                            <h1 className='text-black opacity-100'>Edit</h1>
                        </button>
                        <button onClick={() => (setIsDelate(true), setIdEdit(item.id))} className='w-18 h-8 bg-red-400 hover:bg-red-600  rounded-md'>
                            <h1 className='text-black opacity-100'>Delete</h1>
                        </button>
                      </div>
         
                    </div>
                    </div>
                   ))
                  }

              
               {/* sampai sini */}

            </div>

            

            
          </div>

  

      </div>
    </div>
  )
}

export default Page
