import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Footer from "./components/Footer.tsx";
import {navItems} from "./utils/Constants.ts";
import {useState} from "react";
import {ProjectContext} from "./utils/Context.ts";

function App() {
    const [page, setPage] = useState(navItems[0]);

    return (
        <div>
            <ProjectContext value={{page, changePage: setPage}}>
                <Header/>
                <Main/>
                <Footer/>
            </ProjectContext>
        </div>
    )
}

export default App