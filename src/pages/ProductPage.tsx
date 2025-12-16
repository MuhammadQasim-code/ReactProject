import { useParams } from "react-router"

export default function ProductPage(){

    const params = useParams()

    return<>
        <h1>Product Page</h1>
        <h2>{params.id}</h2>
    </>
}