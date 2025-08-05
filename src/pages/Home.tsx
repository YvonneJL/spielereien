import { Link } from "react-router-dom";


export default function Home() {
  return (
    <section className="h-screen flex flex-col justify-around items-center  ">
        <div></div>
    <div className="flex flex-col justify-center">
        <h1 className="text-2xl font-bold text-center">Moin!</h1>
    <p>welcome to this amazing page</p>
    </div>
    <Link to="/all" className="mx-auto bg-violet-400 py-1 px-2 rounded-full hover:font-bold">Get started</Link>
    </section>
  )
}
