import React, { lazy, Suspense, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Header from './components/Header';
import Body from './components/Body';
import About from './components/About';
import Contact from './components/Contact';
import Error from './components/Error';
import RestaurantMenu from './components/RestaurantMenu';
import Cart from './components/Cart';
import userContext from './utils/userContext';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';
// import Grocery from './components/Grocery';

const Grocery = lazy(() => import('./components/Grocery')); // declare lazy loading in this way

const AppLayout = () => {
  const [userName, setUserName] = useState('Anonymus');
  useEffect(() => {
    const data = {
      name: userName,
    };
    setUserName(data.name);
  });

  return (
    <Provider store={appStore}>
      <userContext.Provider value={{ loggedInUser: userName, setUserName }}>
        <div className="font-serif">
          <Header />
          <Outlet />
        </div>
      </userContext.Provider>
    </Provider>
  );
};

//* children routes
// aim=> when i am going to any page i am losing my header and my footer,fix that
const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        //* if i am on page "/" then render <Body/> under <AppLayout/> which has <Header/> inside it
        path: '/',
        element: <Body />,
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/contact',
        element: <Contact />,
      },
      {
        path: '/grocery',
        element: (
          <Suspense fallback={<h1>Loading.......</h1>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: '/cart',
        element: <Cart />,
      },
      {
        path: '/resturant/:resId',
        element: <RestaurantMenu />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RouterProvider router={appRouter} />);
