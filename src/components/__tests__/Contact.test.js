import Contact from '../Contact';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Contact Us Page Test Case', () => {

  
  it('Should load contact us component', () => {
    //* first render the component in jsdom browser
    render(<Contact />);

    const heading = screen.getByRole('heading');
    //* Assertion
    expect(heading).toBeInTheDocument();
  });

  it('Should load button inside contact component', () => {
    //* first render the component in jsdom browser
    render(<Contact />);

    const button = screen.getByRole('button');
    //* Assertion
    expect(button).toBeInTheDocument();
  });

  //* checking particular one inputbox
  it('Should load input name inside Contact component', () => {
    render(<Contact />);

    //* Querying
    const inputName = screen.getByPlaceholderText('message');

    expect(inputName).toBeInTheDocument();
  });

  //* checking all input boxes
  it('Should load 2 input boxes on the Contact component', () => {
    render(<Contact />);

    //* Querying
    const inputBoxes = screen.getAllByRole('textbox');

    //console.log(inputBoxes.length);

    //* Assertion

    expect(inputBoxes.length).toBe(2);
  });
});
