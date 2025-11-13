export default function About() {
    return (
        <div>
            <section id="about">
                <div className="flex flex-col items-center justify-center px-5 pt-20">
                    <div className="flex flex-col gap-5">

                        <p className="text-4xl font-bold">About Me</p>

                        <p className="text-xl font-normal">
                            I'm a passionate <b>full-stack developer</b> who builds clean, efficient, and user-focused web applications. <br />
                            I enjoy solving challenging problems and applying <b>DSA</b> concepts to real projects. <br />
                            I actively practice on <b>LeetCode</b> and <b>Codeforces</b> to sharpen my skills.
                        </p>

                        <div className="flex flex-wrap">

                            <a href="https://github.com/Sarthak-Jain18" target="_blank" rel="noopener noreferrer" className="flex 
                            items-center gap-4 m-2 p-3 border border-gray-500 bg-amber-50 rounded-2xl shadow-sm hover:shadow-md
                            hover:bg-amber-300 transition-all duration-300 cursor-pointer no-underline">
                                <i className="fa-brands fa-github fa-2xl"></i>
                                <span className="text-xl font-medium">GitHub</span>
                            </a>

                            <a href="https://leetcode.com/u/sarthak_jain18/" target="_blank" rel="noopener noreferrer" className="flex 
                            items-center gap-4 m-2 p-3 border border-gray-500 bg-amber-50 rounded-2xl shadow-sm hover:shadow-md
                            hover:bg-amber-300 transition-all duration-300 cursor-pointer no-underline">
                                <i className="fa-solid fa-code fa-xl"></i>
                                <span className="text-xl font-medium">Leetcode</span>
                            </a>

                            <a href="https://codeforces.com/profile/sarthak_jain18" target="_blank" rel="noopener noreferrer" className="flex 
                            items-center gap-4 m-2 p-3 border border-gray-500 bg-amber-50 rounded-2xl shadow-sm hover:shadow-md
                            hover:bg-amber-300 transition-all duration-300 cursor-pointer no-underline">
                                <i className="fa-solid fa-code fa-xl"></i>
                                <span className="text-xl font-medium">Codeforces</span>
                            </a>

                        </div>

                        <div className="flex flex-col gap-5">

                            <div className="border p-5 rounded-2xl">
                                <div className="flex">
                                    <p className="text-xl"><b>B.Tech. Computer Science and Engineering</b></p>
                                    <p className="text-xl ml-auto"><b>CGPA : 9.05</b></p>
                                </div>
                                <div className="flex">
                                    <p><i>Bhagwan Parshuram Institute of Technology, Delhi</i></p>
                                    <p className="ml-auto"><i>Sept 2023 - Jun 2027</i></p>
                                </div>
                            </div>

                            <div className="border p-5 rounded-2xl">
                                <div className="flex">
                                    <p className="text-xl"><b>Class 12th</b></p>
                                    <p className="text-xl ml-auto"><b>Percentage : 92.6%</b></p>
                                </div>
                                <div className="flex">
                                    <p><i>A.V.B Public School, C.B.S.E, Delhi</i></p>
                                    <p className="ml-auto"><i>April 2022 - March 2023</i></p>
                                </div>
                            </div>

                            <div className="border p-5 rounded-2xl">
                                <div className="flex">
                                    <p className="text-xl"><b>Class 10th</b></p>
                                    <p className="text-xl ml-auto"><b>Percentage : 91.5%</b></p>
                                </div>
                                <div className="flex">
                                    <p><i>A.V.B Public School, C.B.S.E, Delhi</i></p>
                                    <p className="ml-auto"><i>April 2020 - March 2021</i></p>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}

