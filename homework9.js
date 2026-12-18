// დავალება 9 
// დავალება 1
{
        function numbers(m,n){
                if (m>n){
                        return m
                } else if (m<n){
                        return n
                }else {
                        return 0
                }
        }
        const result1= numbers(1992,1989)
        const result2= numbers(2012,2026)
        const result3= numbers(7,7)
        console.log (result1)
        console.log (result2)
        console.log (result3)
}
// დავალება 2
{
        function sum (a,b){
                return a+b
        }
        const total = sum(10,20)
        console.log (total)
}
// დავალება 3
{
        function studentName (){
                console.log ("Name:","Ana")
                console.log ("Lastname:","Margishvili")
        }
        studentName()
}
// დავალება 4
{
        function name (firstname,lastname){
                return (firstname + " "+ lastname)
        }
        const fullName= name("Ana", "Margishvili")
        console.log (fullName)
}
// დავალება 5
{
        function gamravleba (n){
                let x = 1
                for (let y=1; y<=n; y++){
                        x*=y
                }
                return x
        }
        const total = gamravleba(13)
        console.log(total)
}
// დავალება 6, 7 და 8
{
        const student = {
                firstName: "Ana",
                lastName: "Margishvili",
                age:37,
                scores: [4, 7, 5, 3, 2],
                fullName(){
                        return this.firstName +" "+ this.lastName +" "+ this.age
                }
        }
        const result = student.fullName()
        console.log (result)

        function qulebi (scores){
                let jami = 0
                for (let i = 0; i<scores.length; i++){  
                         jami+=scores[i]              
                }      
                return jami 
        }  
        const totalScores = qulebi(student.scores)
        console.log(totalScores)
        console.log(student.firstName)
        console.log (student.age)
}
