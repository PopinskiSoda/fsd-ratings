import { Outlet } from 'react-router'

export const Layout = () => {
    return (
        <div>
            <h1>Layout</h1>
            <Outlet />
        </div>
    )
}