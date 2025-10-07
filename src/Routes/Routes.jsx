import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import MainLayout from "../Layouts/MainLayout";
import Error from "../Pages/Error";
import WishList from "../Pages/WishList";
import ProductDetails from "../Pages/ProductDetails";
const router = createBrowserRouter([
    {
  path:'/',
  element:<MainLayout/>,
  errorElement:<Error/>,
  hydrateFallbackElement:<p>Loading....</p>,
  children:[
{
  path:'/',
  element:<Home/>,

},
{
  path:'/products',
  element:<Products/>,

},
{
  path:'/wishlist',
  element:<WishList/>
},
{
  path:'/product/:id',
  element:<ProductDetails/>
},
// {
//     path:'*',
//     element:<Error/>
// }
  ]
},
])

export default router