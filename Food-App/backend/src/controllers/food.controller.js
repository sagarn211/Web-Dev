const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const likeModel = require('../models/likes.model');
const saveModel = require('../models/save.model');
const { v4: uuid } = require('uuid');

async function createFood(req,res){


    const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner?._id
    })

     res.status(201).json({
        message: "Food item created successfully",
        food: foodItem
    });
   
}

async function getFoodItems(req, res){
    const foodItems = await foodModel.find({
        
    })
    res.status(200).json({
        message:"Food items fetched successfully",
        foodItems
    })
}
//dow files and validation is missing ,used in production prodect

async function likeFood(req, res){
    const {foodId} = req.body;
    const user = req.user;

    const isAlreadyLiked = await likeModel.findOne({
        user: user._id,
        food: foodId
    })

    if(isAlreadyLiked){
        await likeModel.deleteOne({
            user: user._id,
            food: foodId
        })

         await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
         })

        return res.status(200).json({
            message: "Food unliked"
        })
    }

    const like = await likeModel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })

    res.status(201).json({
        message: "Food liked",
        like
    })

}

async function saveFood(req, res){

    const {foodId} = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        user: user._id,
        food: foodId
    })

    if(isAlreadySaved){
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { saveCount: -1 }
        
        })
          
        return res.status(200).json({
            message: "Food unsaved"
        })
    }

    const save = await saveModel.create({
        user: user._id,
        food: foodId
    })  

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { saveCount: 1 }
    })

    res.status(201).json({
        message: "Food saved",
        save
    })
}

async function getSavedFood(req, res){

    const user = req.user;

    const savedFoods = await saveModel.find({
        user: user._id
    }).populate("food");

    res.status(200).json({
        message: "Saved foods fetched successfully",
        savedFoods
    })
}

module.exports = {
    createFood,
   getFoodItems,
    likeFood,
    saveFood,
    getSavedFood
};