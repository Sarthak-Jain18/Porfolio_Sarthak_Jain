export default function Home() {
    return (
        <div>
            <section id="home">
                <div className="h-screen flex flex-wrap items-center justify-center md:px-10 pt-5">

                    <div className="flex flex-col gap-5 w-full md:w-2/3 px-10 md:px-30">
                        <p className="text-4xl md:text-5xl font-bold">
                            Hi, I'm <span className="text-amber-500">Sarthak Jain</span>
                        </p>
                        <p className="text-2xl md:text-3xl font-normal">
                            <span className="font-medium">Full Stack Developer</span> building
                            scalable, maintainable, <br /> user-friendly and modern web applications.
                        </p>
                    </div>

                    <div className="w-full md:w-1/3 px-5">
                        <img src="/me_img.jpg" alt="sarthak_jain_img" className="w-110 h-120 rounded-2xl shadow-2xl" />
                    </div>

                </div>
            </section>
        </div>
    )
}