import { useState } from "react"

function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <nav className="flex items-center justify-between py-3 md:px-16 lg:px-24 xl:px-0 md:py-4 w-full">
            <a className="text-2xl font-bold" href="/">
                Enmanuel Dionicio
            </a>
            <div id="menu" className={`${mobileOpen ? 'max-md:w-full' : 'max-md:w-0'} max-md:absolute max-md:top-0 max-md:z-10 max-md:left-0 max-md:transition-all max-md:duration-300 max-md:overflow-hidden max-md:h-full max-md:bg-black/50 max-md:backdrop-blur max-md:flex-col max-md:justify-center flex items-center gap-8 text-sm`}>
                {/* <button
                    className="text-red-600"
                    onClick={() => {
                        localStorage.removeItem("token");
                        window.location.reload();
                    }}
                >
                    Cerrar sesión
                </button> */}
                <button id="close-menu" onClick={() => {
                    localStorage.removeItem("token");
                    window.location.reload();
                }} className="md:hidden bg-gray-900 hover:bg-gray-800 text-white p-2 rounded-md aspect-square font-medium transition">
                    Cerrar Sesion
                </button>
            </div>
            <button onClick={() => {
                localStorage.removeItem("token");
                window.location.reload();
            }} className="hidden md:block bg-red-600 hover:bg-red-700 text-slate-50 px-10 h-10 rounded-full text-sm transition">
                Cerrar Sesion
            </button>

            <button id="open-menu" onClick={() => setMobileOpen(true)}
                className="md:hidden bg-gray-900 hover:bg-gray-800 text-white p-2 rounded-md aspect-square font-medium transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 12h16" />
                    <path d="M4 18h16" />
                    <path d="M4 6h16" />
                </svg>
            </button>
        </nav>
    )
}

export default Header