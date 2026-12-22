import {produce} from "immer"

            // immutability in Object 

            // Method 1 
            const employee = {name:"Hsu Myat",age:20};
            const newemployee = Object.assign({},employee,{"name":"Aye Aye"});

            console.log(employee); // {name: 'Hsu Myat',age:20}
            console.log(newemployee); // 


            // Method 2 
            const staff = {name:"aung Htet",age:30};
            const newstaff = {...staff,name:"Htet Aung"};


            console.log(staff); // {name: 'aung Htet', age: 30}
            console.log(newstaff); // {name: 'Htet Aung', age: 30}


            const student = {
                name:"Thuzar",
                age:18,
                contact:{
                    city:"Yangon",
                    country:"Myanmar"
                }
            };

            // const newstudent = {
            //     ...student,
            //     name:"Muyar"
            // }

            // newstudent.contact.city = "Bago"; // if we use this way ! city will changed both objects


            const newstudent = {
                ...student,
                name:"Muyar",
                contact:{
                    ...student.contact,city:"Mandalay"
                }
            }

            console.log(student);
            console.log(newstudent);


            // with immer 
            const newstudentbyimmer = produce(student,data=>{
                data.name = "Kyipyar",
                data.contact.city = "PyiOoLwin"
            });


            console.log(student)
            console.log(newstudent)
            console.log(newstudentbyimmer)