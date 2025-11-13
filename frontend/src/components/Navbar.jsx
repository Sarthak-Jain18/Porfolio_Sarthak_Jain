import { Link } from "react-scroll";

export default function Navbar() {
    return (
        <div className="flex items-center justify-center sticky top-0 border-b border-black/20 bg-amber-50 h-14 z-99">
            <div className="flex gap-6 md:gap-10 m-4">
                <div className="cursor-pointer hover:underline hover:underline-offset-8 hover:text-gray-600">
                    <Link to="home" smooth={true} duration={500}>Home</Link>
                </div>
                <div className="cursor-pointer hover:underline hover:underline-offset-8 hover:text-gray-600">
                    <Link to="about" smooth={true} duration={500}>About</Link>
                </div>
                <div className="cursor-pointer hover:underline hover:underline-offset-8 hover:text-gray-600">
                    <Link to="skills" smooth={true} duration={500}>Skills</Link>
                </div>
                <div className="cursor-pointer hover:underline hover:underline-offset-8 hover:text-gray-600">
                    <Link to="projects" smooth={true} duration={500}>Projects</Link>
                </div>
                <div className="cursor-pointer hover:underline hover:underline-offset-8 hover:text-gray-600">
                    <Link to="contact" smooth={true} duration={500}>Contact</Link>
                </div>
            </div>
        </div>
    )
}