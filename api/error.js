module.exports = (req, res) => {
  res.status(500).send('Internal Server Error - Site Down');
};