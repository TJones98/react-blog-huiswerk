import {useParams} from "react-router-dom";
import './IndividualBlogpost.css';
import posts from '../../constants/data.json';
import {Link} from "react-router-dom";
import formatDateString from "../../helpers/formatDateString.js";

function IndividualBlogpost() {
    console.log(posts);

    const {id} = useParams();
    const blogpost = posts.find((post) => {
        return post.id.toString() === id;
    });
    console.log(blogpost);

    return (
        <>
            <article className="blogpost">
                <h1>{blogpost.title} ({blogpost.readTime} minuten)</h1>
                <h2>{blogpost.subtitle}</h2>
                <p>Geschreven door {blogpost.author} op {formatDateString(blogpost.created)}</p>
                <p>{blogpost.content}</p>
                <p>{blogpost.comments} reacties - {blogpost.shares} keer gedeeld</p>
                <Link to="/posts">Terug naar overzichtpagina</Link>
            </article>
        </>
    )
}

export default IndividualBlogpost;