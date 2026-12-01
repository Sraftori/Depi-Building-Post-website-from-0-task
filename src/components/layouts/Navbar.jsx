import { useState } from "react";
import { Link } from "react-router";
import { PenLine } from "lucide-react";
import { LogOut } from "lucide-react";
import { Menu } from "lucide-react";
import { X } from "lucide-react";

const navLink = [
    {to: "/", label: "Feed"},
    {to: "/profile", label: "Profile"},
    {to: "/post/new", label: "New Post"},
    {to: "/notifications", label: "Notifications", badge: 5},
    {to: "/admin", label: "Admin"},
]

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    // L4 => JSX
    return (
        <>
        <header className="border-b border-line bg-surface">
            <div className="max-w-page mx-auto flex items-center justify-between px-4 py-4 max-md:flex-wrap">
                <Link to="/" className="text-2xl font-bold text-ink flex items-center gap-2">
                <PenLine className="rounded-full bg-primary color-white" />

                Blog</Link>
                <button type="button" aria-label="Toggle menu" aria-expanded={isOpen} onClick={ toggleMenu } className="hidden max-md:block rounded-md border border-line p-2 animate-pulse hover:bg-primary hover:text-black ">

                {isOpen ? <X className="size-5 animate-pulse bg-primary hover:bg-indigo-600" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
                </button>
                <nav aria-label="Main Navigation" className={`max-md:w-full ${isOpen ? "block" : "max-md:hidden"}`}>
                    <ul className="flex items-center gap-6 text-sm text-ink max-md:gap-3 max-md:pt-4 max-md:flex-col">
                        {navLink.map((link) => (
                            <li key={link.to}>
                                <Link to={link.to} className="flex items-center gap-2 hover:text-primary hover:bg-cyan-100"> 
                                {link.label}
                                {link.badge && <span className="rounded-full bg-red-600 px-2 text-sm font-bold text-white">{link.badge}</span>}
                                </Link>
                            </li>
                        ))}

                        <li>
                            <Link to="/login" className="flex items-center gap-2 hover:text-red-600">
                                Logout
                                <LogOut className=""/>
                            </Link>
                        </li>
                    </ul>


                </nav>
            </div>
        </header>
        </>
    )

}

export default Navbar