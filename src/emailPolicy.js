const emailValidator = require("email-validator");
const blacklistedEmails = require("../utils/blacklistedEmails");

const hasAllowedLocalPartSuffix = (localPart, prefix) => {
  if (!localPart.startsWith(prefix)) {
    return false;
  }

  const suffix = localPart.slice(prefix.length);
  return /^[.\-_a-z0-9]*$/.test(suffix);
};

const doesEmailMeetPolicy = (email) => emailValidator.validate(email);

const isBlacklistedEmail = (email) => {
  if (typeof email !== "string" || email.length > 254) {
    return false;
  }

  const normalizedEmail = email.toLowerCase();
  const separatorIndex = normalizedEmail.indexOf("@");
  if (separatorIndex < 0) {
    return false;
  }

  const localPart = normalizedEmail.slice(0, separatorIndex);
  const domain = normalizedEmail.slice(separatorIndex + 1);

  return blacklistedEmails.some((blacklistedEmail) => {
    const fragments = blacklistedEmail.toLowerCase().split("@");

    if (fragments[0] === "") {
      return domain === fragments[1];
    }

    if (!hasAllowedLocalPartSuffix(localPart, fragments[0])) {
      return false;
    }

    if (fragments[1] === "") {
      return true;
    }

    return domain === fragments[1];
  });
};

module.exports = {
  doesEmailMeetPolicy,
  isBlacklistedEmail,
};
