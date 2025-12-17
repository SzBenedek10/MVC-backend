const router = require('express').Router();
const ctrl =require('../controllers/user.controllers');

router.post('/',ctrl.createUser);
router.get('/',ctrl.getUsers);
router.delete('/:id', ctrl.deleteUser);
router.put('/:id',ctrl.updateUser);

module.exports = router;
