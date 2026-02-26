const { initializedDatabase } = require("./db/db.connect");
const CyloraCart = require("./models/clyoraCart.models");
const CyloraWishlist = require("./models/cyloraWishlist.models");
const CyloraAddress = require("./models/clyoraAddress.models");


const express = require("express")
const app = express()
app.use(express.json())

const cors = require("cors");
app.use(cors())

const PORT = 3000

initializedDatabase()

app.get("/", (req, res) => {
  res.send("Clyora API is running...");
});

// CART
// Fetch all products:
app.get("/cart", async (req, res) => {
    try {
        const getAllCartProducts = await CyloraCart.find()
        if (getAllCartProducts.length > 0) {
            res.status(200).json(getAllCartProducts)
        } else {
            res.status(200).json([])
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch cart data!", error: error.message })
    }
})

// Add new product:
app.post("/cart", async (req, res) => {
    try {
        const existingProduct = await CyloraCart.findOne({ id: req.body.id })
        if (existingProduct) {
            return res.status(400).json({ message: "Product already in cart" });
        }

        const newProduct = new CyloraCart(req.body)
        const savedProduct = await newProduct.save()

        res.status(201).json({ message: "Product added to cart successfully.", newProduct: savedProduct })

    } catch (error) {
        res.status(500).json({ message: "Failed to add product into cart!", error: error.message })
    }
})

// Update existing product by product id:
app.post("/cart/:prodId", async (req, res) => {
    try {
        const updatedCartProduct = await CyloraCart.findOneAndUpdate({ id: req.params.prodId }, req.body, { new: true, runValidators: true }) // use runValidators: true for running schema validators in new data.
        if (updatedCartProduct) {
            res.status(200).json({ message: "Successfully updated the product's data.", updatedProduct: updatedCartProduct })
        } else {
            res.status(404).json({ message: "There is no product available of this id." })
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to update product!", error: error.message })
    }
})

// Delete product by product id:
app.delete("/cart/:prodId", async (req, res) => {
    try {
        const deletedProduct = await CyloraCart.findOneAndDelete({ id: req.params.prodId })
        if (deletedProduct) {
            res.status(200).json({ message: "Product deleted from the cart successfully.", deletedProduct: deletedProduct })
        } else {
            res.status(404).json({ message: "There is no product available of this id, Failed to delete." })

        }
    } catch (error) {
        res.status(500).json({ message: "Failed to delete product", error: error.message });
    }
})

app.delete("/cart", async (req, res) => {
  try {
    await CyloraCart.deleteMany({});
    res.status(200).json({ message: "Cart cleared successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error clearing cart" });
  }
});


// WISHLIST
// Fetch all wishlist products:
app.get("/wishlist", async (req, res) => {
    try {
        const getAllWishlistProducts = await CyloraWishlist.find()
        if (getAllWishlistProducts.length > 0) {
            res.status(200).json(getAllWishlistProducts)
        } else {
            res.status(200).json([])
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch wishlist data!", error: error.message })
    }
})

// Add new product to wishlist:
app.post("/wishlist", async (req, res) => {
    try {
        const existingProduct = await CyloraWishlist.findOne({ id: req.body.id })
        if (existingProduct) {
            return res.status(400).json({ message: "Product already in wishlist" });
        }

        const newProduct = new CyloraWishlist(req.body)
        const savedProduct = await newProduct.save()

        res.status(201).json({ message: "Product added to wishlist successfully.", newProduct: savedProduct })

    } catch (error) {
        res.status(500).json({ message: "Failed to add product into wishlist!", error: error.message })
    }
})

// Delete product from wishlist by product id:
app.delete("/wishlist/:prodId", async (req, res) => {
    try {
        const deletedProduct = await CyloraWishlist.findOneAndDelete({ id: req.params.prodId })
        if (deletedProduct) {
            res.status(200).json({ message: "Product deleted from the wishlist successfully.", deletedProduct: deletedProduct })
        } else {
            res.status(404).json({ message: "There is no product available of this id, Failed to delete." })

        }
    } catch (error) {
        res.status(500).json({ message: "Failed to delete product", error: error.message });
    }
})


// ADDRESS:
// Fetch all addresses:
app.get("/address", async (req, res) => {
    try {
        const getAllAddress = await CyloraAddress.find()
        if (getAllAddress.length > 0) {
            res.status(200).json(getAllAddress)
        } else {
            res.status(200).json([])
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch address data.", error: error.message })
    }

})

// Add new address:
app.post("/address", async (req, res) => {
    try {
        const newAddress = new CyloraAddress(req.body)
        const existing = await CyloraAddress.findOne({ address: { $regex: `^${newAddress.address}$`, $options: "i" } }) //to check address in lower or uppercase.
        if (existing) {
            return res.status(409).json({ message: "This address already exists in database, Change area or street" })
        }

        const savedAddress = await newAddress.save()
        res.status(201).json({ message: "Address added Successfully.", newAddress: savedAddress })

    } catch (error) {
        res.status(500).json({ message: "Failed to add new address!", error: error.message })
    }
})

// Update existing address:
app.post("/address/:id", async (req, res) => {
    try {
        const updatedAddress = await CyloraAddress.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )

        if(updatedAddress){
            res.status(200).json({message: "Address updated successfully.", updatedAddress: updatedAddress})
        }else{
            res.status(404).json({message: "Address not found in database!"})
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to update address", error: error.message });
    }
})

// Delete address by id:
app.delete("/address/:id", async(req, res) => {
    try {
        const deletedAddress = await CyloraAddress.findByIdAndDelete(req.params.id)
        if(deletedAddress){
            res.status(200).json({message: "Address deleted successfully.", deletedAddress: deletedAddress})
        }else{
            res.status(404).json({message: "Address not found, failed to delete!"})
        }
    } catch (error) {
        res.status(500).json({ message: "Failed to delete address!", error: error.message });
    }
})


app.listen(PORT, () => {
    console.log("Server is running on port:", PORT);

})