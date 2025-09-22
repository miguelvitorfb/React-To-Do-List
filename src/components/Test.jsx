import React from "react";

class Test extends React.Component{
    constructor(props){
        super(props);
        this.state = {
            message:"Hello World!"
        };
    }
    componentDidMount(){
        console.log("Quando se loga pela primeira vez")
    }
    render(){
        return <h1>{this.state.message}</h1>
    }
}

export default Test