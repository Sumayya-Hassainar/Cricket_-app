const router = require("express").Router()
const { createMatch, updateBall, endMatch, getLiveMatch } = require("../controllers/matchController")
const { protect, authorize } = require("../middleware/authMiddleware")

router.post("/", protect, authorize("admin"), createMatch)
router.patch("/:id/ball", protect, authorize("scorer", "admin"), updateBall)
router.patch("/:id/end", protect, authorize("admin"), endMatch)
router.get("/live", protect, getLiveMatch)

module.exports = router