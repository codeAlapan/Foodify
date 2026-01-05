import { CDN_URL } from '../utils/constants'; //named import

const RestaurantCard = ({ resData }) => {
  // console.log(resData);
  // const { resName, cuisine } = props;
  const { name, cuisines, cloudinaryImageId, avgRating, costForTwo } = resData;
  return (
    <div
      className="m-4 p-4 w-[250px] h-[400px] rounded-lg font-serif bg-gray-200 hover:bg-slate-300"
      style={{ backgroundColor: '#f0f0f0' }}
    >
      <img
        className="rounded-md"
        alt="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />
      <h3 className="font-bold py-2 text-lg">{name}</h3>
      <h4>{cuisines.join(',')}</h4>
      <h4>{avgRating + '⭐'}</h4>
      <h4>{costForTwo}</h4>
    </div>
  );
};

// Higher Order Component (Enhanced version of Restaurant Card)

// input=> RestaurantCard => RestaurantCardPromoted

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <label className="absolute bg-black text-white px-2 m-2 rounded-lg z-10">Promoted</label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};


export default RestaurantCard;
