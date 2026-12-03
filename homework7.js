// გამოაცხადეთ ორი ცვლადი , მიანიჭეთ მნიშვნელობები 87 და 65, დაბეჭდეთ ორი რიცხვის ჯამი
{
    const a =87;
const b =65;
console.log (a+b);
} 
//  გამოაცხადეთ ობიექტი student, ფროფერთებით: firstName, lastName, age, email, marks[8,6,4,12], დაბეჭდეთ student ის სახელი

{
    let student =
    { 
    firstName: "Anna",
    lastName: "Margishvili",
    age: 37,
    email: "anna@gmail.com",
    marks: [8,6,4,12],
}
    console.log (student.firstName),

    // დაბეჭდეთ student ის მესამე ქულა (4)
    console.log(student.marks[2])
}

// გამოაცხადეთ ცვლადი a, b და c. სადაც a = 23, b=a-ნახევარი, c= a-ს და b-ს ჯამი. დაბეჭდეთ c.
{
    let a = 23;
    let b = a-(a/2);
    let c = a+b;
    console.log (c);
}

// გამოაცხადეთ მასივი phones ელემენტებით : Iphone, Samsung, Pixel, Huawei, Xiaomi და დაბეჭდეთ.
{
    let phones = [
        "Iphone", "Samsung", "Pixel", "Huawei", "Xiaomi"
    ];
    console.log (phones);

    // დაბეჭდეთ phones მასივის პირველი და ბოლო ელემენტი ( ცალ-ცალკე console.log ეგში)
    console.log(phones [0]);
     console.log(phones [4]);
}
