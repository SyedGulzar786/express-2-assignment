// import express from 'express';

// const app = express();
// const PORT = 5000;
// app.use(express.json());

// let users = [];


// app.get('/', (req, res) => {
//     res.send("hello world")
// });

// app.get('/users', (req, res) => {
//     res.send(users)

// });

// app.post('/users', (req, res) => {
//     console.log("reqbody", req.body);
//     req.body.map((value, index) => {
//         value.id = Math.round(Math.random() * 9999999);
//         // value.id = index;
//         console.log("value", value);

//         users.push(value);
//         console.log("users =>", users);

//     });
//     console.log("COMPLETE ARRAY", users);
//     res.send("users added successfully");
// });

// // app.post('/users', (req, res) => {
// //     let newArray = req.body.map((value) => {
// //         value.id = Math.round(Math.random() * 9999999);
// //         return value;
// //     })
// //     allUsers.push(...newArray)
// //     console.log("users", users)
// //     res.send("users added successfully");
// // });

// app.delete('/users/:id', (req, res) => {
//     const { id } = req.params;
//     console.log("id=>", id, "params=>", req.params);

//     users = users.filter((value) => {
//         return value.id != id
//     });

//     res.send("users deleted successfully");
// });

// app.patch('/users/:id', (req, res) => {
//     const { id } = req.params;
//     const user = req.body;
//     console.log("id=>", id, "params=>", req.params);
//     const updateUser = users.find(user => {
//         return user.id == id
//     })
//     console.log("updateUser", updateUser)

//     Object.assign(updateUser, { ...user, id });
//     res.send("user updated successfully");
// })

// app.listen(PORT, () => {
//     console.log(`server is running on port ${PORT}`);
// })


// [
//     {
//     "name":"ubaid",
//     "email":"ubaid@gmail.com",
//     "age":17

// },{
//     "name":"gulzar",
//     "email":"gulzar@gmail.com",
//     "age": 19

// }
// ]


// // {
// //     "name":"sameer",
// //     "email":"sameer@gmail.com",
// //     "age": 19

// // }


import express from 'express';

const app = express();
const PORT = 5000;
app.use(express.json());

let users = [];

app.get('/', (req, res) => {
    res.send("hellow world");
});

app.get('/users', (req, res) => {
    res.send(users);
})

app.post('/users', (req, res) => {
    req.body.map((value) => {
        value.id = Math.round(Math.random() * 999999);
        users.push(value);
    });
    console.log("reqbody", req.body, "users", users);
    res.send("users added successfully");
});

app.delete('/users/:id', (req, res) => {
    console.log("req.params", req.params);
    const { id } = req.params;
    users = users.filter((value) => {
        return value.id != id
    })
    console.log("users", users);
    res.send("users deleted successfully");
});

app.patch('/users/:id', (req, res) => {
    const { id } = req.params;
    const user = req.body;
    const updateUser = users.find((user) => {
        return user.id == id
    });
    console.log("updateUser", updateUser);
    Object.assign(updateUser, { ...user, id });
    res.send("user updated successfully");
});

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});

