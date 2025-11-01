import  useStore  from '@/store/featureStore'

const ModalDelate = () => {

  const isDelate = useStore((state) => state.isDelate)
  const setIsDelate = useStore((state) => state.setIsDelate)

  const setProduct = useStore((state) => state.setProduct)
  const setEdit = useStore((state) => state.setEdit)

  const getProductPrev = useStore.getState().getProduct;

  const idEdit = useStore((state) => state.idEdit)


      const handleDelateProduct = async () => {
        if (!idEdit) return;
        const res = await fetch('/api/delateProduct', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id: Number(idEdit),
            })
        })
        const data = await res.json()
        setProduct(getProductPrev.filter(item => item.id !== data.id))
        setEdit(false)
        setIsDelate(false)
    }
  return (
    <div className='justify-center  items-center fixed flex inset-0 '>
      <div className='  w-96 h-72 opacity-100  rounded-4xl flex justify-center flex-col items-center'>
     
            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 42 42"><path fill="#f25050" d="M18.295 3.895L1.203 34.555C-.219 37.146.385 39.5 4.228 39.5H36.77c3.854 0 4.447-2.354 3.025-4.945L22.35 3.914c-.354-.691-.868-1.424-1.957-1.414c-1.16.021-1.735.703-2.098 1.395zM18.5 13.5h4v14h-4v-14zm0 17h4v4h-4v-4z" className=''/></svg>

            <h1 className='text-2xl font-bold mt-3'>Delate Article</h1>
            <h1 className='opacity-50'>Are you sure tou want to delate this article?</h1>
            <h1 className='opacity-50 -mt-1'>This action cannot be undone</h1>

            <div className='flex gap-4 mt-6'>
                <button onClick={() => setIsDelate(false)} className='group h-10 w-26 hover:opacity-100 rounded-md opacity-80 flex justify-center items-center bg-slate-200'>
                    <h1 className=' opacity-50 group-hover:opacity-100'>Cancel</h1>
                </button>
                <button onClick={handleDelateProduct} className='group h-10 w-26 hover:opacity-90 rounded-md opacity-80 flex justify-center items-center bg-red-600'>
                    <h1 className='text-white opacity-50 group-hover:opacity-100'>Delate</h1>
                </button>

            </div>
   
      </div>
    </div>
  )
}

export default ModalDelate
