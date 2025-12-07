import Image from "next/image"

const Search = () => {
  return (
    <div className='search'>
        <div>
            <Image src="./search.svg" alt="Search Icon" width={12} height={12} />

            <input 
                type="text" 
                placeholder='Search'
                // value={searchTerm}
                // onChange={(event) => setSearchTerm(event.target.value)}
                />
        </div>
    </div>
  )
}

export default Search