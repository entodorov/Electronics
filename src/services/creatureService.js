const Electronics = require('../models/Creature');


exports.create = (electronicsData) => Electronics.create(electronicsData);

exports.getAll = () => Electronics.find();

exports.singleCreature = (electronicsId) => Electronics.findById(electronicsId);

exports.update = (electronicsId, electronicsData) => Electronics.findByIdAndUpdate(electronicsId, electronicsData, { runValidators: true });
    

exports.delete = (electronicsId) => Electronics.findByIdAndDelete(electronicsId);

exports.getMyCreatures = (ownerId) => Electronics.find({owner: ownerId}).populate('owner');



