import './App.css'
import {NavLink, Route, Routes} from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage.jsx';
import BlogOverview from "./pages/BlogOverview/BlogOverview.jsx";
import NewPost from "./pages/NewPost/NewPost.jsx";
import PageNotFound from "./pages/PageNotFound/PageNotFound.jsx";
import IndividualBlogpost from "./pages/IndividualPostPage/IndividualBlogpost.jsx";
import logoHeader from './assets/logo-medium.png'

function App() {
    return (
        <>
            <nav>
                <img src={logoHeader} className="logo-header" alt="logo blogventure: green half moon with stylised name" />
                <ul>
                    <li>
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "active-menu-link" : "default-menu-link"}
                            to='/'>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "active-menu-link" : "default-menu-link"}
                            to='/posts'>
                            Alle posts
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            className={({ isActive }) =>
                                isActive ? "active-menu-link" : "default-menu-link"}
                            to='/new'>
                            Nieuwe post
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <main className="page-container">
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    <Route path="/posts" element={<BlogOverview/>}/>
                    <Route path="/new" element={<NewPost/>}/>
                    <Route path="/posts/:id" element={<IndividualBlogpost />} />
                    <Route path="/*" element={<PageNotFound/>}/>
                </Routes>
            </main>
            <footer>
                <p>Blogventure © 2023 - ontwikkeld door NOVI Hogeschool </p>
            </footer>
        </>
    )
}

export default App
