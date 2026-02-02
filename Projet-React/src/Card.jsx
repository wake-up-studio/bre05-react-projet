import {useState} from 'react';
import Article from "./Article.jsx";

const Card = (props)=>{
    
    const handleClick = (event)=>{
        event.preventDefault();
        let idCard=props.idCard;
        props.changeView(idCard);
    };

    return(
        <article className="card">
            <span className="category">{props.category}</span>
            <h3>{props.title}</h3>
            <p className="date">{props.date}</p>
            <p>{props.excerpt}</p>
            <a href="" className="btn" onClick={handleClick}>Lire la suite →</a>
        </article>
    );
};

export default Card;

