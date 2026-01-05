import { useState } from 'react';
import ItemList from './ItemList.js';

const RestaurantCategory = ({ data,showItems,setShowIndex }) => {
  // console.log(data);
  // console.log(showItems);
  // console.dir(setShowIndex);

  /*
  //* initial accordion where each category is independent
  const [showItems, setShowItems] = useState(false);

  const handleClick = () => {
    // console.log('clicked');
    setShowItems(!showItems);
  };
  */

  const handleClick = ()=>{
    setShowIndex();
  }

  return (
    <div className="">
      {/* Header */}
      <div className=" w-6/12 bg-slate-100 shadow-lg rounded-sm p-4 mx-auto my-4  font-serif  ">
        <div
          className="flex justify-between cursor-pointer "
          onClick={handleClick}
        >
          <span className="font-bold text-lg">
            {data.title} ({data.itemCards.length})
          </span>
          <span> 🔽 </span>
        </div>
        {/* accordion body */}
        {showItems && <ItemList items={data?.itemCards} />}
      </div>
    </div>
  );
};

export default RestaurantCategory;
