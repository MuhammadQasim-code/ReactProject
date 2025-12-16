import { useEffect, useState } from 'react'
import '../App.css'
import { Get } from '../config/api'
import { BABox } from 'basuite'
import Posts from '../components/posts'

export default function About() {
    const [listData, setListData] = useState<any[]>([])

    const getData = () => {
        Get("https://dummyjson.com/posts")
            .then((res) => {
                console.log(res.data)
                setListData([...res.data.posts])
            })
            .catch((err) => {
                console.log(err)
            })
    }
useEffect(()=>{
    getData()
},[])

return <>
 <h2 className='font-bold text-center text-2xl m-3'>POSTS</h2>
    <BABox className='flex flex-wrap gap-5 justify-center'>
       
      {listData.map((post,i) => <Posts key={i} posts = {post} />)}
    </BABox>
    </>
}