import React, { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const WishList = () => {
    const [wishList,setWishList] = useState([])
    const [sortOrder,setSortOrder] = useState('none')

    useEffect(()=>{
        const savedList = JSON.parse(localStorage.getItem('wishlist'))
        if(savedList) setWishList(savedList)
         },[])



    const sortedItem =(
        () => {
        if(sortOrder === 'price-asc'){
            return [...WishList].sort((a,b) => a.price - b.price)
        } 
         if(sortOrder === 'price-desc'){
            return [...WishList].sort((a,b) =>  b.price - a.price)
        }
        else{
            return wishList 
        }
    }
    )()


    const handleRemove =(id)=>{
  const existList = JSON.parse(localStorage.getItem('wishlist'))
        let updateList = existList.filter(p=> p.id !== id)
        //for ui instant update
        setWishList(updateList)
localStorage.setItem('wishlist',JSON.stringify(updateList))
    }


    const totalByCategory = {}
    wishList.forEach(product=> {
        const category = product.category

        totalByCategory[category] = (totalByCategory[category] || 0) + product.price
    })
    return (
        <div className='space-y-6'>
            <div className='flex justify-between py-5 items-center'>
             <h1 className='text-3xl font-semibold'>WishList {' '} <span className='text-gray-400 text-sm'>Products found:({wishList.length})</span></h1>
          <label className='form-control w-full max-w-xs'>
             <select className='select select-bordered' value={sortOrder} onChange={e=> setSortOrder(e.target.value)}>
            <option value="none">Sort by price</option>
            <option value="price-asc">Low-&gt;High</option>
            <option value="price-desc">High-&gt;Low</option>
           </select>
          </label>
            </div>
            <div className='space-y-3'>
                { sortedItem.map(p=> (
                    <div className="card card-side bg-base-100 shadow border">
                    <figure>
                        <img className='w-40 h-28 object-cover'
                        src={p.image} />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">{p.name}</h2>
                        <p className='text-base-content/70'>{p.category}</p>
                        </div>
                        <div className="pr-4 flex items-center gap-3">
                            <div className='font-semibold'>${p.price}</div>
                        <button className="btn btn-outline" onClick={()=> handleRemove(p.id)}>Remove</button>
                        </div>
                    </div> 
                ))}
            </div>

            //chart
            <div className='space-y-3'>
<h3 className='text-xl font-semibold'> WishList</h3>
<div className='bg-base-100 border rounded-xl p-4 h-80 '>
     <ResponsiveContainer width="100%" height="100%">
      <BarChart
      
        data={wishList}
      
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="category" />
        <YAxis />
        <Tooltip />
        <Legend />
      
        <Bar dataKey="price" fill="#82ca9d"  />
      </BarChart>
    </ResponsiveContainer>
</div>
            </div>
        </div>
    );
};

export default WishList;