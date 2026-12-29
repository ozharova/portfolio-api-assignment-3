const model = require("../models/profileModel");

async function getAll(req, res, next) {
  try {
    const profiles = await model.getAll(req.query.title);

    return res.status(200).json(profiles);
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid ID"
      });
    }

    const profile = await model.getById(id);

    if (!profile) {
      return res.status(404).json({
        error: "Profile not found"
      });
    }

    return res.status(200).json(profile);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const profile = await model.create(req.body);

    return res.status(201).json(profile);
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid ID"
      });
    }

    const profile = await model.update(id, req.body);

    if (!profile) {
      return res.status(404).json({
        error: "Profile not found"
      });
    }

    return res.status(200).json(profile);
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid ID"
      });
    }

    const profile = await model.remove(id);

    if (!profile) {
      return res.status(404).json({
        error: "Profile not found"
      });
    }

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAll,
  getOne,
  create,
  update,
  remove
};