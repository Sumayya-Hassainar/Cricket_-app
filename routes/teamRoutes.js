const router = require("express").Router()
const { createTeam, getTeams } = require("../controllers/teamController")
const { protect, authorize } = require("../middleware/authMiddleware")

router.post("/", protect, authorize("admin"), createTeam)
router.get("/", protect, getTeams)

module.exports = router