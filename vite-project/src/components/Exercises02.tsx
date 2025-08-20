import {Component} from 'react'

interface Exercises02State{
    id:number;
    name:string;
    dateString:string;
    address:string;
}

class Exercises02 extends Component<Record<string,never>,Exercises02State>{
    constructor(props:Record<string,never>){
        super(props)
        this.state={
            id:1,
            name:"Nguyen Van Son",
            dateString:"20/12/2023",
            address:"Thanh Xuan, Ha Noi",
        }
    }

    render(){
        return(
            <div>
                <h2>Thong tin ca nhan</h2>
                <p>id: {this.state.id}</p>
                <p>Ten: {this.state.name}</p>
                <p>Ngay sinh: {this.state.dateString}</p>
                <p>Dia chi: {this.state.address}</p>
            </div>
        )
    }
}

export default Exercises02
