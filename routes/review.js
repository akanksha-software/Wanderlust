const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/Expresserror");
const Review = require("../models/review");
const Listing = require("../models/listing");
const { listingSchema, reviewSchema } = require("../schema");
const { isLoggedIn,isOwner, isReviewAuthor } = require("../middleware");
const reviewContoller = require("../controllers/reviews");


const validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//review
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewContoller.createReview),
);

//delete review route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewContoller.destroyReview),
);

module.exports = router;
