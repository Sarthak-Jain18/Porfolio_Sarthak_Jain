export default function ProjectCard({ image, name, content, tech = [], code, demo }) {
    return (
        <div className="max-w-sm flex flex-col bg-amber-100/50 border border-gray-300 rounded-2xl 
        overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">

            <div className="overflow-hidden">
                <img src={image} alt={name} className="w-full h-48 object-cover" />
            </div>

            <div className="flex-1 p-4">
                <h3 className="text-lg font-semibold mb-2">{name}</h3>
                <p className="text-sm leading-relaxed">{content}</p>
                {tech.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                        {tech.map((t, i) => (
                            <span key={i} className="px-3 py-1 text-xs font-medium rounded-full 
                            bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors cursor-default">
                                {t}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center gap-3 p-4 border-t border-gray-200 bg-amber-100/50">
                <a href={code} target="_blank" rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-800 transition-colors">
                    <i className="fa-brands fa-github fa-lg"></i> Code
                </a>
                <a href={demo} target="_blank" rel="noopener noreferrer"
                    className="flex-1 text-center py-2 rounded-lg bg-green-600 text-white hover:bg-green-800 transition-colors">
                    <i className="fa-solid fa-up-right-from-square"></i> Demo
                </a>
            </div>
        </div>
    )
}


