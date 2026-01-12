import { useForm } from 'react-hook-form';
import './NewPost.css';
import {useNavigate} from 'react-router-dom';
import calculateReadTime from "../../helpers/calculateReadTime.js";

function NewPost() {
    const { register, formState: { errors }, handleSubmit} = useForm();
    const navigate = useNavigate();

    function handleFormSubmit(data) {
        console.log({
            ...data,
            shares: 0,
            comments: 0,
            created: new Date().toISOString(),
            readTime: calculateReadTime(data.blogpost)
        });
        navigate("/posts")
    }

    return (
        <>
            <section className="new-post-section">
                <h1>Post toevoegen</h1>
                <form className="new-post-form" onSubmit={handleSubmit(handleFormSubmit)}>
                    <label htmlFor="title-field">
                        Titel:
                        <input type="text"
                               id="title-field"
                               {...register("title", {
                                   required: {
                                       value: true,
                                       message: "Dit veld is verplicht"
                                   }
                                   })}
                        />
                    </label>
                    {errors.title && <p className="error-message">{errors.title.message}</p>}

                    <label htmlFor="subtitle-field">
                        Subtitel:
                        <input type="text"
                               id="subtitle-field"
                               {...register("subtitle", {
                                   required: {
                                       value: true,
                                       message: "Dit veld is verplicht"
                                   }
                               })}
                        />
                    </label>
                    {errors.subtitle && <p className="error-message">{errors.subtitle.message}</p>}

                    <label htmlFor="author-field">
                        Naam en achternaam:
                        <input type="text"
                               id="author-field"
                               {...register("author", {
                                   required: {
                                       value: true,
                                       message: "Dit veld is verplicht"
                                   }
                               })}
                        />
                    </label>
                    {errors.author && <p className="error-message">{errors.author.message}</p>}

                    <label htmlFor="message-field">
                        Blogpost:
                        <textarea
                            id="message-field"
                            rows="5"
                            cols="60"
                            {...register("blogpost", {
                                required: {
                                    value: true,
                                    message: "Dit veld is verplicht"
                                },
                                minLength: {
                                    value: 300,
                                    message: "Blogpost moet minstens 300 karakters bevatten"
                                },
                                maxLength: {
                                    value: 2000,
                                    message: "Blogpost max maximaal 2000 karakters bevatten"
                                },
                            })}
                        />
                        {errors.blogpost && <p className="error-message">{errors.blogpost.message}</p>}
                    </label>

                    <button className="form-submit-button" type="submit">
                        Versturen
                    </button>
                </form>
            </section>
        </>
    )
}

export default NewPost;