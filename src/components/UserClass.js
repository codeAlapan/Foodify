import React from 'react';

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    // declare state variable in class based component in following way
    this.state = {
      userInfo: {
        name: 'Dummy',
        location: 'Default',
      },
    };

    // console.log('Child Constructor');
  }

  async componentDidMount() {
    // console.log(this.props.name+'Child Component Did Mount');

    //* API call
    const data = await fetch(' https://api.github.com/users/codeAlapan');
    const json = await data.json();

    // console.log(data);
    // console.log(json);

    this.setState({ userInfo: json },);


  }

  componentDidUpdate(){
    console.log("Component did update");
  }

  componentWillUnmount(){
    console.log("Component did unmount");
  }

  render() {
    const {name,location,avatar_url} = this.state.userInfo;

    // console.log('Child Render');

    return (
      <div className="m-4 p-4 bg-green-300 rounded-md border border-solid to-black">
        <img src={avatar_url}/>
        <h2>Name:{name}</h2>
        <h3>Location: {location}</h3>
        <h4>contact: alapan@gmail.com</h4>
      </div>
    );
  }
}

export default UserClass;
