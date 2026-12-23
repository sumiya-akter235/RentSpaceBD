import { createBrowserRouter } from "react-router-dom"
import MainLayouts from "./layouts/MainLayouts"
import Notfound from "./Notfound"
import Home from "./pages/Home"
import Listing from "./pages/Listing"

export const router =createBrowserRouter([
    {
        path:"/",
        element:<MainLayouts></MainLayouts>,
        errorElement:<Notfound></Notfound>,
        children:[
            {
                index:true,
                element:<Home></Home>
            },
            {
                path:'/listing',
                element:<Listing></Listing>
            }
        ]

    }
])