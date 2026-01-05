import { useEffect, useState } from 'react';
import { MENU_API_URL } from './constants';

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);
  const [filteredResInfo, setFilteredResInfo] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(MENU_API_URL + resId);
    const json = await data.json();

    setResInfo(json);
    // console.log(resInfo); this gives the error
    // console.log(json);

    //* getting the object which has all the dishes
    const allCards =
      json?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards || []; // You are using "resInfo" immediately after calling setResInfo(json). But setResInfo is asynchronous, so "resInfo" is still null when you try to access it for filtering.Fix: Use the "fetched json" variable directly for filtering, not resInfo:

    //* filtering those cards which have title and itemCards
    const filtered = allCards.filter(
      (cardItem) =>
        cardItem?.card?.card?.title && cardItem?.card?.card?.itemCards
    );
    //* updating the state variable with new filterd dishes
    setFilteredResInfo(filtered);
    // console.log(filtered);
  };

  return {resInfo,filteredResInfo};
};

export default useRestaurantMenu;
