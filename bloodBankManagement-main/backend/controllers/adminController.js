const userModel = require("../models/userModel");

//GET DONAR LIST
const getDonorsListController = async (req, res) => {
  try {
    const donorData = await userModel
      .find({ role: "donor" })
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      Toatlcount: donorData.length,
      message: "Donor List Fetched Successfully",
      donorData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Donor List API",
      error,
    });
  }
};
//GET HOSPITAL LIST
const getHospitalListController = async (req, res) => {
  try {
    const hospitalData = await userModel
      .find({ role: "hospital" })
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      Toatlcount: hospitalData.length,
      message: "HOSPITAL List Fetched Successfully",
      hospitalData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Hospital List API",
      error,
    });
  }
};
//GET ORG LIST
const getOrgListController = async (req, res) => {
  try {
    const orgData = await userModel
      .find({ role: "organisation" })
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      Toatlcount: orgData.length,
      message: "ORG List Fetched Successfully",
      orgData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In ORG List API",
      error,
    });
  }
};
// =======================================

//DELETE DONOR
const deleteDonorController = async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.params.id);
    return res.status(200).send({
      success: true,
      message: " Record Deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error while deleting ",
      error,
    });
  }
};

// Block/Unblock user
const blockUnblockUserController = async (req, res) => {
  try {
    const { id } = req.params;
    const { action } = req.body; // 'block' or 'unblock'
    
    if (!['block', 'unblock'].includes(action)) {
      return res.status(400).send({
        success: false,
        message: "Invalid action. Must be 'block' or 'unblock'",
      });
    }

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    // Add status field if it doesn't exist
    if (!user.hasOwnProperty('status')) {
      user.status = 'active';
    }

    if (action === 'block') {
      user.status = 'blocked';
      user.blockedAt = new Date();
      user.blockedBy = req.user.userId;
    } else {
      user.status = 'active';
      user.blockedAt = undefined;
      user.blockedBy = undefined;
    }

    await user.save();

    return res.status(200).send({
      success: true,
      message: `User ${action}ed successfully`,
      user: {
        _id: user._id,
        name: user.name || user.organisationName || user.hospitalName,
        email: user.email,
        role: user.role,
        status: user.status,
        blockedAt: user.blockedAt,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in blocking/unblocking user",
      error,
    });
  }
};

// Get blocked users count
const getBlockedUsersCount = async (req, res) => {
  try {
    const blockedCount = await userModel.countDocuments({ status: 'blocked' });
    
    return res.status(200).send({
      success: true,
      blockedCount,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in getting blocked users count",
      error,
    });
  }
};

//EXPORT
module.exports = {
  getDonorsListController,
  getHospitalListController,
  getOrgListController,
  deleteDonorController,
  blockUnblockUserController,
  getBlockedUsersCount,
};