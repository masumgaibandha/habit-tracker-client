import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router';
import RootLayOut from './RootLayOut/RootLayOut.jsx';
import Home from './component/Home/Home.jsx';
import AddHabit from './component/AddHabit/AddHabit.jsx';
import MyHabits from './component/MyHabits/MyHabits.jsx';
import BrowsePublicHabits from './component/BrowsePublicHabits/BrowsePublicHabits.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import Register from './component/Register/Register.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayOut,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: 'addhabit',
        Component: AddHabit
      },
      {
        path: 'myhabits',
        Component: MyHabits
      },
      {
        path: 'browsepublicHabits',
        Component: BrowsePublicHabits
      },
      {
        path: 'register',
        Component: Register
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <AuthProvider>
      <RouterProvider router={router} />
     </AuthProvider>
  </StrictMode>,
)
