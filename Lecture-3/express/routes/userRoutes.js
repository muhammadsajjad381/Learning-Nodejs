const expres = require('express');

const router = expres.Router();

router.get('/', (req, res) => {
    res.send('All user listed')
})

router.post('/', (req, res) => {
    const newUser = req.body
    console.log(newUser)
    res.send('new user created')    
})

module.exports = router;