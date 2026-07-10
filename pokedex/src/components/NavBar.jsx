import { useState } from "react"

export default function NavBar({search , setSearch , isDark , setIsDark , selectedType ,  setSelectedType  , sortBy , setSortBy}){
    
   

    return(
        <>
        <div className=" w-full py-4 bg-gray-800     ">
            <div className="flex
flex-col
md:flex-row
items-center
justify-between
gap-4 p-4  max-w-7xl mx-auto  px-4">
                <input
                 className=" w-full
sm:w-70
md:w-80 hover:bg-gray-300 h-10 border-2 border-black shadow-2xl rounded-lg bg-gray-400 placeholder:p-20 font-bold  items-stretch md:items-center"
                  value={search} onChange={(e) => setSearch(e.target.value)}
                   placeholder="SEARCH"type="text" name="" id="" />

                   <select
  value={selectedType}
  onChange={(e) => setSelectedType(e.target.value)}
  className="border p-2 rounded"
>
  <option value="all">All</option>
  <option value="fire">Fire</option>
  <option value="water">Water</option>
  <option value="grass">Grass</option>
  <option value="electric">Electric</option>
</select>
<select
value={sortBy}
onChange={(e)=>setSortBy(e.target.value)}
>

<option value="default">
Default
</option>

<option value="az">
A-Z
</option>

<option value="za">
Z-A
</option>

</select>

                    <button
  onClick={() => setIsDark(!isDark)}
  className="bg-gray-400 text-white  rounded ml-4 hover:bg-gray-300  px-4
py-2
sm:px-6
sm:py-3"
>
  {isDark ? "☀️ " : "🌙 "}
</button>
              
            </div>
        
          </div>

           
           

        </>
    )
}