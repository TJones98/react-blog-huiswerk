import './HomePage.css';
import {Link} from 'react-router-dom';
import inspirationalImage from '/src/assets/photo.jpg';

function HomePage() {
    return (
        <>
            <div className="home-page-container">
                <h1>Bij Blogventure geloven we in de kracht van woorden</h1>
                <p>Welkom op de website van Blogventure! Wij zijn een echte community gebouwd op het delen van verhalen.
                Onze filosofie is dat verhalen ons als mensen verbindt. Daarom bouwen wij hier aan een platform waarop
                iedereen zijn unieke stem met de wereld kan delen</p>
                <p>Wij zijn benieuwd naar jouw gedachten, meningen en herinneringen. Stuur ons jouw blogpost toe via
                    <Link to="/new"> deze link</Link>, of bekijk onze bestaande blogs <Link to="/posts">hier</Link>.
                </p>
                <p>Wij wensen je veel leesplezier!</p>
                <img className="inspirational-image" src={inspirationalImage} alt="image of a sofa with above it a collection of books and the text
                'everyone has a story'"/>
            </div>
        </>
    )
}

export default HomePage;