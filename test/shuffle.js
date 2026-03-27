/* eslint-disable no-undef */
import { shuffle } from '../starter/src/shuffle.js';
import { expect } from 'chai';

describe('Shuffle Function', () => {
  it('should shuffle the array elements', () => {
    const originalArray = [1, 2, 3, 4, 5];
    const shuffledArray = shuffle([...originalArray]);
    
    expect(shuffledArray).to.have.members(originalArray);
    
    expect(shuffledArray).to.not.deep.equal(originalArray);
  });
});
