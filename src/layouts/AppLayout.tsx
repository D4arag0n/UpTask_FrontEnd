import { Navigate, Outlet } from "react-router-dom";
import { ToastContainer } from 'react-toastify'
import { Link } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css'
import Logo from "@/components/Logo";
import NavMenu from "@/components/NavMenu";
import { useAuth } from "@/hooks/useAuth";

export default function AppLayout() {

    //Este hook esta en la carpeta hooks->useAuth.ts
    const { data, isError, isLoading } = useAuth()

    if(isLoading) return <p>Cargando...</p>
    if(isError) return <Navigate to={'/auth/login'} />
  if(data) return (
    <>
        <header className=" bg-gray-800 py-5 mb-5">
            <div className=" max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center">
                <div className=" w-64">
                    <Link to={'/'}>
                        <Logo />
                    </Link>
                    
                </div>

                <NavMenu 
                    name={data.name}
                />
            </div>
        </header>
        <section className="max-w-7xl mx-auto">
            <Outlet />
        </section>
        
        <footer className=" py-5">
            <p className=" text-center">Todos los Derechos Reservados  {new Date().getFullYear()}</p>
        </footer>

        <ToastContainer />
    </>
  )
}
