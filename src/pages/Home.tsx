import { useEffect, useState } from 'react'
import '../App.css'
import { Get } from '../config/api'
import { BABox } from 'basuite'
import ProductCard from '../components/ProductCard'

function Home() {
  const [ListData,setListData] = useState<any[]>([])

  const getData = ()=>{
    Get('products')
            .then((res) => {
                console.log(res.data)
                setListData([...res.data])
            })
            .catch((err) => {
                console.log(err)
            })

    }

 useEffect(() => {
        getData()
    }, [])

  return (
    <>

    <BABox  className='flex flex-wrap gap-4 '>
      {ListData.map((product,i) => <ProductCard key={i} product={product}
        />)}
    </BABox>
   
 </>
  )

}
export default Home

