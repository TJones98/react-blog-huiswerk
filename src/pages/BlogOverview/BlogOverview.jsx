import posts from '../../constants/data.json';
import './BlogOverview.css';
import {Link} from 'react-router-dom';

function BlogOverview() {
    console.log(posts);

    return (
        <>
            <section className="blog-overview">
                <h1>Bekijk alle {posts.length} posts op het platform</h1>
                <ul className="post-list">
                    {posts.map((post) => {
                        return <li className="list-item" key={post.id}>
                            <h4 className="post-title">
                            <Link to={`/posts/${post.id}`}>{post.title}</Link> ({post.author})
                            </h4>
                            <p>{post.comments} reacties - {post.shares} keer gedeeld</p>
                        </li>
                    })}
                </ul>
            </section>
        </>
    )
}

export default BlogOverview;