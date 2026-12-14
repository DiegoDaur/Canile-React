import { Outlet } from "react-router"
import Header from "../components/Header"

const MainLayout = () => {
    return (
        <>
            <Header />
            <main className="max-w-2xl mx-auto p-6">
                <Outlet />
            </main>
        </>
    )
}

export default MainLayout
