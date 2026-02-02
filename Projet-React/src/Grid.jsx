import Card from './Card.jsx';
import datas from './Data.js';
import Article from './Article.jsx';
import {useState} from 'react';

const Grid = (props) =>{
    
    const[isOnView, setIsOnView] = useState({type: "blog"});
    
    function changeView(idCard){

        if(isOnView.type==="blog"){
            let newState = Object.assign({}, isOnView, {type: "post", id: idCard-1});
            setIsOnView(newState);
            console.log(newState);
        }
        else{
            let newState = Object.assign({}, isOnView, {type: "blog", id: null});
            setIsOnView(newState);
        }
    }

    
    if(isOnView.type==="blog"){
        return(
            <div className="blog-grid">
                {datas.map((data, i)=> <Card key={i} idCard={data.id} changeView={changeView} title={data.title} category={data.category} date={data.date} excerpt={data.excerpt}/>)}
            </div>
        );
    }
    else{
        return(
            <>
                <a href="index.html" className="back-link">← Retour à l'accueil</a>
                <Article category={datas[isOnView.id].category} title={datas[isOnView.id].title} date={datas[isOnView.id].date} excerpt={datas[isOnView.id].excerpt} content={datas[isOnView.id].content}/>
                
            </>
        );
    }
    
};

export default Grid;