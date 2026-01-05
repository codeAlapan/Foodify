import { render, screen } from "@testing-library/react";
import RestaurantCard, { withPromotedLabel } from "../ResturantCard";
import MOCK_DATA from "../mocks/resCardMock.json";
import "@testing-library/jest-dom";

it("should render RestaurantCard component with props Data", () => {
  render(<RestaurantCard resData={MOCK_DATA} />);
  const name = screen.getByText("Leon's - Burgers & Wings (Leon Grill)");
  expect(name).toBeInTheDocument();
});

it("should render RestaurantCard component with Promoted Label", () => {
  // ✅ Wrap the component using HOC
  const RestaurantCardWithPromoted = withPromotedLabel(RestaurantCard);

  // ✅ Render the wrapped version
  render(<RestaurantCardWithPromoted resData={MOCK_DATA} />);

  // ✅ Assert
  const text = screen.getByText("Promoted");
  expect(text).toBeInTheDocument();
});
