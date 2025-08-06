const scientists = [
    { firstName: 'Nikola', lastName: 'Tesla', birthYear: 1856, deathYear: 1943 },
    { firstName: 'Thomas', lastName: 'Edison', birthYear: 1847, deathYear: 1931 },
    { firstName: 'Leonardo', lastName: 'da Vinci', birthYear: 1452, deathYear: 1519 },
    { firstName: 'Rosalind', lastName: 'Franklin', birthYear: 1920, deathYear: 1958 },
    { firstName: 'Antoine', lastName: 'Lavoisier', birthYear: 1743, deathYear: 1794 },
    { firstName: 'Archimedes', lastName: 'of Syracuse', birthYear: 287, deathYear: 212 },
    { firstName: 'Werner', lastName: 'Heisenberg', birthYear: 1901, deathYear: 1976 },
    { firstName: 'Grace', lastName: 'Hopper', birthYear: 1906, deathYear: 1992 },
    { firstName: 'Charles', lastName: 'Babbage', birthYear: 1791, deathYear: 1871 },
    { firstName: 'Dorothy', lastName: 'Hodgkin', birthYear: 1910, deathYear: 1994 },
    { firstName: 'Ernest', lastName: 'Rutherford', birthYear: 1871, deathYear: 1937 },
    { firstName: 'Emmy', lastName: 'Noether', birthYear: 1882, deathYear: 1935 },
  ];
  const authors = [
    'Orwell, George',
    'Hemingway, Ernest',
    'Fitzgerald, Scott',
    'Woolf, Virginia',
    'Joyce, James',
    'Faulkner, William',
    'Steinbeck, John',
    'Capote, Truman',
    'Salinger, J.D.',
    'Kerouac, Jack',
    'Ginsberg, Allen',
    'Plath, Sylvia',
    'Baldwin, James',
    'Morrison, Toni',
    'Walker, Alice',
    'King, Stephen',
    'Rowling, J.K.',
    'Tolkien, J.R.R.',
    'Bradbury, Ray',
    'Vonnegut, Kurt',
    'Heller, Joseph',
    'Kesey, Ken',
    'Pynchon, Thomas',
    'DeLillo, Don',
    'Roth, Philip',
    'Updike, John',
    'Carver, Raymond',
    'Oates, Joyce',
    'Atwood, Margaret',
    'Rushdie, Salman',
    'Coetzee, J.M.',
    'Garcia Marquez, Gabriel',
    'Borges, Jorge',
    'Neruda, Pablo',
    'Paz, Octavio',
    'Camus, Albert',
    'Sartre, Jean-Paul',
    'Kafka, Franz',
    'Mann, Thomas',
    'Hesse, Hermann',
  ];
  const transportationModes = [
    'bus',
    'bus',
    'train',
    'train',
    'scooter',
    'jog',
    'bus',
    'motorcycle',
    'scooter',
    'jog',
    'bus',
    'motorcycle',
    'bus',
    'train',
  ];
  const programmers = [
    { fullName: 'Sarah', birthYear: 1990 },
    { fullName: 'Mike', birthYear: 1988 },
    { fullName: 'Lisa', birthYear: 1975 },
    { fullName: 'Tom', birthCode: 2018 },
  ];
  const reviews = [
    { content: 'Love this!', reviewId: 523423 },
    { content: 'Super good', reviewId: 823423 },
    { content: 'You are the best', reviewId: 2039842 },
    { content: 'Pizza is my favorite meal', reviewId: 123523 },
    { content: 'Great Great Great!', reviewId: 542328 },
  ];
  /*
  Exercise 1: Array.prototype.filter()
  
  Filter the array of inventors into a new array containing only the inventors 
  born in the 1500's.
  
  - You have an array of inventors, each with a birth year listed by the property 
    'year'.
  - Use the Array.prototype.filter() method to create a new array.
  - The new array, 'veryOldInventors', should only include inventors born between 
    the years 1500 and 1599.
  */
  
  
  // Complete the exercise in the space below:
  let veryOldInventors = scientists.filter(function(scientist){
      if(scientist.birthYear >= 1500 && scientist.birthYear <= 1599){
          return scientist
      }
  })
  // Check your work:
  console.log('Exercise 1 my result: ', veryOldInventors);
  console.log('Exercise 1 correct result: ', [
    { firstName: 'Leonardo', lastName: 'da Vinci', birthYear: 1452, deathYear: 1519 },
  ]);
  
  /*
  Exercise 2: Array.prototype.map()
  
  Map the array of inventors into a new array. This new array should only contain
  objects with the inventors' first and last names.
  
  - For each inventor, return an object in this format: 
    { first: "First Name", last: "Last Name" }.
  - The new array should be a collection of these objects, each representing an 
    inventor with only their first and last names.
  
  Hint: Return a new object literal from the callback that looks like:
        { first: "First Name", last: "Last Name" }
  */
  
  
  
  // Complete the exercise in the space below:
  let inventorNames = scientists.map(function(scientist){
      return {first: scientist.firstName, last: scientist.lastName}
  })
  
  // Check your work:
  console.log('Exercise 2 my result: ', inventorNames);
  console.log('Exercise 2 correct result: ', [
    { firstName: 'Nikola', lastName: 'Tesla' },
    { firstName: 'Thomas', lastName: 'Edison' },
    { firstName: 'Leonardo', lastName: 'da Vinci' },
    { firstName: 'Rosalind', lastName: 'Franklin' },
    { firstName: 'Antoine', lastName: 'Lavoisier' },
    { firstName: 'Archimedes', lastName: 'of Syracuse' },
    { firstName: 'Werner', lastName: 'Heisenberg' },
    { firstName: 'Grace', lastName: 'Hopper' },
    { firstName: 'Charles', lastName: 'Babbage' },
    { firstName: 'Dorothy', lastName: 'Hodgkin' },
    { firstName: 'Ernest', lastName: 'Rutherford' },
    { firstName: 'Emmy', lastName: 'Noether' },
  ]);
  /*
  Exercise 3: Array.prototype.sort()
  
  Sort the inventors by birth date in ascending order (from those born furthest in
  the past to those born most recently).
  */
  
  
  
  // Complete the exercise in the space below:
  let sortedByBirthYear = scientists.sort((a,b) => a.birthYear - b.birthYear)
  // Check your work:
  console.log('Exercise 3 my result: ', sortedByBirthYear);
  console.log('Exercise 3 correct result: ', [
    { firstName: 'Archimedes', lastName: 'of Syracuse', birthYear: 287, deathYear: 212 },
    { firstName: 'Leonardo', lastName: 'da Vinci', birthYear: 1452, deathYear: 1519 },
    { firstName: 'Antoine', lastName: 'Lavoisier', birthYear: 1743, deathYear: 1794 },
    { firstName: 'Thomas', lastName: 'Edison', birthYear: 1847, deathYear: 1931 },
    { firstName: 'Nikola', lastName: 'Tesla', birthYear: 1856, deathYear: 1943 },
    { firstName: 'Charles', lastName: 'Babbage', birthYear: 1791, deathYear: 1871 },
    { firstName: 'Emmy', lastName: 'Noether', birthYear: 1882, deathYear: 1935 },
    { firstName: 'Ernest', lastName: 'Rutherford', birthYear: 1871, deathYear: 1937 },
    { firstName: 'Werner', lastName: 'Heisenberg', birthYear: 1901, deathYear: 1976 },
    { firstName: 'Grace', lastName: 'Hopper', birthYear: 1906, deathYear: 1992 },
    { firstName: 'Dorothy', lastName: 'Hodgkin', birthYear: 1910, deathYear: 1994 },
    { firstName: 'Rosalind', lastName: 'Franklin', birthYear: 1920, deathYear: 1958 },
  ]);
  
  /* 
  Exercise 4: Array.prototype.find()
  
  Use Array.prototype.find() to identify the inventor with the first name 'Ada' 
  from an array of inventor objects
  
  - You have an array of objects, each representing an inventor with various 
    properties including their first name.
  - Utilize the Array.prototype.find() method to locate the object for the 
    inventor with the first name 'Ada'.
  - Assign the found inventor object to the variable inventorNamedAda
  */
  
  
  
  // Complete the exercise in the space below:
  let inventorNamedAda = scientists.find(scientist =>
      scientist.firstName === "Grace"
  )
  // Check your work:
  console.log('Exercise 4 my result: ', inventorNamedAda);
  console.log('Exercise 4 correct result: ', {
    firstName: 'Grace',
    lastName: 'Hopper',
    birthYear: 1906,
    deathYear: 1992,
  });
  /*
  Exercise 5: Array.prototype.map()
  
  Use the Array.prototype.map() method to reformat each name in the 'people' 
  array. The goal is to convert names from "Last, First" format to "First Last" 
  format.
  
  Hint: Use the String.prototype.split() method to separate the first and last 
        names. You can split the string using ', ' as the separator.
        After splitting the names, rearrange them to the "First Last" format.
  */
  
  
  
  // Complete the exercise in the space below:
  let firstLast = authors.map(author => {
      const nameParts = author.split(", ")
      return nameParts[1] + " " + nameParts[0]
  })
  // Check your work:
  console.log('Exercise 5 my result: ', firstLast);
  console.log('Exercise 5 correct result: ', [
    'George Orwell',
    'Ernest Hemingway',
    'Scott Fitzgerald',
    'Virginia Woolf',
    'James Joyce',
    'William Faulkner',
    'John Steinbeck',
    'Truman Capote',
    'J.D. Salinger',
    'Jack Kerouac',
    'Allen Ginsberg',
    'Sylvia Plath',
    'James Baldwin',
    'Toni Morrison',
    'Alice Walker',
    'Stephen King',
    'J.K. Rowling',
    'J.R.R. Tolkien',
    'Ray Bradbury',
    'Kurt Vonnegut',
    'Joseph Heller',
    'Ken Kesey',
    'Thomas Pynchon',
    'Don DeLillo',
    'Philip Roth',
    'John Updike',
    'Raymond Carver',
    'Joyce Oates',
    'Margaret Atwood',
    'Salman Rushdie',
    'J.M. Coetzee',
    'Gabriel Garcia Marquez',
    'Jorge Borges',
    'Pablo Neruda',
    'Octavio Paz',
    'Albert Camus',
    'Jean-Paul Sartre',
    'Franz Kafka',
    'Thomas Mann',
    'Hermann Hesse',
  ]);
  /*
  Exercise 6: Array.prototype.some()
  
  Determine if there is at least one person in the devs array who is 18 years 
  old or older.
  
  - You have an array of people with their respective ages.
  - Use the Array.prototype.some() method to check if any person in the array is 
    18 years old or older.
  - Store the result (true or false) in the variable 'isAdultPresent'. 
  */
  
  
  
  // Complete the exercise in the space below:
  let isAdultPresent = programmers.some(function(person){
      let currentAge = 2025 - person.birthYear
      if(currentAge >= 18)
      return true
  })
  
  // Check your work:
  console.log('Exercise 6 my result: ', isAdultPresent);
  console.log('Exercise 6 correct result: ', true);
  
  /*
  Exercise 7: Array.prototype.every()
  
  Use Array.prototype.every() to determine if every person in the devs array is 
  19 years old or older.
  
  - You have an array of individuals, each with their year of birth represented
    by the 'year' property.
  - Use the Array.prototype.every() method to verify if every individual in the
    array is at least 19 years old.
  - Store the result (true or false) in the variable 'isEveryone19OrOlder'.
  */
  
  
  
  // Complete the exercise in the space below:
  let isEveryone19OrOlder = programmers.every(person => 2025 - person.birthYear >= 19)
  
  // Check your work:
  console.log('Exercise 7 my result: ', isEveryone19OrOlder);
  console.log('Exercise 7 correct result: ', false);
  
  /*
  Exercise 8: Array.prototype.find()
  
  Use Array.prototype.find() to identify and retrieve the comment object with 
  a specific ID 823423 from an array of comment objects.
  
  - Assign the found comment object to the variable 'commentById'.
  */
  
  
  
  // Complete the exercise in the space below:
  let commentById = reviews.find(function(review){
      return review.reviewId === 823423
  })
  // Check your work:
  console.log('Exercise 8 my result: ', commentById);
  console.log('Exercise 8 correct result: ', { content: 'Super good', reviewId: 823423 });
  /*
  Exercise 9: Array.prototype.findIndex()
  
  Determine the index of the comment that has a specific ID 123523 in an array 
  of comment objects.
  
  - Store the index in the variable 'idx'.
  */
  
  
  
  // Complete the exercise in the space below:
  let idx = reviews.findIndex(function(review) {
      return review.reviewId === 123523
  })
  // Check your work:
  console.log('Exercise 9 my result: ', idx);
  console.log('Exercise 9 correct result: ', 3);