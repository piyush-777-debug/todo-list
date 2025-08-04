var express = require('express');
var router = express.Router();
const userModel = require('./users');
const todoModel = require('./todos')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/login',(req,res)=>{
  res.render('login')
})

router.get('/todo', isLoggedIn, async (req,res)=>{
  try {
    const user = await userModel.findById(req.user._id).populate('todo')
    res.render('todo',{ user });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error loading todolist");
  }
})


function isLoggedIn(req,res,next){
  const token = req.cookies.token;
  if (!token){ return res.redirect('/') }

  jwt.verify(token ,"holahola", async(err, decoded)=>{
    if(err) return res.redirect('/')
    const user = await userModel.findOne({ email: decoded.email });
    if(!user) return res.redirect('/');
    req.user = user;
    next();
  })
}


router.post('/register', async (req, res) => {
  try {
    const { fullname, username, email, password } = req.body;

    const existinguser = await userModel.findOne({ username });
    if (existinguser) { 
      return res.send("Username already exists"); 
    }

    bcrypt.genSalt(10, (err, salt) => {
      if (err) return res.status(400).json({ message: err });

      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) return res.status(400).json({ message: err });

        try {
          const user = new userModel({
            fullname,
            username,
            email,
            password: hash
          });

          await user.save();  
          const token = jwt.sign({ email: user.email }, "holahola");
          res.cookie("token", token);
          return res.redirect('/todo'); 
        } catch (error) {
          if (!res.headersSent) {
            return res.status(400).json({ message: error.message });
          }
        }
      });
    });

  } catch (error) {
    if (!res.headersSent) {
      res.status(400).json({ message: error.message });
    }
    console.log(error);
  }
});


router.post('/login', async (req,res)=>{
    try {
      const { email, password } = req.body;
      
      const user = await userModel.findOne({ email });
      if(!user) return res.status(400).json({ message: 'Invalid email or password' });

      const match = await bcrypt.compare(password, user.password);  // ✅ FIXED (added await)
      if(!match) return res.status(400).json({ message: 'Invalid email or password' });

      const token = jwt.sign({ email: user.email }, "holahola");   // ✅ FIXED (add token create)
      res.cookie("token", token);                                 // ✅ FIXED (set cookie)
      return res.redirect('/todo');                               // ✅ FIXED (correct redirect)

    } catch (error) {
      console.log(error);
      if (!res.headersSent) {
        return res.json({ message:error.message });
      }
    }
})

router.post('/addtodo', isLoggedIn, async (req, res) => {   // ✅ FIXED (add isLoggedIn middleware)
  try {
    console.log("Form Data:", req.body);
    
    const { title } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).send("Task cannot be empty");
    }

    const task = new todoModel({
      title: title.trim(),
      user: req.user._id
    });

    await task.save();

    req.user.todo.push(task._id);
    await req.user.save();

    return res.redirect('/todo');   // ✅ FIXED (redirect to /todo)

  } catch (error) {
    console.log("Error creating task:", error);
    if (!res.headersSent) {
      return res.status(500).json({ message: "Something went wrong" });
    }
  }
});

router.post('/delete/:id', isLoggedIn, async (req,res) => {
  try {
    const todo = await todoModel.findById(req.params.id);
    if(!todo) return res.status(404).json({ message: 'Task not found' });

    await todoModel.findByIdAndDelete(req.params.id);

    req.user.todo = req.user.todo.filter(
      todoId => todoId.toString() !== req.params.id
    )
    await req.user.save();

    res.redirect('/todo')
  } catch (error) {
    console.log(error);
    res.status(500).send("Error Deleting task");
  }
})

router.get('/logout',(req,res)=>{
  res.clearCookie("token")
  res.redirect('/');
})

module.exports = router;
