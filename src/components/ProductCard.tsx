import { BAPera, BABox } from "basuite";
import { useNavigate } from "react-router";
export default function ProductCard(props: any) {
    const { product } = props

    const navigate = useNavigate()

    return <>
        
        <BABox  onClick={()=>{
            navigate(`/product/${product.id}`)
        }} className="hover:border-2 hover:border-slate-600 w-[350px] shadow rounded-2xl">
            
            <img src={product.image} width={'100%'} alt="" />
            <BABox>
                <BAPera className="text-xl line-clamp-1">{product.title}</BAPera>
                <BAPera className=" line-clamp-1">{product.description}</BAPera>
                <BAPera className="text-2xl line-clamp-1 text-amber-600">{product.price}</BAPera>

            </BABox>
        </BABox>
    </>
}

