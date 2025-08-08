const productModel = require('../model/Product')
const cloudinary = require('cloudinary').v2;


const allProducts = async (req,res)=>{ 
    try {
        const product = await productModel.find();
        res.json(product);
    } catch (error) {
        res.status(500).json(error);
    }
}


const addProducts = async (req, res) => {
  try {
   

    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image file is required" });
    }

    const { name, description, content ,price ,stock} = req.body;

    console.log ("data",req.body)

    const product = new productModel({
      name,
      description,
      content,
      price,
      stock,
      image: req.file.path,
      imageID: req.file.filename
    });

    await product.save();

    res.json({ message: "Product Added Successfully" });
  } catch (error) {
     
    res.status(500).json({ message: "Unsuccessful", error: error.message });
  }
};


const updateProducts = async (req,res)=>{

    const {id} = req.params

    const {name,description,content} = req.body

    const product = await productModel.findById(id)
    
    if(!product){
        return res.status(400).json({message: 'Product id is required'})
    }

    try {
        product.name = name || product.name
        product.description = description || product.description
        product.content = content || product.content
        product.price = price || product.price
        product.stock = stock || product.stock

        if(req.file){

            if(product.image){
                await cloudinary.uploader.destroy(product.imageID)
                product.image = null
                product.imageID = null
            }

            product.image = req.file.path
            product.imageID = req.file.filename
        }

        await product.save()
        res.json(product)
    } catch (error) {
        res.status(500).send(error);
    }
}

const deleteProducts = async (req,res)=>{
    const {id} = req.params

    if(!id){
        return res.status(400).json({message: 'Product id is required'})
    }

    try {
        const product = await productModel.findByIdAndDelete(id)
        res.json(product)
    } catch (error) {
        res.status(500).send(error);
    }
}


module.exports = {allProducts,addProducts,updateProducts,deleteProducts} 