import React, { Component } from 'react';

class LifeCycleMethodsB extends Component {
   constructor(){
        console.log("constructor of life LifeCycleMethodsB")
        super()
    }
      static getDerivedStateFromProps(props,state){
       console.log("LifecycleB getDerivedStateFromProps")
       return null
    }
    render() {
        console.log("LifecycleB getDerivedStateFromProps render")
        return (
            <div>
                
            </div>
        );
    }
    componentDidMount(){
         console.log("LifecycleB getDerivedStateFromProps componentDidMount")
    }
}

export default LifeCycleMethodsB;