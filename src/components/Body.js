import RestaurantCard, { withPromotedLabel } from './ResturantCard';
import Shimmer from './Shimmer';
import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../utils/useOnlineStatus';
import userContext from '../utils/userContext';

const Body = () => {
  // Local State Variable - Super powerful variable
  const [listofResturant, setListofResturant] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [filteredResturant, setFilteredResturant] = useState([]);
  const onlineStatus = useOnlineStatus();
  const RestaurantCardIsPromoted = withPromotedLabel(RestaurantCard);

  useEffect(() => {
    // console.log("useEffect rendered");
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      'https://www.swiggy.com/mapi/restaurants/list/v5?lat=22.56430&lng=88.36930&collection=80451&tags=&sortBy=&filters=&type=rcv2&offset=0&carousel=true&third_party_vendor=1'
    );
    const json = await data.json();
    // console.log(json);
    const filteredData = json.data.cards
      .filter((card) => card?.card?.card?.info) //filtering out the cards which have info object using optional chaining
      .map((card) => card.card.card.info); //returning the infor object of every card as we only need that

    // console.log(filteredData);
    setListofResturant(filteredData);
    setFilteredResturant(filteredData);
  };

  if (onlineStatus === false) {
    return (
      <h1>Looks like you are offline! Also check your internet connection</h1>
    );
  }

  const { loggedInUser, setUserName } = useContext(userContext);

  return listofResturant.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <div className="filter flex justify-center">
        <div className="search m-4 p-4">
          <input
            type="text"
            className="border border-solid border-black"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
          />
        </div>
        <button
          className="px-4 py-1 bg-orange-400 m-3 rounded-lg hover:bg-orange-600"
          onClick={() => {
            console.log(searchText);
            const filteredResturant = listofResturant.filter((res) =>
              res.name.toLowerCase().includes(searchText.toLowerCase())
            );
            console.log(filteredResturant);
            setFilteredResturant(filteredResturant);
          }}
        >
          Search
        </button>
        <button
          className="px-4 py-1 bg-gray-300 rounded-lg hover:bg-gray-500"
          onClick={() => {
            const filteredList = listofResturant.filter(
              (res) => res.avgRating > 4.0
            );
            console.log(filteredList);
            setFilteredResturant(filteredList);
          }}
        >
          Top Rated Restaurant
        </button>
        <input
          className="border border-black"
          value={loggedInUser}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
      </div>
      <div className="flex flex-wrap items-center ml-32 mr-32">
        {filteredResturant.map((resturant) => (
          <Link key={resturant?.id} to={'/resturant/' + resturant?.id}>
            {/* if the resturant is promoted then add a promoted label to it */}
            {typeof resturant.promoted !== 'undefined' &&
            resturant.promoted === true ? (
              <RestaurantCardIsPromoted resData={resturant} />
            ) : (
              <RestaurantCard resData={resturant} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};
export default Body;
