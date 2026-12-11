 // დავალება 1
{
 for (let number = 2; number < 8; number++){
    console.log (number);
 }
}
// დავალება 2
{
    for (let number = 5; number < 35; number = number +4){
           console.log (number);
    }
}
// დავალება 3 
{
    let result = 1;

    for (let number = 3; number < 8; number++) {
        result= result*number
     }
       console.log (result)
}
// დავალება 4 
{
    let person = {
        firstName: "Anna",
        lastName: "Margishvili",
        age: 37
    }
   console.log(person.firstName, person.lastName)
   console.log(person["firstName"], person["lastName"]);
}
// დავალება 5
{
    let salary = 5500;
    let bonus = 0; 
    if (salary < 1000){
        console.log (bonus = salary * 0.20);
    }
    else if (salary >= 1000 && salary < 2000){
        console.log (bonus = salary * 0.10)
    } 
    else if (salary >= 2000 && salary < 5000){
        console.log (bonus = salary * 0.05)
    } 
    else {
        console.log ("No Bonus")
    } 
}
// დავალება 6
{
    let fruits = ["Apple", "Banana", "Orange"]
    
    console.log (fruits)
    console.log (fruits [0],fruits [1],fruits [2], )
}
// დავალება 7
{
    let fruits = ["Apple", "Banana", "Orange"]

        fruits.unshift("Grapes")
        fruits.push ("Pineapples")
     console.log (fruits)
     console.log (fruits [0],fruits [1],fruits [2],fruits [3], fruits [4] )
}
// დავალება 7
{
    let result = 0;

    for (let number = 1; number < 35; number++) {
        result= result+number
     }
       console.log (result)
}