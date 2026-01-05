import { useParams } from 'react-router-dom';
import Shimmer from './Shimmer';
import useRestaurantMenu from '../utils/useRestaurantMenu';
import RestaurantCategory from './RestaurantCategory';
import { useState } from 'react';

const RestaurantMenu = () => {
  const { resId } = useParams();

  const { resInfo, filteredResInfo } = useRestaurantMenu(resId);
  const [showIndex, setShowIndex] = useState(null);

  //* checking if data is not fetched
  if (resInfo === null) return <Shimmer />;

  //* destructuring to get the name and cuisines of the resturant
  const { name, cuisines, costForTwoMessage } =
    resInfo?.data?.cards[2]?.card?.card?.info || {};

  // console.log(filteredResInfo);

  return (
    <div className="text-center ">
      <h1 className="font-extrabold text-2xl my-6">{name}</h1>
      <p className="font-bold text-lg">
        {cuisines.join(',')}- {costForTwoMessage}
      </p>
      {/* categories accordion */}
      {filteredResInfo.map((category, index) => {
        return (
          //* controlled component
          <RestaurantCategory
            data={category?.card?.card}
            key={category?.card?.card?.categoryId}
            showItems={index === showIndex ? true : false}
            setShowIndex={() =>
              setShowIndex(showIndex === index ? null : index)
            }
          />
        );
      })}
    </div>
  );
};

export default RestaurantMenu;
