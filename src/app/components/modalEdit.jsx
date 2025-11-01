'use client'
import { use, useState } from "react"
import { IoMdArrowDropdown } from "react-icons/io";
import useStore from '@/store/featureStore'
import { useEffect } from "react";


const ModalEdit = () => {
    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [brand, setBrand] = useState('Select a brand')
    const [dropdown, setDropdown] = useState(false)
    const [getBrand, setGetBrand] = useState([])

    // const [getProduct, setProduct] = useState([])
    const getProduct = useStore((state) => state.getProduct)
    const setProduct = useStore((state) => state.setProduct)

    const edit = useStore((state) => state.edit)
    const setEdit = useStore((state) => state.setEdit)

    const idEdit = useStore((state) => state.idEdit)
    const setIdEdit = useStore((state) => state.setIdEdit)

    const getProductPrev = useStore.getState().getProduct;


    useEffect(() => {
        
        const handleEdit = async () => {
            if (!idEdit) return;
          const res = await fetch('/api/getProductEdit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              id: Number(idEdit)
            })
  
          })
          const data = await res.json()

          setBrand(data.brand)
          setName(data.name)
          setPrice(data.price)
          
        }
        handleEdit()

    }, [idEdit])



    const handleEditProduct = async () => {
         if (!idEdit) return;
        const res = await fetch('/api/editProduct', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: Number(idEdit),
                name: name,
                price: price,
                brand: brand
            })
        })
        const data = await res.json()

        setProduct(
            getProductPrev.map(item =>
                item.id === data.id ? data : item
            )
            );
     

        setEdit(false)
        setBrand('Select a brand')
        setName('')
        setPrice('')
    }



    useEffect(() => {
        const getBrand = async () => {
            const res = await fetch('/api/getBrand')
            const data = await res.json()
            setGetBrand(data)
            }
        getBrand()
    }, [])

    // const handlePostProduct = async () => {
    //     const res = await fetch('/api/postProduct', {
    //         method: 'POST',
    //         headers: {
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify({
    //             name: name,
    //             price: price,
    //             brand: brand
    //         })
    //     })
    //     const data = await res.json()
    //     console.log(data)
    //     setProduct([...getProductPrev, data])
    //     setAddNew(false)
    //     setBrand('Select a brand')
    //     setName('')
    //     setPrice('')
    // }

   

  return (
    <div className='flex h-screen justify-center items-center'>
        <div className='h-96 w-[500px] bg-white rounded-xl border-2'>
            <div className='m-4 font-semibold'>Edit Product</div>
            <div className='m-2 ms-6 text-sm font-semibold'>Product Name</div>
            <input 
            type="text"
            value={name} 
            onChange={(e) => setName(e.target.value)}
            className="border rounded-md h-12 opacity-50 p-4 outline-none  w-[450px] ms-6"
            />
            
            <div className='m-2 ms-6 text-sm font-semibold'>Price</div>
            <input 
            type="text"
            value={price} 
            onChange={(e) => setPrice(e.target.value)}
            className="border rounded-md h-12 opacity-50 p-4 outline-none  w-[450px] ms-6"
            />
            
            {/* bagian dorpdown */}
            <div className='m-2 ms-6 text-sm font-semibold'>Brand</div>
            <div className="relative w-[450px] ms-6 h-12 border rounded-md flex flex-col gap-2  justify-between items-center ">
                <div onClick={() => setDropdown(!dropdown)} className={`  `}>
                    <h1 className="opacity-50  mt-2 -ms-2">{brand}</h1>
                    <h1 onClick={() => setDropdown(!dropdown)} className={` ms-96 ${dropdown ? '': '-rotate-90'} font-bold -mt-4  `}><IoMdArrowDropdown /></h1>
                </div>
                <ul className={`${dropdown ? 'block' : 'hidden'} absolute top-12 right-0 overflow-scroll w-52 bg-white border  rounded-md z-10`}>
                    {getBrand.map(item => (
                        <li 
                        key={item.id}
                        className="p-1 hover:bg-slate-200 rounded-md cursor-pointer"
                        onClick={() => (setBrand(item.name), setDropdown(false))}
                        >
                            {item.name}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex gap-2 justify-end m-5">
                <button onClick={() => setEdit(false)} className="flex justify-center hover:bg-slate-400 items-center w-20 h-10 rounded-md bg-slate-300">
                    <h1 className="font-semibold  opacity-80">CLOSE</h1>
                </button>
                <button onClick={handleEditProduct} className="flex justify-center hover:bg-blue-600 items-center w-20 h-10 rounded-md  bg-blue-500">
                    <h1 className="font-semibold opacity-80 text-white">SAVE</h1>
                </button>
            </div>
            

        </div>
      
    </div>
  )
}

export default ModalEdit



// buat solusi supaya setiap selesai edit tidak mengambil seluruh data lagi