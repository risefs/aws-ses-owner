const { newEventParams } = require("./bodies/newEvent");
const { scheduleEndParams } = require("./bodies/scheduleEnd");
const { userInvitationParams } = require("./bodies/userInvitation");
const { workAddressPasswordParams } = require("./bodies/workAddressPassword");
const {  timeTrackerParams } = require('./bodies/timeTracker');

module.exports = {
  newEventParams,
  scheduleEndParams,
  userInvitationParams,
  workAddressPasswordParams,
  timeTrackerParams
};
