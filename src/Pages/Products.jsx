import React from 'react';
import useProducts from '../hooks/useProducts';

const Products = () => {
    const {products} = useProducts('products')
    const[search,setSearch] = useProducts('')
    const term = search.trim().toLocaleLowerCase()
    const searchProducts = term 
    ? products.filter(product =>
        product.name.toLocaleLowerCase().includes(term)
    ) : products

    return (
        <div>
            <div className='flex justify-between py-5 items-center'>
             <h1 className='text-3xl font-semibold'>All Products<span className='text-gray-400 text-sm'>Products found:({searchProducts.length})</span></h1>
            <label className="input">
  <input value={search} onChange={(e)=> setSearch(e.target.value)} type="search" placeholder="Search Products" />
</label>
            </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3' gap-4>
              {
                products.map(product => (
                    <ProductCard product={product} key={product.id}/>
    ))
            }
          </div>
        </div>
    );
};

export default Products;