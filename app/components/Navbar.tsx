import { Link } from "react-router";

const Navbar = () => {
    return (
        <nav className="navbar items-center justify-around bg-gradient-to-br from-blue-200 via-red-200 to-purple-300 ">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">RESUMMIND</p>
            </Link>
            <Link
                to="/upload"
                className="font-bold px-4 py-2 rounded-lg transition-all ease-in duration-500 
             hover:underline hover:underline-offset-4 
             active:btn active:text-white"
            >
                Upload Resume
            </Link>
            <Link
                to="/about"
                className="font-bold px-4 py-2 rounded-lg transition-all ease-in duration-500
             hover:underline hover:underline-offset-4 
             active:bg-blue-600 active:text-white"
            >
                About Us
            </Link>

            
        </nav>
    )
}
export default Navbar
