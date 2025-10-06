export default function Home() {
    return (
        <div>
            <section className="relative h-[55vh] bg-[url('../../public/indoor1.png')] p-5 bg-cover bg-[position:center_30%] flex items-center justify-center">
                <div className="absolute inset-0 bg-black/30 z-10">
                    <div className="z-20 text-center text-white">
                        <h1 className="pt-40 text-5xl mb-20">Bonsai</h1>
                        <p className="text-2xl mb-8 ">Come in and have fun</p>
                        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 font-semibold rounded-lg shadow-lg transition duration-300">Join the gym!</button>
                    </div>
                </div> 
            </section>
            <section>
                <div className="bg-green-200 h-[40vh] flex flex-col items-center justify-center p-5">
                    <h2 className="font-bold text-4xl mb-4">Welcome to the gym</h2>
                    <p className="text-4xl">Here we can add more information</p>
                </div>
            </section>

            <div className="bg-sand-400 flex items-center justify-center p-20">
                <h1 className="text-red-500 font-bold text-3xl">Reach out</h1>
            </div>

            <div className="bg-blue-400 flex items-center justify-center p-20">
                <h1 className="text-gray-500 font-bold text-3xl">End of page</h1>
            </div>
        </div>
    ); 
}