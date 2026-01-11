import {useParams} from "react-router-dom";

function IndividualBlogpost() {
    const {id} = useParams();

    return (
        <>
           <h1>Post {id}</h1>
        </>
    )
}

export default IndividualBlogpost;