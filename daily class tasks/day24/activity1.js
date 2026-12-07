// creare a student object with 5 subject mark ,calculate total mark and avg mark

let Student = {
    name : "Amar jiji",
    marks : {
        maths : 90,
        science : 89,
        cs : 98,
        english : 70,
        physics : 69,
        chemistry : 73,
        biology : 97
    },
    details:function(){
        console.log(
            "Name : "+this.name,
            "\nMarks : "
        )
        for(let i in this.marks){
            console.log(i+" : "+this.marks[i])
        }
    },
    total_average_mark(){
        let score = this.marks.maths +
                      this.marks.science +
                      this.marks.cs +
                      this.marks.english +
                      this.marks.physics
        
        console.log("Total marks : " + score)

        let len = Object.keys(this.marks).length
        let avg = score / len

        console.log("Average marks : " + avg)
    }
}

Student.details()
Student.total_average_mark()