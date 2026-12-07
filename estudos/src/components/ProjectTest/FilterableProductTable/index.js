import React from 'react'
import SearchBar from '../SearchBar'
import ProductTable from '../ProductTable'
import { useState } from 'react'

function FilterableProductTable ({product}){
    const [state, setState] = useState({
        filterText:'',
        inStockOnly:false
    })

    function handleFilterTextChange(filterText){
        setState({
            filterText:filterText
        })
    }

    function handleInStockChange(inStockOnly){
        setState({
            inStockOnly:inStockOnly
        })
    }

    return (
        <div>
            <SearchBar
            filterText={state.filterText}
            inStockOnly={state.inStockOnly}
            onFilterTextChange={handleFilterTextChange}
            onInStockChange={handleInStockChange}
            />
            
            <ProductTable 
            product={product}
            filterText={state.filterText}
            inStockOnly={state.inStockOnly}
            />
        </div>
        
    )
}

export default FilterableProductTable