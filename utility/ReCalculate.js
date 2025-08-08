
const productModel = require('../model/Product')


const ReCalculate = async (cart)=>{     
    
    let total = 0

    for ( const item of cart.items){
        
        const product = await productModel.findById(item.product)
        

        if(product){
                 total += item.quantity * product.price
            
        }
    }

    return total
}

module.exports = ReCalculate