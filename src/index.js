import 'dotenv/config'
import express from 'express';
import dbConnection from './DB/db.connection.js';
import userController from './modules/Users/users.controller.js';
import notesController from './modules/Notes/notes.controller.js';


const app = express();
app.use(express.json());
dbConnection()
app.use('/user',userController)
app.use('/notes',notesController)


app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Error handling middleware 
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message: "Something broke!!",
    error: err.message,
    stack: err.stack
  });
});

const port = process.env.PORT;
app.listen(port, () => console.log(`Server running on port ${port}`));


// const x='gamal abdelbnaser'

// console.log(x.split(" ")[0]);
