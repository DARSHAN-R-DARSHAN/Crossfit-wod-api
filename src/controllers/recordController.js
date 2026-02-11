const recordService = require("../services/recordService");

const getRecordForWorkout = (req, res) => {
  try {
    const { workoutId } = req.params;
    const record = recordService.getRecordForWorkout(workoutId);
    res.status(200).send({ status: "OK", data: record });
  } catch (error) {
    res
      .status(error?.status || 500)
      .send({ status: "FAILED", message: error?.message || error });
  }
};

module.exports = {
  getRecordForWorkout,
};