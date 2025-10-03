import React from 'react';

function App() {
  // 1. Declare and initialize an empty multidimensional array
  const emptyArray = [[]];

  // 2. Declare and initialize a multidimensional array representing a matrix
  // Example matrix:
  // [1, 2, 3]
  // [4, 5, 6]
  // [7, 8, 9]

  const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];

  return (
    <div>
      <h1>Multidimensional Arrays</h1>

      <h2>Empty Multidimensional Array:</h2>
      <pre>{JSON.stringify(emptyArray, null, 2)}</pre>

      <h2>Matrix:</h2>
      <pre>{JSON.stringify(matrix, null, 2)}</pre>
    </div>
  );
}

// export default App;


// 

import React from 'react';

function Apps() {
  // Create an array from 1 to 10
  const counting = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div>
      <h1>Numeric Counting from 1 to 10</h1>
      <ul>
        {counting.map((num) => (
          <li key={num}>{num}</li>
        ))}
      </ul>
    </div>
  );
}

// export default App;

import React, { useState } from 'react';

function App() {
  const [number, setNumber] = useState('');
  const [length, setLength] = useState('');
  con}st [table, setTable] = useState([]);

  const handleGenerateTable = () => {
    const num = parseInt(number);
    const len = parseInt(length);
    const result = [];


    }

    import React, { useEffect, useState } from 'react';

function App() {
  const fruits = ["apple", "banana", "mango", "orange", "strawberry"];
  const [fruitList, setFruitList] = useState([]);

  useEffect(() => {
    const items = [];
    for (let i = 0; i < fruits.length; i++) {
      items.push(fruits[i]);
    }
    setFruitList(items);
  }, []);

  return (
    <div>
      <h1>Fruit List</h1>
      <ul>
        {fruitList.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

import React, { useState } from 'react';

function App() {
  const A = ["cake", "apple pie", "cookie", "chips", "patties"];
  const [searchItem, setSearchItem] = useState('');
  const [message, setMessage] = useState('');

  const handleSearch = () => {
    const item = searchItem.toLowerCase(); // Case-insensitive
    const found = A.some((food) => food.toLowerCase() === item);

    if (found) {
      setMessage(`${searchItem} is available in our bakery.`);
    } else {
      setMessage(`We are sorry. ${searchItem} is not available in our bakery.`);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Bakery Item Search</h1>

      <input
        type="text"
        placeholder="Enter item to search"
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
        style={{ padding: '5px', marginRight: '10px' }}
      />

      <button onClick={handleSearch}>Search</button>

      <p>{message}</p>
    </div>
  );
}


// Array given
let A = [24, 53, 78, 91, 12];

// Assume the first element is the largest
let largest = A[0];

// Loop to find the largest number
for (let i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}

// Output the result
console.log("Array items:", A.join(", "));
console.log("The largest number is:", largest);

// Given array
let a= [24, 53, 78, 91, 12];

// Assume the first element is the smallest
let smallest = A[0];

// Loop through the array to find the smallest number
for (let i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}

// Output the result
console.log("Array items:", A.join(", "));
console.log("The smallest number is:", smallest);


// Loop from 1 to 100
for (let i = 1; i <= 100; i++) {
  if (i % 5 === 0) {
    console.log(i);
  }
}
