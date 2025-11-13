import ProjectCard from "./ProjectCard.jsx"

export default function Projects() {
    return (
        <div>
            <section id="projects">
                <div className="flex flex-col items-center justify-center bg-amber-50">
                    <div className="flex flex-col gap-5 py-30 text-center">
                        <p className="text-4xl font-bold mb-10">Projects</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                            {/* PROJECT 1 */}
                            <ProjectCard image="/zerodha.png" name="Zerodha Clone"
                                content="A full-stack MERN-based trading platform that replicates the Zerodha UI and core functionalities (buy/sell) stocks."
                                tech={["MongoDB", "Express.js", "React.js", "Node.js", "Firebase", "Bootstrap"]}
                                code="https://github.com/Sarthak-Jain18/Zerodha" demo="https://zerodha-frontend-sj.vercel.app/" />

                            {/* PROJECT 2 */}
                            <ProjectCard image="/airbnb.png" name="Airbnb Lite"
                                content="A simplified Airbnb-style full-stack web application to list, search, and explore rental properties."
                                tech={["MongoDB", "Express.js", "Node.js", "EJS", "Bootstrap"]}
                                code="https://github.com/Sarthak-Jain18/Airbnb_Lite" demo="https://airbnb-lite-ze3f.onrender.com/listings" />

                            {/* PROJECT 3 */}
                            <ProjectCard image="/todo.png" name="To-Do-App"
                                content="A simple and efficient To-Do List web application to manage daily tasks."
                                tech={["MongoDB", "Express.js", "Node.js", "EJS"]}
                                code="https://github.com/Sarthak-Jain18/To-Do-App" demo="https://to-do-app-ot3b.onrender.com/tasks" />

                            {/* PROJECT 4 */}
                            <ProjectCard image="/weather.png" name="Weather App"
                                content="A simple and elegant React-based weather application that provides real-time weather information and a location map for any city in the world."
                                tech={["React.js", "OpenWeather API", "Leaflet.js"]}
                                code="https://github.com/Sarthak-Jain18/Weather_App" demo="https://weather-app-rust-xi-92.vercel.app/" />

                            {/* PROJECT 5 */}
                            <ProjectCard image="/tictactoe.png" name="Tic Tac Toe"
                                content="A two-player game in which the objective is to take turns and mark the correct spaces in a 3x3 grid."
                                tech={["HTML", "CSS", "Javascript"]}
                                code="https://github.com/Sarthak-Jain18/Tic_tac_toe_game" demo="https://sarthak-jain18.github.io/Tic_tac_toe_game/" />

                            {/* PROJECT 6 */}
                            <ProjectCard image="/spotify.png" name="Spotify Home Page"
                                content="A simple yet elegant landing page UI clone of the Spotify home page, aims to replicate the design of the original Spotify user's landing page."
                                tech={["HTML", "CSS"]}
                                code="https://github.com/Sarthak-Jain18/Spotify_Home_Page" demo="https://sarthak-jain18.github.io/Spotify_Home_Page/" />

                        </div>

                    </div>
                </div>
            </section>
        </div>
    )
}



