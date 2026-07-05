const express = require('express');
const multer = require('multer');
const router = express.Router();
const authMiddleware = require('../middlewares/auth.middleware');
const foodController = require('../controllers/food.controller');

const upload = multer({
    storage: multer.memoryStorage(),
})

/* POST /api/food/ [protected] */
router.post('/',
     authMiddleware.authFoodPartnerMiddleware,
      upload.single("video") ,
      foodController.createFood);

/*GET /api/food [protected] */
router.get("/",
    authMiddleware.authUserMiddleware,
    foodController.getFoodItems
)

router.post("/like",
    authMiddleware.authUserMiddleware,
    foodController.likeFood
)

router.post("/save",
    authMiddleware.authUserMiddleware,
    foodController.saveFood
)

router.get("/saved",
    authMiddleware.authUserMiddleware,
    foodController.getSavedFood
)

module.exports = router;