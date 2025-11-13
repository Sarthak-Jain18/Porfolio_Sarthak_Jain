export default function Contact() {
    return (
        <div>
            <section id="contact">
                <div className="h-screen flex flex-col items-center justify-center">
                    <div className="flex flex-col px-5 pb-20">

                        <p className="text-4xl font-bold mb-4">Contact</p>

                        <p className="text-xl font-normal mb-2 p-0">Have a project in mind? Let's connect.</p>

                        <div className="flex flex-wrap gap-8">

                            <a href="mailto:jainsarthak1811@gmail.com" target="_blank" rel="noopener noreferrer" className="flex 
                            items-center gap-4 m-2 p-3 border border-gray-500 bg-amber-100 rounded-2xl shadow-sm hover:shadow-md
                            hover:bg-amber-300 transition-all duration-300 cursor-pointer no-underline">
                                <i className="fa-solid fa-envelope fa-xl"></i>
                                <span className="text-xl font-medium">jainsarthak1811@gmail.com</span>
                            </a>

                            <a href="https://www.linkedin.com/in/sarthak-jain-93b875294/" target="_blank" rel="noopener noreferrer" className="flex 
                            items-center gap-4 m-2 p-3 border border-gray-500 bg-amber-100 rounded-2xl shadow-sm hover:shadow-md
                            hover:bg-amber-300 transition-all duration-300 cursor-pointer no-underline">
                                <i className="fa-brands fa-linkedin fa-xl"></i>
                                <span className="text-xl font-medium">Linkedin</span>
                            </a>

                            <a href="https://github.com/Sarthak-Jain18" target="_blank" rel="noopener noreferrer" className="flex 
                            items-center gap-4 m-2 p-3 border border-gray-500 bg-amber-100 rounded-2xl shadow-sm hover:shadow-md
                            hover:bg-amber-300 transition-all duration-300 cursor-pointer no-underline">
                                <i className="fa-brands fa-github fa-2xl"></i>
                                <span className="text-xl font-medium">GitHub</span>
                            </a>

                        </div>

                        <div className="my-10">
                            <p className="text-xl font-normal text-gray-600">Thank you for visiting my portfolio.</p>
                            <p className="text-xl font-normal text-gray-600">I appreciate your time and interest in my work...feel free to reach out if you'd like to collaborate or learn more.</p>
                            <p className="text-md font-normal text-gray-400">&copy; 2025 SARTHAK JAIN</p>
                        </div>

                    </div>
                </div>
            </section>
        </div>

    )
}
