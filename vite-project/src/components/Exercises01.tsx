import { Component } from 'react'

interface Exercises01State {
    myName:string;
}


class Exercises01 extends Component<Record<string,never>, Exercises01State> {
    constructor(props: Record<string,never>) {
        super(props)
        this.state = {
            myName:"Nguyen Trung",
        }
    }

    render(){
        return (
            <div>
                <h1>Ho va ten: {this.state.myName}</h1>
            </div>
        )
    }
}

export default Exercises01
