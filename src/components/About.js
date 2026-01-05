import User from './User';
import React from 'react';
import UserClass from './UserClass';
import userContext from '../utils/userContext';

class About extends React.Component {
  constructor(props) {
    super(props);
    // console.log('Parent Constructor');
  }

  componentDidMount() {
    // console.log('Parent Component Did Mount');
  }

  render() {
    // console.log('Parent render');
    return (
      <div>
        <h1>About class Component</h1>
        <div>
          LoggedIn User
          <userContext.Consumer>
            {({loggedInUser})=>(
              <h1 className="text-xl font-bold">{loggedInUser}</h1>
            )}
          </userContext.Consumer>
        </div>
        <h2>this is our about us page</h2>
        {/* <User name={'Alapan (function)'} /> */}
        <UserClass name={'First Child'} location={'kolkata(class)'} />
        
      </div>
    );
  }
}


export default About;
