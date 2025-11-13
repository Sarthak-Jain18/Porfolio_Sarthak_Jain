export default function Skills() {
    return (
        <div>
            <section id="skills">
                <div className="flex flex-col items-center justify-center pt-20">
                    <div className="flex flex-col gap-5 text-center">

                        <p className="text-4xl font-bold mb-5">Skills & Technologies</p>

                        <div className="flex flex-wrap items-center justify-center gap-10">

                            <div className="languages text-center border rounded-2xl p-5 bg-amber-100/20 shadow-sm hover:shadow-xl transition-all duration-300">
                                <p className="text-xl font-bold mb-5">Languages</p>
                                <div className="grid grid-cols-2 gap-8 place-items-center text-center">
                                    <div><img src="/cpp.jpg" alt="cpp" className="w-20 h-20 object-contain" /><p className="mt-2">C++</p></div>
                                    <div><img src="/html.png" alt="html" className="w-25 h-25 object-contain" /><p className="mt-2">HTML</p></div>
                                    <div><img src="/css.png" alt="css" className="w-20 h-20 object-contain" /><p className="mt-2">CSS</p></div>
                                    <div><img src="/js.png" alt="js" className="w-20 h-20 object-contain" /><p className="mt-2">Javascript</p></div>
                                </div>
                            </div>

                            <div className="frontend text-center border rounded-2xl p-5 bg-amber-100/20 shadow-sm hover:shadow-xl transition-all duration-300">
                                <p className="text-xl font-bold mb-5">Frontend</p>
                                <div className="grid grid-cols-2 gap-8 place-items-center text-center">
                                    <div><img src="/reactjs.png" alt="react" className="w-20 h-20 object-contain" /><p className="mt-2">React.js</p></div>
                                    <div><img src="/ejs.png" alt="ejs" className="w-20 h-20 object-contain" /><p className="mt-2">Embedded JS</p></div>
                                    <div><img src="/tailwind.png" alt="tailwind" className="w-25 h-25 object-contain" /><p className="mt-2">Tailwind CSS</p></div>
                                    <div><img src="/bootstrap.png" alt="bootstrap" className="w-20 h-20 object-contain" /><p className="mt-2">Bootstrap</p></div>
                                </div>
                            </div>

                            <div className="backend text-center border rounded-2xl p-5 bg-amber-100/20 shadow-sm hover:shadow-xl transition-all duration-300">
                                <p className="text-xl font-bold mb-5">Backend</p>
                                <div className="grid grid-cols-2 gap-8 place-items-center text-center">
                                    <div><img src="/nodejs.png" alt="node" className="w-20 h-20 object-contain" /><p className="mt-2">Node.js</p></div>
                                    <div><img src="/expressjs.png" alt="express" className="w-25 h-25 object-contain" /><p className="mt-2">Express.js</p></div>
                                    <div><img src="/mongodb.png" alt="mongodb" className="w-20 h-20 object-contain" /><p className="mt-2">MongoDB</p></div>
                                    <div><img src="/firebase.png" alt="firebase" className="w-20 h-20 object-contain" /><p className="mt-2">Firebase</p></div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </section >
        </div>
    )
}
