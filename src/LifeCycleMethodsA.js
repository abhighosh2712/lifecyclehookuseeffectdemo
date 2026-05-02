import React, { Component } from 'react';
import LifeCycleMethodsB from './LifeCycleMethodsB';

class LifeCycleMethodsA extends Component {
    constructor(){
        console.log("constructor of life LifeCycleMethodsA")
        super()
    }
      static getDerivedStateFromProps(props,state){
       console.log("LifecycleA getDerivedStateFromProps")
       return null
    }
    render() {
        console.log("LifecycleA render")
        return (
            <div>
                <LifeCycleMethodsB></LifeCycleMethodsB>
            </div>
        );
    }
    componentDidMount(){
         console.log("LifecycleA  componentDidMount")
    }
}

export default LifeCycleMethodsA;