const { Router } = require('express');
const courseRouter = Router();
const {purchaseModel} = require('../db')
const {userMiddleware} = require('../middleware/user')

courseRouter.post('/purchase',async  function (req,res)
{const userId = req.userId; 
  const courseId = req.body.courseId;

  await purchaseModel.create({
    userId , courseId
  })
  res.json({
    message : "bought"
  })
})

courseRouter.get('/preview', function (req,res)
{
  
})

module.exports = {
  courseRouter : courseRouter
}