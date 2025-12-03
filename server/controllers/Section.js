const Course = require("../models/Course");
const Section = require("../models/Section");

// ================ create Section ================
exports.createSection = async (req, res) => {
  try {
    // extract data
    const { sectionName, courseId } = req.body;
    // console.log('sectionName, courseId = ', sectionName, ",  = ", courseId)

    // validation
    if (!sectionName || !courseId) {
      return res.status(400).json({
        success: false,
        message: "All fields are Required",
      });
    }

    // create entry in DB
    const newSection = await Section.create({ sectionName });

    // link - section id to current course
    const updatedCourse = await Course.findByIdAndUpdate(
      courseId,
      {
        $push: {
          courseContent: newSection._id,
        },
      },
      { new: true }
    );

    const updatedCourseDetails = await Course.findById(courseId).populate({
      path: "courseContent",
      populate: {
        path: "subSection",
      },
    });

    // above -- populate remaining

    res.status(200).json({
      success: true,
      updatedCourseDetails,
      message: "Section Created Successfully!",
    });
  } catch (error) {
    console.log("Error while Creating Section...!");
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Error while Creating Section...!",
    });
  }
};

// ================ update Section ================
exports.updateSection = async (req, res) => {
  try {
    // extract data
    const { sectionName, sectionId, courseId } = req.body;

    // validation
    if (!sectionId) {
      return res.status(400).json({
        success: false,
        message: "All fields are Required",
      });
    }

    // update section name in DB
    await Section.findByIdAndUpdate(sectionId, { sectionName }, { new: true });

    const updatedCourseDetails = await Course.findById(courseId).populate({
      path: "courseContent",
      populate: {
        path: "subSection",
      },
    });

    res.status(200).json({
      success: true,
      data: updatedCourseDetails,
      message: "Section Updated Successfully!",
    });
  } catch (error) {
    console.log("Error while updating Section...!");
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Error while updating Section...!",
    });
  }
};

// ================ Delete Section ================
exports.deleteSection = async (req, res) => {
  try {
    const { sectionId, courseId } = req.body;
    // console.log('sectionId = ', sectionId);

    // delete section by id from DB
    await Section.findByIdAndDelete(sectionId);

    const updatedCourseDetails = await Course.findById(courseId).populate({
      path: "courseContent",
      populate: {
        path: "subSection",
      },
    });

    res.status(200).json({
      success: true,
      data: updatedCourseDetails,
      message: "Section Deleted Successfully!",
    });
  } catch (error) {
    console.log("Error while Deleting Section...!");
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
      message: "Error while Deleting Section...!",
    });
  }
};
