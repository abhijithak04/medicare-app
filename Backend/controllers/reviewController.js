
import Review from "../models/Review.js";

export const addReview = async (req, res) => {
  try {
    const { doctorId, rating, comment } = req.body;
    const review = new Review({
      doctorId,
      patientId: req.user.id,
      rating,
      comment,
    });
    await review.save();
    res.json({ message: "Review added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getDoctorReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ doctorId: req.params.id })
      .populate("patientId", "name profileImage");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};