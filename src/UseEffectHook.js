import axios from 'axios';
import React, { useEffect, useState } from 'react';

function UseEffectHook(props) {

    const [posts,setPosts]=useState([])
    useEffect(()=>{
        console.log("useEffect")
         axios.get('https://jsonplaceholder.typicode.com/posts').then(res=>{
        //  console.log("res",res)
           setPosts(res.data)
         console.log("posts")
        }).catch(error=>{

            console.log("error",error)
        })

    })
   return (
            <div>
                <div>{ posts.length ?
          posts.map(post => 
           
            <div>
                
                <h1>{post.title}</h1>
                <h1>{post.userId}</h1>
                </div>
           
          ):"data loading"
        }</div>
        //     </div>
        // <div>fetching data</div>
        );
}

export default UseEffectHook;