const express = require('express')
const router = express.Router()
const {Login,Signup,LoginWithToken} = require('../controler/auth.js')
const { body, validationResult } = require('express-validator');
const {AuthCheck} = require('../middelsware/auth.js')
const validateSignup = [
  
  body('last_name')
    .trim()
    .notEmpty().withMessage('last Name is required')
    .isString().withMessage('Invalid name format')
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),

    body('first_name')
    .trim()
    .notEmpty().withMessage('first Name is required')
    .isString().withMessage('Invalid name format')
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),

    
  body('email')
    .trim()
    .isEmail().withMessage('Invalid email format')
    .customSanitizer(value => value.toLowerCase()),

  body('password')
    .isString().withMessage('Invalid password format')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),

 
    
  body(['first_name','first_name', 'email', 'password']).custom(value => {
    if (typeof value === 'object') {
      throw new Error('No objects allowed — possible NoSQL injection');
    }
    return true;
  })
];
const validateLogin = [
  body('email')
    .trim()
    .isEmail().withMessage('Invalid email format')
    .customSanitizer(value => value.toLowerCase())
    .custom(value => {
      if (typeof value === 'object') throw new Error('Invalid input type');
      return true;
    }),

  body('password')
    .isString().withMessage('Password must be a string')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .custom(value => {
      if (typeof value === 'object') throw new Error('Invalid input type');
      return true;
    })
];

router.post('/signup',validateSignup,Signup)
router.post('/login',validateLogin,Login)
router.get('/checkusertoken',AuthCheck,LoginWithToken)

module.exports = router