import axios from 'axios';
import React, { Component } from 'react';

class HttpCommuncation extends Component {
    constructor(){
         super()
        this.state={posts:[]}
       
    }
    render() {
        return (
            <div>
                {

                    this.state.posts.map(post=>{

                        return <div>{post.title}</div>
                    })
                }
            </div>
        );
    }
    componentDidMount(){

        axios.get('https://jsonplaceholder.typicode.com/posts').then(res=>{
            // console.log("res",res)
             this.setState({ posts: res.data })
             console.log("posts",this.state.posts)

        }).catch(error=>{
            console.log("error",error)
        })
    }
}

export default HttpCommuncation;