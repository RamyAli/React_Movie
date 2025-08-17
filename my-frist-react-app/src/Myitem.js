
import { click } from '@testing-library/user-event/dist/click';
import React from 'react';
class Item extends React.Component{
    
    constructor(props)
    {
        super(props);
        this.state={
            clicks:0,
            totalRemaining:100
        }
    }

        clickMe(){
            this.setState({
                clicks: this.state.clicks+1,
                totalRemaining:this.state.totalRemaining-1
            });
            if(this.state.totalRemaining<90){
                console.log("stooooooopppppppp",this.state.totalRemaining);
            }
            console.log("I was Clicked",this.props.name);
        }
  render(){
    return (
        <div>
            <h1 onClick={() => this.clickMe()} >
                Hello World,{this.props.name} from Ramy
                
            </h1>
            <span>{this.state.clicks} is the number of clicks</span>  <br/>      
             <span>{this.state.totalRemaining} is the totalRemaining of clicks</span>
            </div>
        )
  }
}

export default Item;