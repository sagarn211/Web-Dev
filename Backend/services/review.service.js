const Review = require('../models/review.model');
const notificationService = require("./notification.service");

//Add review
module.exports.createReview = async ({ fromUser, toUser, rating, comment }) => {
    if(!fromUser || !toUser || !rating) {
        throw new Error("Missing required fields");
    }

    const review = await Review.create({
        fromUser,
        toUser,
        rating,
        comment
    });

    //Notify Vendor
    await notificationService.notifyNewReview({
        vendor: toUser,
        message: "New review"
    });

    return review;
};

//Get reviews of user/vendor
module.exports.getReviews = async (toUserId) => {
    return await Review.find({ toUser: toUserId }).populate('fromUser', 'name')
}
