import axios from 'axios';
import React, { useEffect, useState } from 'react';

function HttpCommunicationUsingUseEffect(props) {
    const[posts,setPosts]=useState([])
    useEffect(()=>{

        console.log("useEffect")
        axios.get('https://jsonplaceholder.typicode.com/posts').then(res=>{
            // console.log("re",res.data)
            setPosts(res.data)
            console.log("posts",posts)

        }).catch(error=>{

            console.log("error",error)
        })
    })
    return (
        <div>
            <div>

                {

                    posts.map(post=>{

                       return <ul>
                            <li>{
                                
                                
                                post.title
                                }

                            </li>
                        </ul>
                    })
                }
            </div>
        </div>
    );
}

export default HttpCommunicationUsingUseEffect;