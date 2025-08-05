import { Link } from "react-router-dom"
import type { IProject } from "../interfaces/IProject"


export default function AllProjects() {

    const projects: IProject[] = [
        {
            name: "Calculator",
            link: "/calc",
            img: "../../public/img/calc.png",
            bgName: "bg-yellow-100"
        },
        {
            name: "To Do List",
            link: "/todo",
            img: "../../public/img/placeholder-project.png",
            bgName: "bg-yellow-100"
        },
        {
            name: "Game XY",
            link: "/game",
            img: "../../public/img/placeholder-project.png",
            bgName: "bg-yellow-100"
        },
        {
            name: "Notepad",
            link: "/notepad",
            img: "../../public/img/placeholder-project.png",
            bgName: "bg-yellow-100"
        },
    ]


  return (
    <section className="flex flex-col h-screen">
        <h1 className="font-bold text-2xl mt-10">Explore all Options</h1>
        <article className="flex-grow flex items-center">
            <div className=" grid grid-cols-2 gap-5">
{projects.map((project, index)=> (
        <div key={index} className="relative overflow-hidden rounded-xl h-2/3">
            <img src={project.img} alt={`image of ${project.name}`} className="opacity-70 rounded-xl w-full h-full object-cover object-center"/>
            <Link to={project.link} className={`w-4/5 h-1/3  flex justify-center items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-1 rounded-4xl hover:scale-110 ${project.bgName}`}>{project.name}</Link>
        </div>
    ))}
        </div>
        </article>
    </section>
  )
}
