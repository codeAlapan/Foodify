import { Provider } from 'react-redux';
import Header from '../Header';
import { fireEvent, render, screen } from '@testing-library/react';
import appStore from '../../utils/appStore';
import { BrowserRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

it('Should render Header Component with a login button', () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  //* options for cheking
  // const loginButton = screen.getByRole('button');
  // const loginButton = screen.getByText('Login');
  const loginButton = screen.getByRole('button', {
    name: 'Login',
  });
  expect(loginButton).toBeInTheDocument();
});

it('Should render Header Component with a Cart items 0', () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const cartItems = screen.getByText('🛒-0');

  expect(cartItems).toBeInTheDocument();
});

it("Should render Header Component with any Cart item ", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const cartItems = screen.getByText(/🛒-/); // using regex that says anything including Cart will be matched

  expect(cartItems).toBeInTheDocument();
});

it("Should change Login Button to Logout on click", () => {
  render(
    <BrowserRouter>
      <Provider store={appStore}>
        <Header />
      </Provider>
    </BrowserRouter>
  );

  const loginButton = screen.getByRole("button", { name: "Login" });

  //* performing the click operation
  fireEvent.click(loginButton);

  //* checking if Logout exists after click operation
  const logoutButton = screen.getByRole("button", { name: "Logout" });

  expect(logoutButton).toBeInTheDocument();
});