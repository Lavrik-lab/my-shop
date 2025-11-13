import { useEffect, useState } from "react"
import { Row,Col} from "react-bootstrap"
import ProductCard from "../components/ProducctCard"
import type {Document} from "..//components/ProducctCard"
import {useCart} from"..//context/CartContext"
import withLoading from"../components/withLoading"

function ProductGrid ({products}:{products:Document[]}){
    const {addItem} = useCart()
    return(
    <Row xs={1} md={2} lg={3} className= "g-4">
        {products.map(p =>(
            <Col key={p.id}>
            <ProductCard product={p} onAddToCart={addItem}/>

            </Col>
        )
        )}
    </Row>
    )
}


const ProductGridWithLoading = withLoading(ProductGrid)

export default function Document (){
   
       const [products, setProducts]= useState<Document[]>([])
       const [loading, setloading] = useState (true)
        useEffect(() => {
            let cancelled = false
            async function load(){
                try{
                    const url ='https://690e1de1bd0fefc30a0384e9.mockapi.io/document'
                    const res = await fetch (url)
                    const data :Document[]= await res.json()
                    if(!cancelled) setProducts (data)

                }
                finally{
                    if (!cancelled) setloading(false)
                }
            }
            load()
            return()=>{
                cancelled =true
            }
        },[])

          return(
            <div className ='container py-4'>
                <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Document</h2>
                </div>
                <ProductGridWithLoading loading={loading} products={products}/>
            </div>

    )
}