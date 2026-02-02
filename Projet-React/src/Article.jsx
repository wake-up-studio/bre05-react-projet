import datas from './Data.js';

const Article = (props)=>{
    
    return(
        <>
            <article className="article-detail">
                <span className="category">{props.category}</span>
                <h2>{props.title}</h2>
                <p className="date">{props.date}</p>
                <hr></hr>
                <p>
                   {props.excerpt}
                </p>
                <p>
                    {props.content}
                </p>
            </article>
        </>
    );
};



export default Article;