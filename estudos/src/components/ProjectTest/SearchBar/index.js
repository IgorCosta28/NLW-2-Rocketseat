import React from 'react'

function SearchBar({filterText,inStockOnly,onFilterTextChange,onInStockChange}) {

    function handleFilterTextChange(e){
        onFilterTextChange(e.target.value)
    }

    function handleInStockChange(e){
        onInStockChange(e.target.value)
    }

    return (


        <form className='searchBar'>
            
            <label 
            htmlFor="searchtext"
            value={filterText}
            >Peaquisa: </label>

            <input 
            type="text" 
            name ='searchtext' 
            id='searchtext' 
            onChange={handleFilterTextChange}
            />

            <p>
                <input type="checkbox" 
                name="searchbox" 
                id="searchbox"
                checked={inStockOnly}
                onChange={handleInStockChange}
                
                />
                {''}
                Only show products in stock
            </p>

        </form>
    )
}

export default SearchBar