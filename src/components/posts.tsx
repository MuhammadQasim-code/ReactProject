import { BABox, BAPera } from "basuite";


export default function Posts(props: any) {
    const { posts } = props


    return <>
       <BABox className=" w-[350px]  p-4 border rounded-lg shadow-sm mb-4">
      <h2 className="font-bold text-xl mb-2">User ID: {posts.userId}</h2>

      <BABox className="flex  flex-col gap-2">
        <BAPera className="text-cyan-950">{posts.body}</BAPera>
        <BAPera className="text-gray-600">Likes : {posts.reactions.likes} || Dislikes: {posts.reactions.dislikes} </BAPera>
        <BAPera className="text-gray-600">Views: {posts.views}</BAPera>
      </BABox>
    </BABox>


    </>
}