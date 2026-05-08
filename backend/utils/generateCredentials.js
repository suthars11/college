import User from "../models/users/user.model.js";

export const generateCredentials = (schoolName) => {
  const prefix = schoolName
    .replace(/[^a-zA-Z\s]/g, '')
    .trim()
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .substring(0, 5)
    .padEnd(3, 'X');

  const suffix = Math.floor(1000 + Math.random() * 9000);
  const loginId = `${prefix}${suffix}`;

  // e.g. School@784231
  const plainPassword = `School@${Math.floor(100000 + Math.random() * 900000)}`;

  return { loginId, plainPassword };
};

export const generateStudentCredentials = (fullName) => {
  const nameParts = fullName.trim().split(' ');
  const firstName = nameParts[0].toLowerCase();
  const lastName = nameParts[nameParts.length - 1].toLowerCase();
  const randomNum = Math.floor(Math.random() * 1000);

  const loginId = `${firstName}.${lastName}.${randomNum}`;

  return { loginId };
};

export const generateParentCredentials = (fullName) => {
  const nameParts = fullName.trim().split(' ');
  const firstName = nameParts[0].toLowerCase();
  const randomNum = Math.floor(Math.random() * 10000);

  const loginId = `parent.${firstName}.${randomNum}`;

  return { loginId };
};

export const generateAdminCredentials = (adminName) => {
  const prefix = adminName
    .replace(/[^a-zA-Z\s]/g, '')
    .trim()
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .substring(0, 5)
    .padEnd(3, 'X');

  const suffix = Math.floor(1000 + Math.random() * 9000);
  const loginId = `ADM-${prefix}${suffix}`;

  const plainPassword = `Admin@${Math.floor(100000 + Math.random() * 900000)}`;

  return { loginId, plainPassword };
};

export const generatePrincipalCredentials = (principalName) => {
  const prefix = principalName
    .replace(/[^a-zA-Z\s]/g, '')
    .trim()
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .substring(0, 5)
    .padEnd(3, 'X');

  const suffix = Math.floor(1000 + Math.random() * 9000);
  const loginId = `PRL-${prefix}${suffix}`;

  const plainPassword = `Principal@${Math.floor(100000 + Math.random() * 900000)}`;

  return { loginId, plainPassword };
};

export const generateTeacherCredentials = async (schoolName) => {
  const prefix = schoolName
    .replace(/[^a-zA-Z\s]/g, "")
    .trim()
    .split(" ")
    .map(w => w[0])
    .join("")
    .toUpperCase()
    .substring(0, 5)
    .padEnd(3, "X");

  let loginId;
  let exists = true;

  while (exists) {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    loginId = `${prefix}${suffix}`;

    const user = await User.findOne({ loginId });
    if (!user) exists = false;
  }

  const plainPassword = `Tch@${Math.floor(100000 + Math.random() * 900000)}`;

  return { loginId, plainPassword };
};

export const generateAccountantCredentials = async (accountantName) => {
  const prefix = accountantName
    .replace(/[^a-zA-Z\s]/g, "")
    .trim()
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .substring(0, 5)
    .padEnd(3, "X");

  let loginId;
  let exists = true;

  while (exists) {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    loginId = `ACC-${prefix}${suffix}`;
    const user = await User.findOne({ loginId });
    if (!user) exists = false;
  }

  const plainPassword = `Acc@${Math.floor(100000 + Math.random() * 900000)}`;

  return { loginId, plainPassword };
};