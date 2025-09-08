const router = require('express').Router();
const creatureService = require('../services/creatureService');
const {isAuth} = require('../middlewares/authMiddleware');
const {extractErrorMessages} = require('../utils/errorHandler');

router.get('/all', async (req, res) => {
   const creatures = await creatureService.getAll().lean();
 
   res.render('post/all-posts', {creatures})
});

router.get('/create', isAuth, (req, res) => {
   res.render('post/create');
});   

router.post('/create', async (req, res) => {
   const { name, type, damages, description, image, production, exploitation, price,} = req.body;
   const payload = { 
      name, 
      type, 
      damages, 
      description, 
      image, 
      production, 
      exploitation, 
      price,
      owner: req.user
   };

   try {
      await creatureService.create(payload);     
      res.redirect('/posts/all');
   } catch (error) {
      console.log(error);
      const errorMessages = extractErrorMessages(error);
      console.log(errorMessages);
    res.status(404).render('post/create', {errorMessages})        //!!!!!!!!!!
   }

});



router.get('/:creatureId/details',async (req, res) => {
   const {creatureId} = req.params;

   const creature = await creatureService.singleCreature(creatureId).lean();

   const {user} = req;
   const {owner} = creature;

   const isOwner = user?._id === owner.toString();
   
   

   res.render('post/details', {creature, isOwner});
});

router.get('/:creatureId/edit', async (req, res) => {
const {creatureId} = req.params;
const creature = await creatureService.singleCreature(creatureId).lean();

res.render('post/edit', {creature});
});

router.post('/:creatureId/edit', async (req, res) => {
   const {creatureId} = req.params;

   const { name, type, damages, description, image, production,exploitation,price,} = req.body;
   const payload = { 
      name, 
      type, 
      damages, 
      description, 
      image, 
      production, 
      exploitation, 
      price,
      owner: req.user 
      
   };


   try {
      await creatureService.update(creatureId, payload);
      res.redirect(`/posts/${creatureId}/details`)     
   } catch (error) {
      const errorMessages = extractErrorMessages(error);
     // res.status(404).render('', {errorMessages})    //Show messages
   }

})

router.get('/:creatureId/delete', async (req, res) => {
   const {creatureId} = req.params;

   await creatureService.delete(creatureId);
   res.redirect('/posts/all')
});




module.exports = router;