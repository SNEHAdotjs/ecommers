import Banner from "./banner"
import Products from "../components/product"
    function Home({product}){
        return(
    <>

        <Banner/>
        <Products  product={product}/>

    </>

        )
    }
    export default Home