const checkId = (id, name = 'id') => {
  if (id === null || id === undefined) {
    throw new Error(`${name} is required`);
  }
  id = String(id).trim();
  if (id.length === 0) {
    throw new Error(`${name} cannot be empty`);
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) {
    throw new Error(`Invalid ${name} format`);
  }
  return id;
};

module.exports = checkId;