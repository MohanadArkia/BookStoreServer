const BOOK_MODEL = require("../modules/book.module");

const createBook = (req, res) => {
  const {
    name,
    image,
    author,
    price,
    sales,
    releaseDate,
    comingSoon,
    description,
    tags,
    forYou,
  } = req.body;
  BOOK_MODEL.create({
    name,
    image,
    author,
    price,
    sales,
    releaseDate,
    comingSoon,
    description,
    tags,
    forYou,
  })
    .then((response) => {
      res.status(200).json(response);
    })
    .catch((e) => {
      res.status(500).json(e);
    });
};


const getAllBooks = (req, res) => {
    BOOK_MODEL.find().then((response) => {
        res.status(200).json(response)
    }).catch((e) => {
        res.status(500).json(e)
    })
}


module.exports = {
  createBook,
  getAllBooks
};
