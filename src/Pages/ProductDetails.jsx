import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../hooks/useProducts';

const ProductDetails = () => {
    const {id} = useParams()
    const {products,loading} = useProducts()
    const product = products.find(p=> (p.id) === Number(id))
    const {name,image,category,price, description} = product || {}
    if(loading) return <p>Loading...</p>

    const handleAddToWishList =()=>{
        const existList = JSON.parse(localStorage.getItem('wishlist'))
        let updateList = []
        if(existList){
            const isDuplicate = existList.some(p=> p.id === product.id)
            product.quantity = product.quantity + 1
            if (isDuplicate) return alert("Its already exist")
            updateList =[...existList,product]
        }else{
            updateList.push(product)
        }
localStorage.setItem('wishlist',JSON.stringify(product))
    }
    return (
           <div className="card bg-base-100 w-96 border shadow-sm ">
  <figure className='h-48 overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p>{description}</p>
   <p>Category: {category}</p>
    <p>${price}</p>
    <div className="card-actions justify-end">
      <button onClick={()=> handleAddToWishList()} to={`/product/${id}`} className="btn btn-outline">Add to WishList </button>
    </div>
  </div>
</div>
    );
};

export default ProductDetails;