import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import background from '/background/stars_background.png'
import './App.css'
import flippered_astronaut from './assets/flippered_astronaut.png'

function App() {
  //const [count, setCount] = useState(0)

    return (
        <>
            {/*<div>*/}
            {/*  <img src={background} className="background" alt="Background"/>*/}
            {/*</div>*/}

            <div
                //className="h-screen bg-[url(/background/sea_bg.png)] bg-cover bg-center"
                className="relative h-screen bg-blue-950 bg-cover bg-center z-0"
                // style={{backgroundImage: `url(${background})`}}
            >
                {/*<h1 className="text-white text-6xl">Hello World</h1>*/}
                {/*<p className="text-white mt-4">*/}
                {/*    Ton contenu sera toujours devant l’image*/}
                {/*</p>*/}
                <div>
                    <header>
                        <div className="flex justify-between items-center mx-5 pt-3">
                            <p className="text-2xl">Portfolio</p>
                            <div className="flex gap-8 text-lg">
                                <p>About</p>
                                <p>Work</p>
                                <p>Gallery</p>
                                <p>Contact</p>
                            </div>
                        </div>
                    </header>
                </div>
                <div className="absolute justify-start inset-0 z-0">
                    <img src={flippered_astronaut} alt="Astronaut"/>
                </div>
                <div className="flex justify-center items-center h-screen z-10 relative">
                    <p className="font-prata text-5xl">Oceanic Space Portfolio</p>
                </div>
            </div>
            <div className="h-screen bg-blue-950 bg-cover bg-center"
                //className="h-screen bg-[url(/background/sea_bg2.png)] bg-cover bg-center"
                >

            </div>
            {/*<div>*/}
            {/*  <a href="https://vite.dev" target="_blank">*/}
            {/*    <img src={viteLogo} className="logo" alt="Vite logo" />*/}
            {/*  </a>*/}
            {/*  <a href="https://react.dev" target="_blank">*/}
            {/*    <img src={reactLogo} className="logo react" alt="React logo" />*/}
            {/*  </a>*/}
            {/*</div>*/}
            {/*<h1>Vite + React</h1>*/}
            {/*<div className="card">*/}
            {/*  <button onClick={() => setCount((count) => count + 1)}>*/}
            {/*    count is {count}*/}
            {/*  </button>*/}
            {/*  <p>*/}
            {/*    Edit <code>src/App.jsx</code> and save to test HMR*/}
            {/*  </p>*/}
            {/*</div>*/}
            {/*<p className="read-the-docs">*/}
            {/*  Click on the Vite and React logos to learn more*/}
            {/*</p>*/}
        </>
    );
}

export default App
