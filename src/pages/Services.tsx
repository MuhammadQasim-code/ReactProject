import { useEffect, useState } from 'react'
import '../App.css'
import { Get } from '../config/api'
import { BABox } from 'basuite'
import Recipe from '../components/Recipe'

export default function Services(){
    const [listData , setListData] = useState<any[]>([])

    const getData = ()=>{
        Get("https://dummyjson.com/recipes")
        .then((res)=>{
            console.log(res.data)
            setListData([...res.data.recipes])

        }).catch((err)=>{
            console.log(err)
        })
    }

    useEffect(()=>{
        getData()
    },[])

    return<>
    
    <BABox className="flex flex-wrap justify-start gap-4 p-4">
  {listData.map((recipe, i) => (
    <Recipe key={i} recipe={recipe} />
  ))}
</BABox>

    </>
}