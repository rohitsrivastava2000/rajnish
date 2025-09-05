const express = require("express");
const authMiddelware = require("../middleware/authMiddleware.js");
const {
  getDonorsListController,
  getHospitalListController,
  getOrgListController,
  deleteDonorController,
  blockUnblockUserController,
  getBlockedUsersCount,
} = require("../controllers/adminController");
const adminMiddleware = require("../middleware/adminMiddleware.js");

//router object
const router = express.Router();

//Routes

//GET || DONOR LIST
router.get(
  "/donor-list",
  authMiddelware,
  adminMiddleware,
  getDonorsListController
);
//GET || HOSPITAL LIST
router.get(
  "/hospital-list",
  authMiddelware,
  adminMiddleware,
  getHospitalListController
);
//GET || ORG LIST
router.get("/org-list", authMiddelware, adminMiddleware, getOrgListController);
// ==========================

// DELETE DONOR || GET
router.delete(
  "/delete-donor/:id",
  authMiddelware,
  adminMiddleware,
  deleteDonorController
);

// BLOCK/UNBLOCK USER
router.put(
  "/block-unblock/:id",
  authMiddelware,
  adminMiddleware,
  blockUnblockUserController
);

// GET BLOCKED USERS COUNT
router.get(
  "/blocked-count",
  authMiddelware,
  adminMiddleware,
  getBlockedUsersCount
);

//EXPORT
module.exports = router;